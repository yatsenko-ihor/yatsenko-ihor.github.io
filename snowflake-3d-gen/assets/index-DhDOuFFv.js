(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Ac={logo:"M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3 10.5l3.4-.9L5.5 6.2M21 13.5l-3.4.9.9 3.4M3 13.5l3.4.9-.9 3.4M21 10.5l-3.4-.9.9-3.4",snow:"M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M10 4.5l2 2 2-2M10 19.5l2-2 2 2",tree:"M12 3l5 7h-3l4 6H6l4-6H7zM12 16v5",dice:"M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01",reset:"M4 4v6h6M5 15a8 8 0 101-8l-2 3",plus:"M12 5v14M5 12h14",minus:"M5 12h14",close:"M6 6l12 12M18 6L6 18",up:"M12 19V5M6 11l6-6 6 6",down:"M12 5v14M6 13l6 6 6-6",chevronUp:"M6 15l6-6 6 6",chevronDown:"M6 9l6 6 6-6",fit:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",rotate:"M20 12a8 8 0 11-3-6.2M20 3v4h-4",download:"M12 3v12M7 10l5 5 5-5M4 20h16",upload:"M12 15V3M7 8l5-5 5 5M4 20h16",user:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-4 4-6 8-6s8 2 8 6",edit:"M4 20l4-1L19 8a2 2 0 00-3-3L5 16zM14 7l3 3",square:"M5 5h14v14H5z",cube:"M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",copy:"M9 9h11v11H9zM5 15H4V4h11v1",play:"M7 4l13 8-13 8z",stop:"M6 6h12v12H6z",info:"M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v6M12 7.5h.01"},cu=n=>Ac[n],re=n=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${Ac[n]}"/></svg>`;function hu(n=document){for(const t of n.querySelectorAll("[data-icon]"))t.innerHTML=re(t.dataset.icon)}const hr={winter:{icon:"snow",loopColor:"#e9c46a",background:["#1d2f5c","#070b1a"],favicon:{background:"#111a38",stroke:"#e9c46a"}},christmas:{icon:"tree",loopColor:"#f2c14e",background:["#1c5a41","#082319"],favicon:{background:"#a31d28",stroke:"#f6e7b4"}}},Hn={...hr.winter},Rc="snowflake-theme",uu=({background:n,stroke:t})=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${n}"/><path transform="translate(4 4)" d="${cu("logo")}" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;function Bs(n,t){document.head.querySelector(`link[data-theme-icon="${n}${t.type??""}"]`)?.remove();const e=document.createElement("link");Object.assign(e,{rel:n,...t}),e.dataset.themeIcon=n+(t.type??""),document.head.append(e)}function du(n){const t=`data:image/svg+xml,${encodeURIComponent(uu(hr[n].favicon))}`;for(const i of document.head.querySelectorAll('link[rel~="icon"]:not([data-theme-icon]), link[rel="apple-touch-icon"]:not([data-theme-icon])'))i.remove();Bs("icon",{type:"image/svg+xml",href:t});const e=new Image;e.onload=()=>{const i=document.createElement("canvas");if(i.width=i.height=180,i.getContext("2d").drawImage(e,0,0,180,180),document.body.dataset.theme!==n)return;const r=i.toDataURL("image/png");Bs("icon",{type:"image/png",sizes:"180x180",href:r}),Bs("apple-touch-icon",{href:r})},e.src=t}function Pa(n){const t=hr[n]?n:"winter";Object.assign(Hn,hr[t]),document.body.dataset.theme=t,du(t);for(const e of document.querySelectorAll("[data-set-theme]"))e.setAttribute("aria-pressed",e.dataset.setTheme===t);localStorage.setItem(Rc,t)}function fu(n){for(const[t,{icon:e}]of Object.entries(hr)){const i=document.createElement("button");i.type="button",i.dataset.setTheme=t,i.dataset.i18nLabel=t,i.innerHTML=re(e),i.addEventListener("click",()=>Pa(t)),n.append(i)}Pa(localStorage.getItem(Rc))}const Cc={uk:{author:"Автор",loopShape:"Форма вушка",circle:"Коло",triangle:"Трикутник",triangleDown:"Перевернутий трикутник",diamond:"Ромб",open:"Відкрити",openModel:"Відкрити модель (JSON)",opened:"Модель відкрито",openError:"Це не файл моделі Snowflake Lab",forShare:"модель для обміну",close:"Закрити",helpTitle:"Як писати формули",helpIntro:"Формула задає криву гілки. Гілка починається в точці (0, 0). Вісь x іде вздовж гілки, вісь y — вбік. Обидві сторони гілки віддзеркалюються самі.",helpFunction:"— один вираз: відхилення y для кожної відстані x.",helpParam:"— два вирази через кому: x та y для кожного t. Так можна малювати петлі та спіралі.",var_x:"відстань уздовж гілки, від 0 до blen (лише y=f(x))",var_t:"та сама позиція у частках, від 0 до 1",var_L:"довжина променя, мм",var_blen:"довжина гілки, мм; для стовбура дорівнює L",helpMath:"Доступні функції JavaScript, наприклад:",helpTry:"Приклади: натисніть, щоб застосувати",helpSlope:"Нахил",helpBend:"Вигин",helpBump:"Горбик",helpWaves:"Дві хвилі",helpScallops:"Фестони",helpSShape:"Літера S",helpRing:"Кільце",helpSpiral:"Спіраль",export:"Експорт",forPrint:"для друку",picture:"картинка",forCut:"для різання",controls:"Параметри",shapes:"Форми",branches:"Гілки",details:"Деталі",random:"Випадкова",reset:"Скинути",classic:"Класика",tree:"Ялинка",star:"Зірка",lace:"Мереживо",crystal:"Кристал",rays:"Промені",newCrystal:"Новий кристал",cr_starry:"Зоряний",cr_lacy:"Мереживний",cr_bulbs:"Бульби",stickiness:"Ажурність",koch:"Фрактал Коха",kochTab:"Фрактал",kochFill:"Заливка",fill_off:"Немає",fill_solid:"Суцільна",fill_triangles:"Трикутники",kochInvert:"Трикутники — отвори",ko_solid:"Суцільний",ko_holes:"Отвори",kochOutline:"Контур фрактала",kochFillDepth:"Вкладеність заливки",ko_frill:"Оборка",kochFillShift:"Поворот трикутників, %",kochFillHint:"У кожен трикутник фрактала вписується повернутий трикутник. Чим менше число, тим сильніше поворот; 50 % дає трикутники всередині серединних точок сторін. Вкладеність: після вписаного трикутника лишаються три кутові, і в кожен вписується ще один. Дрібні трикутники пропускаються. Від 33 % вершини вже не лежать на лінії, а без контуру трикутники торкаються лише кутами, тому для друку лишайте контур. Інвертування робить трикутники отворами в суцільній сніжинці. Трикутники працюють лише з класичним зубцем, а суцільна заливка — з будь-яким.",reiter:"Лід (Рейтер)",reiterTab:"Лід",reiterHint:"Кристал із шестикутних клітин: кожна клітина або замерзає, або ні. Правило одне для всіх клітин, а вигляд залежить від трьох чисел.",reiterAlpha:"Розтікання води",reiterBeta:"Вода в повітрі",reiterGamma:"Вода, що замерзає",reiterGrid:"Клітин до краю",ri_fern:"Папороть",ri_star:"Зірка",ri_ribs:"Ребра",ri_lace:"Мереживо",ko_threeRings:"Три контури",ko_twoRings:"Два контури",ko_triangles:"Трикутники",ri_plate:"Пластина",ri_frost:"Іній",reiTab_basics:"Основи",reiTab_numbers:"Три числа",reiTab_packard:"Пакард",reiStepsTitle:"Ріст крок за кроком",reiStep:"Крок",reiBeta:"Чим більше води в повітрі, тим ширші промені: від тонких зірок до суцільних пластин.",reiGamma:"Чим більше води замерзає за крок, тим товстіші й суцільніші промені, без бічних гілочок.",reiPackard1:"Пакард не рахує воду. Клітина замерзає, якщо лід є серед її шести сусідів у певній кількості: рівно один або непарна кількість.",reiPackard2:"Ці правила простіші за модель Рейтера, тому вони дають суворі, математичні візерунки. Їх вмикає поле «Правило» на вкладці «Лід».",reiterInfoTitle:"Як росте лід",reiterInfo1:"Це модель Рейтера: клітинний автомат на шестикутній сітці. У центрі є одна крижинка. Кожна клітина тримає трохи води. Клітина, що торкається льоду, більше не віддає воду, а набирає її. Коли води стає 1 чи більше, клітина замерзає.",reiterInfo2:"Інші клітини ділять воду з шістьма сусідами. Три числа задають вигляд. «Розтікання» — як швидко вода вирівнюється. «Вода в повітрі» — скільки води є на початку: мало дає тонкі зірки, багато дає широкі пластини й мереживо. «Вода, що замерзає» — скільки клітина додає за крок: велике число дає товсті, суцільні промені.",reiterInfo3:"Центр росте в усі шість боків за одним правилом, тому кристал має шість однакових променів. Стільки ж у справжньої сніжинки. Поле «Кількість променів» може це змінити: тоді один промінь копіюється. Для друку клітини мають бути не менші за кілька десятих міліметра, тому більше клітин значить тонша деталь.",reiterWiki:"Вікіпедія: Клітинний автомат",reiterWikiUrl:"https://uk.wikipedia.org/wiki/Клітинний_автомат",kochRings:"Контури всередині",kochScale:"Зменшення контуру",kochTwist:"Закручування, °",kochSpokes:"Спиці",toothCurl:"Завиток",lsystem:"L-система",lsystemHint:"L-система переписує короткий рядок за правилами, а «черепашка» малює результат. Так виходять криві дракона, Гільберта, Серпінського.",lsAxiom:"Початковий рядок",lsRules:"Правила, по одному в рядку: F=F+F",lAngle:"Кут повороту, °",lHeading:"Початковий напрямок, °",lDepth:"Глибина",ls_koch:"Сніжинка Коха",ls_dragon:"Дракон",ls_hilbert:"Гільберт",ls_sierpinski:"Серпінський",ls_gosper:"Госпер",ls_plant:"Рослина",ls_antikoch:"Антисніжинка",ls_cesaro:"Чезаро",ls_penta:"Пʼятикутна",reiterRule:"Правило",rule_water:"Вода",rule_one:"Пакард: одна",rule_odd:"Пакард: непарна",ruleHint_one:"Модель Пакарда: клітина замерзає, якщо рівно один із шести сусідів уже лід. Води немає, тому чисел немає. Виходить тонке гіллясте дерево.",ruleHint_odd:"Модель Пакарда: клітина замерзає, якщо льодом є непарна кількість сусідів (1, 3 або 5). Виходить мереживний візерунок із повторами, як у фракталу.",lsErrorRule:"Правило не прочитано: «{detail}». Формат: F=F+F.",lsLimited:"Глибину обмежено до {depth}: далі ліній забагато.",lsEmpty:"Нічого не малюється: потрібні F або G. Показано сніжинку Коха.",lsystemInfoTitle:"Як працює L-система",lsystemInfo1:"Ви задаєте початковий рядок (наприклад F) і правила заміни (наприклад F=F+F--F+F). На кожному кроці кожна буква рядка замінюється за своїм правилом. Кількість кроків — це глибина.",lsiTab_basics:"Основи",lsiTab_koch:"Приклад: сніжинка Коха",lsiTab_dragon:"Приклад: дракон",lsiCommands:"Команди черепашки",lsiDraw:"малює лінію вперед.",lsiMove:"іде вперед без лінії (на малюнку лінія розірвана).",lsiLeft:"повертає ліворуч на заданий кут.",lsiRight:"повертає праворуч на заданий кут.",lsiBranch:"відгалуження: черепашка запам’ятовує місце на «[», малює гілку, а на «]» повертається туди й іде далі.",lsiTurnBack:"Ще одна команда, яку не видно на малюнку: розворот на 180°:",lsiOther:"Усі інші букви (X, Y, A, B) нічого не малюють. Вони лише беруть участь у правилах: на кожному кроці розростаються й несуть із собою лінії.",lsiAngleTitle:"Кут повороту",lsiAngle:"Кут задає, на скільки градусів повертає один «+» або «-». Кілька поворотів підряд складаються. Крапка на малюнках — де черепашка починає.",lsiKoch1:"Початковий рядок: три лінії й два повороти по 60° праворуч (разом 120°). Виходить рівносторонній трикутник:",lsiKoch2:"Правило F=F+F--F+F замінює кожну лінію на ламану з виступом: вперед, ліворуч на 60°, вперед, праворуч на 120°, вперед, ліворуч на 60°, вперед.",lsiKoch3:"Кожен крок застосовує правило до всіх ліній одразу. Ліній стає вчетверо більше: 3, 12, 48, 192.",lsiRuleTitle:"Правило",lsiWas:"було",lsiBecame:"стало",lsiStepsTitle:"Крок за кроком",lsiTry:"Спробувати",lsiDragon1:"Початковий рядок: лінія F і «заготовка» X.",lsiDragon2:"Правила є лише для X та Y, а F не змінюється. Ось як росте сам рядок:",lsiDragon3:"Кожен крок складає криву вдвічі, як смужку паперу: 1, 2, 4, 8 і далі ліній. Кут 90°.",lsystemInfo4:"Щоб сторінка не зависла, ліній не більше 6000. Якщо глибина завелика, застосунок зупиняється на останньому кроці, який вміщається.",lsystemWiki:"Вікіпедія: Фрактал",lsystemWikiUrl:"https://uk.wikipedia.org/wiki/Фрактал",kochDepth:"Глибина",tooth:"Своя формула зубця",toothClassic:"Класичний",toothHint:"Зубець замінює кожен відрізок лінії. x іде від 0 до 1 уздовж відрізка, y — висота зубця як частка відрізка (додатна — назовні). Для param формула дає пару «x, y».",toothSpike:"Гострий",toothRound:"Округлий",toothWave:"Хвиля",toothDent:"Вм’ятина",toothSaw:"Пила",kochHint:"Фрактал Коха: кожна сторона трикутника отримує виступ назовні, і так знову на кожному відрізку. Глибина — скільки разів це повторюється.",crystalInfoTitle:"Як росте кристал",crystalInfo1:"Метод DLA (агрегація, обмежена дифузією) імітує, як росте іній. Частинка з’являється далеко від центру й блукає випадково. Щойно вона торкається кристала, вона прилипає. З багатьох таких прилипань виростає розгалужене дерево.",crystalInfo2:"Ажурність — це ймовірність прилипнути при дотику. Коли вона висока, частинки чіпляються за зовнішні кінчики, і виходять тонкі довгі гілки. Коли низька, частинка встигає зайти в щілини, і візерунок стає густішим.",crystalInfo3:"Кристал будується для одного променя та його дзеркального відображення, а потім повторюється для кожного променя. Тому він завжди симетричний. «Новий кристал» вибирає інше випадкове число, а те саме число завжди дає той самий кристал.",crystalWiki:"Вікіпедія: Броунівське дерево",crystalWikiUrl:"https://uk.wikipedia.org/wiki/Броунівське_дерево",crystalHint:"Частинки блукають і прилипають до кристала (DLA). Кожен кристал неповторний.",needles:"Голки",waves:"Хвилі",leaves:"Листя",hooks:"Гачки",dendrite:"Дендрит",plate:"Пластинка",sector:"Секторна",feather:"Пір’їна",fan:"Віяло",curls:"Завитки",wave:"Хвиля",arc:"Дуга",hook:"Гачок",zigzag:"Зигзаг",curl:"Петля",leaf:"Лист",angle:"Кут",len:"Довжина",dist:"Позиція на промені",branchThickness:"Товщина гілки",mode:"Форма",line:"пряма",formula:"Формула",examples:"Приклади",applyAll:"Застосувати форму до всіх гілок",hintParam:"Своя формула: x, y через t (0…1); доступні L, blen, Math.*",hintFunction:"Своя формула: y через x (0…blen) або t (0…1); доступні L, blen, Math.*",errorVariable:"Невідома змінна «{detail}». Доступні: {variables}",errorSingle:"У y=f(x) потрібен один вираз. Для x, y виберіть param",errorPair:"Потрібні два вирази через кому: x, y",errorNumber:"Результат — не число",errorSyntax:"Помилка у виразі: {detail}",addBranch:"Додати гілку",removeBranch:"Видалити гілку",moveUp:"Підняти гілку",moveDown:"Опустити гілку",arm:"Промінь",stem:"Стовбур",grow:"Ріст",stopGrowth:"Зупинити",print:"Друк",height:"Висота друку, мм",size:"Габарити: {size} мм",diameter:"Діаметр, мм",thickness:"Товщина лінії, мм",stemThickness:"Товщина стовбура",rayCount:"Кількість променів",color:"Колір",loop:"Вушко",loopOn:"Є",loopOff:"Немає",loopRadius:"Радіус вушка, мм",loopOffset:"Відступ вушка, мм",subtitle:"майстерня ялинкових прикрас",editor:"Редактор",preview2d:"2D",preview3d:"3D",code:"Код OpenSCAD",copy:"Копіювати",copied:"Скопійовано",theme:"Тема",language:"Мова",winter:"Зимова ніч",christmas:"Різдво",scene:"Сцена",sceneWinter:"Зимова сцена",sceneStudio:"Студія",material:"Матеріал",materialSnow:"Сніг",materialGold:"Золото",materialIce:"Крига",zoomIn:"Наблизити (+)",zoomOut:"Віддалити (-)",fit:"Вмістити (0)",viewFront:"Спереду",viewAngle:"Під кутом",viewSide:"Збоку",rotate:"Обертання (R)",hintMouse:"Ліва кнопка: обертати · колесо: масштаб · права: зсув · двічі: спереду",hintTouch:"Один палець: обертати · два: масштаб і зсув"},en:{author:"Author",loopShape:"Loop shape",circle:"Circle",triangle:"Triangle",triangleDown:"Upside-down triangle",diamond:"Diamond",open:"Open",openModel:"Open a model (JSON)",opened:"Model opened",openError:"This is not a Snowflake Lab model file",forShare:"model to share",close:"Close",helpTitle:"How to write formulas",helpIntro:"A formula sets the curve of a branch. The branch starts at (0, 0). The x axis runs along the branch, the y axis to its side. The two sides of a branch are mirrored automatically.",helpFunction:"— one expression: the offset y for every distance x.",helpParam:"— two expressions with a comma: x and y for every t. This way you can draw loops and spirals.",var_x:"distance along the branch, from 0 to blen (y=f(x) only)",var_t:"the same position as a fraction, from 0 to 1",var_L:"arm length, mm",var_blen:"branch length, mm; equals L for the stem",helpMath:"JavaScript functions work, for example:",helpTry:"Examples: click one to use it",helpSlope:"Slope",helpBend:"Bend",helpBump:"Bump",helpWaves:"Two waves",helpScallops:"Scallops",helpSShape:"S shape",helpRing:"Ring",helpSpiral:"Spiral",export:"Export",forPrint:"for printing",picture:"picture",forCut:"for cutting",controls:"Controls",shapes:"Shapes",branches:"Branches",details:"Details",random:"Random",reset:"Reset",classic:"Classic",tree:"Fir",star:"Star",lace:"Lace",crystal:"Crystal",rays:"Rays",newCrystal:"New crystal",cr_starry:"Starry",cr_lacy:"Lacy",cr_bulbs:"Bulbs",stickiness:"Openness",koch:"Koch fractal",kochTab:"Fractal",kochFill:"Fill",fill_off:"None",fill_solid:"Solid",fill_triangles:"Triangles",kochInvert:"Triangles are holes",ko_solid:"Solid",ko_holes:"Holes",kochOutline:"Fractal outline",kochFillDepth:"Fill nesting",ko_frill:"Frill",kochFillShift:"Triangle turn, %",kochFillHint:"A turned triangle is inscribed in every triangle of the fractal. The smaller the number, the stronger the turn; 50% gives triangles on the midpoints of the sides. Nesting: after a triangle is inscribed, three corner triangles are left, and one more is inscribed in each. Small triangles are left out. From 33% the vertices no longer lie on the line, and without the outline the triangles touch only at their corners, so keep the outline for printing. Inverting makes the triangles holes in a solid snowflake. Triangles work with the classic tooth only; the solid fill works with any tooth.",reiter:"Ice (Reiter)",reiterTab:"Ice",reiterHint:"A crystal of hexagonal cells: every cell freezes or does not. One rule works for all cells, and three numbers decide how the crystal looks.",reiterAlpha:"Water spreading",reiterBeta:"Water in the air",reiterGamma:"Water that freezes",reiterGrid:"Cells to the edge",ri_fern:"Fern",ri_star:"Star",ri_ribs:"Ribs",ri_lace:"Lace",ko_threeRings:"Three outlines",ko_twoRings:"Two outlines",ko_triangles:"Triangles",ri_plate:"Plate",ri_frost:"Frost",reiTab_basics:"Basics",reiTab_numbers:"Three numbers",reiTab_packard:"Packard",reiStepsTitle:"Growth step by step",reiStep:"Step",reiBeta:"The more water in the air, the wider the arms: from thin stars to solid plates.",reiGamma:"The more water freezes in one step, the thicker and more solid the arms, with no side branches.",reiPackard1:"Packard counts no water. A cell freezes if ice is among its six neighbours in a set number: exactly one, or an odd number.",reiPackard2:'These rules are simpler than the Reiter model, so they give strict, mathematical patterns. The "Rule" field on the "Ice" tab turns them on.',reiterInfoTitle:"How the ice grows",reiterInfo1:"This is the Reiter model: a cellular automaton on a hexagonal grid. There is one piece of ice in the centre. Every cell holds some water. A cell that touches ice stops giving water away and gains water. When it has 1 or more, the cell freezes.",reiterInfo2:'The other cells share water with their six neighbours. Three numbers set the look. "Spreading" is how fast the water evens out. "Water in the air" is how much water there is at the start: little gives thin stars, much gives wide plates and lace. "Water that freezes" is how much a cell gains in one step: a big number gives thick, solid arms.',reiterInfo3:"The centre grows in all six directions by one rule, so the crystal has six equal arms. A real snowflake has the same. The ray count field can change this: then one arm is copied. For printing, the cells must be larger than a few tenths of a millimetre, so more cells mean a finer part.",reiterWiki:"Wikipedia: Cellular automaton",reiterWikiUrl:"https://en.wikipedia.org/wiki/Cellular_automaton",kochRings:"Nested outlines",kochScale:"Outline scale",kochTwist:"Twist, °",kochSpokes:"Spokes",toothCurl:"Curl",lsystem:"L-system",lsystemHint:'An L-system rewrites a short string by rules, and a "turtle" draws the result. This gives the dragon, Hilbert and Sierpinski curves.',lsAxiom:"Start string",lsRules:"Rules, one per line: F=F+F",lAngle:"Turn angle, °",lHeading:"Start direction, °",lDepth:"Depth",ls_koch:"Koch snowflake",ls_dragon:"Dragon",ls_hilbert:"Hilbert",ls_sierpinski:"Sierpinski",ls_gosper:"Gosper",ls_plant:"Plant",ls_antikoch:"Anti-snowflake",ls_cesaro:"Cesaro",ls_penta:"Pentagonal",reiterRule:"Rule",rule_water:"Water",rule_one:"Packard: one",rule_odd:"Packard: odd",ruleHint_one:"The Packard model: a cell freezes if exactly one of its six neighbours is ice already. There is no water, so there are no numbers. A thin branching tree grows.",ruleHint_odd:"The Packard model: a cell freezes if an odd number of its neighbours is ice (1, 3 or 5). A lace pattern grows that repeats itself, like a fractal.",lsErrorRule:'This rule cannot be read: "{detail}". The format is F=F+F.',lsLimited:"The depth is limited to {depth}: more would make too many lines.",lsEmpty:"Nothing is drawn: F or G is needed. The Koch snowflake is shown.",lsystemInfoTitle:"How an L-system works",lsystemInfo1:"You set a start string (for example F) and rewriting rules (for example F=F+F--F+F). At every step, each letter of the string is replaced by its rule. The number of steps is the depth.",lsiTab_basics:"Basics",lsiTab_koch:"Example: Koch snowflake",lsiTab_dragon:"Example: dragon",lsiCommands:"Turtle commands",lsiDraw:"draws a line forward.",lsiMove:"moves forward without a line (the line in the picture is broken).",lsiLeft:"turns left by the set angle.",lsiRight:"turns right by the set angle.",lsiBranch:'a branch: the turtle remembers its place at "[", draws the branch, and at "]" returns there and goes on.',lsiTurnBack:"One more command that a picture cannot show: a turn around by 180°:",lsiOther:"All other letters (X, Y, A, B) draw nothing. They only take part in the rules: at every step they grow and carry lines with them.",lsiAngleTitle:"Turn angle",lsiAngle:'The angle sets how many degrees one "+" or "-" turns. Several turns in a row add up. The dot in the pictures is where the turtle starts.',lsiKoch1:"The start string: three lines and two turns of 60° to the right (120° in all). It gives an equilateral triangle:",lsiKoch2:"The rule F=F+F--F+F replaces every line by a broken line with a bump: forward, left by 60°, forward, right by 120°, forward, left by 60°, forward.",lsiKoch3:"Every step applies the rule to all lines at once. There are four times more lines each time: 3, 12, 48, 192.",lsiRuleTitle:"The rule",lsiWas:"was",lsiBecame:"becomes",lsiStepsTitle:"Step by step",lsiTry:"Try",lsiDragon1:'The start string: a line F and a "seed" X.',lsiDragon2:"The rules are only for X and Y, and F does not change. This is how the string itself grows:",lsiDragon3:"Every step folds the curve in two, like a strip of paper: 1, 2, 4, 8 and more lines. The angle is 90°.",lsystemInfo4:"So that the page does not hang, there are at most 6000 lines. If the depth is too big, the app stops at the last step that fits.",lsystemWiki:"Wikipedia: L-system",lsystemWikiUrl:"https://en.wikipedia.org/wiki/L-system",kochDepth:"Depth",tooth:"Custom tooth formula",toothClassic:"Classic",toothHint:'The tooth replaces every segment of the line. x goes from 0 to 1 along the segment, y is the height of the tooth as a part of the segment (positive is out). In param mode the formula gives a pair "x, y".',toothSpike:"Spike",toothRound:"Round",toothWave:"Wave",toothDent:"Dent",toothSaw:"Saw",kochHint:"Koch fractal: every side of a triangle grows a bump that points out, and then every new segment does the same. Depth is how many times this repeats.",crystalInfoTitle:"How a crystal grows",crystalInfo1:"The DLA method (diffusion-limited aggregation) imitates how frost grows. A particle appears far from the centre and wanders at random. As soon as it touches the crystal, it sticks. Many such particles grow a branching tree.",crystalInfo2:"Openness is the chance to stick on a touch. When it is high, particles catch on the outer tips, and the branches are long and thin. When it is low, a particle has time to reach the gaps, and the pattern is denser.",crystalInfo3:'The crystal is built for one ray and its mirror image, and then repeated for every ray. So it is always symmetric. "New crystal" picks another random number, and the same number always gives the same crystal.',crystalWiki:"Wikipedia: Diffusion-limited aggregation",crystalWikiUrl:"https://en.wikipedia.org/wiki/Diffusion-limited_aggregation",crystalHint:"Particles wander and stick to the crystal (DLA). Every crystal is unique.",needles:"Needles",waves:"Waves",leaves:"Leaves",hooks:"Hooks",dendrite:"Dendrite",plate:"Plate",sector:"Sector",feather:"Feather",fan:"Fan",curls:"Curls",wave:"Wave",arc:"Arc",hook:"Hook",zigzag:"Zigzag",curl:"Curl",leaf:"Leaf",angle:"Angle",len:"Length",dist:"Position on the arm",branchThickness:"Branch thickness",mode:"Shape",line:"straight",formula:"Formula",examples:"Examples",applyAll:"Apply the shape to all branches",hintParam:"Your formula: x, y from t (0…1); L, blen, Math.* are available",hintFunction:"Your formula: y from x (0…blen) or t (0…1); L, blen, Math.* are available",errorVariable:"Unknown variable “{detail}”. Available: {variables}",errorSingle:"y=f(x) takes one expression. For x, y choose param",errorPair:"Two comma-separated expressions are needed: x, y",errorNumber:"The result is not a number",errorSyntax:"Error in the expression: {detail}",addBranch:"Add a branch",removeBranch:"Remove the branch",moveUp:"Move branch up",moveDown:"Move branch down",arm:"Arm",stem:"Stem",grow:"Grow",stopGrowth:"Stop",print:"Print",height:"Print height, mm",size:"Size: {size} mm",diameter:"Diameter, mm",thickness:"Line width, mm",stemThickness:"Stem thickness",rayCount:"Number of rays",color:"Color",loop:"Loop",loopOn:"On",loopOff:"Off",loopRadius:"Loop radius, mm",loopOffset:"Loop offset, mm",subtitle:"christmas ornament workshop",editor:"Editor",preview2d:"2D",preview3d:"3D",code:"OpenSCAD code",copy:"Copy code",copied:"Copied",theme:"Theme",language:"Language",winter:"Winter night",christmas:"Christmas",scene:"Scene",sceneWinter:"Winter scene",sceneStudio:"Studio",material:"Material",materialSnow:"Snow",materialGold:"Gold",materialIce:"Ice",zoomIn:"Zoom in (+)",zoomOut:"Zoom out (-)",fit:"Fit (0)",viewFront:"Front",viewAngle:"Angled",viewSide:"Side",rotate:"Auto-rotate (R)",hintMouse:"Left drag: rotate · wheel: zoom · right drag: pan · double-click: front",hintTouch:"One finger: rotate · two: zoom and pan"}},Pc="snowflake-lang";let Ji="uk";const k=n=>Cc[Ji][n]??n;function La(n){Ji=n in Cc?n:"en",document.documentElement.lang=Ji;for(const t of document.querySelectorAll("[data-i18n]"))t.textContent=k(t.dataset.i18n);for(const t of document.querySelectorAll("[data-i18n-label]"))t.setAttribute("aria-label",k(t.dataset.i18nLabel)),t.title=k(t.dataset.i18nLabel);for(const t of document.querySelectorAll("[data-set-lang]"))t.setAttribute("aria-pressed",t.dataset.setLang===Ji);localStorage.setItem(Pc,Ji),document.dispatchEvent(new Event("languagechange"))}function pu(n){for(const[e,i]of[["uk","УКР"],["en","ENG"]]){const r=document.createElement("button");r.type="button",r.dataset.setLang=e,r.textContent=i,r.addEventListener("click",()=>La(e)),n.append(r)}const t=localStorage.getItem(Pc);La(t??(navigator.language.startsWith("uk")?"uk":"en"))}const zs=600;function mu(n,t){const e=document.createElement("canvas");e.width=e.height=zs;const i=e.getContext("2d");i.fillStyle="rgba(255, 255, 255, 0.7)";for(let r=0;r<n;r++){const s=t*(.6+Math.random()*.8),o=4+Math.random()*(zs-8),a=4+Math.random()*(zs-8);i.beginPath(),i.arc(o,a,s,0,Math.PI*2),i.fill()}return e.toDataURL()}function gu(n){for(const[t,e]of[[26,.8],[14,1.4],[6,2.2]]){const i=document.createElement("i");i.style.backgroundImage=`url(${mu(t,e)})`,n.append(i)}}function _u(n,t){const e=n.right-n.left,i=n.bottom-n.top,r=Math.min(250,Math.min(e,i)/2)/t;return{x:n.left+e/2,y:n.top+i/2,scale:Math.max(.1,r)}}const We=document.getElementById("c"),er=We.getContext("2d"),Lc=matchMedia("(max-width: 900px) and (orientation: portrait), (max-width: 600px)");let Dc=0;function Ic(){Dc++;const n=window.devicePixelRatio||1;We.width=innerWidth*n,We.height=innerHeight*n}Ic();addEventListener("resize",Ic);function vu(){const n=document.querySelector(".topbar").getBoundingClientRect(),t=document.querySelector("#panel")?.getBoundingClientRect(),e={left:0,top:n.bottom,right:innerWidth,bottom:innerHeight};return t&&Lc.matches?e.bottom=t.top:t&&!document.querySelector("#panel.collapsed")&&(e.right=t.left),e}const be={x:0,y:0,scale:1};function xu(){const n=vu();return{area:n,key:`${Dc} ${Object.values(n)}`}}function Mu(n,t){const e=window.devicePixelRatio||1;Object.assign(be,_u(n,t)),er.setTransform(1,0,0,1,0,0),er.clearRect(0,0,We.width,We.height),er.setTransform(e*be.scale,0,0,e*be.scale,e*be.x,e*be.y)}const yu=3500;function Su(n,t){let e=null;function i(s){const o=s?"stopGrowth":"grow";n.innerHTML=`${re(s?"stop":"play")}<span data-i18n="${o}">${k(o)}</span>`}function r(){e=null,i(!1)}return n.addEventListener("click",()=>{if(e!==null)return r();e=performance.now(),i(!0)}),t.addEventListener("pointerdown",r),i(!1),()=>{if(e===null)return 1;const s=(performance.now()-e)/yu;return s<1?Math.max(0,s):(r(),1)}}const Eu=1600;function bu(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Un=([n,t],e)=>[n*Math.cos(e)-t*Math.sin(e),n*Math.sin(e)+t*Math.cos(e)];function Tu(n,t){return Array.from({length:t},(e,i)=>i*2*Math.PI/t).flatMap(e=>[Un(n,e),Un([n[0],-n[1]],e)])}function wu(n){const t=new Map,e=(i,r)=>i*1e5+r;return{add(i,r){const s=e(Math.floor(i[0]/n),Math.floor(i[1]/n));t.has(s)||t.set(s,[]),t.get(s).push({point:i,node:r})},nearest([i,r]){let s=null;const o=Math.floor(i/n),a=Math.floor(r/n);for(let l=o-1;l<=o+1;l++)for(let c=a-1;c<=a+1;c++)for(const h of t.get(e(l,c))??[]){const d=Math.hypot(h.point[0]-i,h.point[1]-r);(!s||d<s.distance)&&(s={...h,distance:d})}return s}}}function Au({seed:n,radius:t,step:e,stickiness:i,arms:r}){const s=bu(n),o=Math.PI/r,a=[{point:[0,0],parent:null,depth:0,children:[]}],l=wu(e*2);l.add([0,0],a[0]);let c=0,h=1;function d([u,f]){const g=Math.round(Math.atan2(f,u)/(2*o)),m=Un([u,f],-g*2*o)[1]<0?-1:1;return p=>{const[b,v]=Un(p,-g*2*o);return[b,v*m]}}for(let u=0;c<t&&h<Eu&&u<6e3;u++){const f=c+e*3;let g=Un([f,0],s()*2*Math.PI);for(let _=0;_<5e3;_++){const m=Math.hypot(...g);if(m>f*2)break;const p=l.nearest(g);if(p&&p.distance<=e&&s()<i){const[E,R]=p.point,w=e/(p.distance||e),U=d(g),x=U(p.point),S=U([E+(g[0]-E)*w,R+(g[1]-R)*w]),X=Math.hypot(...S),Y=Math.atan2(S[1],S[0]),N=Math.asin(Math.min(1,e/2.5/X)),D=Y<N?[X,0]:o-Y<N?Un([X,0],o):S;if(l.nearest(D)?.distance<e*.6)break;const F={point:D,parent:x,depth:p.node.depth+1,children:[],source:p.node};p.node.children.push(F),a.push(F);const V=Tu(D,r);for(const W of V)l.add(W,F);c=Math.max(c,X),h+=V.length;break}const b=Math.max(e/2,m-c-e),[v,M]=Un([b,0],s()*2*Math.PI);g=[g[0]+v,g[1]+M]}}return a}function Ru(n){const t=(r,s)=>Math.hypot(r[0]-s[0],r[1]-s[1])<1e-6,e=new Set,i=[];for(const r of n.slice(1)){if(e.has(r))continue;const s={depth:r.depth-1,points:[r.parent,r.point]};let o=r;for(e.add(r);;){const a=o.children.find(l=>!e.has(l)&&t(l.parent,o.point));if(!a)break;s.points.push(a.point),e.add(a),o=a}i.push(s)}return i}const ti=new Map;function Cu(n){const t=JSON.stringify(n);if(!ti.has(t)){const e=Au(n),i=Ru(e),r=i.map(({depth:o,points:a})=>({depth:o,points:a.map(([l,c])=>[l,-c])})),s=({point:o})=>Math.abs(o[1])<1e-6;ti.set(t,{lines:[...i,...r],step:n.step,reach:Math.max(...e.map(o=>Math.hypot(...o.point))),top:Math.max(...e.filter(s).map(o=>o.point[0]))}),ti.size>12&&ti.delete(ti.keys().next().value)}return ti.get(t)}const cs=1e4,Pu=["water","one","odd"],Co=12,Uc=60,Fc=3e3,Gs=Math.sqrt(3),hs=[[0,1],[-1,1],[-1,0],[0,-1],[1,-1],[1,0]],Po=[[1,1],[0,2],[-1,1],[-1,-1],[0,-2],[1,-1]],Lo=n=>Math.min(Uc,Math.max(Co,Math.round(n)||Co)),us=(n,t)=>Math.max(Math.abs(n),Math.abs(t),Math.abs(n+t));function Lu({alpha:n,beta:t,gamma:e,grid:i,rule:r="water"}){if(r!=="water")return Du(r,Lo(i));const s=Lo(i),o=2*s+3,a=(M,E)=>(E+s+1)*o+M+s+1,l=hs.map(([M,E])=>E*o+M),c=[];for(let M=-s;M<=s;M++)for(let E=-s;E<=s;E++)us(E,M)<=s&&c.push([E,M,us(E,M)]);c.sort((M,E)=>M[2]-E[2]);const h=Int32Array.from(c,([M,E])=>a(M,E)),d=new Int32Array(s+2);for(const[,,M]of c)d[M+1]++;for(let M=1;M<d.length;M++)d[M]+=d[M-1];let u=new Float64Array(o*o).fill(t),f=new Float64Array(o*o).fill(t);const g=new Float64Array(o*o),_=new Float64Array(o*o).fill(t),m=new Int32Array(o*o).fill(-1);u[a(0,0)]=1,m[a(0,0)]=0;let p=0,b=0;for(;b<Fc&&p<s-1;b++){const M=d[Math.min(s,p+2)+1];for(let E=0;E<M;E++){const R=h[E];let w=u[R]>=1;for(let U=0;U<6&&!w;U++)w=u[R+l[U]]>=1;g[R]=w?u[R]+e:0,_[R]=w?0:u[R]}for(let E=0;E<M;E++){const R=h[E];let w=0;for(let U=0;U<6;U++)w+=_[R+l[U]];f[R]=_[R]+g[R]+n/2*(w/6-_[R])}[u,f]=[f,u];for(let E=0;E<M;E++){const R=h[E];u[R]>=1&&m[R]<0&&(m[R]=b+1,p=Math.max(p,c[E][2]))}}const v=[];return c.forEach(([M,E],R)=>{m[h[R]]>=0&&v.push([M,E,m[h[R]]])}),{cells:v,steps:b}}function Du(n,t){const e=(o,a)=>`${o},${a}`,i=new Map([[e(0,0),0]]),r=[[0,0,0]];let s=0;for(let o=0;s<Fc&&o<t-1;s++){const a=[],l=new Set;for(const[c,h]of r)for(const[d,u]of hs)l.add(e(c+d,h+u));for(const c of l){if(i.has(c))continue;const[h,d]=c.split(",").map(Number),u=hs.filter(([f,g])=>i.has(e(h+f,d+g))).length;(n==="one"?u===1:u%2===1)&&a.push([h,d])}if(!a.length)break;for(const[c,h]of a)i.set(e(c,h),s+1),r.push([c,h,s+1]),o=Math.max(o,us(c,h))}return{cells:r.filter(([o,a])=>us(o,a)<=t),steps:s}}const Do=(n,t,e)=>[2*n+t+Po[e][0],3*t+Po[e][1]],Cr=([n,t])=>(n+1e3)*4e3+t+1e3,Hs=n=>n.reduce((t,[e,i],r)=>t+e*n[(r+1)%n.length][1]-n[(r+1)%n.length][0]*i,0)/2;function Iu([n,t],e){let i=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[o,a]=e[r],[l,c]=e[s];a>t!=c>t&&n<o+(t-a)/(c-a)*(l-o)&&(i=!i)}return i}function Uu(n){const t=new Set(n.map(([s,o])=>`${s},${o}`)),e=new Map,i=new Map;for(const[s,o]of n)hs.forEach(([a,l],c)=>{if(t.has(`${s+a},${o+l}`))return;const h=Do(s,o,c),d=Do(s,o,(c+1)%6);e.set(Cr(h),Cr(d)),i.set(Cr(h),h),i.set(Cr(d),d)});const r=[];for(;e.size;){const[s]=e.keys(),o=[];let a=s;do{o.push(i.get(a));const l=e.get(a);e.delete(a),a=l}while(a!==s);r.push(Fu(o))}return r}function Fu(n){return n.filter(([t,e],i)=>{const[r,s]=n[(i+n.length-1)%n.length],[o,a]=n[(i+1)%n.length];return(t-r)*(a-e)-(e-s)*(o-t)!==0})}const ei=new Map;function Qo({alpha:n,beta:t,gamma:e,grid:i,radius:r,rule:s="water",rays:o=6}){const a=[n,t,e,Lo(i),r,s,o].join(" ");if(ei.has(a))return ei.get(a);const l=Lu({alpha:n,beta:t,gamma:e,grid:i,rule:s}),{steps:c}=l,h=Math.min(30,180/o),d=o===6?l.cells:l.cells.filter(([x,S])=>{const X=Math.atan2(1.5*S,Gs*(x+S/2))*180/Math.PI;return Math.abs(X)<=h+1e-9||x===0&&S===0}),u=Uu(d),f=u.flat(),g=Math.max(...f.map(([x,S])=>Math.hypot(x*Gs/2,S/2))),_=r/g,m=o===6?1:o,p=x=>{const S=x*2*Math.PI/m;return([X,Y])=>{const[N,D]=[Y/2*_,-(X*Gs/2)*_];return[N*Math.cos(S)-D*Math.sin(S),N*Math.sin(S)+D*Math.cos(S)]}},b=u.filter(x=>Hs(x)>0),v=u.filter(x=>Hs(x)<0),M=b.map(Hs),E=[],R=[];for(let x=0;x<m;x++){const S=p(x),X=b.map(Y=>Object.assign(Y.map(S),{holes:[]}));for(const Y of v){let N=-1;b.forEach((D,F)=>{Iu(Y[0],D)&&(N<0||M[F]<M[N])&&(N=F)}),N>=0&&X[N].holes.push(Y.map(S))}E.push(...X);for(const[Y,N,D]of d)R.push({polygon:Po.map((F,V)=>S(Do(Y,N,V))),at:D})}const w=-Math.min(...f.map(x=>p(0)(x)[1])),U={outlines:E,cells:R,steps:c,top:w,reach:r};return ei.set(a,U),ei.size>20&&ei.delete(ei.keys().next().value),U}const Ri={reiterAlpha:[.5,2.5],reiterBeta:[.2,.95],reiterGamma:[0,100],reiterGrid:[Co,Uc]},Nu=4,Ou=6,ni=new Map,Da=[10,50],ta=n=>Math.min(Nu,Math.max(1,Math.round(n))),Nc=[[0,0],[1/3,0],[1/2,Math.sqrt(3)/6],[2/3,0],[1,0]];function Oc(n,t){const e=[];for(let i=0;i<n.length-1;i++){const[r,s]=n[i],o=n[i+1][0]-r,a=n[i+1][1]-s;for(const[l,c]of t.slice(0,-1))e.push([r+o*l+a*c,s+a*l-o*c])}return e.push(n[n.length-1]),e}function ku({depth:n,radius:t}){const e=s=>[t*Math.cos(s*Math.PI/180),t*Math.sin(s*Math.PI/180)],i=[];let r=[e(-90),e(30),e(150),e(-90)];i.push(r.slice(0,3));for(let s=0;s<ta(n);s++){for(let o=0;o<r.length-1;o++){const[a,l]=r[o],c=r[o+1][0]-a,h=r[o+1][1]-l,d=u=>[a+c*u,l+h*u];i.push([d(1/3),[a+c/2+h*Math.sqrt(3)/6,l+h/2-c*Math.sqrt(3)/6],d(2/3)])}r=Oc(r,Nc)}return i}const Bu=([n,t,e],[i,r,s])=>[[n,i,s],[t,r,i],[e,s,r]],zu=3,Gu=5e3;function Hu([n,t,e],i){const r=(s,o)=>[s[0]+(o[0]-s[0])*i,s[1]+(o[1]-s[1])*i];return[r(n,t),r(t,e),r(e,n)]}const Vu=n=>n.slice(1).reduce((t,[e,i],r)=>t+Math.hypot(e-n[r][0],i-n[r][1]),0);function Wu({depth:n,radius:t,tooth:e=null}){const i=ta(n),r=JSON.stringify([i,t,e]);if(!ni.has(r)){const s=h=>[t*Math.cos(h*Math.PI/180),t*Math.sin(h*Math.PI/180)];let o=[s(-90),s(30),s(150),s(-90)];for(let h=0;h<i;h++)o=Oc(o,e??Nc);if(e){const h=Math.max(...o.map(([d,u])=>Math.hypot(d,u)));o=o.map(([d,u])=>[d*t/h,u*t/h])}const a=(o.length-1)/3,l=a+Math.floor(a/2),c=[...o.slice(l),...o.slice(1,l+1)];ni.set(r,{points:c,top:Math.max(...c.map(([,h])=>-h)),reach:Math.max(...c.map(([h,d])=>Math.hypot(h,d))),corner:Math.hypot(...o[0]),arrival:Vu(c.slice(0,o.length-l))}),ni.size>12&&ni.delete(ni.keys().next().value)}return ni.get(r)}const xs=12,$u=6e3,Xu=15e4,ss=24,ur=200,ii=new Map;function kc(n){const t=new Map,e=[],i=String(n??"").split(/[\n;]/).map(r=>r.trim()).filter(Boolean);for(const r of i.slice(0,ss)){const s=r.match(/^(\S)\s*(?:=>|->|\u2192|=|:)\s*(.*)$/u),o=s?.[2].replace(/\s+/g,"");!s||o.length>ur?e.push(r.slice(0,40)):t.set(s[1],o)}return i.length>ss&&e.push(i[ss].slice(0,40)),{rules:t,errors:e}}const qu=n=>n.replace(/[^FG]/g,"").length;function Bc(n,t,e){let i=n.replace(/\s+/g,"").slice(0,ur);for(let r=0;r<e;r++){let s="";for(const o of i)if(s+=t.get(o)??o,s.length>Xu)return{text:i,depth:r,limited:!0};if(s===i)return{text:i,depth:e,limited:!1};if(qu(s)>$u)return{text:i,depth:r,limited:!0};i=s}return{text:i,depth:e,limited:!1}}function Yu(n,t,e){const i=t*Math.PI/180;let r=e*Math.PI/180,s=0,o=0;const a=[],l=[];let c=null;for(const h of n)h==="F"||h==="G"||h==="f"?(h==="f"?c=null:c||l.push(c={points:[[s,o]]}),s+=Math.cos(r),o+=Math.sin(r),c?.points.push([s,o])):h==="+"?r-=i:h==="-"?r+=i:h==="|"?r+=Math.PI:h==="["?(a.length<ur&&a.push([s,o,r]),c=null):h==="]"&&([s,o,r]=a.pop()??[s,o,r],c=null);return l}const ju=n=>n.slice(1).reduce((t,[e,i],r)=>t+Math.hypot(e-n[r][0],i-n[r][1]),0);function Ms({axiom:n,rules:t,angle:e,heading:i,depth:r,radius:s}){const o=JSON.stringify([n,t,e,i,r,s]);if(!ii.has(o)){const a=kc(t),l=Math.min(xs,Math.max(0,Math.round(r))),c=Bc(String(n??""),a.rules,l),h=Yu(c.text,e,i),d=h.flatMap(b=>b.points),u=h.reduce((b,v)=>b+v.points.length-1,0);let f=[],g=0,_=0,m=0,p=0;if(u){const b=d.map(([U])=>U),v=d.map(([,U])=>U),M=[(Math.min(...b)+Math.max(...b))/2,(Math.min(...v)+Math.max(...v))/2],E=Math.max(...d.map(([U,x])=>Math.hypot(U-M[0],x-M[1]))),R=s/E;for(const{points:U}of h){const x=U.map(([Y,N])=>[(Y-M[0])*R,(N-M[1])*R]),[S,X]=[x[0],x[x.length-1]];x.length>3&&Math.hypot(S[0]-X[0],S[1]-X[1])<1e-6*s&&x.push(x[1]),f.push({points:x,start:p}),p+=ju(x)}const w=f.flatMap(U=>U.points);g=Math.max(...w.map(([,U])=>-U)),_=w.filter(([,U])=>-U>g-1e-6*s).map(([U])=>U).sort((U,x)=>Math.abs(U)-Math.abs(x))[0],m=Math.max(...w.map(([U,x])=>Math.hypot(U,x)))}ii.set(o,{strokes:f,segments:u,length:p,top:g,topX:_,reach:m,depth:c.depth,limited:c.limited,errors:a.errors}),ii.size>24&&ii.delete(ii.keys().next().value)}return ii.get(o)}const Vn={wave:["y=f(x)","Math.sin(t*Math.PI*6)*blen*0.09"],arc:["y=f(x)","Math.sin(t*Math.PI)*blen*0.17"],hook:["y=f(x)","t**3*blen*0.35"],zigzag:["y=f(x)","Math.asin(Math.sin(t*22))*blen*0.07"],curl:["param","blen*(t - 0.2*Math.sin(t*2*Math.PI)), blen*0.2*(1 - Math.cos(t*2*Math.PI))"],leaf:["param","blen*Math.sin(t*Math.PI), blen*0.25*Math.sin(2*t*Math.PI)"]},je={koch:{axiom:"F--F--F",rules:"F=F+F--F+F",angle:60,heading:60,depth:3,thickness:2},dragon:{axiom:"FX",rules:`X=X+YF+
Y=-FX-Y`,angle:90,heading:0,depth:8,thickness:1.4},hilbert:{axiom:"A",rules:`A=+BF-AFA-FB+
B=-AF+BFB+FA-`,angle:90,heading:0,depth:4,thickness:1.6},sierpinski:{axiom:"F",rules:`F=G-F-G
G=F+G+F`,angle:60,heading:0,depth:5,thickness:1.4},gosper:{axiom:"F",rules:`F=F-G--G+F++FF+G-
G=+F-GG--G-F++F+G`,angle:60,heading:0,depth:3,thickness:1.4},antikoch:{axiom:"F--F--F",rules:"F=F-F++F-F",angle:60,heading:60,depth:3,thickness:2},cesaro:{axiom:"F--F--F",rules:"F=F+F--F+F",angle:85,heading:60,depth:3,thickness:1.6},penta:{axiom:"F-F-F-F-F",rules:"F=F-F++F+F-F-F",angle:72,heading:0,depth:3,thickness:1.4},plant:{axiom:"X",rules:`X=F+[[X]-X]-F[-FX]+X
F=FF`,angle:25,heading:-90,depth:4,thickness:1.6}},dr=({thickness:n,...t})=>t,ri=n=>({kochDepth:3,kochRings:1,kochScale:.6,kochTwist:0,kochSpokes:!1,kochFill:!1,kochFillShift:25,kochOutline:!0,kochFillDepth:0,kochFillKind:"triangles",kochInvert:!1,...n}),zc={threeRings:ri({kochRings:3,kochTwist:20,kochSpokes:!0}),twoRings:ri({kochRings:2,kochScale:.55,kochSpokes:!0}),triangles:ri({kochFill:!0,kochFillShift:25}),solid:ri({kochFill:!0,kochFillKind:"solid",kochOutline:!1}),holes:ri({kochDepth:4,kochFill:!0,kochFillShift:40,kochFillDepth:1,kochInvert:!0,kochOutline:!1}),frill:ri({kochDepth:4,kochFill:!0,kochFillShift:50,kochFillDepth:2,kochOutline:!1})},Gc={starry:{seed:3,stickiness:.6},lacy:{seed:6,stickiness:.2},bulbs:{seed:2,stickiness:.8}},Io={fern:{alpha:1,beta:.5,gamma:5e-4},star:{alpha:1,beta:.4,gamma:1e-4},ribs:{alpha:1,beta:.6,gamma:1e-4},lace:{alpha:1,beta:.7,gamma:1e-4},plate:{alpha:1,beta:.8,gamma:1e-4},frost:{alpha:2,beta:.5,gamma:5e-4}},ea={toothSpike:["y=f(x)","Math.max(0, 0.5 - Math.abs(x - 0.5))"],toothRound:["y=f(x)","Math.sin(x*Math.PI)*0.3"],toothWave:["y=f(x)","Math.sin(x*Math.PI*2)*0.15"],toothDent:["y=f(x)","-Math.max(0, 0.5 - Math.abs(x - 0.5))*0.6"],toothSaw:["y=f(x)","(x*3 % 1)*0.2"],toothCurl:["param","t - 0.15*Math.sin(t*2*Math.PI), 0.2*(1 - Math.cos(t*2*Math.PI))"]},Ku={"y=f(x)":ea.toothRound[1],param:"t, Math.sin(t*Math.PI)*0.3"},Hc=[["helpSlope","y=f(x)","x*0.4"],["helpBend","y=f(x)","x*x/blen*0.5"],["helpBump","y=f(x)","Math.sin(t*Math.PI)*blen*0.25"],["helpWaves","y=f(x)","Math.sin(t*Math.PI*4)*blen*0.12"],["helpScallops","y=f(x)","Math.abs(Math.sin(t*Math.PI*3))*blen*0.18"],["helpSShape","param","blen*t, blen*0.2*Math.sin(t*Math.PI*2)"],["helpRing","param","blen/2*(1 - Math.cos(t*2*Math.PI)), blen/3*Math.sin(t*2*Math.PI)"],["helpSpiral","param","blen*t*Math.cos(t*5), blen*t*0.6*Math.sin(t*5)"]];function ys([n,t,e],i){const[r,s]=i?Vn[i]:["line",""];return{angle:n,len:t,dist:e,thickness:1,mode:r,formula:s}}const xe=(n,t,e)=>({thickness:n,branches:t,formula:e}),Vc={classic:xe(2,[[35,.35,.25],[35,.35,.5],[35,.35,.75]]),tree:xe(2.4,[[55,.42,.25],[55,.3,.5],[55,.18,.75]]),star:xe(3,[[30,.5,.45]]),lace:xe(1.4,[[60,.22,.2],[60,.3,.38],[45,.34,.56],[35,.26,.72],[25,.18,.86]]),crystal:xe(2.8,[[75,.28,.35],[40,.4,.62]]),needles:xe(1.4,[[20,.45,.15],[20,.4,.4],[20,.3,.65]]),waves:xe(2,[[45,.4,.3],[45,.3,.6]],"wave"),leaves:xe(1.4,[[50,.45,.3],[40,.35,.65]],"leaf"),hooks:xe(2,[[55,.35,.3],[55,.3,.55],[45,.22,.8]],"hook"),dendrite:xe(1.6,[[55,.13,.22],[55,.19,.36],[55,.2,.5],[55,.17,.64],[55,.12,.78]]),plate:xe(3.2,[[60,.3,.55],[60,.22,.78],[30,.2,.3]]),sector:xe(2.2,[[90,.16,.38],[65,.3,.6],[35,.2,.86]]),feather:xe(1.4,[[40,.16,.2],[40,.22,.34],[40,.24,.48],[40,.2,.62],[40,.15,.76],[40,.1,.9]]),fan:xe(2.4,[[25,.3,.5],[50,.26,.68],[75,.2,.86]]),curls:xe(2,[[50,.3,.4],[50,.28,.7]],"curl")};function Wn(n="classic"){const t=Vc[n];return{method:"branches",seed:1,stickiness:1,kochDepth:3,kochTooth:{mode:"line",formula:""},kochRings:1,kochScale:.6,kochTwist:0,reiterAlpha:1,reiterBeta:.5,reiterGamma:5,reiterRule:"water",reiterGrid:36,kochFill:!1,kochFillShift:25,kochFillDepth:0,kochFillKind:"triangles",kochInvert:!1,kochOutline:!0,kochSpokes:!1,lsystem:dr(je.koch),length:50,height:3,thickness:t.thickness,stemThickness:1,stem:{len:1,mode:"line",formula:""},rotationStep:60,loopEnabled:!0,loopShape:"circle",loopRadius:4,loopOffset:3,color:"#ffffff",branches:t.branches.map(e=>ys(e,t.formula))}}const Ia=/\s*(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[A-Za-z_]\w*|\*\*|<=|>=|===?|!==?|&&|\|\||[-+*/%()<>?:,.!]|\S)/y,Vs=[{"||":(n,t)=>n||t},{"&&":(n,t)=>n&&t},{"==":(n,t)=>n===t,"===":(n,t)=>n===t,"!=":(n,t)=>n!==t,"!==":(n,t)=>n!==t},{"<":(n,t)=>n<t,">":(n,t)=>n>t,"<=":(n,t)=>n<=t,">=":(n,t)=>n>=t},{"+":(n,t)=>n+t,"-":(n,t)=>n-t},{"*":(n,t)=>n*t,"/":(n,t)=>n/t,"%":(n,t)=>n%t}],Ua={"-":n=>-n,"+":n=>+n,"!":n=>!n},Ws=(n,t)=>Object.prototype.hasOwnProperty.call(n,t);function Zu(n){const t=[];Ia.lastIndex=0;for(let e;e=Ia.exec(n);)t.push(e[1]);return t}function Ju(n,t){const e=Zu(n);let i=0;const r=()=>e[i],s=u=>{const f=e[i++];if(u&&f!==u)throw new SyntaxError(`expected "${u}"${f?` before "${f}"`:""}`);return f};function o(){const u=a(0);if(r()!=="?")return u;s();const f=o();s(":");const g=o();return _=>u(_)?f(_):g(_)}function a(u){if(u===Vs.length)return l();let f=a(u+1);for(;Ws(Vs[u],r()??"");){const g=Vs[u][s()],_=f,m=a(u+1);f=p=>g(_(p),m(p))}return f}function l(){if(Ws(Ua,r()??"")){const g=Ua[s()],_=l();return m=>g(_(m))}const u=c();if(r()!=="**")return u;s();const f=l();return g=>u(g)**f(g)}function c(){const u=s();if(u===void 0)throw new SyntaxError("the formula is not finished");if(/^\.?\d/.test(u)){const f=Number(u);return()=>f}if(u==="("){const f=o();return s(")"),f}if(u==="Math")return h();if(!/^[A-Za-z_]/.test(u))throw new SyntaxError(`unexpected "${u}"`);if(!t.includes(u))throw new ReferenceError(`${u} is not defined`);return f=>f[u]}function h(){s(".");const u=s();if(!u||!Ws(Math,u))throw new ReferenceError(`Math.${u} is not defined`);const f=Math[u];if(typeof f!="function")return()=>f;s("(");const g=[];for(;r()!==")";)g.push(o()),r()!==")"&&s(",");return s(")"),_=>f(...g.map(m=>m(_)))}const d=[];do{if(d.push(o()),r()===void 0)break;s(",")}while(r()!==void 0);return u=>d.map(f=>f(u))}const Uo={circle:{corners:null,reach:1},triangle:{corners:[-90,30,150],reach:2},triangleDown:{corners:[90,-150,-30],reach:2},diamond:{corners:[-90,0,90,180],reach:Math.SQRT2}},Wc=Object.keys(Uo),$c=n=>Uo[n]??Uo.circle;function Fo(n,t,e,i){const{corners:r,reach:s}=$c(n);return(r??Array.from({length:24},(a,l)=>l*15)).map(a=>{const l=a*Math.PI/180;return[t+i*s*Math.cos(l),e+i*s*Math.sin(l)]})}function Mr(n){const t=Math.max(n.stemThickness,1,...n.branches.map(h=>h.thickness)),e=n.loopRadius||4,i=Math.max(.5,e-n.thickness*t/2-.5),{corners:r,reach:s}=$c(n.loopShape),o=r?Math.max(...r.map(h=>Math.sin(h*Math.PI/180)))*s:1,a=(n.loopOffset??3)+(o-1)*e,l=o*(e+i)/2,c=n.length+Math.max(0,a-l);return{outerR:e,innerR:i,offset:a,drop:l,stemLength:c}}const na=24,ia=1.2,$n=n=>Math.max(ia,n),ra=(n,t)=>n.length*t.len,Fa={param:["t","L","blen"],"y=f(x)":["x","t","L","blen"]},si=new Map;function Qu(n,t){const e=`${n} ${t}`;return si.has(e)||(si.set(e,Ju(t,Fa[n]??Fa["y=f(x)"])),si.size>100&&si.delete(si.keys().next().value)),si.get(e)}function sa(n,t,e=na){const i=ra(n,t),r=Qu(t.mode,t.formula);return Array.from({length:e+1},(s,o)=>{const a=o/e;let l;if(t.mode==="param")l=r({t:a,L:n.length,blen:i});else{const c=r({x:a*i,t:a*i/i,L:n.length,blen:i});if(c.length!==1)throw new RangeError("one expression");l=[a*i,c[0]]}if(l.length!==2)throw new RangeError("two expressions");if(!l.every(Number.isFinite))throw new RangeError("not a number");return l})}const oa=n=>n.mode!=="line"&&!!n.formula?.trim();function Ss(n,t){if(oa(t))try{return sa(n,t)}catch{}return[[0,0],[ra(n,t),0]]}const td=n=>n.match(/variable: (\S+)/)?.[1]??n.split(" ")[0];function Xc(n,t){if(!oa(t))return null;try{return sa(n,t),null}catch(e){return e instanceof ReferenceError?{key:"errorVariable",detail:td(e.message)}:e.message==="one expression"?{key:"errorSingle"}:e.message==="two expressions"?{key:"errorPair"}:e.message==="not a number"?{key:"errorNumber"}:{key:"errorSyntax",detail:e.message}}}function yr(n){const t=Ss(n,{mode:"line",...n.stem,len:1}),[e,i]=t[0];return t.map(([r,s])=>[r-e,s-i])}const qc=([n,t],[e,i])=>Math.hypot(e-n,i-t),Yc=n=>n.slice(1).reduce((t,e,i)=>t+qc(n[i],e),0);function ed(n,t){const e=[n[0]];for(let i=1;i<n.length&&t>0;i++){const[r,s]=n[i-1],[o,a]=n[i],l=qc(n[i-1],n[i]),c=l>t?t/l:1;e.push([r+(o-r)*c,s+(a-s)*c]),t-=l}return e}function nd(n,t){const e=Kn(n);if(t>=1)return e;const i=Math.max(...e.map(r=>r.start+Yc(r.points)));return e.filter(r=>t*i>r.start).map(r=>({...r,points:ed(r.points,t*i-r.start)}))}function Ui(n,t){const e=n.slice(1).map(([l,c],h)=>Math.hypot(l-n[h][0],c-n[h][1]));let i=t*e.reduce((l,c)=>l+c,0),r=0;for(;r<e.length-1&&i>e[r];)i-=e[r++];for(;r>0&&!e[r];)i=e[--r];const[s,o]=n[r],a=Math.atan2(n[r+1][1]-o,n[r+1][0]-s);return{x:s+i*Math.cos(a),y:o+i*Math.sin(a),angle:a}}const Ke=(n,t,e)=>[t*Math.cos(n)-e*Math.sin(n),t*Math.sin(n)+e*Math.cos(n)],Sr=n=>n.method==="dla",fn=n=>n.method==="koch",Bi=n=>n.method==="lsystem",pn=n=>n.method==="reiter",Es=n=>Sr(n)||fn(n)||Bi(n)||pn(n),aa=n=>Qo({alpha:n.reiterAlpha,beta:n.reiterBeta,gamma:n.reiterGamma/cs,grid:n.reiterGrid,radius:n.length,rule:n.reiterRule,rays:wn(n)});function Er(n){if(pn(n))return aa(n).outlines;if(jc(n)){if(n.kochFillKind==="solid")return[Object.assign(Na(n),{holes:[]})];const t=rd(n);return n.kochInvert?[Object.assign(Na(n),{holes:t.map(e=>id(e))})]:t}return[]}const jc=n=>fn(n)&&n.kochFill&&(n.kochFillKind==="solid"||!la(n.kochTooth)),Na=n=>Ts(n).points.slice(0,-1).map(([t,e])=>[t,e]);function id(n,t=.96){const e=(n[0][0]+n[1][0]+n[2][0])/3,i=(n[0][1]+n[1][1]+n[2][1])/3;return n.map(([r,s])=>[e+(r-e)*t,i+(s-i)*t])}function rd(n){const t=Math.min(Da[1],Math.max(Da[0],n.kochFillShift??25))/100,e=n.kochOutline===!1?.4:$n(n.thickness)*1.5,i=Math.min(zu,Math.max(0,Math.round(n.kochFillDepth??0))),r=[],s=(o,a)=>{const l=Hu(o,t);if(!(r.length>=Gu||Math.hypot(l[1][0]-l[0][0],l[1][1]-l[0][1])<e)&&(r.push(l),a))for(const c of Bu(o,l))s(c,a-1)};for(const o of ku({depth:n.kochDepth,radius:n.length}))s(o,i);return r}const Kc=n=>pn(n)?aa(n).cells:[],Zc=n=>Ms({...n.lsystem,radius:n.length});function bs(n){const t=Zc(n);return t.segments?t:Ms({...je.koch,radius:n.length})}function sd(n){const{strokes:t,top:e,topX:i,length:r}=bs(n),s=$n(n.thickness),o=t.map(({points:a,start:l})=>({points:a,start:l,width:s}));if(n.loopEnabled){const{offset:a,drop:l}=Mr(n),c=e+a-l;c>e&&o.push({start:r,points:[[i,-e],[i,-c]],width:s})}return o}const Jc={length:1},od=1e3,Pr=5,ad=n=>Xc(Jc,{len:1,...n});function ld(n){const t=[n[0]];for(let e=1;e<n.length-1;e++){const[i,r]=t[t.length-1],[s,o]=n[e],[a,l]=n[e+1],c=(s-i)*(l-o)-(o-r)*(a-s),h=(s-i)*(a-s)+(o-r)*(l-o)>0;(Math.abs(c)>1e-9||!h)&&t.push(n[e])}return t.push(n[n.length-1]),t}function la(n,t=na){if(!n||!oa(n))return null;try{const e=sa(Jc,{len:1,...n},t).map(([i,r])=>[Math.min(Pr,Math.max(-Pr,i)),Math.min(Pr,Math.max(-Pr,r))]);return e[0]=[0,0],e[t]=[1,0],ld(e)}catch{return null}}function Qc(n,t){const e=Math.max(1,ta(n.kochDepth)-t),i=Math.min(na,Math.max(3,Math.floor(od**(1/e)))),r=Math.min(.9,Math.max(.3,n.kochScale??.6));return Wu({depth:e,radius:n.length*r**t,tooth:la(n.kochTooth,i)})}const Ts=n=>Qc(n,0);function cd(n){if(jc(n)&&n.kochOutline===!1)return[];const{points:t,top:e,corner:i,arrival:r}=Ts(n),s=$n(n.thickness),o=Math.min(Ou,Math.max(1,Math.round(n.kochRings??1))),a=[];for(let l=0;l<o;l++){const c=l*(n.kochTwist??0)*Math.PI/180,h=(l?Qc(n,l).points:t).map(([d,u])=>c?Ke(c,d,u):[d,u]);a.push({start:0,points:[...h,h[1]],width:s})}if(n.kochSpokes&&o>1)for(const l of[-90,-30,30]){const[c,h]=[i*Math.cos(l*Math.PI/180),i*Math.sin(l*Math.PI/180)];a.push({start:0,points:[[c,h],[-c,-h]],width:s})}if(n.loopEnabled){const{offset:l,drop:c}=Mr(n),h=e+l-c;h>i&&a.push({start:r,points:[[0,-i],[0,-h]],width:s})}return a}function ca(n){const t=$n(n.thickness),e=Math.max(t*1.4,n.length/20);return Cu({seed:n.seed,stickiness:n.stickiness,arms:wn(n),step:e,radius:Math.max(e,n.length-e)})}function hd(n){const{lines:t,step:e,top:i}=ca(n),r=$n(n.thickness),s=[],o=new Set;for(let a=0;a<wn(n);a++){const l=a*n.rotationStep*Math.PI/180-Math.PI/2;for(const{depth:c,points:h}of t){const d=h.map(([f,g])=>Ke(l,f,g)),u=d.flat().map(f=>f.toFixed(3)).join();o.has(u)||(o.add(u),s.push({start:c*e,points:d,width:r}))}}if(n.loopEnabled){const{offset:a,drop:l}=Mr(n),c=th(n)+a-l;c>i&&s.push({start:i,points:[[0,-i],[0,-c]],width:r})}return s}function th(n){if(fn(n))return Ts(n).top;if(Bi(n))return bs(n).top;if(pn(n))return aa(n).top;const{lines:t}=ca(n);let e=0;for(let i=0;i<wn(n);i++){const r=i*n.rotationStep*Math.PI/180-Math.PI/2;for(const{points:s}of t)for(const[o,a]of s)e=Math.max(e,-Ke(r,o,a)[1])}return e}function ud(n){return fn(n)?Math.max(n.length,Ts(n).reach):Bi(n)?Math.max(n.length,bs(n).reach):pn(n)?n.length:Sr(n)?Math.max(n.length,ca(n).reach):Math.max(n.length,...yr(n).map(([t,e])=>Math.hypot(t,e)))}function wn(n){const t=Math.round(360/n.rotationStep);return Number.isNaN(t)?1:Math.min(72,Math.max(1,t))}function Kn(n){if(pn(n))return[];if(fn(n))return cd(n);if(Bi(n))return sd(n);if(Sr(n))return hd(n);const t=n.rotationStep*Math.PI/180,e=[],i=yr(n);for(let r=0;r<wn(n);r++){const s=r*t-Math.PI/2;let o=i;if(r===0&&n.loopEnabled){const a=Mr(n).stemLength-n.length;if(a>0){const l=Ui(i,1),c=[l.x+a*Math.cos(l.angle),l.y+a*Math.sin(l.angle)];o=i.length>2?[...i,c]:[i[0],c]}}e.push({start:0,points:o.map(([a,l])=>Ke(s,a,l)),width:$n(n.thickness*n.stemThickness)});for(const a of n.branches){const l=Ui(i,a.dist),[c,h]=Ke(s,l.x,l.y),d=Ss(n,a),u=a.angle*Math.PI/180;for(const f of[-1,1]){const g=s+l.angle+f*u,_=d.map(([p,b])=>[c+p*Math.cos(g)+f*b*Math.sin(g),h+p*Math.sin(g)-f*b*Math.cos(g)]),m=$n(n.thickness*a.thickness);e.push({start:a.dist*Yc(i),points:_,width:m})}}}return e}function ws(n){if(!n.loopEnabled)return null;const{offset:t,outerR:e,innerR:i}=Mr(n);let r=0,s;if(Es(n))r=Bi(n)?bs(n).topX:0,s=-(th(n)+t);else{const o=Ui(yr(n),1);[r,s]=Ke(-Math.PI/2,o.x+t*Math.cos(o.angle),o.y+t*Math.sin(o.angle))}return{x:r,y:s,outerR:e,innerR:i,outer:Fo(n.loopShape,r,s,e),inner:Fo(n.loopShape,r,s,i)}}const eh=12,un={angle:[0,90],len:[.05,1],dist:[0,1],thickness:[.1,3]},nh=n=>Math.round(n*100)/100,nr=(n,[t,e])=>nh(Math.min(e,Math.max(t,n))),ih=72,dd=n=>360/Math.min(ih,Math.max(1,Math.round(n)));function fd(n){return n.branches.length>=eh||n.branches.push(ys([35,.25,.6])),n.branches.length-1}function pd(n,t){return n.branches.length<=1?t:(n.branches.splice(t,1),Math.max(0,t-1))}function md(n,t,e){const i=n.branches[t],r=n.branches[t+e];r&&([i.dist,r.dist]=[r.dist,i.dist])}const gd={param:Vn.leaf[1],"y=f(x)":Vn.wave[1]},_d={param:"blen*t, blen*0.17*Math.sin(t*Math.PI)","y=f(x)":Vn.arc[1]};function vd(n,t,e=gd){n.drafts??={},n.mode!=="line"&&(n.drafts[n.mode]=n.formula),t!=="line"&&(n.formula=n.drafts[t]??e[t]),n.mode=t,n.auto=!1}function xd(n){let t=0;for(const e of n)if("([{".includes(e))t++;else if(")]}".includes(e))t--;else if(e===","&&t===0)return!0;return!1}function Md(n,t){n.mode==="line"&&(n.auto=!0),n.formula=t,n.auto&&(n.mode=/\bt\b/.test(t)&&xd(t)?"param":"y=f(x)")}function yd(n,t){const[e,i]=Vn[t]??ea[t];Object.assign(n,{mode:e,formula:i,auto:!1})}function Oa(n,{thickness:t,branches:e}){return{...n,thickness:t,branches:e}}function Sd(n,t){const{mode:e,formula:i}=n.branches[t];for(const r of n.branches)Object.assign(r,{mode:e,formula:i,auto:!1})}function Ed(n,t,e){let i=0,r=1/0;for(let s=0;s<=200;s++){const o=Ui(n,s/200),[a,l]=Ke(-Math.PI/2,o.x,o.y),c=Math.hypot(a-t,l-e);c<r&&([i,r]=[s/200,c])}return i}function bd(n,t,e,i,r){const s=yr(n);if(e==="root"){t.dist=nr(Ed(s,i,r),un.dist);return}const o=Ui(s,t.dist),[a,l]=Ke(-Math.PI/2,o.x,o.y),[c,h]=Ke(-Math.PI/2,Math.cos(o.angle),Math.sin(o.angle)),d=(i-a)*c+(r-l)*h,u=Math.abs((i-a)*h-(r-l)*c);t.angle=Math.round(nr(Math.atan2(u,d)*180/Math.PI,un.angle)),t.len=nr(Math.hypot(u,d)/n.length,un.len)}function Td(n=Math.random){const t=(r,s)=>nh(r+n()*(s-r)),e=2+Math.floor(n()*3),i=Wn();return i.thickness=t(1.4,3),i.branches=Array.from({length:e},(r,s)=>ys([Math.round(t(25,70)),t(.15,.45),t((s+.5)/(e+1),(s+1)/(e+1))])),i}const wd=22;function Ad(n){let t=null;function e(){const{params:s,selected:o}=n,a=yr(s),l=s.branches.map((g,_)=>{const m=Ui(a,g.dist),[p,b]=Ke(-Math.PI/2,m.x,m.y);return{kind:"root",index:_,x:p,y:b,angle:m.angle-Math.PI/2}}),c=s.branches[o],h=l[o],d=h.angle+c.angle*Math.PI/180,u=ra(s,c);return[{kind:"tip",index:o,x:h.x+u*Math.cos(d),y:h.y+u*Math.sin(d)},...l]}const i=s=>[(s.clientX-be.x)/be.scale,(s.clientY-be.y)/be.scale];function r(s){if(Es(n.params))return;const[o,a]=i(s);return e().map(c=>({...c,distance:Math.hypot(c.x-o,c.y-a)*be.scale})).filter(c=>c.distance<=wd).sort((c,h)=>c.distance-h.distance)[0]}We.addEventListener("pointerdown",s=>{const o=r(s);o&&(s.preventDefault(),t=o,We.setPointerCapture(s.pointerId),n.selected=o.index,n.tab="branch",n.changed())}),We.addEventListener("pointermove",s=>{if(!t){We.style.cursor=r(s)?"grab":"";return}const o=n.params.branches[t.index];bd(n.params,o,t.kind,...i(s)),n.changed()});for(const s of["pointerup","pointercancel"])We.addEventListener(s,()=>t=null);return function(o){const a=e(),l=a[0],c=a[1+n.selected];o.save(),o.strokeStyle=Hn.loopColor,o.lineWidth=1.5/be.scale,o.setLineDash([6/be.scale,5/be.scale]),o.beginPath(),o.moveTo(c.x,c.y),o.lineTo(l.x,l.y),o.stroke();for(const h of a){const d=h.index===n.selected;o.fillStyle=h.kind==="tip"?Hn.loopColor:"#6fc3ff",o.beginPath(),o.arc(h.x,h.y,(d?8:6)/be.scale,0,Math.PI*2),o.fill()}o.restore()}}function rh([n,t],[e,i],r){const s=Math.hypot(e-n,i-t)||1,o=-(i-t)/s*(r/2),a=(e-n)/s*(r/2);return[[n+o,t+a],[e+o,i+a],[e-o,i-a],[n-o,t-a]]}function ha(n,t){const e=[];for(let i=1;i<n.length-1;i++){const[r,s]=n[i-1],[o,a]=n[i],[l,c]=n[i+1],h=Math.hypot(o-r,a-s),d=Math.hypot(l-o,c-a);if(!h||!d)continue;const u=((o-r)*(c-a)-(a-s)*(l-o))/(h*d);if(Math.abs(u)*t<.002)continue;const f=-Math.sign(u)*t/2;e.push([[o,a],[o-(a-s)/h*f,a+(o-r)/h*f],[o-(c-a)/d*f,a+(l-o)/d*f]])}return e}function As(n){const t=n.flatMap(i=>i.map(([r])=>r)),e=n.flatMap(i=>i.map(([,r])=>r));return[Math.min(...t),Math.min(...e),Math.max(...t),Math.max(...e)]}function Rd(n){const[t,e,i,r]=As(br(n));return[i-t,r-e]}function Cd(n,t=1.5){const e=[];for(const{start:i,points:r,width:s}of Kn(n)){let o=i;const a=[o];for(let l=1;l<r.length;l++){const[c,h]=r[l-1],[d,u]=r[l],f=Math.hypot(d-c,u-h),g=Math.max(1,Math.ceil(f/t-1e-6)),_=m=>[c+(d-c)*m/g,h+(u-h)*m/g];for(let m=1;m<=g;m++)e.push({at:o+f*m/g,polygon:rh(_(m-1),_(m),s)});o+=f,a.push(o)}for(const l of ha(r,s)){const[c,h]=l[0],d=r.findIndex(u=>u[0]===c&&u[1]===h);e.push({at:a[d],polygon:l})}}for(const{polygon:i,at:r}of Kc(n))e.push({at:r,polygon:i});return e.sort((i,r)=>i.at-r.at)}function br(n){const t=Kn(n).flatMap(({points:i,width:r})=>[...i.slice(1).map((s,o)=>rh(i[o],s,r)),...ha(i,r)]);t.push(...Er(n));const e=ws(n);if(e){const i=[...e.outer];i.hole=e.inner,t.push(i)}return t}const Pd=100;function Ld(n,t){const e=Ss({length:Pd},{len:1,mode:n,formula:t}),i=[-12,118,...e.map(([a])=>a-6),...e.map(([a])=>a+6)],r=[-62,62,...e.map(([,a])=>-a-6),...e.map(([,a])=>-a+6)],[s,o]=[Math.min(...i),Math.min(...r)];return`<svg viewBox="${s} ${o} ${Math.max(...i)-s} ${Math.max(...r)-o}" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
        <path d="M-6 0H112" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>
        <polyline points="${e.map(([a,l])=>`${a},${-l}`).join(" ")}" stroke-width="3"/>
        <circle cx="${e[0][0]}" cy="${-e[0][1]}" r="4" fill="currentColor" stroke="none"/>
    </svg>`}const Dd=()=>`<svg class="axes" viewBox="0 0 220 90" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <path d="M20 70H190M182 65l8 5-8 5M20 70V15M15 23l5-8 5 8"/>
    <path d="M20 70C60 20 110 80 160 35" stroke-width="3"/>
    <circle cx="20" cy="70" r="4" fill="currentColor" stroke="none"/>
    <text x="196" y="74" fill="currentColor" stroke="none">x</text>
    <text x="28" y="20" fill="currentColor" stroke="none">y</text>
</svg>`;function Id(){const n=Hc.map(([e,i,r],s)=>`<button type="button" data-try="${s}">
            ${Ld(i,r)}<b>${k(e)}</b><small>${i}</small><code>${r}</code></button>`),t=["x","t","L","blen"].map(e=>`<dt><code>${e}</code></dt><dd>${k(`var_${e}`)}</dd>`);return`<header><h2>${k("helpTitle")}</h2>
            <button type="button" data-close aria-label="${k("close")}">${re("close")}</button></header>
        <p>${k("helpIntro")}</p>
        ${Dd()}
        <ul><li><code>y=f(x)</code> ${k("helpFunction")}</li><li><code>param</code> ${k("helpParam")}</li></ul>
        <dl>${t.join("")}</dl>
        <p>${k("helpMath")} <code>Math.sin</code>, <code>Math.cos</code>, <code>Math.abs</code>, <code>Math.PI</code>, <code>**</code></p>
        <h3>${k("helpTry")}</h3>
        <div class="help-examples">${n.join("")}</div>`}function Ud(n){const t=document.createElement("dialog");t.className="formula-help",t.innerHTML=Id(),t.addEventListener("click",e=>{const i=e.target.closest("[data-try]");if(i){const[,r,s]=Hc[i.dataset.try];n(r,s)}(i||e.target===t||e.target.closest("[data-close]"))&&t.close()}),t.addEventListener("close",()=>t.remove()),document.body.append(t),t.showModal()}const Lr=n=>n.replace(/[&<>"]/g,t=>`&#${t.charCodeAt(0)};`);function Fd(n){const t=[];for(let i=1;k(`${n}Info${i}`)!==`${n}Info${i}`;i++)t.push(k(`${n}Info${i}`));const e=document.createElement("dialog");e.className="formula-help",e.innerHTML=`<header><h2>${Lr(k(`${n}InfoTitle`))}</h2>
            <button type="button" data-close aria-label="${k("close")}">${re("close")}</button></header>
        ${t.map(i=>`<p>${Lr(i)}</p>`).join("")}
        <p><a href="${Lr(k(`${n}WikiUrl`))}" target="_blank" rel="noopener noreferrer">${Lr(k(`${n}Wiki`))}</a></p>`,e.addEventListener("click",i=>{(i.target===e||i.target.closest("[data-close]"))&&e.close()}),e.addEventListener("close",()=>e.remove()),document.body.append(e),e.showModal()}const os=n=>n.replace(/[&<>"]/g,t=>`&#${t.charCodeAt(0)};`);function sh({title:n,prefix:t,tabs:e,wiki:i,wikiUrl:r,use:s}){const o=document.createElement("dialog");o.className="formula-help";const a=Object.keys(e);o.innerHTML=`<header><h2>${os(k(n))}</h2>
            <button type="button" data-close aria-label="${k("close")}">${re("close")}</button></header>
        <div class="info-tabs" role="tablist">${a.map((l,c)=>`<button type="button" role="tab" data-tab="${l}" aria-pressed="${c===0}">${k(`${t}Tab_${l}`)}</button>`).join("")}</div>
        ${a.map((l,c)=>`<section data-panel="${l}" ${c?"hidden":""}>${e[l]()}</section>`).join("")}
        <p><a href="${os(k(r))}" target="_blank" rel="noopener noreferrer">${os(k(i))}</a></p>`,o.addEventListener("click",l=>{const c=l.target.closest("[data-tab]");if(c){for(const d of o.querySelectorAll("[data-tab]"))d.setAttribute("aria-pressed",d===c);for(const d of o.querySelectorAll("[data-panel]"))d.hidden=d.dataset.panel!==c.dataset.tab;return}const h=l.target.closest("[data-use]");h&&s?.(h.dataset.use),(h||l.target===o||l.target.closest("[data-close]"))&&o.close()}),o.addEventListener("close",()=>o.remove()),document.body.append(o),o.showModal()}function Nn(n,{depth:t=0,width:e=3}={}){const{strokes:i}=Ms({heading:0,angle:60,...n,depth:t,radius:46}),r=i.map(({points:a})=>`<polyline points="${a.map(([l,c])=>`${l.toFixed(1)},${c.toFixed(1)}`).join(" ")}"/>`),[s,o]=i[0]?.points[0]??[0,0];return`<svg viewBox="-56 -56 112 112" fill="none" stroke="currentColor" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        ${r.join("")}<circle cx="${s.toFixed(1)}" cy="${o.toFixed(1)}" r="${e*1.3}" fill="currentColor" stroke="none"/></svg>`}function Nd(n,t){const{text:e}=Bc(n.axiom,kc(n.rules).rules,t);return e.length>64?`${e.slice(0,60)}...`:e}const No=(n,t,e)=>`<div class="lsi-steps">${t.map(i=>`<figure>${Nn(n,{depth:i,width:e})}<figcaption>${k("lDepth")} ${i}</figcaption></figure>`).join("")}</div>`;function Od(){const n=(i,r,s)=>`${i}<div><code>${r}</code> ${k(s)}</div>`,t=i=>Nn({axiom:i,rules:""}),e=[n(t("F"),"F  G","lsiDraw"),n(t("FfF"),"f","lsiMove"),n(t("F+F"),"+","lsiLeft"),n(t("F-F"),"-","lsiRight"),n(t("F[+F]F"),"[  ]","lsiBranch")];return`<p>${k("lsystemInfo1")}</p>
        <h3>${k("lsiCommands")}</h3>
        <div class="lsi-table">${e.join("")}</div>
        <p>${k("lsiTurnBack")} <code>|</code></p>
        <p>${k("lsiOther")}</p>
        <h3>${k("lsiAngleTitle")}</h3>
        <p>${k("lsiAngle")}</p>
        <div class="lsi-steps">
            <figure>${Nn({axiom:"F+F+F+F",rules:"",angle:90,heading:90})}<figcaption>F+F+F+F, 90</figcaption></figure>
            <figure>${Nn({axiom:"F++F++F",rules:"",angle:60,heading:60})}<figcaption>F++F++F, 60</figcaption></figure>
            <figure>${Nn({axiom:"F+F+F+F+F+F",rules:"",angle:60,heading:0})}<figcaption>F+F+F+F+F+F, 60</figcaption></figure>
        </div>
        <p>${k("lsystemInfo4")}</p>`}const oh=n=>`<button type="button" data-use="${n}">${k("lsiTry")}: ${k(`ls_${n}`)}</button>`;function kd(){const n=dr(je.koch);return`<p>${k("lsiKoch1")} <code>${n.axiom}</code></p>
        ${No({...n,rules:""},[0],3)}
        <h3>${k("lsiRuleTitle")}</h3>
        <p><code>F=F+F--F+F</code></p>
        <p>${k("lsiKoch2")}</p>
        <div class="lsi-steps">
            <figure>${Nn({axiom:"F",rules:"",angle:60,heading:0})}<figcaption>${k("lsiWas")}: F</figcaption></figure>
            <figure>${Nn({axiom:"F+F--F+F",rules:"",angle:60,heading:0})}<figcaption>${k("lsiBecame")}: F+F--F+F</figcaption></figure>
        </div>
        <h3>${k("lsiStepsTitle")}</h3>
        <p>${k("lsiKoch3")}</p>
        ${No(n,[0,1,2,3],2.4)}
        <p>${oh("koch")}</p>`}function Bd(){const n=dr(je.dragon),t=[0,1,2].map(e=>`<li>${k("lDepth")} ${e}: <code>${os(Nd(n,e))}</code></li>`);return`<p>${k("lsiDragon1")} <code>${n.axiom}</code></p>
        <p><code>X=X+YF+</code><br><code>Y=-FX-Y</code></p>
        <p>${k("lsiDragon2")}</p>
        <ul>${t.join("")}</ul>
        <h3>${k("lsiStepsTitle")}</h3>
        <p>${k("lsiDragon3")}</p>
        ${No(n,[1,2,3,4,6,10],2.2)}
        <p>${oh("dragon")}</p>`}const zd={basics:Od,koch:kd,dragon:Bd},Gd=n=>sh({title:"lsystemInfoTitle",prefix:"lsi",tabs:zd,wiki:"lsystemWiki",wikiUrl:"lsystemWikiUrl",use:n}),ds={alpha:1,beta:.5,gamma:5,grid:22,rule:"water"};function fs(n,t=1,e=""){const{cells:i,steps:r}=Qo({...ds,...n,gamma:(n.gamma??ds.gamma)/1e4,radius:46}),s=t*r;return`<figure><svg viewBox="-50 -50 100 100" fill="currentColor" stroke="currentColor" stroke-width="0.2" aria-hidden="true"><path d="${i.filter(({at:a})=>a<=s).map(({polygon:a})=>`M${a.map(([l,c])=>`${l.toFixed(1)} ${c.toFixed(1)}`).join("L")}Z`).join("")}"/></svg>
        <figcaption>${e}</figcaption></figure>`}const ps=n=>`<div class="lsi-steps">${n.join("")}</div>`;function Hd(){const n=t=>fs({},t,`${k("reiStep")} ${Math.round(t*Qo({...ds,gamma:ds.gamma/1e4,radius:46}).steps)}`);return`<p>${k("reiterInfo1")}</p>
        <h3>${k("reiStepsTitle")}</h3>
        ${ps([.15,.35,.65,1].map(n))}
        <p>${k("reiterInfo3")}</p>`}function Vd(){return`<p>${k("reiterInfo2")}</p>
        <h3>${k("reiterBeta")}</h3>
        <p>${k("reiBeta")}</p>
        ${ps([.4,.6,.8].map(n=>fs({beta:n,gamma:1},1,`${k("reiterBeta")}: ${n}`)))}
        <h3>${k("reiterGamma")}</h3>
        <p>${k("reiGamma")}</p>
        ${ps([1,5,50].map(n=>fs({gamma:n,beta:.45},1,`${k("reiterGamma")}: ${n}`)))}
        <p><button type="button" data-use="fern">${k("lsiTry")}: ${k("ri_fern")}</button></p>`}function Wd(){return`<p>${k("reiPackard1")}</p>
        ${ps(["one","odd"].map(n=>fs({rule:n},1,k(`rule_${n}`))))}
        <p>${k("reiPackard2")}</p>`}const $d={basics:Hd,numbers:Vd,packard:Wd},Xd=n=>sh({title:"reiterInfoTitle",prefix:"rei",tabs:$d,wiki:"reiterWiki",wikiUrl:"reiterWikiUrl",use:n}),qd={angle:[...un.angle,1],len:[...un.len,.01],dist:[...un.dist,.01],branchThickness:[...un.thickness,.1],diameter:[40,300,5],thickness:[ia,6,.1],height:[1,10,.5],stemThickness:[.1,3,.1],rayCount:[1,24,1],stickiness:[.05,1,.05],kochDepth:[1,4,1],kochRings:[1,6,1],kochScale:[.3,.9,.05],kochTwist:[-90,90,5],kochFillShift:[10,50,1],kochFillDepth:[0,3,1],reiterAlpha:[...Ri.reiterAlpha,.05],reiterBeta:[...Ri.reiterBeta,.01],reiterGamma:[...Ri.reiterGamma,1],reiterGrid:[...Ri.reiterGrid,1],lAngle:[1,180,1],lHeading:[-180,180,5],lDepth:[1,xs,1],loopRadius:[2,12,.5],loopOffset:[0,15,.5]},Yd={diameter:20,thickness:ia,height:.8,stemThickness:.1,rayCount:1,stickiness:.05,kochDepth:1,kochRings:1,kochScale:.3,kochTwist:-180,kochFillShift:10,kochFillDepth:0,loopRadius:1.5,loopOffset:0},Dr={lAngle:["angle",1,360],lHeading:["heading",-360,360],lDepth:["depth",1,xs]},$s={angle:"angle",len:"len",dist:"dist",branchThickness:"thickness"},pe=n=>`aria-pressed="${n}"`,jd=(n,t)=>`<button type="button" ${n}>${k(t)}</button>`;function Wt(n,t){const[e,i,r]=qd[n];return`<div class="field"><span>${k(n)}</span><div>
        <button type="button" data-step="${-r}" aria-label="${k(n)} -">${re("minus")}</button>
        <input type="range" data-field="${n}" min="${e}" max="${i}" step="${r}" value="${t}" aria-label="${k(n)}">
        <button type="button" data-step="${r}" aria-label="${k(n)} +">${re("plus")}</button>
        <input type="number" data-field="${n}" step="${r}" value="${t}" aria-label="${k(n)}">
    </div></div>`}const ah=n=>k("size").replace("{size}",Rd(n).map(Math.round).join(" × "));function zi(n,t,e,i=[]){const r=i.flatMap(a=>[a,...a.holes??[]]).map(a=>`M${a.map(([l,c])=>`${l.toFixed(1)} ${c.toFixed(1)}`).join("L")}Z`).join(""),s=n.map(a=>`<polyline points="${a.points.join(" ")}" stroke-width="${e??a.width}"/>`).join(""),o=r?`<path d="${r}" fill="currentColor" fill-rule="evenodd" stroke="none"/>`:"";return`<svg viewBox="${t}" fill="none" stroke="currentColor" stroke-linecap="round">${o}${s}</svg>`}function Kd(){return`<div class="cards">${Object.keys(Vc).map(t=>{const e=Kn({...Wn(t),loopEnabled:!1});return`<button type="button" data-preset="${t}">${zi(e,"-58 -58 116 116")}${k(t)}</button>`}).join("")}</div>
        <div class="pair">
            <button type="button" data-random>${re("dice")}${k("random")}</button>
            <button type="button" data-reset>${re("reset")}${k("reset")}</button></div>`}function ka(n,t){const e=fn(n)?ad(t):Xc(n,t);if(!e)return"";const i=t.mode==="param"?"t, L, blen, Math.*":"x, t, L, blen, Math.*";return k(e.key).replace("{detail}",e.detail).replace("{variables}",i)}const Zd=["wave","arc","hook","zigzag"];function lh(n,t,e){const r=e.map(s=>{const[o,a]=Vn[s],l={len:100/n.length,mode:o,formula:a},c=Ss(n,l),h=`${-100*.15} ${-100*.55} ${100*1.3} ${100*1.1}`;return`<button type="button" data-example="${s}">${zi([{points:c}],h,3)}${k(s)}</button>`});return`<div class="hint-row">
            <p class="hint">${k(t.mode==="param"?"hintParam":"hintFunction")}</p>
            <button type="button" data-help title="${k("helpTitle")}" aria-label="${k("helpTitle")}">${re("info")}</button>
        </div>
        <textarea data-formula spellcheck="false" autocapitalize="off" aria-label="${k("formula")}"></textarea>
        <p class="error" role="status"></p>
        <p class="hint">${k("examples")}</p>
        <div class="cards small">${r.join("")}</div>`}function ua(n,t="line"){const e=[["line",k(t)],["param","param"],["y=f(x)","y=f(x)"]].map(([i,r])=>`<button type="button" data-mode="${i}" ${pe(n.mode===i)}>${r}</button>`);return`<div class="field"><span>${k("mode")}</span><div class="choice">${e.join("")}</div></div>`}function Jd({params:n,selected:t}){const e=n.branches[t],i=n.branches.map((s,o)=>`<button type="button" data-branch="${o}" ${pe(o===t)}>${o+1}</button>`),r=(s,o,a)=>`<button type="button" ${s} title="${k(o)}" aria-label="${k(o)}">${re(a)}</button>`;return`<div class="chips">${i.join("")}
            ${r("data-add","addBranch","plus")}${r("data-remove","removeBranch","close")}
            ${r('data-move="-1"',"moveUp","up")}${r('data-move="1"',"moveDown","down")}</div>
        ${Wt("angle",e.angle)}${Wt("len",e.len)}${Wt("dist",e.dist)}
        ${Wt("branchThickness",e.thickness)}
        ${ua(e)}
        ${lh(n,e,Object.keys(Vn))}
        ${jd('data-all class="wide"',"applyAll")}`}function Qd({params:n}){const t=Object.entries(Gc).map(([e,i])=>{const r=Kn({...n,...i,loopEnabled:!1,length:50});return`<button type="button" data-crystal-example="${e}">${zi(r,"-58 -58 116 116",1.4)}${k(`cr_${e}`)}</button>`});return`<div class="hint-row">
            <p class="hint">${k("crystalHint")}</p>
            <button type="button" data-info="crystal" title="${k("crystalInfoTitle")}" aria-label="${k("crystalInfoTitle")}">${re("info")}</button>
        </div>
        <div class="cards">${t.join("")}</div>
        <div class="pair">
            <button type="button" data-crystal>${re("dice")}${k("newCrystal")}</button>
            <button type="button" data-reset>${re("reset")}${k("reset")}</button></div>
        ${Wt("stickiness",n.stickiness)}
        ${Wt("diameter",n.length*2)}${Wt("thickness",n.thickness)}`}function tf(n){const t=Object.entries(ea).map(([e,[i,r]])=>{const s=la({mode:i,formula:r},24).map(([o,a])=>[o,-a]);return`<button type="button" data-example="${e}">${zi([{points:s}],"-0.1 -0.6 1.2 1",.05)}${k(e)}</button>`});return`<h3>${k("tooth")}</h3>
        ${ua(n.kochTooth,"toothClassic")}
        <p class="hint">${k("toothHint")}</p>
        <textarea data-formula spellcheck="false" autocapitalize="off" aria-label="${k("tooth")}"></textarea>
        <p class="error" role="status"></p>
        <p class="hint">${k("examples")}</p>
        <div class="cards small">${t.join("")}</div>`}function ef({params:n}){const t=Object.entries(zc).map(([e,i])=>{const r={...n,...i,loopEnabled:!1,length:50};return`<button type="button" data-koch-example="${e}">${zi(Kn(r),"-58 -58 116 116",1.4,Er(r))}${k(`ko_${e}`)}</button>`});return`<p class="hint">${k("kochHint")}</p>
        <div class="cards">${t.join("")}</div>
        <div class="pair">
            <button type="button" data-reset>${re("reset")}${k("reset")}</button></div>
        ${Wt("kochDepth",n.kochDepth)}
        ${Wt("kochRings",n.kochRings)}${Wt("kochScale",n.kochScale)}${Wt("kochTwist",n.kochTwist)}
        <div class="field"><span>${k("kochSpokes")}</span><div class="choice">
            <button type="button" data-spokes="1" ${pe(n.kochSpokes)}>${k("loopOn")}</button>
            <button type="button" data-spokes="0" ${pe(!n.kochSpokes)}>${k("loopOff")}</button></div></div>
        <div class="field"><span>${k("kochFill")}</span><div class="choice">
            ${[["off",!n.kochFill],["solid",n.kochFill&&n.kochFillKind==="solid"],["triangles",n.kochFill&&n.kochFillKind!=="solid"]].map(([e,i])=>`<button type="button" data-fill="${e}" ${pe(i)}>${k(`fill_${e}`)}</button>`).join("")}</div></div>
        ${n.kochFill&&n.kochFillKind!=="solid"?`${Wt("kochFillShift",n.kochFillShift)}${Wt("kochFillDepth",n.kochFillDepth??0)}
        <div class="field"><span>${k("kochInvert")}</span><div class="choice">
            <button type="button" data-invert="1" ${pe(n.kochInvert)}>${k("loopOn")}</button>
            <button type="button" data-invert="0" ${pe(!n.kochInvert)}>${k("loopOff")}</button></div></div>
        <div class="field"><span>${k("kochOutline")}</span><div class="choice">
            <button type="button" data-outline="1" ${pe(n.kochOutline!==!1)}>${k("loopOn")}</button>
            <button type="button" data-outline="0" ${pe(n.kochOutline===!1)}>${k("loopOff")}</button></div></div>
        <p class="hint">${k("kochFillHint")}</p>`:n.kochFill?`<div class="field"><span>${k("kochOutline")}</span><div class="choice">
            <button type="button" data-outline="1" ${pe(n.kochOutline!==!1)}>${k("loopOn")}</button>
            <button type="button" data-outline="0" ${pe(n.kochOutline===!1)}>${k("loopOff")}</button></div></div>`:""}
        ${Wt("diameter",n.length*2)}${Wt("thickness",n.thickness)}
        ${tf(n)}`}function nf({params:n}){const t=n.reiterRule!=="water"?[]:Object.entries(Io).map(([e,i])=>{const s=Er({...n,method:"reiter",reiterAlpha:i.alpha,reiterBeta:i.beta,reiterGamma:i.gamma*cs,reiterGrid:24,length:50}).flatMap(o=>[o,...o.holes]).map(o=>`M${o.map(([a,l])=>`${a.toFixed(1)} ${l.toFixed(1)}`).join("L")}Z`).join("");return`<button type="button" data-reiter="${e}"><svg viewBox="-56 -56 112 112" fill="currentColor"><path fill-rule="evenodd" d="${s}"/></svg>${k(`ri_${e}`)}</button>`});return`<div class="hint-row">
            <p class="hint">${k("reiterHint")}</p>
            <button type="button" data-info="reiter" title="${k("reiterInfoTitle")}" aria-label="${k("reiterInfoTitle")}">${re("info")}</button>
        </div>
        <div class="cards">${t.join("")}</div>
        <div class="field"><span>${k("reiterRule")}</span><div class="choice">${["water","one","odd"].map(e=>`<button type="button" data-rule="${e}" ${pe(n.reiterRule===e)}>${k(`rule_${e}`)}</button>`).join("")}</div></div>
        ${n.reiterRule==="water"?`${Wt("reiterAlpha",n.reiterAlpha)}${Wt("reiterBeta",n.reiterBeta)}
        ${Wt("reiterGamma",n.reiterGamma)}`:`<p class="hint">${k(`ruleHint_${n.reiterRule}`)}</p>`}
        ${Wt("reiterGrid",n.reiterGrid)}${Wt("rayCount",wn(n))}
        ${Wt("diameter",n.length*2)}`}function ch(n){const t=Zc(n),e=[t.errors.length?k("lsErrorRule").replace("{detail}",t.errors[0]):""];t.segments||e.push(k("lsEmpty"));const i=t.segments&&t.limited?k("lsLimited").replace("{depth}",t.depth):"";return{error:e.filter(Boolean).join(" "),note:i}}function rf({params:n}){const t=Object.keys(je).map(r=>{const{strokes:s}=Ms({...je[r],radius:50});return`<button type="button" data-lsystem="${r}">${zi(s,"-56 -56 112 112",1.6)}${k(`ls_${r}`)}</button>`}),{error:e,note:i}=ch(n);return`<div class="hint-row">
            <p class="hint">${k("lsystemHint")}</p>
            <button type="button" data-info="lsystem" title="${k("lsystemInfoTitle")}" aria-label="${k("lsystemInfoTitle")}">${re("info")}</button>
        </div>
        <div class="cards">${t.join("")}</div>
        <div class="field"><div class="label-row"><span>${k("lsAxiom")}</span>
            <button type="button" data-info="lsystem" title="${k("lsystemInfoTitle")}" aria-label="${k("lsystemInfoTitle")}">${re("info")}</button></div>
            <input type="text" data-ls="axiom" class="wide-input" spellcheck="false" autocapitalize="off" maxlength="200" aria-label="${k("lsAxiom")}"></div>
        <div class="field"><div class="label-row"><span>${k("lsRules")}</span>
            <button type="button" data-info="lsystem" title="${k("lsystemInfoTitle")}" aria-label="${k("lsystemInfoTitle")}">${re("info")}</button></div>
            <textarea data-ls="rules" spellcheck="false" autocapitalize="off" aria-label="${k("lsRules")}"></textarea></div>
        <p class="error" role="status" data-ls-error>${e}</p>
        <p class="hint" role="status" data-ls-note>${i}</p>
        ${Wt("lAngle",n.lsystem.angle)}${Wt("lHeading",n.lsystem.heading)}${Wt("lDepth",n.lsystem.depth)}
        ${Wt("diameter",n.length*2)}${Wt("thickness",n.thickness)}`}function sf(n){const t=Wc.map(e=>{const i=Fo(e,0,0,5).join(" "),r=(n.loopShape??"circle")===e;return`<button type="button" data-loop-shape="${e}" ${pe(r)} title="${k(e)}" aria-label="${k(e)}">
            <svg viewBox="-11 -11 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="${i}"/></svg></button>`});return`<div class="field"><span>${k("loopShape")}</span><div class="choice shapes">${t.join("")}</div></div>`}function of({params:n}){const t=Es(n),e=t?"":`<h3>${k("stem")}</h3>
        ${ua(n.stem)}
        ${lh(n,n.stem,Zd)}`;return`<h3>${k("arm")}</h3>
        ${Wt("diameter",n.length*2)}${pn(n)?"":Wt("thickness",n.thickness)}
        ${t?"":Wt("stemThickness",n.stemThickness)}${t&&!Sr(n)&&!pn(n)?"":Wt("rayCount",wn(n))}
        <div class="field"><span>${k("color")}</span><div><input type="color" data-color value="${n.color}" aria-label="${k("color")}"></div></div>
        ${e}
        <h3>${k("loop")}</h3>
        <div class="choice">
            <button type="button" data-loop="1" ${pe(n.loopEnabled)}>${k("loopOn")}</button>
            <button type="button" data-loop="0" ${pe(!n.loopEnabled)}>${k("loopOff")}</button>
        </div>
        ${sf(n)}
        ${Wt("loopRadius",n.loopRadius)}${Wt("loopOffset",n.loopOffset)}
        <h3>${k("print")}</h3>
        ${Wt("height",n.height)}
        <p class="hint model-size">${ah(n)}</p>`}const Tr={shape:["shapes",Kd],branch:["branches",Jd],details:["details",of]},af={shape:["crystal",Qd],details:Tr.details},lf={shape:["kochTab",ef],details:Tr.details},cf={shape:["reiterTab",nf],details:Tr.details},hf={shape:["lsystem",rf],details:Tr.details},uf=n=>pn(n)?cf:Bi(n)?hf:fn(n)?lf:Sr(n)?af:Tr;function df(n){return`<div class="choice method">${[["branches","rays"],["dla","crystal"],["koch","koch"],["lsystem","lsystem"],["reiter","reiter"]].map(([e,i])=>`<button type="button" data-method="${e}" ${pe(n.method===e)}>${k(i)}</button>`).join("")}</div>`}function ff(n,t){let e=0;function i(){return fn(t.params)?t.params.kochTooth:t.tab==="details"?t.params.stem:t.params.branches[t.selected]}function r(){const h=c();e=n.querySelector(".panel-body")?.scrollTop??e;const u=uf(t.params);u[t.tab]||(t.tab="shape");const f=Object.entries(u).map(([_,[m]])=>`<button type="button" role="tab" data-tab="${_}" ${pe(t.tab===_)}>${k(m)}</button>`);n.classList.toggle("collapsed",t.collapsed),n.dataset.tab=t.tab,n.innerHTML=`${df(t.params)}<div class="tabs">${f.join("")}
                <button type="button" class="collapse" data-collapse aria-label="${k("controls")}" aria-expanded="${!t.collapsed}">${re(t.collapsed?"chevronUp":"chevronDown")}</button></div>
            <div class="panel-body">${u[t.tab][1](t)}</div>`;for(const _ of n.querySelectorAll("[data-ls]"))_.value=t.params.lsystem[_.dataset.ls];const g=n.querySelector("[data-formula]");g&&(g.value=i().formula,n.querySelector(".error").textContent=ka(t.params,i())),n.querySelector(".panel-body").scrollTop=e,h&&n.querySelector(h)?.focus({preventScroll:!0})}function s(h,d){const u=$s[h];if(u){const g=t.params.branches[t.selected];return g[u]=nr(d,un[u])}if(Dr[h]){const[g,_,m]=Dr[h],p=Math.min(m,Math.max(_,g==="depth"?Math.round(d):d));return t.params.lsystem[g]=p}let f=Math.max(Yd[h]??0,d);return Ri[h]&&(f=nr(d,Ri[h]),(h==="reiterGrid"||h==="reiterGamma")&&(f=Math.round(f))),h==="stickiness"&&(f=Math.min(1,f)),h==="kochDepth"&&(f=Math.min(4,Math.round(f))),h==="kochRings"&&(f=Math.min(6,Math.round(f))),h==="kochScale"&&(f=Math.min(.9,f)),h==="kochTwist"&&(f=Math.min(180,f)),h==="kochFillDepth"&&(f=Math.min(3,Math.round(f))),h==="kochFillShift"&&(f=Math.min(50,Math.round(f))),h==="rayCount"?(f=Math.min(ih,Math.round(f)),t.params.rotationStep=dd(f),f):(h==="diameter"?t.params.length=f/2:t.params[h]=f,f)}function o(){const h=n.querySelector("[data-ls-error]");if(!h)return;const{error:d,note:u}=ch(t.params);h.textContent=d,n.querySelector("[data-ls-note]").textContent=u}function a(h){return Dr[h]?t.params.lsystem[Dr[h][0]]:$s[h]?t.params.branches[t.selected][$s[h]]:h==="rayCount"?wn(t.params):h==="diameter"?t.params.length*2:t.params[h]}function l(){const h=n.querySelector(".model-size");h&&(h.textContent=ah(t.params))}n.addEventListener("change",h=>{const d=h.target;if(!d.dataset.field)return;const u=d.dataset.field,f=d.value===""?a(u):s(u,Number(d.value));for(const g of d.parentElement.querySelectorAll("[data-field]"))g.value=f;l(),o()});function c(){const h=document.activeElement;if(!n.contains(h)||h.tagName!=="BUTTON")return null;const d=[...h.attributes].filter(u=>u.name.startsWith("data-"));return d.length?"button"+d.map(u=>`[${u.name}="${CSS.escape(u.value)}"]`).join(""):null}return n.addEventListener("input",h=>{const d=h.target,u=i();if(d.matches("[data-ls]"))t.params.lsystem[d.dataset.ls]=d.value,o();else if(d.matches("[data-formula]")){Md(u,d.value);for(const f of n.querySelectorAll("[data-mode]"))f.setAttribute("aria-pressed",f.dataset.mode===u.mode);n.querySelector(".error").textContent=ka(t.params,u)}else if(d.matches("[data-color]"))t.params.color=d.value;else if(d.dataset.field&&d.value!==""){s(d.dataset.field,Number(d.value));for(const f of d.parentElement.querySelectorAll("[data-field]"))f!==d&&(f.value=d.value);l(),o()}}),n.addEventListener("click",h=>{const d=h.target.closest("button");if(!d)return;const u=d.dataset,{params:f,selected:g}=t;if(u.info==="lsystem"){Gd(_=>{f.lsystem=dr(je[_]),f.thickness=je[_].thickness,r()});return}if(u.info==="reiter"){Xd(_=>{const m=Io[_];Object.assign(f,{reiterRule:"water",reiterAlpha:m.alpha,reiterBeta:m.beta,reiterGamma:m.gamma*cs}),r()});return}if(u.info){Fd(u.info);return}if("help"in u){const _=i();Ud((m,p)=>{Object.assign(_,{mode:m,formula:p,auto:!1}),r()});return}if(u.step){const _=d.parentElement.querySelector('input[type="number"]');_.value=Math.round((Number(_.value)+Number(u.step))*100)/100,_.dispatchEvent(new Event("change",{bubbles:!0}));return}if("collapse"in u)t.collapsed=!t.collapsed;else if(u.tab)t.tab=u.tab,t.collapsed=!1,e=0,n.querySelector(".panel-body").scrollTop=0;else if(u.preset)t.replace(Oa(f,Wn(u.preset)));else if("random"in u)t.replace(Oa(f,Td()));else if("reset"in u)t.replace({...Wn(),method:f.method});else if(u.method)f.method=u.method;else if(u.kochExample)Object.assign(f,zc[u.kochExample]);else if(u.crystalExample)Object.assign(f,Gc[u.crystalExample]);else if("crystal"in u)f.seed=1+Math.floor(Math.random()*1e9);else if(u.branch)t.selected=Number(u.branch);else if("add"in u)t.selected=fd(f);else if("remove"in u)t.selected=pd(f,g);else if(u.move)md(f,g,Number(u.move));else if(u.mode)vd(i(),u.mode,fn(f)?Ku:t.tab==="details"?_d:void 0);else if(u.example)yd(i(),u.example);else if("all"in u)Sd(f,g);else if(u.lsystem)f.lsystem=dr(je[u.lsystem]),f.thickness=je[u.lsystem].thickness;else if(u.rule)f.reiterRule=u.rule;else if(u.reiter){const _=Io[u.reiter];Object.assign(f,{reiterRule:"water",reiterAlpha:_.alpha,reiterBeta:_.beta,reiterGamma:_.gamma*cs})}else u.fill?(f.kochFill=u.fill!=="off",f.kochFill&&(f.kochFillKind=u.fill)):u.invert?f.kochInvert=u.invert==="1":u.outline?f.kochOutline=u.outline==="1":u.spokes?f.kochSpokes=u.spokes==="1":u.loop?f.loopEnabled=u.loop==="1":u.loopShape&&(f.loopShape=u.loopShape);r()}),document.addEventListener("languagechange",r),r(),r}const Gi=n=>n.holes??(n.hole?[n.hole]:[]),ln={name:"Snowflake",params:Wn(),draw(n,t=this.params,e=1){n.strokeStyle=t.color,n.lineCap="round",n.lineJoin="round";for(const{points:r,width:s}of nd(t,e)){n.lineWidth=s,n.beginPath(),n.moveTo(...r[0]);for(const o of r.slice(1))n.lineTo(...o);n.stroke()}if(n.fillStyle=t.color,e>=1)for(const r of Er(t)){n.beginPath();for(const s of[r,...Gi(r)]){n.moveTo(...s[0]);for(const o of s.slice(1))n.lineTo(...o);n.closePath()}n.fill("evenodd")}else{const r=Kc(t),s=e*Math.max(0,...r.map(o=>o.at));n.strokeStyle=t.color,n.lineWidth=.15;for(const{polygon:o,at:a}of r)if(!(a>s)){n.beginPath(),n.moveTo(...o[0]);for(const l of o.slice(1))n.lineTo(...l);n.closePath(),n.fill(),n.stroke()}}const i=e>=1&&ws(t);i&&pf(n,i)}};function Ba(n,t){n.beginPath(),n.moveTo(...t[0]);for(const e of t.slice(1))n.lineTo(...e);n.closePath(),n.fill()}function pf(n,{x:t,outer:e,inner:i}){const r=Math.min(...e.map(([,s])=>s));n.save(),n.fillStyle=Hn.loopColor,Ba(n,e),n.globalCompositeOperation="destination-out",Ba(n,i),n.restore(),n.save(),n.strokeStyle=Hn.loopColor,n.lineWidth=1.2/(n.getTransform().a||1),n.globalAlpha=.6,n.beginPath(),n.moveTo(t,r),n.lineTo(t,-4e3),n.stroke(),n.restore()}function mf([n,t],[e,i],r){const s=Math.hypot(e-n,i-t)||1e-4,o=Math.atan2(i-t,e-n)*180/Math.PI;return`translate([${((n+e)/2).toFixed(3)}, ${((t+i)/2).toFixed(3)}, 0]) rotate(${o.toFixed(6)}) square([${s.toFixed(6)}, ${r.toFixed(6)}], center=true);`}const $i=n=>`polygon([${n.map(([t,e])=>`[${t.toFixed(4)}, ${e.toFixed(4)}]`).join(", ")}]);`;function hh(n){const t=Kn(n).flatMap(({points:r,width:s})=>[...r.slice(1).map((o,a)=>mf(r[a],o,s)),...ha(r,s).map($i)]);for(const r of Er(n)){const s=Gi(r);t.push(s.length?`difference() { ${[r,...s].map($i).join(" ")} }`:$i(r))}const e=ws(n);return e&&t.push(n.loopShape==="circle"||!n.loopShape?`translate([${e.x.toFixed(3)}, ${e.y.toFixed(3)}, 0]) difference() { circle(r = ${e.outerR.toFixed(3)}); circle(r = ${e.innerR.toFixed(3)}); }`:`difference() { ${$i(e.outer)} ${$i(e.inner)} }`),`// Generated by snowflake-3d-gen
module snowflake2d() {
  union() {
${t.map(r=>`    ${r}`).join(`
`)}
  }
}

$fn = 64;
linear_extrude(height = ${n.height}) snowflake2d();
`}const da="156",oi={ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gf=0,za=1,_f=2,uh=1,dh=2,an=3,Tn=0,Ee=1,cn=2,Sn=0,Di=1,Ga=2,Ha=3,Va=4,vf=5,wi=100,xf=101,Mf=102,Wa=103,$a=104,yf=200,Sf=201,Ef=202,bf=203,fh=204,ph=205,Tf=206,wf=207,Af=208,Rf=209,Cf=210,Pf=0,Lf=1,Df=2,Oo=3,If=4,Uf=5,Ff=6,Nf=7,mh=0,Of=1,kf=2,En=0,Bf=1,zf=2,Gf=3,gh=4,Hf=5,_h=300,Fi=301,Ni=302,ko=303,Bo=304,Rs=306,zo=1e3,$e=1001,Go=1002,Se=1003,Xa=1004,Xs=1005,Ue=1006,Vf=1007,fr=1008,bn=1009,Wf=1010,$f=1011,fa=1012,vh=1013,Mn=1014,yn=1015,pr=1016,xh=1017,Mh=1018,kn=1020,Xf=1021,Xe=1023,qf=1024,Yf=1025,Bn=1026,Oi=1027,jf=1028,yh=1029,Kf=1030,Sh=1031,Eh=1033,qs=33776,Ys=33777,js=33778,Ks=33779,qa=35840,Ya=35841,ja=35842,Ka=35843,Zf=36196,Za=37492,Ja=37496,Qa=37808,tl=37809,el=37810,nl=37811,il=37812,rl=37813,sl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,Zs=36492,fl=36494,pl=36495,Jf=36283,ml=36284,gl=36285,_l=36286,bh=3e3,zn=3001,Qf=3200,tp=3201,Th=0,ep=1,Gn="",Jt="srgb",Ze="srgb-linear",Cs="display-p3",Js=7680,np=519,ip=512,rp=513,sp=514,op=515,ap=516,lp=517,cp=518,hp=519,vl=35044,xl="300 es",Ho=1035,dn=2e3,ms=2001;class Zn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ml=1234567;const ir=Math.PI/180,mr=180/Math.PI;function Jn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(me[n&255]+me[n>>8&255]+me[n>>16&255]+me[n>>24&255]+"-"+me[t&255]+me[t>>8&255]+"-"+me[t>>16&15|64]+me[t>>24&255]+"-"+me[e&63|128]+me[e>>8&255]+"-"+me[e>>16&255]+me[e>>24&255]+me[i&255]+me[i>>8&255]+me[i>>16&255]+me[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function pa(n,t){return(n%t+t)%t}function up(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function dp(n,t,e){return n!==t?(e-n)/(t-n):0}function rr(n,t,e){return(1-e)*n+e*t}function fp(n,t,e,i){return rr(n,t,1-Math.exp(-e*i))}function pp(n,t=1){return t-Math.abs(pa(n,t*2)-t)}function mp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function gp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _p(n,t){return n+Math.floor(Math.random()*(t-n+1))}function vp(n,t){return n+Math.random()*(t-n)}function xp(n){return n*(.5-Math.random())}function Mp(n){n!==void 0&&(Ml=n);let t=Ml+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yp(n){return n*ir}function Sp(n){return n*mr}function Vo(n){return(n&n-1)===0&&n!==0}function Ep(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gs(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bp(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),d=s((t-i)/2),u=o((t-i)/2),f=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ai(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Wo={DEG2RAD:ir,RAD2DEG:mr,generateUUID:Jn,clamp:de,euclideanModulo:pa,mapLinear:up,inverseLerp:dp,lerp:rr,damp:fp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:_p,randFloat:vp,randFloatSpread:xp,seededRandom:Mp,degToRad:yp,radToDeg:Sp,isPowerOfTwo:Vo,ceilPowerOfTwo:Ep,floorPowerOfTwo:gs,setQuaternionFromProperEuler:bp,normalize:Me,denormalize:Ai};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,i,r,s,o,a,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=r[0],m=r[3],p=r[6],b=r[1],v=r[4],M=r[7],E=r[2],R=r[5],w=r[8];return s[0]=o*_+a*b+l*E,s[3]=o*m+a*v+l*R,s[6]=o*p+a*M+l*w,s[1]=c*_+h*b+d*E,s[4]=c*m+h*v+d*R,s[7]=c*p+h*M+d*w,s[2]=u*_+f*b+g*E,s[5]=u*m+f*v+g*R,s[8]=u*p+f*M+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=e*d+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(r*c-h*i)*_,t[2]=(a*i-r*o)*_,t[3]=u*_,t[4]=(h*e-r*l)*_,t[5]=(r*s-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qs.makeScale(t,e)),this}rotate(t){return this.premultiply(Qs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qs=new Ot;function wh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tp(){const n=_s("canvas");return n.style.display="block",n}const yl={};function sr(n){n in yl||(yl[n]=!0,console.warn(n))}function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function to(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const wp=new Ot().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),Ap=new Ot().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]);function Rp(n){return n.convertSRGBToLinear().applyMatrix3(Ap)}function Cp(n){return n.applyMatrix3(wp).convertLinearToSRGB()}const Pp={[Ze]:n=>n,[Jt]:n=>n.convertSRGBToLinear(),[Cs]:Rp},Lp={[Ze]:n=>n,[Jt]:n=>n.convertLinearToSRGB(),[Cs]:Cp},ke={enabled:!0,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(n){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!n},get workingColorSpace(){return Ze},set workingColorSpace(n){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=Pp[t],r=Lp[e];if(i===void 0||r===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)}};let li;class Ah{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{li===void 0&&(li=_s("canvas")),li.width=t.width,li.height=t.height;const i=li.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_s("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ii(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Dp=0;class Rh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Jn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(eo(r[o].image)):s.push(eo(r[o]))}else s=eo(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function eo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ah.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ip=0;class Te extends Zn{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,i=$e,r=$e,s=Ue,o=fr,a=Xe,l=bn,c=Te.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Jn(),this.name="",this.source=new Rh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===zn?Jt:Gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zo:t.x=t.x-Math.floor(t.x);break;case $e:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zo:t.y=t.y-Math.floor(t.y);break;case $e:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Jt?zn:bh}set encoding(t){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===zn?Jt:Gn}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=_h;Te.DEFAULT_ANISOTROPY=1;class Qt{constructor(t=0,e=0,i=0,r=1){Qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,M=(f+1)/2,E=(p+1)/2,R=(h+u)/4,w=(d+_)/4,U=(g+m)/4;return v>M&&v>E?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=R/i,s=w/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=R/r,s=U/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=w/s,r=U/s),this.set(i,r,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Up extends Zn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);const r={width:t,height:e,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===zn?Jt:Gn),this.texture=new Te(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.internalFormat=i.internalFormat!==void 0?i.internalFormat:null,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ue,this.depthBuffer=i.depthBuffer!==void 0?i.depthBuffer:!0,this.stencilBuffer=i.stencilBuffer!==void 0?i.stencilBuffer:!1,this.depthTexture=i.depthTexture!==void 0?i.depthTexture:null,this.samples=i.samples!==void 0?i.samples:0}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Rh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends Up{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ch extends Te{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Se,this.minFilter=Se,this.wrapR=$e,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fp extends Te{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Se,this.minFilter=Se,this.wrapR=$e,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3];const u=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*_,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const E=Math.sqrt(v),R=Math.atan2(E,p*b);m=Math.sin(m*R)/E,a=Math.sin(a*R)/E}const M=a*b;if(l=l*m+u*M,c=c*m+f*M,h=h*m+g*M,d=d*m+_*M,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),d=a(s/2),u=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(e*Math.cos(r),i*Math.sin(s),i*Math.cos(s),e*Math.sin(r))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=l*e+o*r-a*i,h=l*i+a*e-s*r,d=l*r+s*i-o*e,u=-s*e-o*i-a*r;return this.x=c*l+u*-s+h*-a-d*-o,this.y=h*l+u*-o+d*-s-c*-a,this.z=d*l+u*-a+c*-o-h*-s,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new L,Sl=new qn;class wr{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){if(t.updateWorldMatrix(!1,!1),t.boundingBox!==void 0)t.boundingBox===null&&t.computeBoundingBox(),ci.copy(t.boundingBox),ci.applyMatrix4(t.matrixWorld),this.union(ci);else{const r=t.geometry;if(r!==void 0)if(e&&r.attributes!==void 0&&r.attributes.position!==void 0){const s=r.attributes.position;for(let o=0,a=s.count;o<a;o++)en.fromBufferAttribute(s,o).applyMatrix4(t.matrixWorld),this.expandByPoint(en)}else r.boundingBox===null&&r.computeBoundingBox(),ci.copy(r.boundingBox),ci.applyMatrix4(t.matrixWorld),this.union(ci)}const i=t.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),Ir.subVectors(this.max,Xi),hi.subVectors(t.a,Xi),ui.subVectors(t.b,Xi),di.subVectors(t.c,Xi),mn.subVectors(ui,hi),gn.subVectors(di,ui),Cn.subVectors(hi,di);let e=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-Cn.z,Cn.y,mn.z,0,-mn.x,gn.z,0,-gn.x,Cn.z,0,-Cn.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-Cn.y,Cn.x,0];return!io(e,hi,ui,di,Ir)||(e=[1,0,0,0,1,0,0,0,1],!io(e,hi,ui,di,Ir))?!1:(Ur.crossVectors(mn,gn),e=[Ur.x,Ur.y,Ur.z],io(e,hi,ui,di,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const tn=[new L,new L,new L,new L,new L,new L,new L,new L],en=new L,ci=new wr,hi=new L,ui=new L,di=new L,mn=new L,gn=new L,Cn=new L,Xi=new L,Ir=new L,Ur=new L,Pn=new L;function io(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Pn.fromArray(n,s);const a=r.x*Math.abs(Pn.x)+r.y*Math.abs(Pn.y)+r.z*Math.abs(Pn.z),l=t.dot(Pn),c=e.dot(Pn),h=i.dot(Pn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Np=new wr,qi=new L,ro=new L;class Ps{constructor(t=new L,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Np.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(qi,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(ro)),this.expandByPoint(qi.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const nn=new L,so=new L,Fr=new L,_n=new L,oo=new L,Nr=new L,ao=new L;class ma{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nn.copy(this.origin).addScaledVector(this.direction,e),nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){so.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),_n.copy(this.origin).sub(so);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=_n.dot(this.direction),l=-_n.dot(Fr),c=_n.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(so).addScaledVector(Fr,u),f}intersectSphere(t,e){nn.subVectors(t.center,this.origin);const i=nn.dot(this.direction),r=nn.dot(nn)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,nn)!==null}intersectTriangle(t,e,i,r,s){oo.subVectors(e,t),Nr.subVectors(i,t),ao.crossVectors(oo,Nr);let o=this.direction.dot(ao),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_n.subVectors(this.origin,t);const l=a*this.direction.dot(Nr.crossVectors(_n,Nr));if(l<0)return null;const c=a*this.direction.dot(oo.cross(_n));if(c<0||l+c>o)return null;const h=-a*_n.dot(ao);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,i,r,s,o,a,l,c,h,d,u,f,g,_,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,d,u,f,g,_,m)}set(t,e,i,r,s,o,a,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/fi.setFromMatrixColumn(t,0).length(),s=1/fi.setFromMatrixColumn(t,1).length(),o=1/fi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,kp)}lookAt(t,e,i){const r=this.elements;return Re.subVectors(t,e),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),vn.crossVectors(i,Re),vn.lengthSq()===0&&(Math.abs(i.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),vn.crossVectors(i,Re)),vn.normalize(),Or.crossVectors(Re,vn),r[0]=vn.x,r[4]=Or.x,r[8]=Re.x,r[1]=vn.y,r[5]=Or.y,r[9]=Re.y,r[2]=vn.z,r[6]=Or.z,r[10]=Re.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],v=i[7],M=i[11],E=i[15],R=r[0],w=r[4],U=r[8],x=r[12],S=r[1],X=r[5],Y=r[9],N=r[13],D=r[2],F=r[6],V=r[10],W=r[14],Z=r[3],nt=r[7],J=r[11],O=r[15];return s[0]=o*R+a*S+l*D+c*Z,s[4]=o*w+a*X+l*F+c*nt,s[8]=o*U+a*Y+l*V+c*J,s[12]=o*x+a*N+l*W+c*O,s[1]=h*R+d*S+u*D+f*Z,s[5]=h*w+d*X+u*F+f*nt,s[9]=h*U+d*Y+u*V+f*J,s[13]=h*x+d*N+u*W+f*O,s[2]=g*R+_*S+m*D+p*Z,s[6]=g*w+_*X+m*F+p*nt,s[10]=g*U+_*Y+m*V+p*J,s[14]=g*x+_*N+m*W+p*O,s[3]=b*R+v*S+M*D+E*Z,s[7]=b*w+v*X+M*F+E*nt,s[11]=b*U+v*Y+M*V+E*J,s[15]=b*x+v*N+M*W+E*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*d-r*c*d-s*a*u+i*c*u+r*a*f-i*l*f)+_*(+e*l*f-e*c*u+s*o*u-r*o*f+r*c*h-s*l*h)+m*(+e*c*d-e*a*f-s*o*d+i*o*f+s*a*h-i*c*h)+p*(-r*a*h-e*l*d+e*a*u+r*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,v=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,M=h*_*c-g*d*c+g*a*f-o*_*f-h*a*p+o*d*p,E=g*d*l-h*_*l-g*a*u+o*_*u+h*a*m-o*d*m,R=e*b+i*v+r*M+s*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/R;return t[0]=b*w,t[1]=(_*u*s-d*m*s-_*r*f+i*m*f+d*r*p-i*u*p)*w,t[2]=(a*m*s-_*l*s+_*r*c-i*m*c-a*r*p+i*l*p)*w,t[3]=(d*l*s-a*u*s-d*r*c+i*u*c+a*r*f-i*l*f)*w,t[4]=v*w,t[5]=(h*m*s-g*u*s+g*r*f-e*m*f-h*r*p+e*u*p)*w,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*w,t[7]=(o*u*s-h*l*s+h*r*c-e*u*c-o*r*f+e*l*f)*w,t[8]=M*w,t[9]=(g*d*s-h*_*s-g*i*f+e*_*f+h*i*p-e*d*p)*w,t[10]=(o*_*s-g*a*s+g*i*c-e*_*c-o*i*p+e*a*p)*w,t[11]=(h*a*s-o*d*s-h*i*c+e*d*c+o*i*f-e*a*f)*w,t[12]=E*w,t[13]=(h*_*r-g*d*r+g*i*u-e*_*u-h*i*m+e*d*m)*w,t[14]=(g*a*r-o*_*r-g*i*l+e*_*l+o*i*m-e*a*m)*w,t[15]=(o*d*r-h*a*r+h*i*l-e*d*l-o*i*u+e*a*u)*w,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,_=o*h,m=o*d,p=a*d,b=l*c,v=l*h,M=l*d,E=i.x,R=i.y,w=i.z;return r[0]=(1-(_+p))*E,r[1]=(f+M)*E,r[2]=(g-v)*E,r[3]=0,r[4]=(f-M)*R,r[5]=(1-(u+p))*R,r[6]=(m+b)*R,r[7]=0,r[8]=(g+v)*w,r[9]=(m-b)*w,r[10]=(1-(u+_))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=fi.set(r[0],r[1],r[2]).length();const o=fi.set(r[4],r[5],r[6]).length(),a=fi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Be.copy(this);const c=1/s,h=1/o,d=1/a;return Be.elements[0]*=c,Be.elements[1]*=c,Be.elements[2]*=c,Be.elements[4]*=h,Be.elements[5]*=h,Be.elements[6]*=h,Be.elements[8]*=d,Be.elements[9]*=d,Be.elements[10]*=d,e.setFromRotationMatrix(Be),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=dn){const l=this.elements,c=2*s/(e-t),h=2*s/(i-r),d=(e+t)/(e-t),u=(i+r)/(i-r);let f,g;if(a===dn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ms)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=dn){const l=this.elements,c=1/(e-t),h=1/(i-r),d=1/(o-s),u=(e+t)*c,f=(i+r)*h;let g,_;if(a===dn)g=(o+s)*d,_=-2*d;else if(a===ms)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const fi=new L,Be=new ne,Op=new L(0,0,0),kp=new L(1,1,1),vn=new L,Or=new L,Re=new L,El=new ne,bl=new qn;class Ls{constructor(t=0,e=0,i=0,r=Ls.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ls.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bp=0;const Tl=new L,pi=new qn,rn=new ne,kr=new L,Yi=new L,zp=new L,Gp=new qn,wl=new L(1,0,0),Al=new L(0,1,0),Rl=new L(0,0,1),Hp={type:"added"},Vp={type:"removed"};class fe extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new L,e=new Ls,i=new qn,r=new L(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ot}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kr.copy(t):kr.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Yi,kr,this.up):rn.lookAt(kr,Yi,this.up),this.quaternion.setFromRotationMatrix(rn),r&&(rn.extractRotation(r.matrixWorld),pi.setFromRotationMatrix(rn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Hp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e){let i=[];this[t]===e&&i.push(this);for(let r=0,s=this.children.length;r<s;r++){const o=this.children[r].getObjectsByProperty(t,e);o.length>0&&(i=i.concat(o))}return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++){const s=e[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}fe.DEFAULT_UP=new L(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ze=new L,sn=new L,lo=new L,on=new L,mi=new L,gi=new L,Cl=new L,co=new L,ho=new L,uo=new L;let Br=!1;class Ve{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),ze.subVectors(t,e),r.cross(ze);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){ze.subVectors(r,e),sn.subVectors(i,e),lo.subVectors(t,e);const o=ze.dot(ze),a=ze.dot(sn),l=ze.dot(lo),c=sn.dot(sn),h=sn.dot(lo),d=o*c-a*a;if(d===0)return s.set(-2,-1,-1);const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,on),on.x>=0&&on.y>=0&&on.x+on.y<=1}static getUV(t,e,i,r,s,o,a,l){return Br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Br=!0),this.getInterpolation(t,e,i,r,s,o,a,l)}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,on),l.setScalar(0),l.addScaledVector(s,on.x),l.addScaledVector(o,on.y),l.addScaledVector(a,on.z),l}static isFrontFacing(t,e,i,r){return ze.subVectors(i,e),sn.subVectors(t,e),ze.cross(sn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ze.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),ze.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ve.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ve.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,r,s){return Br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Br=!0),Ve.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}getInterpolation(t,e,i,r,s){return Ve.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Ve.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ve.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;mi.subVectors(r,i),gi.subVectors(s,i),co.subVectors(t,i);const l=mi.dot(co),c=gi.dot(co);if(l<=0&&c<=0)return e.copy(i);ho.subVectors(t,r);const h=mi.dot(ho),d=gi.dot(ho);if(h>=0&&d<=h)return e.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(mi,o);uo.subVectors(t,s);const f=mi.dot(uo),g=gi.dot(uo);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(gi,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Cl.subVectors(s,r),a=(d-h)/(d-h+(f-g)),e.copy(r).addScaledVector(Cl,a);const p=1/(m+_+u);return o=_*p,a=u*p,e.copy(i).addScaledVector(mi,o).addScaledVector(gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let Wp=0;class Qn extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Di,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(i.blending=this.blending),this.side!==Tn&&(i.side=this.side),this.vertexColors&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=this.transparent),i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.stencilWrite=this.stencilWrite,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=this.alphaHash),this.alphaToCoverage===!0&&(i.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(i.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(i.wireframe=this.wireframe),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=this.flatShading),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ge={h:0,s:0,l:0},zr={h:0,s:0,l:0};function fo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class $t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=ke.workingColorSpace){if(t=pa(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=fo(o,s,t+1/3),this.g=fo(o,s,t),this.b=fo(o,s,t-1/3)}return ke.toWorkingColorSpace(this,r),this}setStyle(t,e=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jt){const i=Lh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jt){return ke.fromWorkingColorSpace(ge.copy(this),t),Math.round(de(ge.r*255,0,255))*65536+Math.round(de(ge.g*255,0,255))*256+Math.round(de(ge.b*255,0,255))}getHexString(t=Jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.fromWorkingColorSpace(ge.copy(this),e);const i=ge.r,r=ge.g,s=ge.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.fromWorkingColorSpace(ge.copy(this),e),t.r=ge.r,t.g=ge.g,t.b=ge.b,t}getStyle(t=Jt){ke.fromWorkingColorSpace(ge.copy(this),t);const e=ge.r,i=ge.g,r=ge.b;return t!==Jt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ge),Ge.h+=t,Ge.s+=e,Ge.l+=i,this.setHSL(Ge.h,Ge.s,Ge.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ge),t.getHSL(zr);const i=rr(Ge.h,zr.h,e),r=rr(Ge.s,zr.s,e),s=rr(Ge.l,zr.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ge=new $t;$t.NAMES=Lh;class ga extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ae=new L,Gr=new st;class Fe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vl,this.updateRange={offset:0,count:-1},this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ae.fromBufferAttribute(this,e),ae.applyMatrix3(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ae.fromBufferAttribute(this,e),ae.applyMatrix4(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ae.fromBufferAttribute(this,e),ae.applyNormalMatrix(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ae.fromBufferAttribute(this,e),ae.transformDirection(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}}class Dh extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ih extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ne extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let $p=0;const Ie=new ne,po=new fe,_i=new L,Ce=new wr,ji=new wr,ue=new L;class Oe extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Ih:Dh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ot().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ie.makeRotationFromQuaternion(t),this.applyMatrix4(Ie),this}rotateX(t){return Ie.makeRotationX(t),this.applyMatrix4(Ie),this}rotateY(t){return Ie.makeRotationY(t),this.applyMatrix4(Ie),this}rotateZ(t){return Ie.makeRotationZ(t),this.applyMatrix4(Ie),this}translate(t,e,i){return Ie.makeTranslation(t,e,i),this.applyMatrix4(Ie),this}scale(t,e,i){return Ie.makeScale(t,e,i),this.applyMatrix4(Ie),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){const e=[];for(let i=0,r=t.length;i<r;i++){const s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ne(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];Ce.setFromBufferAttribute(s),this.morphTargetsRelative?(ue.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(ue),ue.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(ue)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Ce.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(ue.addVectors(Ce.min,ji.min),Ce.expandByPoint(ue),ue.addVectors(Ce.max,ji.max),Ce.expandByPoint(ue)):(Ce.expandByPoint(ji.min),Ce.expandByPoint(ji.max))}Ce.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)ue.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ue));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ue.fromBufferAttribute(a,c),l&&(_i.fromBufferAttribute(t,c),ue.add(_i)),r=Math.max(r,i.distanceToSquared(ue))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,r=e.position.array,s=e.normal.array,o=e.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<a;S++)c[S]=new L,h[S]=new L;const d=new L,u=new L,f=new L,g=new st,_=new st,m=new st,p=new L,b=new L;function v(S,X,Y){d.fromArray(r,S*3),u.fromArray(r,X*3),f.fromArray(r,Y*3),g.fromArray(o,S*2),_.fromArray(o,X*2),m.fromArray(o,Y*2),u.sub(d),f.sub(d),_.sub(g),m.sub(g);const N=1/(_.x*m.y-m.x*_.y);isFinite(N)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(N),b.copy(f).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar(N),c[S].add(p),c[X].add(p),c[Y].add(p),h[S].add(b),h[X].add(b),h[Y].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let S=0,X=M.length;S<X;++S){const Y=M[S],N=Y.start,D=Y.count;for(let F=N,V=N+D;F<V;F+=3)v(i[F+0],i[F+1],i[F+2])}const E=new L,R=new L,w=new L,U=new L;function x(S){w.fromArray(s,S*3),U.copy(w);const X=c[S];E.copy(X),E.sub(w.multiplyScalar(w.dot(X))).normalize(),R.crossVectors(U,X);const N=R.dot(h[S])<0?-1:1;l[S*4]=E.x,l[S*4+1]=E.y,l[S*4+2]=E.z,l[S*4+3]=N}for(let S=0,X=M.length;S<X;++S){const Y=M[S],N=Y.start,D=Y.count;for(let F=N,V=N+D;F<V;F+=3)x(i[F+0]),x(i[F+1]),x(i[F+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ue.fromBufferAttribute(t,e),ue.normalize(),t.setXYZ(e,ue.x,ue.y,ue.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Fe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new ne,Ln=new ma,Hr=new Ps,Ll=new L,vi=new L,xi=new L,Mi=new L,mo=new L,Vr=new L,Wr=new st,$r=new st,Xr=new st,Dl=new L,Il=new L,Ul=new L,qr=new L,Yr=new L;class jt extends fe{constructor(t=new Oe,e=new ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Vr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(mo.fromBufferAttribute(d,t),o?Vr.addScaledVector(mo,h):Vr.addScaledVector(mo.sub(e),h))}e.add(Vr)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(s),Ln.copy(t.ray).recast(t.near),!(Hr.containsPoint(Ln.origin)===!1&&(Ln.intersectSphere(Hr,Ll)===null||Ln.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Pl.copy(s).invert(),Ln.copy(t.ray).applyMatrix4(Pl),!(i.boundingBox!==null&&Ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ln)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,E=v;M<E;M+=3){const R=a.getX(M),w=a.getX(M+1),U=a.getX(M+2);r=jr(this,p,t,i,c,h,d,R,w,U),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);r=jr(this,o,t,i,c,h,d,b,v,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,E=v;M<E;M+=3){const R=M,w=M+1,U=M+2;r=jr(this,p,t,i,c,h,d,R,w,U),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,v=m+1,M=m+2;r=jr(this,o,t,i,c,h,d,b,v,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Xp(n,t,e,i,r,s,o,a){let l;if(t.side===Ee?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Tn,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Yr);return c<e.near||c>e.far?null:{distance:c,point:Yr.clone(),object:n}}function jr(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,vi),n.getVertexPosition(l,xi),n.getVertexPosition(c,Mi);const h=Xp(n,t,e,i,vi,xi,Mi,qr);if(h){r&&(Wr.fromBufferAttribute(r,a),$r.fromBufferAttribute(r,l),Xr.fromBufferAttribute(r,c),h.uv=Ve.getInterpolation(qr,vi,xi,Mi,Wr,$r,Xr,new st)),s&&(Wr.fromBufferAttribute(s,a),$r.fromBufferAttribute(s,l),Xr.fromBufferAttribute(s,c),h.uv1=Ve.getInterpolation(qr,vi,xi,Mi,Wr,$r,Xr,new st),h.uv2=h.uv1),o&&(Dl.fromBufferAttribute(o,a),Il.fromBufferAttribute(o,l),Ul.fromBufferAttribute(o,c),h.normal=Ve.getInterpolation(qr,vi,xi,Mi,Dl,Il,Ul,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};Ve.getNormal(vi,xi,Mi,d.normal),h.face=d}return h}class Hi extends Oe{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function g(_,m,p,b,v,M,E,R,w,U,x){const S=M/w,X=E/U,Y=M/2,N=E/2,D=R/2,F=w+1,V=U+1;let W=0,Z=0;const nt=new L;for(let J=0;J<V;J++){const O=J*X-N;for(let H=0;H<F;H++){const ht=H*S-Y;nt[_]=ht*b,nt[m]=O*v,nt[p]=D,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[m]=0,nt[p]=R>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(H/w),d.push(1-J/U),W+=1}}for(let J=0;J<U;J++)for(let O=0;O<w;O++){const H=u+O+F*J,ht=u+O+F*(J+1),mt=u+(O+1)+F*(J+1),gt=u+(O+1)+F*J;l.push(H,ht,gt),l.push(ht,mt,gt),Z+=6}a.addGroup(f,Z,x),f+=Z,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ki(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function ye(n){const t={};for(let e=0;e<n.length;e++){const i=ki(n[e]);for(const r in i)t[r]=i[r]}return t}function qp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uh(n){return n.getRenderTarget()===null?n.outputColorSpace:Ze}const Yp={clone:ki,merge:ye};var jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Fh extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Pe extends Fh{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ir*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const yi=-90,Si=1;class Zp extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null;const r=new Pe(yi,Si,t,e);r.layers=this.layers,this.add(r);const s=new Pe(yi,Si,t,e);s.layers=this.layers,this.add(s);const o=new Pe(yi,Si,t,e);o.layers=this.layers,this.add(o);const a=new Pe(yi,Si,t,e);a.layers=this.layers,this.add(a);const l=new Pe(yi,Si,t,e);l.layers=this.layers,this.add(l);const c=new Pe(yi,Si,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===dn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const i=this.renderTarget;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,a,l,c]=this.children,h=t.getRenderTarget(),d=t.xr.enabled;t.xr.enabled=!1;const u=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0),t.render(e,r),t.setRenderTarget(i,1),t.render(e,s),t.setRenderTarget(i,2),t.render(e,o),t.setRenderTarget(i,3),t.render(e,a),t.setRenderTarget(i,4),t.render(e,l),i.texture.generateMipmaps=u,t.setRenderTarget(i,5),t.render(e,c),t.setRenderTarget(h),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}}class Nh extends Te{constructor(t,e,i,r,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Fi,super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jp extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];e.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===zn?Jt:Gn),this.texture=new Nh(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ue}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Hi(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:ki(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ee,blending:Sn});s.uniforms.tEquirect.value=e;const o=new jt(r,s),a=e.minFilter;return e.minFilter===fr&&(e.minFilter=Ue),new Zp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}const go=new L,Qp=new L,tm=new Ot;class xn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=go.subVectors(i,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(go),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||tm.getNormalMatrix(t),r=this.coplanarPoint(go).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dn=new Ps,Kr=new L;class _a{constructor(t=new xn,e=new xn,i=new xn,r=new xn,s=new xn,o=new xn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=dn){const i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],f=r[8],g=r[9],_=r[10],m=r[11],p=r[12],b=r[13],v=r[14],M=r[15];if(i[0].setComponents(l-s,u-c,m-f,M-p).normalize(),i[1].setComponents(l+s,u+c,m+f,M+p).normalize(),i[2].setComponents(l+o,u+h,m+g,M+b).normalize(),i[3].setComponents(l-o,u-h,m-g,M-b).normalize(),i[4].setComponents(l-a,u-d,m-_,M-v).normalize(),e===dn)i[5].setComponents(l+a,u+d,m+_,M+v).normalize();else if(e===ms)i[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dn)}intersectsSprite(t){return Dn.center.set(0,0,0),Dn.radius=.7071067811865476,Dn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dn)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Kr.x=r.normal.x>0?t.max.x:t.min.x,Kr.y=r.normal.y>0?t.max.y:t.min.y,Kr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Oh(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function em(n,t){const e=t.isWebGL2,i=new WeakMap;function r(c,h){const d=c.array,u=c.usage,f=n.createBuffer();n.bindBuffer(h,f),n.bufferData(h,d,u),c.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function s(c,h,d){const u=h.array,f=h.updateRange;n.bindBuffer(d,c),f.count===-1?n.bufferSubData(d,0,u):(e?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=i.get(c);d===void 0?i.set(c,r(c,h)):d.version<c.version&&(s(d.buffer,c,h),d.version=c.version)}return{get:o,remove:a,update:l}}class Ds extends Oe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*u-o;for(let v=0;v<c;v++){const M=v*d-s;g.push(M,-b,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const v=b+c*p,M=b+c*(p+1),E=b+1+c*(p+1),R=b+1+c*p;f.push(v,M,R),f.push(M,E,R)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.width,t.height,t.widthSegments,t.heightSegments)}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Em=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tm=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,Qm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tg=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometry, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometry.viewDir, geometry.normal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,mg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 geometryNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,o0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,a0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,l0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,d0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f0=`#include <common>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,p0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,v0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,M0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,b0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C0=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,L0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Nt={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:rm,alphamap_pars_fragment:sm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:xm,color_pars_fragment:Mm,color_pars_vertex:ym,color_vertex:Sm,common:Em,cube_uv_reflection_fragment:bm,defaultnormal_vertex:Tm,displacementmap_pars_vertex:wm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Lm,envmap_fragment:Dm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Um,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:qm,envmap_vertex:Nm,fog_vertex:Om,fog_pars_vertex:km,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:Gm,lightmap_fragment:Hm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:$m,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:jm,lights_phong_fragment:Km,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:xg,normal_pars_vertex:Mg,normal_vertex:yg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:wg,opaque_fragment:Ag,packing:Rg,premultiplied_alpha_fragment:Cg,project_vertex:Pg,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Ng,shadowmap_vertex:Og,shadowmask_pars_fragment:kg,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:Gg,skinnormal_vertex:Hg,specularmap_fragment:Vg,specularmap_pars_fragment:Wg,tonemapping_fragment:$g,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:jg,uv_pars_vertex:Kg,uv_vertex:Zg,worldpos_vertex:Jg,background_vert:Qg,background_frag:t0,backgroundCube_vert:e0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:r0,depth_vert:s0,depth_frag:o0,distanceRGBA_vert:a0,distanceRGBA_frag:l0,equirect_vert:c0,equirect_frag:h0,linedashed_vert:u0,linedashed_frag:d0,meshbasic_vert:f0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:_0,meshmatcap_frag:v0,meshnormal_vert:x0,meshnormal_frag:M0,meshphong_vert:y0,meshphong_frag:S0,meshphysical_vert:E0,meshphysical_frag:b0,meshtoon_vert:T0,meshtoon_frag:w0,points_vert:A0,points_frag:R0,shadow_vert:C0,shadow_frag:P0,sprite_vert:L0,sprite_frag:D0},pt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Ye={basic:{uniforms:ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:ye([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:ye([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:ye([pt.points,pt.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:ye([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:ye([pt.common,pt.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:ye([pt.sprite,pt.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:ye([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:ye([pt.lights,pt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Ye.physical={uniforms:ye([Ye.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const Zr={r:0,b:0,g:0};function I0(n,t,e,i,r,s,o){const a=new $t(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(m,p){let b=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,l):v&&v.isColor&&(_(v,1),b=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Rs)?(h===void 0&&(h=new jt(new Hi(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ki(Ye.backgroundCube.uniforms),vertexShader:Ye.backgroundCube.vertexShader,fragmentShader:Ye.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=v.colorSpace!==Jt,(d!==v||u!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new Ds(2,2),new Yn({name:"BackgroundMaterial",uniforms:ki(Ye.background.uniforms),vertexShader:Ye.background.vertexShader,fragmentShader:Ye.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=v.colorSpace!==Jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Zr,Uh(n)),i.buffers.color.setClear(Zr.r,Zr.g,Zr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function U0(n,t,e,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null);let c=l,h=!1;function d(D,F,V,W,Z){let nt=!1;if(o){const J=_(W,V,F);c!==J&&(c=J,f(c.object)),nt=p(D,W,V,Z),nt&&b(D,W,V,Z)}else{const J=F.wireframe===!0;(c.geometry!==W.id||c.program!==V.id||c.wireframe!==J)&&(c.geometry=W.id,c.program=V.id,c.wireframe=J,nt=!0)}Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,U(D,F,V,W),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function u(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function f(D){return i.isWebGL2?n.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?n.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function _(D,F,V){const W=V.wireframe===!0;let Z=a[D.id];Z===void 0&&(Z={},a[D.id]=Z);let nt=Z[F.id];nt===void 0&&(nt={},Z[F.id]=nt);let J=nt[W];return J===void 0&&(J=m(u()),nt[W]=J),J}function m(D){const F=[],V=[],W=[];for(let Z=0;Z<r;Z++)F[Z]=0,V[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:W,object:D,attributes:{},index:null}}function p(D,F,V,W){const Z=c.attributes,nt=F.attributes;let J=0;const O=V.getAttributes();for(const H in O)if(O[H].location>=0){const mt=Z[H];let gt=nt[H];if(gt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor)),mt===void 0||mt.attribute!==gt||gt&&mt.data!==gt.data)return!0;J++}return c.attributesNum!==J||c.index!==W}function b(D,F,V,W){const Z={},nt=F.attributes;let J=0;const O=V.getAttributes();for(const H in O)if(O[H].location>=0){let mt=nt[H];mt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(mt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(mt=D.instanceColor));const gt={};gt.attribute=mt,mt&&mt.data&&(gt.data=mt.data),Z[H]=gt,J++}c.attributes=Z,c.attributesNum=J,c.index=W}function v(){const D=c.newAttributes;for(let F=0,V=D.length;F<V;F++)D[F]=0}function M(D){E(D,0)}function E(D,F){const V=c.newAttributes,W=c.enabledAttributes,Z=c.attributeDivisors;V[D]=1,W[D]===0&&(n.enableVertexAttribArray(D),W[D]=1),Z[D]!==F&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,F),Z[D]=F)}function R(){const D=c.newAttributes,F=c.enabledAttributes;for(let V=0,W=F.length;V<W;V++)F[V]!==D[V]&&(n.disableVertexAttribArray(V),F[V]=0)}function w(D,F,V,W,Z,nt,J){J===!0?n.vertexAttribIPointer(D,F,V,Z,nt):n.vertexAttribPointer(D,F,V,W,Z,nt)}function U(D,F,V,W){if(i.isWebGL2===!1&&(D.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const Z=W.attributes,nt=V.getAttributes(),J=F.defaultAttributeValues;for(const O in nt){const H=nt[O];if(H.location>=0){let ht=Z[O];if(ht===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor)),ht!==void 0){const mt=ht.normalized,gt=ht.itemSize,bt=e.get(ht);if(bt===void 0)continue;const Tt=bt.buffer,At=bt.type,Ht=bt.bytesPerElement,qt=i.isWebGL2===!0&&(At===n.INT||At===n.UNSIGNED_INT||ht.gpuType===vh);if(ht.isInterleavedBufferAttribute){const Rt=ht.data,C=Rt.stride,ut=ht.offset;if(Rt.isInstancedInterleavedBuffer){for(let Q=0;Q<H.locationSize;Q++)E(H.location+Q,Rt.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Q=0;Q<H.locationSize;Q++)M(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let Q=0;Q<H.locationSize;Q++)w(H.location+Q,gt/H.locationSize,At,mt,C*Ht,(ut+gt/H.locationSize*Q)*Ht,qt)}else{if(ht.isInstancedBufferAttribute){for(let Rt=0;Rt<H.locationSize;Rt++)E(H.location+Rt,ht.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)M(H.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let Rt=0;Rt<H.locationSize;Rt++)w(H.location+Rt,gt/H.locationSize,At,mt,gt*Ht,gt/H.locationSize*Rt*Ht,qt)}}else if(J!==void 0){const mt=J[O];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(H.location,mt);break;case 3:n.vertexAttrib3fv(H.location,mt);break;case 4:n.vertexAttrib4fv(H.location,mt);break;default:n.vertexAttrib1fv(H.location,mt)}}}}R()}function x(){Y();for(const D in a){const F=a[D];for(const V in F){const W=F[V];for(const Z in W)g(W[Z].object),delete W[Z];delete F[V]}delete a[D]}}function S(D){if(a[D.id]===void 0)return;const F=a[D.id];for(const V in F){const W=F[V];for(const Z in W)g(W[Z].object),delete W[Z];delete F[V]}delete a[D.id]}function X(D){for(const F in a){const V=a[F];if(V[D.id]===void 0)continue;const W=V[D.id];for(const Z in W)g(W[Z].object),delete W[Z];delete V[D.id]}}function Y(){N(),h=!0,c!==l&&(c=l,f(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:N,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:X,initAttributes:v,enableAttribute:M,disableUnusedAttributes:R}}function F0(n,t,e,i){const r=i.isWebGL2;let s;function o(c){s=c}function a(c,h){n.drawArrays(s,c,h),e.update(h,s,1)}function l(c,h,d){if(d===0)return;let u,f;if(r)u=n,f="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](s,c,h,d),e.update(h,s,d)}this.setMode=o,this.render=a,this.renderInstances=l}function N0(n,t,e){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,M=o||t.has("OES_texture_float"),E=v&&M,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:R}}function O0(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new xn,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const b=s?0:i,v=b*4;let M=p.clippingState||null;l.value=M,M=h(g,u,v,f);for(let E=0;E!==v;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=f;v!==_;++v,M+=4)o.copy(d[v]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function k0(n){let t=new WeakMap;function e(o,a){return a===ko?o.mapping=Fi:a===Bo&&(o.mapping=Ni),o}function i(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===ko||a===Bo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Jp(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class kh extends Fh{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ci=4,Fl=[.125,.215,.35,.446,.526,.582],Fn=20,_o=new kh,Nl=new $t;let vo=null;const In=(1+Math.sqrt(5))/2,Ei=1/In,Ol=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,In,Ei),new L(0,In,-Ei),new L(Ei,0,In),new L(-Ei,0,In),new L(In,Ei,0),new L(-In,Ei,0)];class $o{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){vo=this._renderer.getRenderTarget(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vo),t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fi||t.mapping===Ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vo=this._renderer.getRenderTarget();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:pr,format:Xe,colorSpace:Ze,depthBuffer:!1},r=kl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B0(s)),this._blurMaterial=z0(s,t,e)}return r}_compileMaterial(t){const e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,i,r){const a=new Pe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Nl),h.toneMapping=En,h.autoClear=!1;const f=new ga({name:"PMREM.Background",side:Ee,depthWrite:!1,depthTest:!1}),g=new jt(new Hi,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Nl),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const v=this._cubeSize;Jr(r,b*v,p>2?v:0,v,v),h.setRenderTarget(r),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Fi||t.mapping===Ni;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Jr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,_o)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ol[(r-1)%Ol.length];this._blur(t,r-1,r,s,o)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new jt(this._lodPlanes[r],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Fn-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Fn;m>Fn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fn}`);const p=[];let b=0;for(let w=0;w<Fn;++w){const U=w/_,x=Math.exp(-U*U/2);p.push(x),w===0?b+=x:w<m&&(b+=2*x)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;const M=this._sizeLods[r],E=3*M*(r>v-Ci?r-v+Ci:0),R=4*(this._cubeSize-M);Jr(e,E,R,3*M,2*M),l.setRenderTarget(e),l.render(d,_o)}}function B0(n){const t=[],e=[],i=[];let r=n;const s=n-Ci+1+Fl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Ci?l=Fl[o-n+Ci-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),v=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let R=0;R<f;R++){const w=R%3*2/3-1,U=R>2?0:-1,x=[w,U,0,w+2/3,U,0,w+2/3,U+1,0,w,U,0,w+2/3,U+1,0,w,U+1,0];b.set(x,_*g*R),v.set(u,m*g*R);const S=[R,R,R,R,R,R];M.set(S,p*g*R)}const E=new Oe;E.setAttribute("position",new Fe(b,_)),E.setAttribute("uv",new Fe(v,m)),E.setAttribute("faceIndex",new Fe(M,p)),t.push(E),r>Ci&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function kl(n,t,e){const i=new Xn(n,t,e);return i.texture.mapping=Rs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jr(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function z0(n,t,e){const i=new Float32Array(Fn),r=new L(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Fn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Bl(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function zl(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function va(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function G0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ko||l===Bo,h=l===Fi||l===Ni;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new $o(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||h&&d&&r(d)){e===null&&(e=new $o(n));const u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",s),u.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function H0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const r=e(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function V0(n,t,e,i){const r={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete r[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let v=0,M=b.length;v<M;v+=3){const E=b[v+0],R=b[v+1],w=b[v+2];u.push(E,R,R,w,w,E)}}else if(g!==void 0){const b=g.array;_=g.version;for(let v=0,M=b.length/3-1;v<M;v+=3){const E=v+0,R=v+1,w=v+2;u.push(E,R,R,w,w,E)}}else return;const m=new(wh(u)?Ih:Dh)(u,1);m.version=_;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function W0(n,t,e,i){const r=i.isWebGL2;let s;function o(u){s=u}let a,l;function c(u){a=u.type,l=u.bytesPerElement}function h(u,f){n.drawElements(s,f,a,u*l),e.update(f,s,1)}function d(u,f,g){if(g===0)return;let _,m;if(r)_=n,m="drawElementsInstanced";else if(_=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",_===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[m](s,f,a,u*l,g),e.update(f,s,g)}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d}function $0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function X0(n,t){return n[0]-t[0]}function q0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Y0(n,t,e){const i={},r=new Float32Array(8),s=new WeakMap,o=new Qt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){const u=c.morphTargetInfluences;if(t.isWebGL2===!0){const g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let m=s.get(h);if(m===void 0||m.count!==_){let F=function(){N.dispose(),s.delete(h),h.removeEventListener("dispose",F)};var f=F;m!==void 0&&m.texture.dispose();const v=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let x=0;v===!0&&(x=1),M===!0&&(x=2),E===!0&&(x=3);let S=h.attributes.position.count*x,X=1;S>t.maxTextureSize&&(X=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const Y=new Float32Array(S*X*4*_),N=new Ch(Y,S,X,_);N.type=yn,N.needsUpdate=!0;const D=x*4;for(let V=0;V<_;V++){const W=R[V],Z=w[V],nt=U[V],J=S*X*4*V;for(let O=0;O<W.count;O++){const H=O*D;v===!0&&(o.fromBufferAttribute(W,O),Y[J+H+0]=o.x,Y[J+H+1]=o.y,Y[J+H+2]=o.z,Y[J+H+3]=0),M===!0&&(o.fromBufferAttribute(Z,O),Y[J+H+4]=o.x,Y[J+H+5]=o.y,Y[J+H+6]=o.z,Y[J+H+7]=0),E===!0&&(o.fromBufferAttribute(nt,O),Y[J+H+8]=o.x,Y[J+H+9]=o.y,Y[J+H+10]=o.z,Y[J+H+11]=nt.itemSize===4?o.w:1)}}m={count:_,texture:N,size:new st(S,X)},s.set(h,m),h.addEventListener("dispose",F)}let p=0;for(let v=0;v<u.length;v++)p+=u[v];const b=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",b),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const g=u===void 0?0:u.length;let _=i[h.id];if(_===void 0||_.length!==g){_=[];for(let M=0;M<g;M++)_[M]=[M,0];i[h.id]=_}for(let M=0;M<g;M++){const E=_[M];E[0]=M,E[1]=u[M]}_.sort(q0);for(let M=0;M<8;M++)M<g&&_[M][1]?(a[M][0]=_[M][0],a[M][1]=_[M][1]):(a[M][0]=Number.MAX_SAFE_INTEGER,a[M][1]=0);a.sort(X0);const m=h.morphAttributes.position,p=h.morphAttributes.normal;let b=0;for(let M=0;M<8;M++){const E=a[M],R=E[0],w=E[1];R!==Number.MAX_SAFE_INTEGER&&w?(m&&h.getAttribute("morphTarget"+M)!==m[R]&&h.setAttribute("morphTarget"+M,m[R]),p&&h.getAttribute("morphNormal"+M)!==p[R]&&h.setAttribute("morphNormal"+M,p[R]),r[M]=w,b+=w):(m&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),p&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),r[M]=0)}const v=h.morphTargetsRelative?1:1-b;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function j0(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Bh=new Te,zh=new Ch,Gh=new Fp,Hh=new Nh,Gl=[],Hl=[],Vl=new Float32Array(16),Wl=new Float32Array(9),$l=new Float32Array(4);function Vi(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Gl[r];if(s===void 0&&(s=new Float32Array(r),Gl[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function he(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Is(n,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function K0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;n.uniform2fv(this.addr,t),he(e,t)}}function J0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ce(e,t))return;n.uniform3fv(this.addr,t),he(e,t)}}function Q0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;n.uniform4fv(this.addr,t),he(e,t)}}function t_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),he(e,t)}else{if(ce(e,i))return;$l.set(i),n.uniformMatrix2fv(this.addr,!1,$l),he(e,i)}}function e_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),he(e,t)}else{if(ce(e,i))return;Wl.set(i),n.uniformMatrix3fv(this.addr,!1,Wl),he(e,i)}}function n_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),he(e,t)}else{if(ce(e,i))return;Vl.set(i),n.uniformMatrix4fv(this.addr,!1,Vl),he(e,i)}}function i_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function r_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;n.uniform2iv(this.addr,t),he(e,t)}}function s_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;n.uniform3iv(this.addr,t),he(e,t)}}function o_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;n.uniform4iv(this.addr,t),he(e,t)}}function a_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function l_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;n.uniform2uiv(this.addr,t),he(e,t)}}function c_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;n.uniform3uiv(this.addr,t),he(e,t)}}function h_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;n.uniform4uiv(this.addr,t),he(e,t)}}function u_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2D(t||Bh,r)}function d_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Gh,r)}function f_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Hh,r)}function p_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||zh,r)}function m_(n){switch(n){case 5126:return K0;case 35664:return Z0;case 35665:return J0;case 35666:return Q0;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return r_;case 35668:case 35672:return s_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(n,t){n.uniform1fv(this.addr,t)}function __(n,t){const e=Vi(t,this.size,2);n.uniform2fv(this.addr,e)}function v_(n,t){const e=Vi(t,this.size,3);n.uniform3fv(this.addr,e)}function x_(n,t){const e=Vi(t,this.size,4);n.uniform4fv(this.addr,e)}function M_(n,t){const e=Vi(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function y_(n,t){const e=Vi(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function S_(n,t){const e=Vi(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function E_(n,t){n.uniform1iv(this.addr,t)}function b_(n,t){n.uniform2iv(this.addr,t)}function T_(n,t){n.uniform3iv(this.addr,t)}function w_(n,t){n.uniform4iv(this.addr,t)}function A_(n,t){n.uniform1uiv(this.addr,t)}function R_(n,t){n.uniform2uiv(this.addr,t)}function C_(n,t){n.uniform3uiv(this.addr,t)}function P_(n,t){n.uniform4uiv(this.addr,t)}function L_(n,t,e){const i=this.cache,r=t.length,s=Is(e,r);ce(i,s)||(n.uniform1iv(this.addr,s),he(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Bh,s[o])}function D_(n,t,e){const i=this.cache,r=t.length,s=Is(e,r);ce(i,s)||(n.uniform1iv(this.addr,s),he(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Gh,s[o])}function I_(n,t,e){const i=this.cache,r=t.length,s=Is(e,r);ce(i,s)||(n.uniform1iv(this.addr,s),he(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Hh,s[o])}function U_(n,t,e){const i=this.cache,r=t.length,s=Is(e,r);ce(i,s)||(n.uniform1iv(this.addr,s),he(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||zh,s[o])}function F_(n){switch(n){case 5126:return g_;case 35664:return __;case 35665:return v_;case 35666:return x_;case 35674:return M_;case 35675:return y_;case 35676:return S_;case 5124:case 35670:return E_;case 35667:case 35671:return b_;case 35668:case 35672:return T_;case 35669:case 35673:return w_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return U_}}class N_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.setValue=m_(e.type)}}class O_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.size=e.size,this.setValue=F_(e.type)}}class k_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const xo=/(\w+)(\])?(\[|\.)?/g;function Xl(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){const i=n.name,r=i.length;for(xo.lastIndex=0;;){const s=xo.exec(i),o=xo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Xl(e,c===void 0?new N_(a,n,t):new O_(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new k_(a),Xl(e,d)),e=d}}}class as{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);B_(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function ql(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}let z_=0;function G_(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function H_(n){switch(n){case Ze:return["Linear","( value )"];case Jt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),["Linear","( value )"]}}function Yl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+G_(n.getShaderSource(t),o)}else return r}function V_(n,t){const e=H_(t);return"vec4 "+n+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function W_(n,t){let e;switch(t){case Bf:e="Linear";break;case zf:e="Reinhard";break;case Gf:e="OptimizedCineon";break;case gh:e="ACESFilmic";break;case Hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function $_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qi).join(`
`)}function X_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function q_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qi(n){return n!==""}function jl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(n){return n.replace(Y_,K_)}const j_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function K_(n,t){let e=Nt[t];if(e===void 0){const i=j_.get(t);if(i!==void 0)e=Nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xo(e)}const Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(n){return n.replace(Z_,J_)}function J_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jl(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Q_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function tv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fi:case Ni:t="ENVMAP_TYPE_CUBE";break;case Rs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ev(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ni&&(t="ENVMAP_MODE_REFRACTION"),t}function nv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Of:t="ENVMAP_BLENDING_MIX";break;case kf:t="ENVMAP_BLENDING_ADD";break}return t}function iv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function rv(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Q_(e),c=tv(e),h=ev(e),d=nv(e),u=iv(e),f=e.isWebGL2?"":$_(e),g=X_(s),_=r.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qi).join(`
`),m.length>0&&(m+=`
`),p=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qi).join(`
`),p.length>0&&(p+=`
`)):(m=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),p=[f,Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Nt.tonemapping_pars_fragment:"",e.toneMapping!==En?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,V_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qi).join(`
`)),o=Xo(o),o=jl(o,e),o=Kl(o,e),a=Xo(a),a=jl(a,e),a=Kl(a,e),o=Zl(o),a=Zl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=b+m+o,M=b+p+a,E=ql(r,r.VERTEX_SHADER,v),R=ql(r,r.FRAGMENT_SHADER,M);if(r.attachShader(_,E),r.attachShader(_,R),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_),n.debug.checkShaderErrors){const x=r.getProgramInfoLog(_).trim(),S=r.getShaderInfoLog(E).trim(),X=r.getShaderInfoLog(R).trim();let Y=!0,N=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,E,R);else{const D=Yl(r,E,"vertex"),F=Yl(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Program Info Log: `+x+`
`+D+`
`+F)}else x!==""?console.warn("THREE.WebGLProgram: Program Info Log:",x):(S===""||X==="")&&(N=!1);N&&(this.diagnostics={runnable:Y,programLog:x,vertexShader:{log:S,prefix:m},fragmentShader:{log:X,prefix:p}})}r.deleteShader(E),r.deleteShader(R);let w;this.getUniforms=function(){return w===void 0&&(w=new as(r,_)),w};let U;return this.getAttributes=function(){return U===void 0&&(U=q_(r,_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=R,this}let sv=0;class ov{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new av(t),e.set(t,i)),i}}class av{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}}function lv(n,t,e,i,r,s,o){const a=new Ph,l=new ov,c=[],h=r.isWebGL2,d=r.logarithmicDepthBuffer,u=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function m(x,S,X,Y,N){const D=Y.fog,F=N.geometry,V=x.isMeshStandardMaterial?Y.environment:null,W=(x.isMeshStandardMaterial?e:t).get(x.envMap||V),Z=W&&W.mapping===Rs?W.image.height:null,nt=g[x.type];x.precision!==null&&(f=r.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,O=J!==void 0?J.length:0;let H=0;F.morphAttributes.position!==void 0&&(H=1),F.morphAttributes.normal!==void 0&&(H=2),F.morphAttributes.color!==void 0&&(H=3);let ht,mt,gt,bt;if(nt){const Kt=Ye[nt];ht=Kt.vertexShader,mt=Kt.fragmentShader}else ht=x.vertexShader,mt=x.fragmentShader,l.update(x),gt=l.getVertexShaderID(x),bt=l.getFragmentShaderID(x);const Tt=n.getRenderTarget(),At=N.isInstancedMesh===!0,Ht=!!x.map,qt=!!x.matcap,Rt=!!W,C=!!x.aoMap,ut=!!x.lightMap,Q=!!x.bumpMap,at=!!x.normalMap,et=!!x.displacementMap,wt=!!x.emissiveMap,Mt=!!x.metalnessMap,yt=!!x.roughnessMap,Pt=x.anisotropy>0,kt=x.clearcoat>0,Zt=x.iridescence>0,A=x.sheen>0,y=x.transmission>0,G=Pt&&!!x.anisotropyMap,ot=kt&&!!x.clearcoatMap,it=kt&&!!x.clearcoatNormalMap,lt=kt&&!!x.clearcoatRoughnessMap,Et=Zt&&!!x.iridescenceMap,ct=Zt&&!!x.iridescenceThicknessMap,$=A&&!!x.sheenColorMap,P=A&&!!x.sheenRoughnessMap,tt=!!x.specularMap,xt=!!x.specularColorMap,ft=!!x.specularIntensityMap,vt=y&&!!x.transmissionMap,Ut=y&&!!x.thicknessMap,Vt=!!x.gradientMap,I=!!x.alphaMap,_t=x.alphaTest>0,q=!!x.alphaHash,rt=!!x.extensions,dt=!!F.attributes.uv1,Bt=!!F.attributes.uv2,Xt=!!F.attributes.uv3;let Yt=En;return x.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(Yt=n.toneMapping),{isWebGL2:h,shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:mt,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,instancing:At,instancingColor:At&&N.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Tt===null?n.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Ze,map:Ht,matcap:qt,envMap:Rt,envMapMode:Rt&&W.mapping,envMapCubeUVHeight:Z,aoMap:C,lightMap:ut,bumpMap:Q,normalMap:at,displacementMap:u&&et,emissiveMap:wt,normalMapObjectSpace:at&&x.normalMapType===ep,normalMapTangentSpace:at&&x.normalMapType===Th,metalnessMap:Mt,roughnessMap:yt,anisotropy:Pt,anisotropyMap:G,clearcoat:kt,clearcoatMap:ot,clearcoatNormalMap:it,clearcoatRoughnessMap:lt,iridescence:Zt,iridescenceMap:Et,iridescenceThicknessMap:ct,sheen:A,sheenColorMap:$,sheenRoughnessMap:P,specularMap:tt,specularColorMap:xt,specularIntensityMap:ft,transmission:y,transmissionMap:vt,thicknessMap:Ut,gradientMap:Vt,opaque:x.transparent===!1&&x.blending===Di,alphaMap:I,alphaTest:_t,alphaHash:q,combine:x.combine,mapUv:Ht&&_(x.map.channel),aoMapUv:C&&_(x.aoMap.channel),lightMapUv:ut&&_(x.lightMap.channel),bumpMapUv:Q&&_(x.bumpMap.channel),normalMapUv:at&&_(x.normalMap.channel),displacementMapUv:et&&_(x.displacementMap.channel),emissiveMapUv:wt&&_(x.emissiveMap.channel),metalnessMapUv:Mt&&_(x.metalnessMap.channel),roughnessMapUv:yt&&_(x.roughnessMap.channel),anisotropyMapUv:G&&_(x.anisotropyMap.channel),clearcoatMapUv:ot&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:it&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:$&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:P&&_(x.sheenRoughnessMap.channel),specularMapUv:tt&&_(x.specularMap.channel),specularColorMapUv:xt&&_(x.specularColorMap.channel),specularIntensityMapUv:ft&&_(x.specularIntensityMap.channel),transmissionMapUv:vt&&_(x.transmissionMap.channel),thicknessMapUv:Ut&&_(x.thicknessMap.channel),alphaMapUv:I&&_(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(at||Pt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:dt,vertexUv2s:Bt,vertexUv3s:Xt,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Ht||I),fog:!!D,useFog:x.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:H,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&X.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&x.map.colorSpace===Jt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===Ee,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:rt&&x.extensions.derivatives===!0,extensionFragDepth:rt&&x.extensions.fragDepth===!0,extensionDrawBuffers:rt&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:rt&&x.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),customProgramCacheKey:x.customProgramCacheKey()}}function p(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const X in x.defines)S.push(X),S.push(x.defines[X]);return x.isRawShaderMaterial===!1&&(b(S,x),v(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function b(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function v(x,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),x.push(a.mask)}function M(x){const S=g[x.type];let X;if(S){const Y=Ye[S];X=Yp.clone(Y.uniforms)}else X=x.uniforms;return X}function E(x,S){let X;for(let Y=0,N=c.length;Y<N;Y++){const D=c[Y];if(D.cacheKey===S){X=D,++X.usedTimes;break}}return X===void 0&&(X=new rv(n,S,x,s),c.push(X)),X}function R(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),x.destroy()}}function w(x){l.remove(x)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:R,releaseShaderCache:w,programs:c,dispose:U}}function cv(){let n=new WeakMap;function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function e(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:r}}function hv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ql(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function tc(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(d,u,f,g,_,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):e.push(p)}function l(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||hv),i.length>1&&i.sort(u||Ql),r.length>1&&r.sort(u||Ql)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function uv(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new tc,n.set(i,[o])):r>=s.length?(o=new tc,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function dv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new $t};break;case"SpotLight":e={position:new L,direction:new L,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function fv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let pv=0;function mv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gv(n,t){const e=new dv,i=fv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let h=0;h<9;h++)r.probe.push(new L);const s=new L,o=new ne,a=new ne;function l(h,d){let u=0,f=0,g=0;for(let X=0;X<9;X++)r.probe[X].set(0,0,0);let _=0,m=0,p=0,b=0,v=0,M=0,E=0,R=0,w=0,U=0;h.sort(mv);const x=d===!0?Math.PI:1;for(let X=0,Y=h.length;X<Y;X++){const N=h[X],D=N.color,F=N.intensity,V=N.distance,W=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=D.r*F*x,f+=D.g*F*x,g+=D.b*F*x;else if(N.isLightProbe)for(let Z=0;Z<9;Z++)r.probe[Z].addScaledVector(N.sh.coefficients[Z],F);else if(N.isDirectionalLight){const Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity*x),N.castShadow){const nt=N.shadow,J=i.get(N);J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,r.directionalShadow[_]=J,r.directionalShadowMap[_]=W,r.directionalShadowMatrix[_]=N.shadow.matrix,M++}r.directional[_]=Z,_++}else if(N.isSpotLight){const Z=e.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(D).multiplyScalar(F*x),Z.distance=V,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,r.spot[p]=Z;const nt=N.shadow;if(N.map&&(r.spotLightMap[w]=N.map,w++,nt.updateMatrices(N),N.castShadow&&U++),r.spotLightMatrix[p]=nt.matrix,N.castShadow){const J=i.get(N);J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,r.spotShadow[p]=J,r.spotShadowMap[p]=W,R++}p++}else if(N.isRectAreaLight){const Z=e.get(N);Z.color.copy(D).multiplyScalar(F),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),r.rectArea[b]=Z,b++}else if(N.isPointLight){const Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity*x),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){const nt=N.shadow,J=i.get(N);J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,J.shadowCameraNear=nt.camera.near,J.shadowCameraFar=nt.camera.far,r.pointShadow[m]=J,r.pointShadowMap[m]=W,r.pointShadowMatrix[m]=N.shadow.matrix,E++}r.point[m]=Z,m++}else if(N.isHemisphereLight){const Z=e.get(N);Z.skyColor.copy(N.color).multiplyScalar(F*x),Z.groundColor.copy(N.groundColor).multiplyScalar(F*x),r.hemi[v]=Z,v++}}b>0&&(t.isWebGL2||n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=pt.LTC_FLOAT_1,r.rectAreaLTC2=pt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=pt.LTC_HALF_1,r.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=f,r.ambient[2]=g;const S=r.hash;(S.directionalLength!==_||S.pointLength!==m||S.spotLength!==p||S.rectAreaLength!==b||S.hemiLength!==v||S.numDirectionalShadows!==M||S.numPointShadows!==E||S.numSpotShadows!==R||S.numSpotMaps!==w)&&(r.directional.length=_,r.spot.length=p,r.rectArea.length=b,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=E,r.pointShadowMap.length=E,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=E,r.spotLightMatrix.length=R+w-U,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=U,S.directionalLength=_,S.pointLength=m,S.spotLength=p,S.rectAreaLength=b,S.hemiLength=v,S.numDirectionalShadows=M,S.numPointShadows=E,S.numSpotShadows=R,S.numSpotMaps=w,r.version=pv++)}function c(h,d){let u=0,f=0,g=0,_=0,m=0;const p=d.matrixWorldInverse;for(let b=0,v=h.length;b<v;b++){const M=h[b];if(M.isDirectionalLight){const E=r.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(M.isSpotLight){const E=r.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const E=r.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const E=r.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const E=r.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:r}}function ec(n,t){const e=new gv(n,t),i=[],r=[];function s(){i.length=0,r.length=0}function o(d){i.push(d)}function a(d){r.push(d)}function l(d){e.setup(i,d)}function c(d){e.setupView(i,d)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _v(n,t){let e=new WeakMap;function i(s,o=0){const a=e.get(s);let l;return a===void 0?(l=new ec(n,t),e.set(s,[l])):o>=a.length?(l=new ec(n,t),a.push(l)):l=a[o],l}function r(){e=new WeakMap}return{get:i,dispose:r}}class vv extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xv extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Sv(n,t,e){let i=new _a;const r=new st,s=new st,o=new Qt,a=new vv({depthPacking:tp}),l=new xv,c={},h=e.maxTextureSize,d={[Tn]:Ee,[Ee]:Tn,[cn]:cn},u=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Mv,fragmentShader:yv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(E,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const U=n.getRenderTarget(),x=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Sn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Y=p!==an&&this.type===an,N=p===an&&this.type!==an;for(let D=0,F=E.length;D<F;D++){const V=E[D],W=V.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const Z=W.getFrameExtents();if(r.multiply(Z),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,W.mapSize.y=s.y)),W.map===null||Y===!0||N===!0){const J=this.type!==an?{minFilter:Se,magFilter:Se}:{};W.map!==null&&W.map.dispose(),W.map=new Xn(r.x,r.y,J),W.map.texture.name=V.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const nt=W.getViewportCount();for(let J=0;J<nt;J++){const O=W.getViewport(J);o.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),X.viewport(o),W.updateMatrices(V,J),i=W.getFrustum(),M(R,w,W.camera,V,this.type)}W.isPointLightShadow!==!0&&this.type===an&&b(W,w),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(U,x,S)};function b(E,R){const w=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xn(r.x,r.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,w,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,w,f,_,null)}function v(E,R,w,U){let x=null;const S=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)x=S;else if(x=w.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const X=x.uuid,Y=R.uuid;let N=c[X];N===void 0&&(N={},c[X]=N);let D=N[Y];D===void 0&&(D=x.clone(),N[Y]=D),x=D}if(x.visible=R.visible,x.wireframe=R.wireframe,U===an?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:d[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const X=n.properties.get(x);X.light=w}return x}function M(E,R,w,U,x){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===an)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const Y=t.update(E),N=E.material;if(Array.isArray(N)){const D=Y.groups;for(let F=0,V=D.length;F<V;F++){const W=D[F],Z=N[W.materialIndex];if(Z&&Z.visible){const nt=v(E,Z,U,x);n.renderBufferDirect(w,null,Y,nt,E,W)}}}else if(N.visible){const D=v(E,N,U,x);n.renderBufferDirect(w,null,Y,D,E,null)}}const X=E.children;for(let Y=0,N=X.length;Y<N;Y++)M(X[Y],R,w,U,x)}}function Ev(n,t,e){const i=e.isWebGL2;function r(){let I=!1;const _t=new Qt;let q=null;const rt=new Qt(0,0,0,0);return{setMask:function(dt){q!==dt&&!I&&(n.colorMask(dt,dt,dt,dt),q=dt)},setLocked:function(dt){I=dt},setClear:function(dt,Bt,Xt,Yt,we){we===!0&&(dt*=Yt,Bt*=Yt,Xt*=Yt),_t.set(dt,Bt,Xt,Yt),rt.equals(_t)===!1&&(n.clearColor(dt,Bt,Xt,Yt),rt.copy(_t))},reset:function(){I=!1,q=null,rt.set(-1,0,0,0)}}}function s(){let I=!1,_t=null,q=null,rt=null;return{setTest:function(dt){dt?Tt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(dt){_t!==dt&&!I&&(n.depthMask(dt),_t=dt)},setFunc:function(dt){if(q!==dt){switch(dt){case Pf:n.depthFunc(n.NEVER);break;case Lf:n.depthFunc(n.ALWAYS);break;case Df:n.depthFunc(n.LESS);break;case Oo:n.depthFunc(n.LEQUAL);break;case If:n.depthFunc(n.EQUAL);break;case Uf:n.depthFunc(n.GEQUAL);break;case Ff:n.depthFunc(n.GREATER);break;case Nf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}q=dt}},setLocked:function(dt){I=dt},setClear:function(dt){rt!==dt&&(n.clearDepth(dt),rt=dt)},reset:function(){I=!1,_t=null,q=null,rt=null}}}function o(){let I=!1,_t=null,q=null,rt=null,dt=null,Bt=null,Xt=null,Yt=null,we=null;return{setTest:function(Kt){I||(Kt?Tt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(Kt){_t!==Kt&&!I&&(n.stencilMask(Kt),_t=Kt)},setFunc:function(Kt,qe,_e){(q!==Kt||rt!==qe||dt!==_e)&&(n.stencilFunc(Kt,qe,_e),q=Kt,rt=qe,dt=_e)},setOp:function(Kt,qe,_e){(Bt!==Kt||Xt!==qe||Yt!==_e)&&(n.stencilOp(Kt,qe,_e),Bt=Kt,Xt=qe,Yt=_e)},setLocked:function(Kt){I=Kt},setClear:function(Kt){we!==Kt&&(n.clearStencil(Kt),we=Kt)},reset:function(){I=!1,_t=null,q=null,rt=null,dt=null,Bt=null,Xt=null,Yt=null,we=null}}}const a=new r,l=new s,c=new o,h=new WeakMap,d=new WeakMap;let u={},f={},g=new WeakMap,_=[],m=null,p=!1,b=null,v=null,M=null,E=null,R=null,w=null,U=null,x=!1,S=null,X=null,Y=null,N=null,D=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,W=0;const Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=W>=2);let nt=null,J={};const O=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),ht=new Qt().fromArray(O),mt=new Qt().fromArray(H);function gt(I,_t,q,rt){const dt=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(I,Bt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<q;Xt++)i&&(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)?n.texImage3D(_t,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(_t+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return Bt}const bt={};bt[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(bt[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Tt(n.DEPTH_TEST),l.setFunc(Oo),et(!1),wt(za),Tt(n.CULL_FACE),Q(Sn);function Tt(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function At(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Ht(I,_t){return f[I]!==_t?(n.bindFramebuffer(I,_t),f[I]=_t,i&&(I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_t),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_t)),!0):!1}function qt(I,_t){let q=_,rt=!1;if(I)if(q=g.get(_t),q===void 0&&(q=[],g.set(_t,q)),I.isWebGLMultipleRenderTargets){const dt=I.texture;if(q.length!==dt.length||q[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,Xt=dt.length;Bt<Xt;Bt++)q[Bt]=n.COLOR_ATTACHMENT0+Bt;q.length=dt.length,rt=!0}}else q[0]!==n.COLOR_ATTACHMENT0&&(q[0]=n.COLOR_ATTACHMENT0,rt=!0);else q[0]!==n.BACK&&(q[0]=n.BACK,rt=!0);rt&&(e.isWebGL2?n.drawBuffers(q):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(q))}function Rt(I){return m!==I?(n.useProgram(I),m=I,!0):!1}const C={[wi]:n.FUNC_ADD,[xf]:n.FUNC_SUBTRACT,[Mf]:n.FUNC_REVERSE_SUBTRACT};if(i)C[Wa]=n.MIN,C[$a]=n.MAX;else{const I=t.get("EXT_blend_minmax");I!==null&&(C[Wa]=I.MIN_EXT,C[$a]=I.MAX_EXT)}const ut={[yf]:n.ZERO,[Sf]:n.ONE,[Ef]:n.SRC_COLOR,[fh]:n.SRC_ALPHA,[Cf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[Tf]:n.DST_ALPHA,[bf]:n.ONE_MINUS_SRC_COLOR,[ph]:n.ONE_MINUS_SRC_ALPHA,[Rf]:n.ONE_MINUS_DST_COLOR,[wf]:n.ONE_MINUS_DST_ALPHA};function Q(I,_t,q,rt,dt,Bt,Xt,Yt){if(I===Sn){p===!0&&(At(n.BLEND),p=!1);return}if(p===!1&&(Tt(n.BLEND),p=!0),I!==vf){if(I!==b||Yt!==x){if((v!==wi||R!==wi)&&(n.blendEquation(n.FUNC_ADD),v=wi,R=wi),Yt)switch(I){case Di:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ga:n.blendFunc(n.ONE,n.ONE);break;case Ha:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Va:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Di:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ga:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ha:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Va:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,E=null,w=null,U=null,b=I,x=Yt}return}dt=dt||_t,Bt=Bt||q,Xt=Xt||rt,(_t!==v||dt!==R)&&(n.blendEquationSeparate(C[_t],C[dt]),v=_t,R=dt),(q!==M||rt!==E||Bt!==w||Xt!==U)&&(n.blendFuncSeparate(ut[q],ut[rt],ut[Bt],ut[Xt]),M=q,E=rt,w=Bt,U=Xt),b=I,x=!1}function at(I,_t){I.side===cn?At(n.CULL_FACE):Tt(n.CULL_FACE);let q=I.side===Ee;_t&&(q=!q),et(q),I.blending===Di&&I.transparent===!1?Q(Sn):Q(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);const rt=I.stencilWrite;c.setTest(rt),rt&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),yt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(I){S!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),S=I)}function wt(I){I!==gf?(Tt(n.CULL_FACE),I!==X&&(I===za?n.cullFace(n.BACK):I===_f?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),X=I}function Mt(I){I!==Y&&(V&&n.lineWidth(I),Y=I)}function yt(I,_t,q){I?(Tt(n.POLYGON_OFFSET_FILL),(N!==_t||D!==q)&&(n.polygonOffset(_t,q),N=_t,D=q)):At(n.POLYGON_OFFSET_FILL)}function Pt(I){I?Tt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function kt(I){I===void 0&&(I=n.TEXTURE0+F-1),nt!==I&&(n.activeTexture(I),nt=I)}function Zt(I,_t,q){q===void 0&&(nt===null?q=n.TEXTURE0+F-1:q=nt);let rt=J[q];rt===void 0&&(rt={type:void 0,texture:void 0},J[q]=rt),(rt.type!==I||rt.texture!==_t)&&(nt!==q&&(n.activeTexture(q),nt=q),n.bindTexture(I,_t||bt[I]),rt.type=I,rt.texture=_t)}function A(){const I=J[nt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function P(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(I){ht.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ht.copy(I))}function ft(I){mt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),mt.copy(I))}function vt(I,_t){let q=d.get(_t);q===void 0&&(q=new WeakMap,d.set(_t,q));let rt=q.get(I);rt===void 0&&(rt=n.getUniformBlockIndex(_t,I.name),q.set(I,rt))}function Ut(I,_t){const rt=d.get(_t).get(I);h.get(_t)!==rt&&(n.uniformBlockBinding(_t,rt,I.__bindingPointIndex),h.set(_t,rt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},nt=null,J={},f={},g=new WeakMap,_=[],m=null,p=!1,b=null,v=null,M=null,E=null,R=null,w=null,U=null,x=!1,S=null,X=null,Y=null,N=null,D=null,ht.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Tt,disable:At,bindFramebuffer:Ht,drawBuffers:qt,useProgram:Rt,setBlending:Q,setMaterial:at,setFlipSided:et,setCullFace:wt,setLineWidth:Mt,setPolygonOffset:yt,setScissorTest:Pt,activeTexture:kt,bindTexture:Zt,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:P,texImage3D:tt,updateUBOMapping:vt,uniformBlockBinding:Ut,texStorage2D:ct,texStorage3D:$,texSubImage2D:ot,texSubImage3D:it,compressedTexSubImage2D:lt,compressedTexSubImage3D:Et,scissor:xt,viewport:ft,reset:Vt}}function bv(n,t,e,i,r,s,o){const a=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,h=r.maxTextureSize,d=r.maxSamples,u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let _;const m=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(A,y){return p?new OffscreenCanvas(A,y):_s("canvas")}function v(A,y,G,ot){let it=1;if((A.width>ot||A.height>ot)&&(it=ot/Math.max(A.width,A.height)),it<1||y===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const lt=y?gs:Math.floor,Et=lt(it*A.width),ct=lt(it*A.height);_===void 0&&(_=b(Et,ct));const $=G?b(Et,ct):_;return $.width=Et,$.height=ct,$.getContext("2d").drawImage(A,0,0,Et,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Et+"x"+ct+")."),$}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function M(A){return Vo(A.width)&&Vo(A.height)}function E(A){return a?!1:A.wrapS!==$e||A.wrapT!==$e||A.minFilter!==Se&&A.minFilter!==Ue}function R(A,y){return A.generateMipmaps&&y&&A.minFilter!==Se&&A.minFilter!==Ue}function w(A){n.generateMipmap(A)}function U(A,y,G,ot,it=!1){if(a===!1)return y;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt=y;return y===n.RED&&(G===n.FLOAT&&(lt=n.R32F),G===n.HALF_FLOAT&&(lt=n.R16F),G===n.UNSIGNED_BYTE&&(lt=n.R8)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(lt=n.R8UI),G===n.UNSIGNED_SHORT&&(lt=n.R16UI),G===n.UNSIGNED_INT&&(lt=n.R32UI),G===n.BYTE&&(lt=n.R8I),G===n.SHORT&&(lt=n.R16I),G===n.INT&&(lt=n.R32I)),y===n.RG&&(G===n.FLOAT&&(lt=n.RG32F),G===n.HALF_FLOAT&&(lt=n.RG16F),G===n.UNSIGNED_BYTE&&(lt=n.RG8)),y===n.RGBA&&(G===n.FLOAT&&(lt=n.RGBA32F),G===n.HALF_FLOAT&&(lt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(lt=ot===Jt&&it===!1?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)),(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(A,y,G){return R(A,G)===!0||A.isFramebufferTexture&&A.minFilter!==Se&&A.minFilter!==Ue?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function S(A){return A===Se||A===Xa||A===Xs?n.NEAREST:n.LINEAR}function X(A){const y=A.target;y.removeEventListener("dispose",X),N(y),y.isVideoTexture&&g.delete(y)}function Y(A){const y=A.target;y.removeEventListener("dispose",Y),F(y)}function N(A){const y=i.get(A);if(y.__webglInit===void 0)return;const G=A.source,ot=m.get(G);if(ot){const it=ot[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&D(A),Object.keys(ot).length===0&&m.delete(G)}i.remove(A)}function D(A){const y=i.get(A);n.deleteTexture(y.__webglTexture);const G=A.source,ot=m.get(G);delete ot[y.__cacheKey],o.memory.textures--}function F(A){const y=A.texture,G=i.get(A),ot=i.get(y);if(ot.__webglTexture!==void 0&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(G.__webglFramebuffer[it]))for(let lt=0;lt<G.__webglFramebuffer[it].length;lt++)n.deleteFramebuffer(G.__webglFramebuffer[it][lt]);else n.deleteFramebuffer(G.__webglFramebuffer[it]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[it])}else{if(Array.isArray(G.__webglFramebuffer))for(let it=0;it<G.__webglFramebuffer.length;it++)n.deleteFramebuffer(G.__webglFramebuffer[it]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let it=0;it<G.__webglColorRenderbuffer.length;it++)G.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[it]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let it=0,lt=y.length;it<lt;it++){const Et=i.get(y[it]);Et.__webglTexture&&(n.deleteTexture(Et.__webglTexture),o.memory.textures--),i.remove(y[it])}i.remove(y),i.remove(A)}let V=0;function W(){V=0}function Z(){const A=V;return A>=l&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+l),V+=1,A}function nt(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function J(A,y){const G=i.get(A);if(A.isVideoTexture&&kt(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const ot=A.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(G,A,y);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function O(A,y){const G=i.get(A);if(A.version>0&&G.__version!==A.version){Ht(G,A,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function H(A,y){const G=i.get(A);if(A.version>0&&G.__version!==A.version){Ht(G,A,y);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function ht(A,y){const G=i.get(A);if(A.version>0&&G.__version!==A.version){qt(G,A,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}const mt={[zo]:n.REPEAT,[$e]:n.CLAMP_TO_EDGE,[Go]:n.MIRRORED_REPEAT},gt={[Se]:n.NEAREST,[Xa]:n.NEAREST_MIPMAP_NEAREST,[Xs]:n.NEAREST_MIPMAP_LINEAR,[Ue]:n.LINEAR,[Vf]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},bt={[ip]:n.NEVER,[hp]:n.ALWAYS,[rp]:n.LESS,[op]:n.LEQUAL,[sp]:n.EQUAL,[cp]:n.GEQUAL,[ap]:n.GREATER,[lp]:n.NOTEQUAL};function Tt(A,y,G){if(G?(n.texParameteri(A,n.TEXTURE_WRAP_S,mt[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,mt[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,mt[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,gt[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,gt[y.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(y.wrapS!==$e||y.wrapT!==$e)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,S(y.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,S(y.minFilter)),y.minFilter!==Se&&y.minFilter!==Ue&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ot=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===Se||y.minFilter!==Xs&&y.minFilter!==fr||y.type===yn&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===pr&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||i.get(y).__currentAnisotropy)&&(n.texParameterf(A,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy)}}function At(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",X));const ot=y.source;let it=m.get(ot);it===void 0&&(it={},m.set(ot,it));const lt=nt(y);if(lt!==A.__cacheKey){it[lt]===void 0&&(it[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[lt].usedTimes++;const Et=it[A.__cacheKey];Et!==void 0&&(it[A.__cacheKey].usedTimes--,Et.usedTimes===0&&D(y)),A.__cacheKey=lt,A.__webglTexture=it[lt].texture}return G}function Ht(A,y,G){let ot=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ot=n.TEXTURE_3D);const it=At(A,y),lt=y.source;e.bindTexture(ot,A.__webglTexture,n.TEXTURE0+G);const Et=i.get(lt);if(lt.version!==Et.__version||it===!0){e.activeTexture(n.TEXTURE0+G),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE);const ct=E(y)&&M(y.image)===!1;let $=v(y.image,ct,!1,h);$=Zt(y,$);const P=M($)||a,tt=s.convert(y.format,y.colorSpace);let xt=s.convert(y.type),ft=U(y.internalFormat,tt,xt,y.colorSpace,y.isVideoTexture);Tt(ot,y,P);let vt;const Ut=y.mipmaps,Vt=a&&y.isVideoTexture!==!0,I=Et.__version===void 0||it===!0,_t=x(y,$,P);if(y.isDepthTexture)ft=n.DEPTH_COMPONENT,a?y.type===yn?ft=n.DEPTH_COMPONENT32F:y.type===Mn?ft=n.DEPTH_COMPONENT24:y.type===kn?ft=n.DEPTH24_STENCIL8:ft=n.DEPTH_COMPONENT16:y.type===yn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Bn&&ft===n.DEPTH_COMPONENT&&y.type!==fa&&y.type!==Mn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Mn,xt=s.convert(y.type)),y.format===Oi&&ft===n.DEPTH_COMPONENT&&(ft=n.DEPTH_STENCIL,y.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=kn,xt=s.convert(y.type))),I&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,ft,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,ft,$.width,$.height,0,tt,xt,null));else if(y.isDataTexture)if(Ut.length>0&&P){Vt&&I&&e.texStorage2D(n.TEXTURE_2D,_t,ft,Ut[0].width,Ut[0].height);for(let q=0,rt=Ut.length;q<rt;q++)vt=Ut[q],Vt?e.texSubImage2D(n.TEXTURE_2D,q,0,0,vt.width,vt.height,tt,xt,vt.data):e.texImage2D(n.TEXTURE_2D,q,ft,vt.width,vt.height,0,tt,xt,vt.data);y.generateMipmaps=!1}else Vt?(I&&e.texStorage2D(n.TEXTURE_2D,_t,ft,$.width,$.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,tt,xt,$.data)):e.texImage2D(n.TEXTURE_2D,0,ft,$.width,$.height,0,tt,xt,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Vt&&I&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,ft,Ut[0].width,Ut[0].height,$.depth);for(let q=0,rt=Ut.length;q<rt;q++)vt=Ut[q],y.format!==Xe?tt!==null?Vt?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,$.depth,tt,vt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,ft,vt.width,vt.height,$.depth,0,vt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,$.depth,tt,xt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,ft,vt.width,vt.height,$.depth,0,tt,xt,vt.data)}else{Vt&&I&&e.texStorage2D(n.TEXTURE_2D,_t,ft,Ut[0].width,Ut[0].height);for(let q=0,rt=Ut.length;q<rt;q++)vt=Ut[q],y.format!==Xe?tt!==null?Vt?e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,vt.width,vt.height,tt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,q,ft,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage2D(n.TEXTURE_2D,q,0,0,vt.width,vt.height,tt,xt,vt.data):e.texImage2D(n.TEXTURE_2D,q,ft,vt.width,vt.height,0,tt,xt,vt.data)}else if(y.isDataArrayTexture)Vt?(I&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,ft,$.width,$.height,$.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,tt,xt,$.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,$.width,$.height,$.depth,0,tt,xt,$.data);else if(y.isData3DTexture)Vt?(I&&e.texStorage3D(n.TEXTURE_3D,_t,ft,$.width,$.height,$.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,tt,xt,$.data)):e.texImage3D(n.TEXTURE_3D,0,ft,$.width,$.height,$.depth,0,tt,xt,$.data);else if(y.isFramebufferTexture){if(I)if(Vt)e.texStorage2D(n.TEXTURE_2D,_t,ft,$.width,$.height);else{let q=$.width,rt=$.height;for(let dt=0;dt<_t;dt++)e.texImage2D(n.TEXTURE_2D,dt,ft,q,rt,0,tt,xt,null),q>>=1,rt>>=1}}else if(Ut.length>0&&P){Vt&&I&&e.texStorage2D(n.TEXTURE_2D,_t,ft,Ut[0].width,Ut[0].height);for(let q=0,rt=Ut.length;q<rt;q++)vt=Ut[q],Vt?e.texSubImage2D(n.TEXTURE_2D,q,0,0,tt,xt,vt):e.texImage2D(n.TEXTURE_2D,q,ft,tt,xt,vt);y.generateMipmaps=!1}else Vt?(I&&e.texStorage2D(n.TEXTURE_2D,_t,ft,$.width,$.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,tt,xt,$)):e.texImage2D(n.TEXTURE_2D,0,ft,tt,xt,$);R(y,P)&&w(ot),Et.__version=lt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function qt(A,y,G){if(y.image.length!==6)return;const ot=At(A,y),it=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);const lt=i.get(it);if(it.version!==lt.__version||ot===!0){e.activeTexture(n.TEXTURE0+G),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE);const Et=y.isCompressedTexture||y.image[0].isCompressedTexture,ct=y.image[0]&&y.image[0].isDataTexture,$=[];for(let q=0;q<6;q++)!Et&&!ct?$[q]=v(y.image[q],!1,!0,c):$[q]=ct?y.image[q].image:y.image[q],$[q]=Zt(y,$[q]);const P=$[0],tt=M(P)||a,xt=s.convert(y.format,y.colorSpace),ft=s.convert(y.type),vt=U(y.internalFormat,xt,ft,y.colorSpace),Ut=a&&y.isVideoTexture!==!0,Vt=lt.__version===void 0||ot===!0;let I=x(y,P,tt);Tt(n.TEXTURE_CUBE_MAP,y,tt);let _t;if(Et){Ut&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,I,vt,P.width,P.height);for(let q=0;q<6;q++){_t=$[q].mipmaps;for(let rt=0;rt<_t.length;rt++){const dt=_t[rt];y.format!==Xe?xt!==null?Ut?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt,0,0,dt.width,dt.height,xt,dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt,vt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt,0,0,dt.width,dt.height,xt,ft,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt,vt,dt.width,dt.height,0,xt,ft,dt.data)}}}else{_t=y.mipmaps,Ut&&Vt&&(_t.length>0&&I++,e.texStorage2D(n.TEXTURE_CUBE_MAP,I,vt,$[0].width,$[0].height));for(let q=0;q<6;q++)if(ct){Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,$[q].width,$[q].height,xt,ft,$[q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,vt,$[q].width,$[q].height,0,xt,ft,$[q].data);for(let rt=0;rt<_t.length;rt++){const Bt=_t[rt].image[q].image;Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt+1,0,0,Bt.width,Bt.height,xt,ft,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt+1,vt,Bt.width,Bt.height,0,xt,ft,Bt.data)}}else{Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,xt,ft,$[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,vt,xt,ft,$[q]);for(let rt=0;rt<_t.length;rt++){const dt=_t[rt];Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt+1,0,0,xt,ft,dt.image[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt+1,vt,xt,ft,dt.image[q])}}}R(y,tt)&&w(n.TEXTURE_CUBE_MAP),lt.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Rt(A,y,G,ot,it,lt){const Et=s.convert(G.format,G.colorSpace),ct=s.convert(G.type),$=U(G.internalFormat,Et,ct,G.colorSpace);if(!i.get(y).__hasExternalTextures){const tt=Math.max(1,y.width>>lt),xt=Math.max(1,y.height>>lt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,lt,$,tt,xt,y.depth,0,Et,ct,null):e.texImage2D(it,lt,$,tt,xt,0,Et,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Pt(y)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,it,i.get(G).__webglTexture,0,yt(y)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,it,i.get(G).__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function C(A,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer&&!y.stencilBuffer){let ot=n.DEPTH_COMPONENT16;if(G||Pt(y)){const it=y.depthTexture;it&&it.isDepthTexture&&(it.type===yn?ot=n.DEPTH_COMPONENT32F:it.type===Mn&&(ot=n.DEPTH_COMPONENT24));const lt=yt(y);Pt(y)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,ot,y.width,y.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,ot,y.width,y.height)}else n.renderbufferStorage(n.RENDERBUFFER,ot,y.width,y.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(y.depthBuffer&&y.stencilBuffer){const ot=yt(y);G&&Pt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,n.DEPTH24_STENCIL8,y.width,y.height):Pt(y)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,n.DEPTH24_STENCIL8,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{const ot=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let it=0;it<ot.length;it++){const lt=ot[it],Et=s.convert(lt.format,lt.colorSpace),ct=s.convert(lt.type),$=U(lt.internalFormat,Et,ct,lt.colorSpace),P=yt(y);G&&Pt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,P,$,y.width,y.height):Pt(y)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P,$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);const ot=i.get(y.depthTexture).__webglTexture,it=yt(y);if(y.depthTexture.format===Bn)Pt(y)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(y.depthTexture.format===Oi)Pt(y)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Q(A){const y=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ut(y.__webglFramebuffer,A)}else if(G){y.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ot]),y.__webglDepthbuffer[ot]=n.createRenderbuffer(),C(y.__webglDepthbuffer[ot],A,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=n.createRenderbuffer(),C(y.__webglDepthbuffer,A,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(A,y,G){const ot=i.get(A);y!==void 0&&Rt(ot.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Q(A)}function et(A){const y=A.texture,G=i.get(A),ot=i.get(y);A.addEventListener("dispose",Y),A.isWebGLMultipleRenderTargets!==!0&&(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=y.version,o.memory.textures++);const it=A.isWebGLCubeRenderTarget===!0,lt=A.isWebGLMultipleRenderTargets===!0,Et=M(A)||a;if(it){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(a&&y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let $=0;$<y.mipmaps.length;$++)G.__webglFramebuffer[ct][$]=n.createFramebuffer()}else G.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<y.mipmaps.length;ct++)G.__webglFramebuffer[ct]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(lt)if(r.drawBuffers){const ct=A.texture;for(let $=0,P=ct.length;$<P;$++){const tt=i.get(ct[$]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&Pt(A)===!1){const ct=lt?y:[y];G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<ct.length;$++){const P=ct[$];G.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[$]);const tt=s.convert(P.format,P.colorSpace),xt=s.convert(P.type),ft=U(P.internalFormat,tt,xt,P.colorSpace,A.isXRRenderTarget===!0),vt=yt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,ft,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,G.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),C(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),Tt(n.TEXTURE_CUBE_MAP,y,Et);for(let ct=0;ct<6;ct++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Rt(G.__webglFramebuffer[ct][$],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,$);else Rt(G.__webglFramebuffer[ct],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);R(y,Et)&&w(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){const ct=A.texture;for(let $=0,P=ct.length;$<P;$++){const tt=ct[$],xt=i.get(tt);e.bindTexture(n.TEXTURE_2D,xt.__webglTexture),Tt(n.TEXTURE_2D,tt,Et),Rt(G.__webglFramebuffer,A,tt,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,0),R(tt,Et)&&w(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?ct=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ct,ot.__webglTexture),Tt(ct,y,Et),a&&y.mipmaps&&y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Rt(G.__webglFramebuffer[$],A,y,n.COLOR_ATTACHMENT0,ct,$);else Rt(G.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,ct,0);R(y,Et)&&w(ct),e.unbindTexture()}A.depthBuffer&&Q(A)}function wt(A){const y=M(A)||a,G=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ot=0,it=G.length;ot<it;ot++){const lt=G[ot];if(R(lt,y)){const Et=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ct=i.get(lt).__webglTexture;e.bindTexture(Et,ct),w(Et),e.unbindTexture()}}}function Mt(A){if(a&&A.samples>0&&Pt(A)===!1){const y=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],G=A.width,ot=A.height;let it=n.COLOR_BUFFER_BIT;const lt=[],Et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(A),$=A.isWebGLMultipleRenderTargets===!0;if($)for(let P=0;P<y.length;P++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+P,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+P,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let P=0;P<y.length;P++){lt.push(n.COLOR_ATTACHMENT0+P),A.depthBuffer&&lt.push(Et);const tt=ct.__ignoreDepthValues!==void 0?ct.__ignoreDepthValues:!1;if(tt===!1&&(A.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),$&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[P]),tt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Et]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Et])),$){const xt=i.get(y[P]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,G,ot,0,0,G,ot,it,n.NEAREST),f&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let P=0;P<y.length;P++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+P,n.RENDERBUFFER,ct.__webglColorRenderbuffer[P]);const tt=i.get(y[P]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+P,n.TEXTURE_2D,tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}}function yt(A){return Math.min(d,A.samples)}function Pt(A){const y=i.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function kt(A){const y=o.render.frame;g.get(A)!==y&&(g.set(A,y),A.update())}function Zt(A,y){const G=A.colorSpace,ot=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Ho||G!==Ze&&G!==Gn&&(G===Jt||G===Cs?a===!1?t.has("EXT_sRGB")===!0&&ot===Xe?(A.format=Ho,A.minFilter=Ue,A.generateMipmaps=!1):y=Ah.sRGBToLinear(y):(ot!==Xe||it!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}this.allocateTextureUnit=Z,this.resetTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=ht,this.rebindTextures=at,this.setupRenderTarget=et,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Pt}const Tv=0,le=1;function wv(n,t,e){const i=e.isWebGL2;function r(s,o=Gn){let a;const l=o===Jt||o===Cs?le:Tv;if(s===bn)return n.UNSIGNED_BYTE;if(s===xh)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Mh)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Wf)return n.BYTE;if(s===$f)return n.SHORT;if(s===fa)return n.UNSIGNED_SHORT;if(s===vh)return n.INT;if(s===Mn)return n.UNSIGNED_INT;if(s===yn)return n.FLOAT;if(s===pr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Xf)return n.ALPHA;if(s===Xe)return n.RGBA;if(s===qf)return n.LUMINANCE;if(s===Yf)return n.LUMINANCE_ALPHA;if(s===Bn)return n.DEPTH_COMPONENT;if(s===Oi)return n.DEPTH_STENCIL;if(s===Ho)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===jf)return n.RED;if(s===yh)return n.RED_INTEGER;if(s===Kf)return n.RG;if(s===Sh)return n.RG_INTEGER;if(s===Eh)return n.RGBA_INTEGER;if(s===qs||s===Ys||s===js||s===Ks)if(l===le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===qs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===qs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ys)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===js)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ks)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qa||s===Ya||s===ja||s===Ka)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===qa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ya)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ja)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ka)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Zf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Za||s===Ja)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Za)return l===le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Ja)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Qa||s===tl||s===el||s===nl||s===il||s===rl||s===sl||s===ol||s===al||s===ll||s===cl||s===hl||s===ul||s===dl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Qa)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===tl)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===el)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===nl)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===il)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===rl)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===sl)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ol)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===al)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ll)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===cl)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===hl)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ul)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===dl)return l===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Zs||s===fl||s===pl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===Zs)return l===le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===fl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Jf||s===ml||s===gl||s===_l)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===Zs)return a.COMPRESSED_RED_RGTC1_EXT;if(s===ml)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_l)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===kn?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class Av extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class On extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rv={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new On;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Cv extends Te{constructor(t,e,i,r,s,o,a,l,c,h){if(h=h!==void 0?h:Bn,h!==Bn&&h!==Oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Bn&&(i=Mn),i===void 0&&h===Oi&&(i=kn),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Se,this.minFilter=l!==void 0?l:Se,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pv extends Zn{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=e.getContextAttributes();let m=null,p=null;const b=[],v=[],M=new Pe;M.layers.enable(1),M.viewport=new Qt;const E=new Pe;E.layers.enable(2),E.viewport=new Qt;const R=[M,E],w=new Av;w.layers.enable(1),w.layers.enable(2);let U=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let H=b[O];return H===void 0&&(H=new Mo,b[O]=H),H.getTargetRaySpace()},this.getControllerGrip=function(O){let H=b[O];return H===void 0&&(H=new Mo,b[O]=H),H.getGripSpace()},this.getHand=function(O){let H=b[O];return H===void 0&&(H=new Mo,b[O]=H),H.getHandSpace()};function S(O){const H=v.indexOf(O.inputSource);if(H===-1)return;const ht=b[H];ht!==void 0&&(ht.update(O.inputSource,O.frame,c||o),ht.dispatchEvent({type:O.type,data:O.inputSource}))}function X(){r.removeEventListener("select",S),r.removeEventListener("selectstart",S),r.removeEventListener("selectend",S),r.removeEventListener("squeeze",S),r.removeEventListener("squeezestart",S),r.removeEventListener("squeezeend",S),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",Y);for(let O=0;O<b.length;O++){const H=v[O];H!==null&&(v[O]=null,b[O].disconnect(H))}U=null,x=null,t.setRenderTarget(m),f=null,u=null,d=null,r=null,p=null,J.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",S),r.addEventListener("selectstart",S),r.addEventListener("selectend",S),r.addEventListener("squeeze",S),r.addEventListener("squeezestart",S),r.addEventListener("squeezeend",S),r.addEventListener("end",X),r.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const H={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,H),r.updateRenderState({baseLayer:f}),p=new Xn(f.framebufferWidth,f.framebufferHeight,{format:Xe,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let H=null,ht=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=_.stencil?Oi:Bn,ht=_.stencil?kn:Mn);const gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};d=new XRWebGLBinding(r,e),u=d.createProjectionLayer(gt),r.updateRenderState({layers:[u]}),p=new Xn(u.textureWidth,u.textureHeight,{format:Xe,type:bn,depthTexture:new Cv(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const bt=t.properties.get(p);bt.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function Y(O){for(let H=0;H<O.removed.length;H++){const ht=O.removed[H],mt=v.indexOf(ht);mt>=0&&(v[mt]=null,b[mt].disconnect(ht))}for(let H=0;H<O.added.length;H++){const ht=O.added[H];let mt=v.indexOf(ht);if(mt===-1){for(let bt=0;bt<b.length;bt++)if(bt>=v.length){v.push(ht),mt=bt;break}else if(v[bt]===null){v[bt]=ht,mt=bt;break}if(mt===-1)break}const gt=b[mt];gt&&gt.connect(ht)}}const N=new L,D=new L;function F(O,H,ht){N.setFromMatrixPosition(H.matrixWorld),D.setFromMatrixPosition(ht.matrixWorld);const mt=N.distanceTo(D),gt=H.projectionMatrix.elements,bt=ht.projectionMatrix.elements,Tt=gt[14]/(gt[10]-1),At=gt[14]/(gt[10]+1),Ht=(gt[9]+1)/gt[5],qt=(gt[9]-1)/gt[5],Rt=(gt[8]-1)/gt[0],C=(bt[8]+1)/bt[0],ut=Tt*Rt,Q=Tt*C,at=mt/(-Rt+C),et=at*-Rt;H.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(et),O.translateZ(at),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();const wt=Tt+at,Mt=At+at,yt=ut-et,Pt=Q+(mt-et),kt=Ht*At/Mt*wt,Zt=qt*At/Mt*wt;O.projectionMatrix.makePerspective(yt,Pt,kt,Zt,wt,Mt),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function V(O,H){H===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(H.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;w.near=E.near=M.near=O.near,w.far=E.far=M.far=O.far,(U!==w.near||x!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),U=w.near,x=w.far);const H=O.parent,ht=w.cameras;V(w,H);for(let mt=0;mt<ht.length;mt++)V(ht[mt],H);ht.length===2?F(w,M,E):w.projectionMatrix.copy(M.projectionMatrix),W(O,w,H)};function W(O,H,ht){ht===null?O.matrix.copy(H.matrixWorld):(O.matrix.copy(ht.matrixWorld),O.matrix.invert(),O.matrix.multiply(H.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(H.projectionMatrix),O.projectionMatrixInverse.copy(H.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=mr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)};let Z=null;function nt(O,H){if(h=H.getViewerPose(c||o),g=H,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let mt=!1;ht.length!==w.cameras.length&&(w.cameras.length=0,mt=!0);for(let gt=0;gt<ht.length;gt++){const bt=ht[gt];let Tt=null;if(f!==null)Tt=f.getViewport(bt);else{const Ht=d.getViewSubImage(u,bt);Tt=Ht.viewport,gt===0&&(t.setRenderTargetTextures(p,Ht.colorTexture,u.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(p))}let At=R[gt];At===void 0&&(At=new Pe,At.layers.enable(gt),At.viewport=new Qt,R[gt]=At),At.matrix.fromArray(bt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(bt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),gt===0&&(w.matrix.copy(At.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),mt===!0&&w.cameras.push(At)}}for(let ht=0;ht<b.length;ht++){const mt=v[ht],gt=b[ht];mt!==null&&gt!==void 0&&gt.update(mt,H,c||o)}Z&&Z(O,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}const J=new Oh;J.setAnimationLoop(nt),this.setAnimationLoop=function(O){Z=O},this.dispose=function(){}}}function Lv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Uh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ee&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ee&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ee&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Dv(n,t,e,i){let r={},s={},o=[];const a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,v){const M=v.program;i.uniformBlockBinding(b,M)}function c(b,v){let M=r[b.id];M===void 0&&(g(b),M=h(b),r[b.id]=M,b.addEventListener("dispose",m));const E=v.program;i.updateUBOMapping(b,E);const R=t.render.frame;s[b.id]!==R&&(u(b),s[b.id]=R)}function h(b){const v=d();b.__bindingPointIndex=v;const M=n.createBuffer(),E=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const v=r[b.id],M=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let R=0,w=M.length;R<w;R++){const U=M[R];if(f(U,R,E)===!0){const x=U.__offset,S=Array.isArray(U.value)?U.value:[U.value];let X=0;for(let Y=0;Y<S.length;Y++){const N=S[Y],D=_(N);typeof N=="number"?(U.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,x+X,U.__data)):N.isMatrix3?(U.__data[0]=N.elements[0],U.__data[1]=N.elements[1],U.__data[2]=N.elements[2],U.__data[3]=N.elements[0],U.__data[4]=N.elements[3],U.__data[5]=N.elements[4],U.__data[6]=N.elements[5],U.__data[7]=N.elements[0],U.__data[8]=N.elements[6],U.__data[9]=N.elements[7],U.__data[10]=N.elements[8],U.__data[11]=N.elements[0]):(N.toArray(U.__data,X),X+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,x,U.__data)}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,v,M){const E=b.value;if(M[v]===void 0){if(typeof E=="number")M[v]=E;else{const R=Array.isArray(E)?E:[E],w=[];for(let U=0;U<R.length;U++)w.push(R[U].clone());M[v]=w}return!0}else if(typeof E=="number"){if(M[v]!==E)return M[v]=E,!0}else{const R=Array.isArray(M[v])?M[v]:[M[v]],w=Array.isArray(E)?E:[E];for(let U=0;U<R.length;U++){const x=R[U];if(x.equals(w[U])===!1)return x.copy(w[U]),!0}}return!1}function g(b){const v=b.uniforms;let M=0;const E=16;let R=0;for(let w=0,U=v.length;w<U;w++){const x=v[w],S={boundary:0,storage:0},X=Array.isArray(x.value)?x.value:[x.value];for(let Y=0,N=X.length;Y<N;Y++){const D=X[Y],F=_(D);S.boundary+=F.boundary,S.storage+=F.storage}if(x.__data=new Float32Array(S.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=M,w>0){R=M%E;const Y=E-R;R!==0&&Y-S.boundary<0&&(M+=E-R,x.__offset=M)}M+=S.storage}return R=M%E,R>0&&(M+=E-R),b.__size=M,b.__cache={},this}function _(b){const v={boundary:0,storage:0};return typeof b=="number"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){const v=b.target;v.removeEventListener("dispose",m);const M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(const b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Vh{constructor(t={}){const{canvas:e=Tp(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputColorSpace=Jt,this._useLegacyLights=!1,this.toneMapping=En,this.toneMappingExposure=1;const v=this;let M=!1,E=0,R=0,w=null,U=-1,x=null;const S=new Qt,X=new Qt;let Y=null;const N=new $t(0);let D=0,F=e.width,V=e.height,W=1,Z=null,nt=null;const J=new Qt(0,0,F,V),O=new Qt(0,0,F,V);let H=!1;const ht=new _a;let mt=!1,gt=!1,bt=null;const Tt=new ne,At=new st,Ht=new L,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Rt(){return w===null?W:1}let C=i;function ut(T,B){for(let j=0;j<T.length;j++){const z=T[j],K=e.getContext(z,B);if(K!==null)return K}return null}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${da}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",q,!1),e.addEventListener("webglcontextcreationerror",rt,!1),C===null){const B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),C=ut(B,T),C===null)throw ut(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,at,et,wt,Mt,yt,Pt,kt,Zt,A,y,G,ot,it,lt,Et,ct,$,P,tt,xt,ft,vt,Ut;function Vt(){Q=new H0(C),at=new N0(C,Q,t),Q.init(at),ft=new wv(C,Q,at),et=new Ev(C,Q,at),wt=new $0(C),Mt=new cv,yt=new bv(C,Q,et,Mt,at,ft,wt),Pt=new k0(v),kt=new G0(v),Zt=new em(C,at),vt=new U0(C,Q,Zt,at),A=new V0(C,Zt,wt,vt),y=new j0(C,A,Zt,wt),P=new Y0(C,at,yt),Et=new O0(Mt),G=new lv(v,Pt,kt,Q,at,vt,Et),ot=new Lv(v,Mt),it=new uv,lt=new _v(Q,at),$=new I0(v,Pt,kt,et,y,u,l),ct=new Sv(v,y,at),Ut=new Dv(C,wt,at,et),tt=new F0(C,Q,wt,at),xt=new W0(C,Q,wt,at),wt.programs=G.programs,v.capabilities=at,v.extensions=Q,v.properties=Mt,v.renderLists=it,v.shadowMap=ct,v.state=et,v.info=wt}Vt();const I=new Pv(v,C);this.xr=I,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(F,V,!1))},this.getSize=function(T){return T.set(F,V)},this.setSize=function(T,B,j=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,V=B,e.width=Math.floor(T*W),e.height=Math.floor(B*W),j===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(F*W,V*W).floor()},this.setDrawingBufferSize=function(T,B,j){F=T,V=B,W=j,e.width=Math.floor(T*j),e.height=Math.floor(B*j),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,B,j,z){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,B,j,z),et.viewport(S.copy(J).multiplyScalar(W).floor())},this.getScissor=function(T){return T.copy(O)},this.setScissor=function(T,B,j,z){T.isVector4?O.set(T.x,T.y,T.z,T.w):O.set(T,B,j,z),et.scissor(X.copy(O).multiplyScalar(W).floor())},this.getScissorTest=function(){return H},this.setScissorTest=function(T){et.setScissorTest(H=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor.apply($,arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha.apply($,arguments)},this.clear=function(T=!0,B=!0,j=!0){let z=0;if(T){let K=!1;if(w!==null){const St=w.texture.format;K=St===Eh||St===Sh||St===yh}if(K){const St=w.texture.type,Ct=St===bn||St===Mn||St===fa||St===kn||St===xh||St===Mh,Dt=$.getClearColor(),It=$.getClearAlpha(),zt=Dt.r,Lt=Dt.g,Ft=Dt.b;Ct?(f[0]=zt,f[1]=Lt,f[2]=Ft,f[3]=It,C.clearBufferuiv(C.COLOR,0,f)):(g[0]=zt,g[1]=Lt,g[2]=Ft,g[3]=It,C.clearBufferiv(C.COLOR,0,g))}else z|=C.COLOR_BUFFER_BIT}B&&(z|=C.DEPTH_BUFFER_BIT),j&&(z|=C.STENCIL_BUFFER_BIT),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",q,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),it.dispose(),lt.dispose(),Mt.dispose(),Pt.dispose(),kt.dispose(),y.dispose(),vt.dispose(),Ut.dispose(),G.dispose(),I.dispose(),I.removeEventListener("sessionstart",Kt),I.removeEventListener("sessionend",qe),bt&&(bt.dispose(),bt=null),_e.stop()};function _t(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const T=wt.autoReset,B=ct.enabled,j=ct.autoUpdate,z=ct.needsUpdate,K=ct.type;Vt(),wt.autoReset=T,ct.enabled=B,ct.autoUpdate=j,ct.needsUpdate=z,ct.type=K}function rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){const B=T.target;B.removeEventListener("dispose",dt),Bt(B)}function Bt(T){Xt(T),Mt.remove(T)}function Xt(T){const B=Mt.get(T).programs;B!==void 0&&(B.forEach(function(j){G.releaseProgram(j)}),T.isShaderMaterial&&G.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,j,z,K,St){B===null&&(B=qt);const Ct=K.isMesh&&K.matrixWorld.determinant()<0,Dt=su(T,B,j,z,K);et.setMaterial(z,Ct);let It=j.index,zt=1;if(z.wireframe===!0){if(It=A.getWireframeAttribute(j),It===void 0)return;zt=2}const Lt=j.drawRange,Ft=j.attributes.position;let ee=Lt.start*zt,ie=(Lt.start+Lt.count)*zt;St!==null&&(ee=Math.max(ee,St.start*zt),ie=Math.min(ie,(St.start+St.count)*zt)),It!==null?(ee=Math.max(ee,0),ie=Math.min(ie,It.count)):Ft!=null&&(ee=Math.max(ee,0),ie=Math.min(ie,Ft.count));const De=ie-ee;if(De<0||De===1/0)return;vt.setup(K,z,Dt,j,It);let Qe,se=tt;if(It!==null&&(Qe=Zt.get(It),se=xt,se.setIndex(Qe)),K.isMesh)z.wireframe===!0?(et.setLineWidth(z.wireframeLinewidth*Rt()),se.setMode(C.LINES)):se.setMode(C.TRIANGLES);else if(K.isLine){let Gt=z.linewidth;Gt===void 0&&(Gt=1),et.setLineWidth(Gt*Rt()),K.isLineSegments?se.setMode(C.LINES):K.isLineLoop?se.setMode(C.LINE_LOOP):se.setMode(C.LINE_STRIP)}else K.isPoints?se.setMode(C.POINTS):K.isSprite&&se.setMode(C.TRIANGLES);if(K.isInstancedMesh)se.renderInstances(ee,De,K.count);else if(j.isInstancedBufferGeometry){const Gt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fs=Math.min(j.instanceCount,Gt);se.renderInstances(ee,De,Fs)}else se.render(ee,De)},this.compile=function(T,B){function j(z,K,St){z.transparent===!0&&z.side===cn&&z.forceSinglePass===!1?(z.side=Ee,z.needsUpdate=!0,Rr(z,K,St),z.side=Tn,z.needsUpdate=!0,Rr(z,K,St),z.side=cn):Rr(z,K,St)}m=lt.get(T),m.init(),b.push(m),T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights(v._useLegacyLights),T.traverse(function(z){const K=z.material;if(K)if(Array.isArray(K))for(let St=0;St<K.length;St++){const Ct=K[St];j(Ct,T,z)}else j(K,T,z)}),b.pop(),m=null};let Yt=null;function we(T){Yt&&Yt(T)}function Kt(){_e.stop()}function qe(){_e.start()}const _e=new Oh;_e.setAnimationLoop(we),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(T){Yt=T,I.setAnimationLoop(T),T===null?_e.stop():_e.start()},I.addEventListener("sessionstart",Kt),I.addEventListener("sessionend",qe),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(B),B=I.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,w),m=lt.get(T,b.length),m.init(),b.push(m),Tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ht.setFromProjectionMatrix(Tt),gt=this.localClippingEnabled,mt=Et.init(this.clippingPlanes,gt),_=it.get(T,p.length),_.init(),p.push(_),ba(T,B,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(Z,nt),this.info.render.frame++,mt===!0&&Et.beginShadows();const j=m.state.shadowsArray;if(ct.render(j,T,B),mt===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset(),$.render(_,T),m.setupLights(v._useLegacyLights),B.isArrayCamera){const z=B.cameras;for(let K=0,St=z.length;K<St;K++){const Ct=z[K];Ta(_,T,Ct,Ct.viewport)}}else Ta(_,T,B);w!==null&&(yt.updateMultisampleRenderTarget(w),yt.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(v,T,B),vt.resetDefaultState(),U=-1,x=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function ba(T,B,j,z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ht.intersectsSprite(T)){z&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);const Ct=y.update(T),Dt=T.material;Dt.visible&&_.push(T,Ct,Dt,j,Ht.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ht.intersectsObject(T))){const Ct=y.update(T),Dt=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ht.copy(Ct.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(Dt)){const It=Ct.groups;for(let zt=0,Lt=It.length;zt<Lt;zt++){const Ft=It[zt],ee=Dt[Ft.materialIndex];ee&&ee.visible&&_.push(T,Ct,ee,j,Ht.z,Ft)}}else Dt.visible&&_.push(T,Ct,Dt,j,Ht.z,null)}}const St=T.children;for(let Ct=0,Dt=St.length;Ct<Dt;Ct++)ba(St[Ct],B,j,z)}function Ta(T,B,j,z){const K=T.opaque,St=T.transmissive,Ct=T.transparent;m.setupLightsView(j),mt===!0&&Et.setGlobalState(v.clippingPlanes,j),St.length>0&&ru(K,St,B,j),z&&et.viewport(S.copy(z)),K.length>0&&Ar(K,B,j),St.length>0&&Ar(St,B,j),Ct.length>0&&Ar(Ct,B,j),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function ru(T,B,j,z){const K=at.isWebGL2;bt===null&&(bt=new Xn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?pr:bn,minFilter:fr,samples:K?4:0})),v.getDrawingBufferSize(At),K?bt.setSize(At.x,At.y):bt.setSize(gs(At.x),gs(At.y));const St=v.getRenderTarget();v.setRenderTarget(bt),v.getClearColor(N),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();const Ct=v.toneMapping;v.toneMapping=En,Ar(T,j,z),yt.updateMultisampleRenderTarget(bt),yt.updateRenderTargetMipmap(bt);let Dt=!1;for(let It=0,zt=B.length;It<zt;It++){const Lt=B[It],Ft=Lt.object,ee=Lt.geometry,ie=Lt.material,De=Lt.group;if(ie.side===cn&&Ft.layers.test(z.layers)){const Qe=ie.side;ie.side=Ee,ie.needsUpdate=!0,wa(Ft,j,z,ee,ie,De),ie.side=Qe,ie.needsUpdate=!0,Dt=!0}}Dt===!0&&(yt.updateMultisampleRenderTarget(bt),yt.updateRenderTargetMipmap(bt)),v.setRenderTarget(St),v.setClearColor(N,D),v.toneMapping=Ct}function Ar(T,B,j){const z=B.isScene===!0?B.overrideMaterial:null;for(let K=0,St=T.length;K<St;K++){const Ct=T[K],Dt=Ct.object,It=Ct.geometry,zt=z===null?Ct.material:z,Lt=Ct.group;Dt.layers.test(j.layers)&&wa(Dt,B,j,It,zt,Lt)}}function wa(T,B,j,z,K,St){T.onBeforeRender(v,B,j,z,K,St),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(v,B,j,z,T,St),K.transparent===!0&&K.side===cn&&K.forceSinglePass===!1?(K.side=Ee,K.needsUpdate=!0,v.renderBufferDirect(j,B,z,K,T,St),K.side=Tn,K.needsUpdate=!0,v.renderBufferDirect(j,B,z,K,T,St),K.side=cn):v.renderBufferDirect(j,B,z,K,T,St),T.onAfterRender(v,B,j,z,K,St)}function Rr(T,B,j){B.isScene!==!0&&(B=qt);const z=Mt.get(T),K=m.state.lights,St=m.state.shadowsArray,Ct=K.state.version,Dt=G.getParameters(T,K.state,St,B,j),It=G.getProgramCacheKey(Dt);let zt=z.programs;z.environment=T.isMeshStandardMaterial?B.environment:null,z.fog=B.fog,z.envMap=(T.isMeshStandardMaterial?kt:Pt).get(T.envMap||z.environment),zt===void 0&&(T.addEventListener("dispose",dt),zt=new Map,z.programs=zt);let Lt=zt.get(It);if(Lt!==void 0){if(z.currentProgram===Lt&&z.lightsStateVersion===Ct)return Aa(T,Dt),Lt}else Dt.uniforms=G.getUniforms(T),T.onBuild(j,Dt,v),T.onBeforeCompile(Dt,v),Lt=G.acquireProgram(Dt,It),zt.set(It,Lt),z.uniforms=Dt.uniforms;const Ft=z.uniforms;(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=Et.uniform),Aa(T,Dt),z.needsLights=au(T),z.lightsStateVersion=Ct,z.needsLights&&(Ft.ambientLightColor.value=K.state.ambient,Ft.lightProbe.value=K.state.probe,Ft.directionalLights.value=K.state.directional,Ft.directionalLightShadows.value=K.state.directionalShadow,Ft.spotLights.value=K.state.spot,Ft.spotLightShadows.value=K.state.spotShadow,Ft.rectAreaLights.value=K.state.rectArea,Ft.ltc_1.value=K.state.rectAreaLTC1,Ft.ltc_2.value=K.state.rectAreaLTC2,Ft.pointLights.value=K.state.point,Ft.pointLightShadows.value=K.state.pointShadow,Ft.hemisphereLights.value=K.state.hemi,Ft.directionalShadowMap.value=K.state.directionalShadowMap,Ft.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ft.spotShadowMap.value=K.state.spotShadowMap,Ft.spotLightMatrix.value=K.state.spotLightMatrix,Ft.spotLightMap.value=K.state.spotLightMap,Ft.pointShadowMap.value=K.state.pointShadowMap,Ft.pointShadowMatrix.value=K.state.pointShadowMatrix);const ee=Lt.getUniforms(),ie=as.seqWithValue(ee.seq,Ft);return z.currentProgram=Lt,z.uniformsList=ie,Lt}function Aa(T,B){const j=Mt.get(T);j.outputColorSpace=B.outputColorSpace,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function su(T,B,j,z,K){B.isScene!==!0&&(B=qt),yt.resetTextureUnits();const St=B.fog,Ct=z.isMeshStandardMaterial?B.environment:null,Dt=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ze,It=(z.isMeshStandardMaterial?kt:Pt).get(z.envMap||Ct),zt=z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Lt=!!j.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ft=!!j.morphAttributes.position,ee=!!j.morphAttributes.normal,ie=!!j.morphAttributes.color;let De=En;z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(De=v.toneMapping);const Qe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,se=Qe!==void 0?Qe.length:0,Gt=Mt.get(z),Fs=m.state.lights;if(mt===!0&&(gt===!0||T!==x)){const Ae=T===x&&z.id===U;Et.setState(z,T,Ae)}let oe=!1;z.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Fs.state.version||Gt.outputColorSpace!==Dt||K.isInstancedMesh&&Gt.instancing===!1||!K.isInstancedMesh&&Gt.instancing===!0||K.isSkinnedMesh&&Gt.skinning===!1||!K.isSkinnedMesh&&Gt.skinning===!0||K.isInstancedMesh&&Gt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Gt.instancingColor===!1&&K.instanceColor!==null||Gt.envMap!==It||z.fog===!0&&Gt.fog!==St||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Et.numPlanes||Gt.numIntersection!==Et.numIntersection)||Gt.vertexAlphas!==zt||Gt.vertexTangents!==Lt||Gt.morphTargets!==Ft||Gt.morphNormals!==ee||Gt.morphColors!==ie||Gt.toneMapping!==De||at.isWebGL2===!0&&Gt.morphTargetsCount!==se)&&(oe=!0):(oe=!0,Gt.__version=z.version);let An=Gt.currentProgram;oe===!0&&(An=Rr(z,B,K));let Ra=!1,Wi=!1,Ns=!1;const ve=An.getUniforms(),Rn=Gt.uniforms;if(et.useProgram(An.program)&&(Ra=!0,Wi=!0,Ns=!0),z.id!==U&&(U=z.id,Wi=!0),Ra||x!==T){ve.setValue(C,"projectionMatrix",T.projectionMatrix),ve.setValue(C,"viewMatrix",T.matrixWorldInverse);const Ae=ve.map.cameraPosition;Ae!==void 0&&Ae.setValue(C,Ht.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&ve.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ve.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Wi=!0,Ns=!0)}if(K.isSkinnedMesh){ve.setOptional(C,K,"bindMatrix"),ve.setOptional(C,K,"bindMatrixInverse");const Ae=K.skeleton;Ae&&(at.floatVertexTextures?(Ae.boneTexture===null&&Ae.computeBoneTexture(),ve.setValue(C,"boneTexture",Ae.boneTexture,yt),ve.setValue(C,"boneTextureSize",Ae.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Os=j.morphAttributes;if((Os.position!==void 0||Os.normal!==void 0||Os.color!==void 0&&at.isWebGL2===!0)&&P.update(K,j,An),(Wi||Gt.receiveShadow!==K.receiveShadow)&&(Gt.receiveShadow=K.receiveShadow,ve.setValue(C,"receiveShadow",K.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Rn.envMap.value=It,Rn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Wi&&(ve.setValue(C,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&ou(Rn,Ns),St&&z.fog===!0&&ot.refreshFogUniforms(Rn,St),ot.refreshMaterialUniforms(Rn,z,W,V,bt),as.upload(C,Gt.uniformsList,Rn,yt)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(as.upload(C,Gt.uniformsList,Rn,yt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ve.setValue(C,"center",K.center),ve.setValue(C,"modelViewMatrix",K.modelViewMatrix),ve.setValue(C,"normalMatrix",K.normalMatrix),ve.setValue(C,"modelMatrix",K.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Ae=z.uniformsGroups;for(let ks=0,lu=Ae.length;ks<lu;ks++)if(at.isWebGL2){const Ca=Ae[ks];Ut.update(Ca,An),Ut.bind(Ca,An)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return An}function ou(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function au(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,B,j){Mt.get(T.texture).__webglTexture=B,Mt.get(T.depthTexture).__webglTexture=j;const z=Mt.get(T);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=j===void 0,z.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,B){const j=Mt.get(T);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,j=0){w=T,E=B,R=j;let z=!0,K=null,St=!1,Ct=!1;if(T){const It=Mt.get(T);It.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(C.FRAMEBUFFER,null),z=!1):It.__webglFramebuffer===void 0?yt.setupRenderTarget(T):It.__hasExternalTextures&&yt.rebindTextures(T,Mt.get(T.texture).__webglTexture,Mt.get(T.depthTexture).__webglTexture);const zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ct=!0);const Lt=Mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[B])?K=Lt[B][j]:K=Lt[B],St=!0):at.isWebGL2&&T.samples>0&&yt.useMultisampledRTT(T)===!1?K=Mt.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?K=Lt[j]:K=Lt,S.copy(T.viewport),X.copy(T.scissor),Y=T.scissorTest}else S.copy(J).multiplyScalar(W).floor(),X.copy(O).multiplyScalar(W).floor(),Y=H;if(et.bindFramebuffer(C.FRAMEBUFFER,K)&&at.drawBuffers&&z&&et.drawBuffers(T,K),et.viewport(S),et.scissor(X),et.setScissorTest(Y),St){const It=Mt.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,j)}else if(Ct){const It=Mt.get(T.texture),zt=B||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,It.__webglTexture,j||0,zt)}U=-1},this.readRenderTargetPixels=function(T,B,j,z,K,St,Ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){et.bindFramebuffer(C.FRAMEBUFFER,Dt);try{const It=T.texture,zt=It.format,Lt=It.type;if(zt!==Xe&&ft.convert(zt)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ft=Lt===pr&&(Q.has("EXT_color_buffer_half_float")||at.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Lt!==bn&&ft.convert(Lt)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Lt===yn&&(at.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Ft){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-z&&j>=0&&j<=T.height-K&&C.readPixels(B,j,z,K,ft.convert(zt),ft.convert(Lt),St)}finally{const It=w!==null?Mt.get(w).__webglFramebuffer:null;et.bindFramebuffer(C.FRAMEBUFFER,It)}}},this.copyFramebufferToTexture=function(T,B,j=0){const z=Math.pow(2,-j),K=Math.floor(B.image.width*z),St=Math.floor(B.image.height*z);yt.setTexture2D(B,0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,T.x,T.y,K,St),et.unbindTexture()},this.copyTextureToTexture=function(T,B,j,z=0){const K=B.image.width,St=B.image.height,Ct=ft.convert(j.format),Dt=ft.convert(j.type);yt.setTexture2D(j,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,j.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,j.unpackAlignment),B.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,z,T.x,T.y,K,St,Ct,Dt,B.image.data):B.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,z,T.x,T.y,B.mipmaps[0].width,B.mipmaps[0].height,Ct,B.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,z,T.x,T.y,Ct,Dt,B.image),z===0&&j.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(T,B,j,z,K=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const St=T.max.x-T.min.x+1,Ct=T.max.y-T.min.y+1,Dt=T.max.z-T.min.z+1,It=ft.convert(z.format),zt=ft.convert(z.type);let Lt;if(z.isData3DTexture)yt.setTexture3D(z,0),Lt=C.TEXTURE_3D;else if(z.isDataArrayTexture)yt.setTexture2DArray(z,0),Lt=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);const Ft=C.getParameter(C.UNPACK_ROW_LENGTH),ee=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ie=C.getParameter(C.UNPACK_SKIP_PIXELS),De=C.getParameter(C.UNPACK_SKIP_ROWS),Qe=C.getParameter(C.UNPACK_SKIP_IMAGES),se=j.isCompressedTexture?j.mipmaps[0]:j.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,se.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,se.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,T.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,T.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,T.min.z),j.isDataTexture||j.isData3DTexture?C.texSubImage3D(Lt,K,B.x,B.y,B.z,St,Ct,Dt,It,zt,se.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(Lt,K,B.x,B.y,B.z,St,Ct,Dt,It,se.data)):C.texSubImage3D(Lt,K,B.x,B.y,B.z,St,Ct,Dt,It,zt,se),C.pixelStorei(C.UNPACK_ROW_LENGTH,Ft),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ee),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ie),C.pixelStorei(C.UNPACK_SKIP_ROWS,De),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Qe),K===0&&z.generateMipmaps&&C.generateMipmap(Lt),et.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?yt.setTextureCube(T,0):T.isData3DTexture?yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?yt.setTexture2DArray(T,0):yt.setTexture2D(T,0),et.unbindTexture()},this.resetState=function(){E=0,R=0,w=null,et.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(t){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!t}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Jt?zn:bh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===zn?Jt:Ze}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Iv extends Vh{}Iv.prototype.isWebGL1Renderer=!0;class Wh extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class $h extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nc=new ne,qo=new ma,Qr=new Ps,ts=new L;class Uv extends fe{constructor(t=new Oe,e=new $h){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),Qr.radius+=s,t.ray.intersectsSphere(Qr)===!1)return;nc.copy(r).invert(),qo.copy(t.ray).applyMatrix4(nc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);ts.fromBufferAttribute(d,m),ic(ts,m,l,r,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)ts.fromBufferAttribute(d,g),ic(ts,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ic(n,t,e,i,r,s,o){const a=qo.distanceSqToPoint(n);if(a<e){const l=new L;qo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class Fv extends Te{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Je{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const h=i[r],u=i[r+1]-h,f=(o-h)/u;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new st:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new L,r=[],s=[],o=[],a=new L,l=new ne;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(de(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(de(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xa extends Je{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){const i=e||new st,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nv extends xa{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ma(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,r(o,a,u,f)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const es=new L,yo=new Ma,So=new Ma,Eo=new Ma;class Ov extends Je{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new L){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(es.subVectors(r[0],r[1]).add(r[0]),c=es);const d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(es.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=es),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),yo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),So.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),Eo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(yo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),So.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Eo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(yo.calc(l),So.calc(l),Eo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new L().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rc(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function kv(n,t){const e=1-n;return e*e*t}function Bv(n,t){return 2*(1-n)*n*t}function zv(n,t){return n*n*t}function or(n,t,e,i){return kv(n,t)+Bv(n,e)+zv(n,i)}function Gv(n,t){const e=1-n;return e*e*e*t}function Hv(n,t){const e=1-n;return 3*e*e*n*t}function Vv(n,t){return 3*(1-n)*n*n*t}function Wv(n,t){return n*n*n*t}function ar(n,t,e,i,r){return Gv(n,t)+Hv(n,e)+Vv(n,i)+Wv(n,r)}class Xh extends Je{constructor(t=new st,e=new st,i=new st,r=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new st){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,r.x,s.x,o.x,a.x),ar(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $v extends Je{constructor(t=new L,e=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new L){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,r.x,s.x,o.x,a.x),ar(t,r.y,s.y,o.y,a.y),ar(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ya extends Je{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xv extends Je{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends Je{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(or(t,r.x,s.x,o.x),or(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qv extends Je{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(or(t,r.x,s.x,o.x),or(t,r.y,s.y,o.y),or(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yh extends Je{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(rc(a,l.x,c.x,h.x,d.x),rc(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new st().fromArray(r))}return this}}var jh=Object.freeze({__proto__:null,ArcCurve:Nv,CatmullRomCurve3:Ov,CubicBezierCurve:Xh,CubicBezierCurve3:$v,EllipseCurve:xa,LineCurve:ya,LineCurve3:Xv,QuadraticBezierCurve:qh,QuadraticBezierCurve3:qv,SplineCurve:Yh});class Yv extends Je{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new ya(e,t))}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new jh[r.type]().fromJSON(r))}return this}}class Yo extends Yv{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ya(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new qh(this.currentPoint.clone(),new st(t,e),new st(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new Xh(this.currentPoint.clone(),new st(t,e),new st(i,r),new st(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Yh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){const c=new xa(t,e,i,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Sa extends Oe{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=i/2;let p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function b(){const M=new L,E=new L;let R=0;const w=(e-t)/i;for(let U=0;U<=s;U++){const x=[],S=U/s,X=S*(e-t)+t;for(let Y=0;Y<=r;Y++){const N=Y/r,D=N*l+a,F=Math.sin(D),V=Math.cos(D);E.x=X*F,E.y=-S*i+m,E.z=X*V,d.push(E.x,E.y,E.z),M.set(F,w,V).normalize(),u.push(M.x,M.y,M.z),f.push(N,1-S),x.push(g++)}_.push(x)}for(let U=0;U<r;U++)for(let x=0;x<s;x++){const S=_[x][U],X=_[x+1][U],Y=_[x+1][U+1],N=_[x][U+1];h.push(S,X,N),h.push(X,Y,N),R+=6}c.addGroup(p,R,0),p+=R}function v(M){const E=g,R=new st,w=new L;let U=0;const x=M===!0?t:e,S=M===!0?1:-1;for(let Y=1;Y<=r;Y++)d.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const X=g;for(let Y=0;Y<=r;Y++){const D=Y/r*l+a,F=Math.cos(D),V=Math.sin(D);w.x=x*V,w.y=m*S,w.z=x*F,d.push(w.x,w.y,w.z),u.push(0,S,0),R.x=F*.5+.5,R.y=V*.5*S+.5,f.push(R.x,R.y),g++}for(let Y=0;Y<r;Y++){const N=E+Y,D=X+Y;M===!0?h.push(D,D+1,N):h.push(D+1,D,N),U+=3}c.addGroup(p,U,M===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kh extends Yo{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Yo().fromJSON(r))}return this}}const jv={triangulate:function(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Zh(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,d,u,f;if(i&&(s=tx(n,t,s,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<r;g+=e)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return gr(s,o,e,a,l,f,0),o}};function Zh(n,t,e,i,r){let s,o;if(r===ux(n,t,e,i)>0)for(s=t;s<e;s+=i)o=sc(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=sc(s,n[s],n[s+1],o);return o&&Us(o,o.next)&&(vr(o),o=o.next),o}function jn(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Us(e,e.next)||te(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function gr(n,t,e,i,r,s,o){if(!n)return;!o&&s&&sx(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?Zv(n,i,r,s):Kv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),vr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Jv(jn(n),t,e),gr(n,t,e,i,r,s,2)):o===2&&Qv(n,t,e,i,r,s):gr(jn(n),t,e,i,r,s,1);break}}}function Kv(n){const t=n.prev,e=n,i=n.next;if(te(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=r<s?r<o?r:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,u=r>s?r>o?r:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Pi(r,a,s,l,o,c,g.x,g.y)&&te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zv(n,t,e,i){const r=n.prev,s=n,o=n.next;if(te(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,d=s.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,_=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=jo(f,g,t,e,i),b=jo(_,m,t,e,i);let v=n.prevZ,M=n.nextZ;for(;v&&v.z>=p&&M&&M.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Pi(a,h,l,d,c,u,v.x,v.y)&&te(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Pi(a,h,l,d,c,u,M.x,M.y)&&te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Pi(a,h,l,d,c,u,v.x,v.y)&&te(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Pi(a,h,l,d,c,u,M.x,M.y)&&te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Jv(n,t,e){let i=n;do{const r=i.prev,s=i.next.next;!Us(r,s)&&Jh(r,i,i.next,s)&&_r(r,s)&&_r(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),vr(i),vr(i.next),i=n=s),i=i.next}while(i!==n);return jn(i)}function Qv(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lx(o,a)){let l=Qh(o,a);o=jn(o,o.next),l=jn(l,l.next),gr(o,t,e,i,r,s,0),gr(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function tx(n,t,e,i){const r=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Zh(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(ax(c));for(r.sort(ex),s=0;s<r.length;s++)e=nx(r[s],e);return e}function ex(n,t){return n.x-t.x}function nx(n,t){const e=ix(n,t);if(!e)return t;const i=Qh(e,n);return jn(i,i.next),jn(e,e.next)}function ix(n,t){let e=t,i=-1/0,r;const s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>i&&(i=u,r=e.x<e.next.x?e:e.next,u===s))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0,d;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Pi(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(s-e.x),_r(e,n)&&(d<h||d===h&&(e.x>r.x||e.x===r.x&&rx(r,e)))&&(r=e,h=d)),e=e.next;while(e!==a);return r}function rx(n,t){return te(n.prev,n,t.prev)<0&&te(t.next,n,n.next)<0}function sx(n,t,e,i){let r=n;do r.z===0&&(r.z=jo(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ox(r)}function ox(n){let t,e,i,r,s,o,a,l,c=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(o>1);return n}function jo(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ax(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Pi(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function lx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!cx(n,t)&&(_r(n,t)&&_r(t,n)&&hx(n,t)&&(te(n.prev,n,t.prev)||te(n,t.prev,t))||Us(n,t)&&te(n.prev,n,n.next)>0&&te(t.prev,t,t.next)>0)}function te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Us(n,t){return n.x===t.x&&n.y===t.y}function Jh(n,t,e,i){const r=is(te(n,t,e)),s=is(te(n,t,i)),o=is(te(e,i,n)),a=is(te(e,i,t));return!!(r!==s&&o!==a||r===0&&ns(n,e,t)||s===0&&ns(n,i,t)||o===0&&ns(e,n,i)||a===0&&ns(e,t,i))}function ns(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function is(n){return n>0?1:n<0?-1:0}function cx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _r(n,t){return te(n.prev,n,n.next)<0?te(n,t,n.next)>=0&&te(n,n.prev,t)>=0:te(n,t,n.prev)<0||te(n,n.next,t)<0}function hx(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qh(n,t){const e=new Ko(n.i,n.x,n.y),i=new Ko(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function sc(n,t,e,i){const r=new Ko(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ko(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ux(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class lr{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return lr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];oc(t),ac(i,t);let o=t.length;e.forEach(oc);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,ac(i,e[l]);const a=jv.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function oc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ac(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class xr extends Oe{constructor(t=new Kh([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:dx;let v,M=!1,E,R,w,U;p&&(v=p.getSpacedPoints(h),M=!0,u=!1,E=p.computeFrenetFrames(h,!1),R=new L,w=new L,U=new L),u||(m=0,f=0,g=0,_=0);const x=a.extractPoints(c);let S=x.shape;const X=x.holes;if(!lr.isClockWise(S)){S=S.reverse();for(let C=0,ut=X.length;C<ut;C++){const Q=X[C];lr.isClockWise(Q)&&(X[C]=Q.reverse())}}const N=lr.triangulateShape(S,X),D=S;for(let C=0,ut=X.length;C<ut;C++){const Q=X[C];S=S.concat(Q)}function F(C,ut,Q){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(ut,Q)}const V=S.length,W=N.length;function Z(C,ut,Q){let at,et,wt;const Mt=C.x-ut.x,yt=C.y-ut.y,Pt=Q.x-C.x,kt=Q.y-C.y,Zt=Mt*Mt+yt*yt,A=Mt*kt-yt*Pt;if(Math.abs(A)>Number.EPSILON){const y=Math.sqrt(Zt),G=Math.sqrt(Pt*Pt+kt*kt),ot=ut.x-yt/y,it=ut.y+Mt/y,lt=Q.x-kt/G,Et=Q.y+Pt/G,ct=((lt-ot)*kt-(Et-it)*Pt)/(Mt*kt-yt*Pt);at=ot+Mt*ct-C.x,et=it+yt*ct-C.y;const $=at*at+et*et;if($<=2)return new st(at,et);wt=Math.sqrt($/2)}else{let y=!1;Mt>Number.EPSILON?Pt>Number.EPSILON&&(y=!0):Mt<-Number.EPSILON?Pt<-Number.EPSILON&&(y=!0):Math.sign(yt)===Math.sign(kt)&&(y=!0),y?(at=-yt,et=Mt,wt=Math.sqrt(Zt)):(at=Mt,et=yt,wt=Math.sqrt(Zt/2))}return new st(at/wt,et/wt)}const nt=[];for(let C=0,ut=D.length,Q=ut-1,at=C+1;C<ut;C++,Q++,at++)Q===ut&&(Q=0),at===ut&&(at=0),nt[C]=Z(D[C],D[Q],D[at]);const J=[];let O,H=nt.concat();for(let C=0,ut=X.length;C<ut;C++){const Q=X[C];O=[];for(let at=0,et=Q.length,wt=et-1,Mt=at+1;at<et;at++,wt++,Mt++)wt===et&&(wt=0),Mt===et&&(Mt=0),O[at]=Z(Q[at],Q[wt],Q[Mt]);J.push(O),H=H.concat(O)}for(let C=0;C<m;C++){const ut=C/m,Q=f*Math.cos(ut*Math.PI/2),at=g*Math.sin(ut*Math.PI/2)+_;for(let et=0,wt=D.length;et<wt;et++){const Mt=F(D[et],nt[et],at);Tt(Mt.x,Mt.y,-Q)}for(let et=0,wt=X.length;et<wt;et++){const Mt=X[et];O=J[et];for(let yt=0,Pt=Mt.length;yt<Pt;yt++){const kt=F(Mt[yt],O[yt],at);Tt(kt.x,kt.y,-Q)}}}const ht=g+_;for(let C=0;C<V;C++){const ut=u?F(S[C],H[C],ht):S[C];M?(w.copy(E.normals[0]).multiplyScalar(ut.x),R.copy(E.binormals[0]).multiplyScalar(ut.y),U.copy(v[0]).add(w).add(R),Tt(U.x,U.y,U.z)):Tt(ut.x,ut.y,0)}for(let C=1;C<=h;C++)for(let ut=0;ut<V;ut++){const Q=u?F(S[ut],H[ut],ht):S[ut];M?(w.copy(E.normals[C]).multiplyScalar(Q.x),R.copy(E.binormals[C]).multiplyScalar(Q.y),U.copy(v[C]).add(w).add(R),Tt(U.x,U.y,U.z)):Tt(Q.x,Q.y,d/h*C)}for(let C=m-1;C>=0;C--){const ut=C/m,Q=f*Math.cos(ut*Math.PI/2),at=g*Math.sin(ut*Math.PI/2)+_;for(let et=0,wt=D.length;et<wt;et++){const Mt=F(D[et],nt[et],at);Tt(Mt.x,Mt.y,d+Q)}for(let et=0,wt=X.length;et<wt;et++){const Mt=X[et];O=J[et];for(let yt=0,Pt=Mt.length;yt<Pt;yt++){const kt=F(Mt[yt],O[yt],at);M?Tt(kt.x,kt.y+v[h-1].y,v[h-1].x+Q):Tt(kt.x,kt.y,d+Q)}}}mt(),gt();function mt(){const C=r.length/3;if(u){let ut=0,Q=V*ut;for(let at=0;at<W;at++){const et=N[at];At(et[2]+Q,et[1]+Q,et[0]+Q)}ut=h+m*2,Q=V*ut;for(let at=0;at<W;at++){const et=N[at];At(et[0]+Q,et[1]+Q,et[2]+Q)}}else{for(let ut=0;ut<W;ut++){const Q=N[ut];At(Q[2],Q[1],Q[0])}for(let ut=0;ut<W;ut++){const Q=N[ut];At(Q[0]+V*h,Q[1]+V*h,Q[2]+V*h)}}i.addGroup(C,r.length/3-C,0)}function gt(){const C=r.length/3;let ut=0;bt(D,ut),ut+=D.length;for(let Q=0,at=X.length;Q<at;Q++){const et=X[Q];bt(et,ut),ut+=et.length}i.addGroup(C,r.length/3-C,1)}function bt(C,ut){let Q=C.length;for(;--Q>=0;){const at=Q;let et=Q-1;et<0&&(et=C.length-1);for(let wt=0,Mt=h+m*2;wt<Mt;wt++){const yt=V*wt,Pt=V*(wt+1),kt=ut+at+yt,Zt=ut+et+yt,A=ut+et+Pt,y=ut+at+Pt;Ht(kt,Zt,A,y)}}}function Tt(C,ut,Q){l.push(C),l.push(ut),l.push(Q)}function At(C,ut,Q){qt(C),qt(ut),qt(Q);const at=r.length/3,et=b.generateTopUV(i,r,at-3,at-2,at-1);Rt(et[0]),Rt(et[1]),Rt(et[2])}function Ht(C,ut,Q,at){qt(C),qt(ut),qt(at),qt(ut),qt(Q),qt(at);const et=r.length/3,wt=b.generateSideWallUV(i,r,et-6,et-3,et-2,et-1);Rt(wt[0]),Rt(wt[1]),Rt(wt[3]),Rt(wt[1]),Rt(wt[2]),Rt(wt[3])}function qt(C){r.push(l[C*3+0]),r.push(l[C*3+1]),r.push(l[C*3+2])}function Rt(C){s.push(C.x),s.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fx(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new jh[r.type]().fromJSON(r)),new xr(i,t.options)}}const dx={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new st(s,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[r*3],f=t[r*3+1],g=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-d),new st(u,1-g),new st(_,1-p)]:[new st(a,1-l),new st(h,1-d),new st(f,1-g),new st(m,1-p)]}};function fx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class px extends Qn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class vs extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ea extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class mx extends Ea{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bo=new ne,lc=new L,cc=new L;class tu{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _a,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(lc),cc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cc),e.updateMatrixWorld(),bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const hc=new ne,Ki=new L,To=new L;class gx extends tu{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ki.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ki),To.copy(i.position),To.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(To),i.updateMatrixWorld(),r.makeTranslation(-Ki.x,-Ki.y,-Ki.z),hc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc)}}class _x extends Ea{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new gx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vx extends tu{constructor(){super(new kh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wo extends Ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new vx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class uc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const dc=new st;class xx{constructor(t=new st(1/0,1/0),e=new st(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=dc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=da);class Mx{parse(t,e={}){e=Object.assign({binary:!1},e);const i=e.binary,r=[];let s=0;t.traverse(function(p){if(p.isMesh){const b=p.geometry,v=b.index,M=b.getAttribute("position");s+=v!==null?v.count/3:M.count/3,r.push({object3d:p,geometry:b})}});let o,a=80;if(i===!0){const p=s*2+s*3*4*4+80+4,b=new ArrayBuffer(p);o=new DataView(b),o.setUint32(a,s,!0),a+=4}else o="",o+=`solid exported
`;const l=new L,c=new L,h=new L,d=new L,u=new L,f=new L;for(let p=0,b=r.length;p<b;p++){const v=r[p].object3d,M=r[p].geometry,E=M.index,R=M.getAttribute("position");if(E!==null)for(let w=0;w<E.count;w+=3){const U=E.getX(w+0),x=E.getX(w+1),S=E.getX(w+2);g(U,x,S,R,v)}else for(let w=0;w<R.count;w+=3){const U=w+0,x=w+1,S=w+2;g(U,x,S,R,v)}}return i===!1&&(o+=`endsolid exported
`),o;function g(p,b,v,M,E){l.fromBufferAttribute(M,p),c.fromBufferAttribute(M,b),h.fromBufferAttribute(M,v),E.isSkinnedMesh===!0&&(E.applyBoneTransform(p,l),E.applyBoneTransform(b,c),E.applyBoneTransform(v,h)),l.applyMatrix4(E.matrixWorld),c.applyMatrix4(E.matrixWorld),h.applyMatrix4(E.matrixWorld),_(l,c,h),m(l),m(c),m(h),i===!0?(o.setUint16(a,0,!0),a+=2):(o+=`		endloop
`,o+=`	endfacet
`)}function _(p,b,v){d.subVectors(v,b),u.subVectors(p,b),d.cross(u).normalize(),f.copy(d).normalize(),i===!0?(o.setFloat32(a,f.x,!0),a+=4,o.setFloat32(a,f.y,!0),a+=4,o.setFloat32(a,f.z,!0),a+=4):(o+="	facet normal "+f.x+" "+f.y+" "+f.z+`
`,o+=`		outer loop
`)}function m(p){i===!0?(o.setFloat32(a,p.x,!0),a+=4,o.setFloat32(a,p.y,!0),a+=4,o.setFloat32(a,p.z,!0),a+=4):o+="			vertex "+p.x+" "+p.y+" "+p.z+`
`}}}function Zo(n){const t=i=>i.map(([r,s])=>new st(r,s)),e=new Kh(t(n));for(const i of Gi(n))e.holes.push(new Yo(t(i)));return e}function yx(n,t){const e=new On;for(const r of n)e.add(new jt(new xr(Zo(r),{depth:t,bevelEnabled:!1})));e.updateMatrixWorld(!0);const i=new Mx().parse(e,{binary:!1});for(const r of e.children)r.geometry.dispose();return i}const Li=1e-6,fc=1e-7,Sx=n=>[n,...Gi(n)];function pc([n,t],e){let i=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[o,a]=e[r],[l,c]=e[s];a>t!=c>t&&n<o+(t-a)/(c-a)*(l-o)&&(i=!i)}return i}function mc(n){const t=n.map(i=>i[0]),e=n.map(i=>i[1]);return[Math.min(...t),Math.min(...e),Math.max(...t),Math.max(...e)]}const Ex=(n,t)=>n[0]>t[2]+Li||t[0]>n[2]+Li||n[1]>t[3]+Li||t[1]>n[3]+Li;function bx([n,t],[e,i]){const r=t[0]-n[0],s=t[1]-n[1],o=i[0]-e[0],a=i[1]-e[1],l=r*a-s*o,c=e[0]-n[0],h=e[1]-n[1],d=r*r+s*s;if(Math.abs(l)>1e-9){const u=(c*a-h*o)/l,f=(c*s-h*r)/l;return f>-Li&&f<1+Li?[u]:[]}return Math.abs(c*s-h*r)>1e-7?[]:[e,i].map(([u,f])=>((u-n[0])*r+(f-n[1])*s)/d)}function Tx(n=1e-5){const t=new Map;return([e,i])=>{const r=Math.round(e/n),s=Math.round(i/n);for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){const c=t.get(`${r+a},${s+l}`);if(c)return c}const o=[e,i];return t.set(`${r},${s}`,o),o}}function wx(n){const t=n.map(l=>({polygon:l,box:mc(l)})),e=t.flatMap(({polygon:l})=>Sx(l).flatMap(c=>c.map((h,d)=>{const u=[h,c[(d+1)%c.length]];return{edge:u,box:mc(u)}}))),i=l=>t.some(({polygon:c,box:h})=>l[0]>=h[0]&&l[0]<=h[2]&&l[1]>=h[1]&&l[1]<=h[3]&&pc(l,c)&&!Gi(c).some(d=>pc(l,d))),r=Tx(),s=new Map,o=(l,c)=>{s.has(l)||s.set(l,new Set),s.get(l).add(c)};for(const{edge:l,box:c}of e){const[h,d]=l,u=[0,1];for(const v of e)if(v.edge!==l&&!Ex(c,v.box))for(const M of bx(l,v.edge))M>0&&M<1&&u.push(M);u.sort((v,M)=>v-M);const f=d[0]-h[0],g=d[1]-h[1],_=Math.hypot(f,g),m=-g/_*fc,p=f/_*fc,b=v=>[h[0]+f*v,h[1]+g*v];for(let v=1;v<u.length;v++){const M=r(b(u[v-1])),E=r(b(u[v]));if(M===E)continue;const[R,w]=b((u[v-1]+u[v])/2);i([R+m,w+p])!==i([R-m,w-p])&&(o(M,E),o(E,M))}}const a=[];for(const[l,c]of s)for(;c.size;){const h=[l];let d=l;for(;s.get(d).size;){const u=s.get(d).values().next().value;if(s.get(d).delete(u),s.get(u).delete(d),d=u,d===l)break;h.push(d)}h.length>2&&a.push(h)}return a}function Ax(n){const t=br(n),[e,i,r,s]=As(t),[o,a]=[r-e,s-i].map(c=>c.toFixed(2)),l=wx(t).map(c=>`M${c.map(([h,d])=>`${h.toFixed(3)} ${d.toFixed(3)}`).join("L")}Z`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${o}mm" height="${a}mm" viewBox="${e.toFixed(3)} ${i.toFixed(3)} ${o} ${a}">
<path fill="#000" fill-rule="evenodd" d="${l}"/>
</svg>
`}const eu="snowflake-lab",Rx=500,Cx={length:[10,1e3],height:[.8,200],thickness:[1.2,50],stemThickness:[.1,50],rotationStep:[5,360],stickiness:[.05,1],kochDepth:[1,4],kochRings:[1,6],kochScale:[.3,.9],kochTwist:[-180,180],kochFillShift:[10,50],kochFillDepth:[0,3],reiterAlpha:[.5,2.5],reiterBeta:[.2,.95],reiterGamma:[0,100],reiterGrid:[12,60],loopRadius:[1.5,100],loopOffset:[0,500],seed:[0,4294967295]},cr=(n,[t,e],i)=>Number.isFinite(n)?Math.min(e,Math.max(t,n)):i,tr=(n,t,e)=>t.includes(n)?n:e,Jo=({mode:n,formula:t}={})=>({mode:tr(n,["line","param","y=f(x)"],"line"),formula:typeof t=="string"?t.slice(0,Rx):""});function Px(n){const t=ys([35,.3,.5]);for(const e of["angle","len","dist","thickness"])t[e]=cr(n?.[e],un[e],t[e]);return Object.assign(t,Jo(n??{}))}function Lx(n){const t=Wn().lsystem,e=(i,r,s)=>typeof i=="string"?i.slice(0,s):r;return{axiom:e(n?.axiom,t.axiom,ur),rules:e(n?.rules,t.rules,ss*(ur+4)),angle:cr(n?.angle,[1,360],t.angle),heading:cr(n?.heading,[-360,360],t.heading),depth:Math.round(cr(n?.depth,[1,xs],t.depth))}}function Dx(n){const t=({drafts:i,auto:r,...s})=>s,e={...n,stem:t(n.stem),kochTooth:t(n.kochTooth??{}),branches:n.branches.map(t)};return JSON.stringify({format:eu,version:1,params:e},null,2)+`
`}function Ix(n){const t=JSON.parse(n),e=t?.params;if(t?.format!==eu||!Array.isArray(e?.branches)||!e.branches.length)throw new Error("not a snowflake model");const i=Wn();for(const[r,s]of Object.entries(Cx))i[r]=cr(e[r],s,i[r]);return i.seed=Math.round(i.seed),i.kochDepth=Math.round(i.kochDepth),i.kochRings=Math.round(i.kochRings),i.kochFillDepth=Math.round(i.kochFillDepth),i.reiterGrid=Math.round(i.reiterGrid),i.kochSpokes=e.kochSpokes===!0,i.kochFill=e.kochFill===!0,i.kochOutline=e.kochOutline!==!1,i.kochFillKind=tr(e.kochFillKind,["triangles","solid"],"triangles"),i.kochInvert=e.kochInvert===!0,i.reiterRule=tr(e.reiterRule,Pu,"water"),i.method=tr(e.method,["branches","dla","koch","lsystem","reiter"],"branches"),i.loopEnabled=e.loopEnabled!==!1,i.loopShape=tr(e.loopShape,Wc,"circle"),/^#[0-9a-f]{6}$/i.test(e.color)&&(i.color=e.color),i.stem={len:1,...Jo(e.stem??{})},i.kochTooth=Jo(e.kochTooth??{}),i.lsystem=Lx(e.lsystem),i.branches=e.branches.slice(0,eh).map(Px),i}function Zi(n,t,e="text/plain"){const i=URL.createObjectURL(new Blob([t],{type:e})),r=document.createElement("a");r.href=i,r.download=n,document.body.append(r),r.click(),r.remove(),URL.revokeObjectURL(i)}const He=2e3;function gc(){const n=document.createElement("canvas");return n.width=n.height=He,n}function Ux(n){const[t,e,i,r]=As(br(n)),s=He*.86/Math.max(i-t,r-e),o=gc(),a=o.getContext("2d");a.setTransform(s,0,0,s,He/2-(t+i)/2*s,He/2-(e+r)/2*s),ln.draw(a,n);const l=gc(),c=l.getContext("2d"),h=c.createRadialGradient(He/2,He/2,0,He/2,He/2,He*.75);return Hn.background.forEach((d,u)=>h.addColorStop(u,d)),c.fillStyle=h,c.fillRect(0,0,He,He),c.drawImage(o,0,0),new Promise(d=>l.toBlob(d,"image/png"))}function Fx(n,t,e){const i=r=>{t.hidden=!r,n.setAttribute("aria-expanded",r)};n.addEventListener("click",()=>i(t.hidden)),t.addEventListener("click",r=>{const s=r.target.closest("[data-action]")?.dataset.action;s&&(i(!1),e[s]())}),document.addEventListener("pointerdown",r=>{n.parentElement.contains(r.target)||i(!1)}),document.addEventListener("keydown",r=>{r.key==="Escape"&&i(!1)})}function Nx(n,t,e,i){let r=0;function s(o){e.textContent=k(o),e.hidden=!1,clearTimeout(r),r=setTimeout(()=>e.hidden=!0,4e3)}n.addEventListener("click",()=>t.click()),t.addEventListener("change",async()=>{const[o]=t.files;if(t.value="",!!o)try{if(o.size>1e5)throw new RangeError("too large");i(Ix(await o.text())),s("opened")}catch{s("openError")}})}const Ox=/(?<comment>\/\/.*|\/\*[\s\S]*?\*\/)|(?<keyword>\b(?:module|function|for|if|else|let|true|false)\b)|(?<call>\b[A-Za-z_]\w*(?=\s*\())|(?<number>-?\b\d+(?:\.\d+)?\b)|(?<special>\$\w+)/g,Ao=n=>n.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]);function kx(n){let t="",e=0;for(const i of n.matchAll(Ox)){const r=Object.keys(i.groups).find(s=>i.groups[s]!==void 0);t+=Ao(n.slice(e,i.index)),t+=`<span class="scad-${r}">${Ao(i[0])}</span>`,e=i.index+i[0].length}return t+Ao(n.slice(e))}const _c={type:"change"},Ro={type:"start"},vc={type:"end"},rs=new ma,xc=new xn,Bx=Math.cos(70*Wo.DEG2RAD);class zx extends Zn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oi.ROTATE,MIDDLE:oi.DOLLY,RIGHT:oi.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(P){P.addEventListener("keydown",y),this._domElementKeyEvents=P},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",y),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(_c),i.update(),s=r.NONE},this.update=(function(){const P=new L,tt=new qn().setFromUnitVectors(t.up,new L(0,1,0)),xt=tt.clone().invert(),ft=new L,vt=new qn,Ut=new L,Vt=2*Math.PI;return function(_t=null){const q=i.object.position;P.copy(q).sub(i.target),P.applyQuaternion(tt),a.setFromVector3(P),i.autoRotate&&s===r.NONE&&X(x(_t)),i.enableDamping?(a.theta+=l.theta*i.dampingFactor,a.phi+=l.phi*i.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let rt=i.minAzimuthAngle,dt=i.maxAzimuthAngle;isFinite(rt)&&isFinite(dt)&&(rt<-Math.PI?rt+=Vt:rt>Math.PI&&(rt-=Vt),dt<-Math.PI?dt+=Vt:dt>Math.PI&&(dt-=Vt),rt<=dt?a.theta=Math.max(rt,Math.min(dt,a.theta)):a.theta=a.theta>(rt+dt)/2?Math.max(rt,a.theta):Math.min(dt,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.zoomToCursor&&R||i.object.isOrthographicCamera?a.radius=nt(a.radius):a.radius=nt(a.radius*c),P.setFromSpherical(a),P.applyQuaternion(xt),q.copy(i.target).add(P),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Bt=!1;if(i.zoomToCursor&&R){let Xt=null;if(i.object.isPerspectiveCamera){const Yt=P.length();Xt=nt(Yt*c);const we=Yt-Xt;i.object.position.addScaledVector(M,we),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){const Yt=new L(E.x,E.y,0);Yt.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Bt=!0;const we=new L(E.x,E.y,0);we.unproject(i.object),i.object.position.sub(we).add(Yt),i.object.updateMatrixWorld(),Xt=P.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;Xt!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(Xt).add(i.object.position):(rs.origin.copy(i.object.position),rs.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(rs.direction))<Bx?t.lookAt(i.target):(xc.setFromNormalAndCoplanarPoint(i.object.up,i.target),rs.intersectPlane(xc,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Bt=!0);return c=1,R=!1,Bt||ft.distanceToSquared(i.object.position)>o||8*(1-vt.dot(i.object.quaternion))>o||Ut.distanceToSquared(i.target)>0?(i.dispatchEvent(_c),ft.copy(i.object.position),vt.copy(i.object.quaternion),Ut.copy(i.target),Bt=!1,!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",it),i.domElement.removeEventListener("pointerdown",Mt),i.domElement.removeEventListener("pointercancel",Pt),i.domElement.removeEventListener("wheel",A),i.domElement.removeEventListener("pointermove",yt),i.domElement.removeEventListener("pointerup",Pt),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",y),i._domElementKeyEvents=null)};const i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new uc,l=new uc;let c=1;const h=new L,d=new st,u=new st,f=new st,g=new st,_=new st,m=new st,p=new st,b=new st,v=new st,M=new L,E=new st;let R=!1;const w=[],U={};function x(P){return P!==null?2*Math.PI/60*i.autoRotateSpeed*P:2*Math.PI/60/60*i.autoRotateSpeed}function S(){return Math.pow(.95,i.zoomSpeed)}function X(P){l.theta-=P}function Y(P){l.phi-=P}const N=(function(){const P=new L;return function(xt,ft){P.setFromMatrixColumn(ft,0),P.multiplyScalar(-xt),h.add(P)}})(),D=(function(){const P=new L;return function(xt,ft){i.screenSpacePanning===!0?P.setFromMatrixColumn(ft,1):(P.setFromMatrixColumn(ft,0),P.crossVectors(i.object.up,P)),P.multiplyScalar(xt),h.add(P)}})(),F=(function(){const P=new L;return function(xt,ft){const vt=i.domElement;if(i.object.isPerspectiveCamera){const Ut=i.object.position;P.copy(Ut).sub(i.target);let Vt=P.length();Vt*=Math.tan(i.object.fov/2*Math.PI/180),N(2*xt*Vt/vt.clientHeight,i.object.matrix),D(2*ft*Vt/vt.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(N(xt*(i.object.right-i.object.left)/i.object.zoom/vt.clientWidth,i.object.matrix),D(ft*(i.object.top-i.object.bottom)/i.object.zoom/vt.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function V(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function W(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function Z(P){if(!i.zoomToCursor)return;R=!0;const tt=i.domElement.getBoundingClientRect(),xt=P.clientX-tt.left,ft=P.clientY-tt.top,vt=tt.width,Ut=tt.height;E.x=xt/vt*2-1,E.y=-(ft/Ut)*2+1,M.set(E.x,E.y,1).unproject(i.object).sub(i.object.position).normalize()}function nt(P){return Math.max(i.minDistance,Math.min(i.maxDistance,P))}function J(P){d.set(P.clientX,P.clientY)}function O(P){Z(P),p.set(P.clientX,P.clientY)}function H(P){g.set(P.clientX,P.clientY)}function ht(P){u.set(P.clientX,P.clientY),f.subVectors(u,d).multiplyScalar(i.rotateSpeed);const tt=i.domElement;X(2*Math.PI*f.x/tt.clientHeight),Y(2*Math.PI*f.y/tt.clientHeight),d.copy(u),i.update()}function mt(P){b.set(P.clientX,P.clientY),v.subVectors(b,p),v.y>0?V(S()):v.y<0&&W(S()),p.copy(b),i.update()}function gt(P){_.set(P.clientX,P.clientY),m.subVectors(_,g).multiplyScalar(i.panSpeed),F(m.x,m.y),g.copy(_),i.update()}function bt(P){Z(P),P.deltaY<0?W(S()):P.deltaY>0&&V(S()),i.update()}function Tt(P){let tt=!1;switch(P.code){case i.keys.UP:P.ctrlKey||P.metaKey||P.shiftKey?Y(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):F(0,i.keyPanSpeed),tt=!0;break;case i.keys.BOTTOM:P.ctrlKey||P.metaKey||P.shiftKey?Y(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):F(0,-i.keyPanSpeed),tt=!0;break;case i.keys.LEFT:P.ctrlKey||P.metaKey||P.shiftKey?X(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):F(i.keyPanSpeed,0),tt=!0;break;case i.keys.RIGHT:P.ctrlKey||P.metaKey||P.shiftKey?X(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):F(-i.keyPanSpeed,0),tt=!0;break}tt&&(P.preventDefault(),i.update())}function At(){if(w.length===1)d.set(w[0].pageX,w[0].pageY);else{const P=.5*(w[0].pageX+w[1].pageX),tt=.5*(w[0].pageY+w[1].pageY);d.set(P,tt)}}function Ht(){if(w.length===1)g.set(w[0].pageX,w[0].pageY);else{const P=.5*(w[0].pageX+w[1].pageX),tt=.5*(w[0].pageY+w[1].pageY);g.set(P,tt)}}function qt(){const P=w[0].pageX-w[1].pageX,tt=w[0].pageY-w[1].pageY,xt=Math.sqrt(P*P+tt*tt);p.set(0,xt)}function Rt(){i.enableZoom&&qt(),i.enablePan&&Ht()}function C(){i.enableZoom&&qt(),i.enableRotate&&At()}function ut(P){if(w.length==1)u.set(P.pageX,P.pageY);else{const xt=$(P),ft=.5*(P.pageX+xt.x),vt=.5*(P.pageY+xt.y);u.set(ft,vt)}f.subVectors(u,d).multiplyScalar(i.rotateSpeed);const tt=i.domElement;X(2*Math.PI*f.x/tt.clientHeight),Y(2*Math.PI*f.y/tt.clientHeight),d.copy(u)}function Q(P){if(w.length===1)_.set(P.pageX,P.pageY);else{const tt=$(P),xt=.5*(P.pageX+tt.x),ft=.5*(P.pageY+tt.y);_.set(xt,ft)}m.subVectors(_,g).multiplyScalar(i.panSpeed),F(m.x,m.y),g.copy(_)}function at(P){const tt=$(P),xt=P.pageX-tt.x,ft=P.pageY-tt.y,vt=Math.sqrt(xt*xt+ft*ft);b.set(0,vt),v.set(0,Math.pow(b.y/p.y,i.zoomSpeed)),V(v.y),p.copy(b)}function et(P){i.enableZoom&&at(P),i.enablePan&&Q(P)}function wt(P){i.enableZoom&&at(P),i.enableRotate&&ut(P)}function Mt(P){i.enabled!==!1&&(w.length===0&&(i.domElement.setPointerCapture(P.pointerId),i.domElement.addEventListener("pointermove",yt),i.domElement.addEventListener("pointerup",Pt)),lt(P),P.pointerType==="touch"?G(P):kt(P))}function yt(P){i.enabled!==!1&&(P.pointerType==="touch"?ot(P):Zt(P))}function Pt(P){Et(P),w.length===0&&(i.domElement.releasePointerCapture(P.pointerId),i.domElement.removeEventListener("pointermove",yt),i.domElement.removeEventListener("pointerup",Pt)),i.dispatchEvent(vc),s=r.NONE}function kt(P){let tt;switch(P.button){case 0:tt=i.mouseButtons.LEFT;break;case 1:tt=i.mouseButtons.MIDDLE;break;case 2:tt=i.mouseButtons.RIGHT;break;default:tt=-1}switch(tt){case oi.DOLLY:if(i.enableZoom===!1)return;O(P),s=r.DOLLY;break;case oi.ROTATE:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enablePan===!1)return;H(P),s=r.PAN}else{if(i.enableRotate===!1)return;J(P),s=r.ROTATE}break;case oi.PAN:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enableRotate===!1)return;J(P),s=r.ROTATE}else{if(i.enablePan===!1)return;H(P),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(Ro)}function Zt(P){switch(s){case r.ROTATE:if(i.enableRotate===!1)return;ht(P);break;case r.DOLLY:if(i.enableZoom===!1)return;mt(P);break;case r.PAN:if(i.enablePan===!1)return;gt(P);break}}function A(P){i.enabled===!1||i.enableZoom===!1||s!==r.NONE||(P.preventDefault(),i.dispatchEvent(Ro),bt(P),i.dispatchEvent(vc))}function y(P){i.enabled===!1||i.enablePan===!1||Tt(P)}function G(P){switch(ct(P),w.length){case 1:switch(i.touches.ONE){case ai.ROTATE:if(i.enableRotate===!1)return;At(),s=r.TOUCH_ROTATE;break;case ai.PAN:if(i.enablePan===!1)return;Ht(),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(i.touches.TWO){case ai.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Rt(),s=r.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;C(),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(Ro)}function ot(P){switch(ct(P),s){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;ut(P),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;Q(P),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;et(P),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;wt(P),i.update();break;default:s=r.NONE}}function it(P){i.enabled!==!1&&P.preventDefault()}function lt(P){w.push(P)}function Et(P){delete U[P.pointerId];for(let tt=0;tt<w.length;tt++)if(w[tt].pointerId==P.pointerId){w.splice(tt,1);return}}function ct(P){let tt=U[P.pointerId];tt===void 0&&(tt=new st,U[P.pointerId]=tt),tt.set(P.pageX,P.pageY)}function $(P){const tt=P.pointerId===w[0].pointerId?w[1]:w[0];return U[tt.pointerId]}i.domElement.addEventListener("contextmenu",it),i.domElement.addEventListener("pointerdown",Mt),i.domElement.addEventListener("pointercancel",Pt),i.domElement.addEventListener("wheel",A,{passive:!1}),this.update()}}class Gx extends Wh{constructor(t=null){super();const e=new Hi;e.deleteAttribute("uv");const i=new vs({side:Ee}),r=new vs;let s=5;t!==null&&t._useLegacyLights===!1&&(s=900);const o=new _x(16777215,s,28,2);o.position.set(.418,16.199,.3),this.add(o);const a=new jt(e,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const l=new jt(e,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);const c=new jt(e,r);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);const h=new jt(e,r);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);const d=new jt(e,r);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);const u=new jt(e,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const f=new jt(e,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const g=new jt(e,bi(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);const _=new jt(e,bi(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);const m=new jt(e,bi(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const p=new jt(e,bi(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const b=new jt(e,bi(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,.1),this.add(b);const v=new jt(e,bi(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function bi(n){const t=new ga;return t.color.setScalar(n),t}function Mc(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Oe;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<n.length;++u){const f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(const h in s){const d=yc(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const g=yc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function yc(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.array.length}const o=new t(s);let a=0;for(let c=0;c<n.length;++c)o.set(n[c].array,a),a+=n[c].array.length;const l=new Fe(o,e,i);return r!==void 0&&(l.gpuType=r),l}const Sc=300,Ec={front:[0,0,1],angle:[-.6,-.35,.72],side:[1,0,.001]},bc={snow:{color:16054527,metalness:.05,roughness:.45,envMapIntensity:.55,emissive:2106670},gold:{color:16764006,metalness:.75,roughness:.28,envMapIntensity:1.2,emissive:4861701},ice:{color:10474751,metalness:.6,roughness:.12,envMapIntensity:1.3,emissive:865620}};function Hx(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Fv(n)}function Tc(n,t,e,i){const r=new Float32Array(n*3);for(let o=0;o<n;o++)r.set(i(o),o*3);const s=new Oe;return s.setAttribute("position",new Fe(r,3)),new Uv(s,new $h({map:t,transparent:!0,depthWrite:!1,...e}))}const Ti=(n,t)=>n+Math.random()*(t-n);function Vx(n,t){const e=matchMedia("(prefers-reduced-motion: reduce)").matches,i=new Vh({canvas:t,antialias:!0,alpha:!0});i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.toneMapping=gh,i.shadowMap.enabled=!0,i.shadowMap.type=dh,i.shadowMap.autoUpdate=!1;const r=new Wh,s=new $o(i);r.environment=s.fromScene(new Gx,.04).texture,s.dispose();const o=new Pe(40,1,1,5e3),a=new zx(o,t);a.enableDamping=!0,a.zoomToCursor=!0,a.minDistance=80,a.maxDistance=2500,a.autoRotateSpeed=2,r.add(new mx(14412031,2760757,.6));const l=new wo(16773852,1.6);l.position.set(-180,260,320),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-260,right:260,top:260,bottom:-260,far:1200}),l.shadow.radius=4,r.add(l);const c=new wo(14674431,.9);c.position.set(120,-220,300),r.add(c);const h=new wo(8369407,1.2);h.position.set(260,-80,-200),r.add(h);const d=new jt(new Ds(2e3,2e3),new px({opacity:.16}));d.position.z=-130,d.receiveShadow=!0,r.add(d);const u=Hx(),f=new On,g=Tc(500,u,{size:5,opacity:.85},()=>[Ti(-500,500),Ti(-400,400),Ti(-400,250)]);f.add(g);for(const D of[16762475,16739179,8378623])f.add(Tc(14,u,{size:55,opacity:.35,color:D},()=>[Ti(-600,600),Ti(-400,400),Ti(-700,-350)]));r.add(f);const _=new vs(bc.snow),m=new On;r.add(m);let p=null,b=null;function v(D){const{center:F,height:V}=p,W=[];let Z=0;const nt=D.map(({polygon:O})=>{const H=new xr(Zo(O),{depth:V,bevelEnabled:!1});return H.translate(-F.x,-F.y,-V/2),H.rotateX(Math.PI),W.push(Z+=H.attributes.position.count),H}),J=new jt(Mc(nt),_);for(const O of nt)O.dispose();return J.castShadow=!0,m.add(J),{mesh:J,ends:W,pieces:D}}function M(D,F){if(!p)return;const V=D<1;if(!V&&!b)return;V&&(b??=v(F()));for(const H of m.children)H.visible=!V;if(i.shadowMap.needsUpdate=!0,!b||(b.mesh.visible=V,!V))return;const{pieces:W,ends:Z,mesh:nt}=b,J=D*W[W.length-1].at;let O=0;for(;O<W.length&&W[O].at<=J;)O++;nt.geometry.setDrawRange(0,O?Z[O-1]:0)}function E(){b=p=null;for(const D of[...m.children])m.remove(D),D.geometry.dispose(),D.material!==_&&D.material.dispose()}function R(D,F){E();const V=new xx;for(const ht of D)for(const[mt,gt]of ht)V.expandByPoint(new st(mt,gt));if(V.isEmpty())return;const W=V.getCenter(new st),Z=V.getSize(new st),nt=Sc/(Math.max(Z.x,Z.y)||1),J=D.map(ht=>{const gt=new xr(Zo(ht),{depth:F,bevelThickness:.15,bevelSize:.15,bevelOffset:-.15,bevelSegments:3});return gt.translate(-W.x,-W.y,-F/2),gt.rotateX(Math.PI),gt}),O=new jt(Mc(J),_);for(const ht of J)ht.dispose();O.castShadow=!0,m.add(O),m.scale.setScalar(nt),i.shadowMap.needsUpdate=!0,p={center:W,height:F,mesh:O};const H=D.find(ht=>ht.hole);if(H){const ht=Math.min(...H.map(bt=>bt[1])),mt=H.reduce((bt,Tt)=>bt+Tt[0],0)/H.length,gt=new jt(new Sa(.1,.1,1e3,6),new vs({color:15320170,roughness:.5}));gt.position.set(mt-W.x,W.y-ht+500,0),m.add(gt)}}function w(){const D=Math.tan(Wo.degToRad(o.fov/2));return Sc*.68/D/Math.min(1,o.aspect)}let U=null;function x(D,F=new L){if(e){o.position.copy(D),a.target.copy(F);return}U={start:performance.now(),from:o.position.clone(),fromTarget:a.target.clone(),to:D,target:F}}function S(D){const F=new L(...Ec[D]).normalize();x(F.multiplyScalar(w()))}function X(){const D=o.position.clone().sub(a.target).normalize();x(D.multiplyScalar(w()))}function Y(D){const F=o.position.clone().sub(a.target),V=Wo.clamp(F.length()/D,a.minDistance,a.maxDistance);x(F.setLength(V).add(a.target),a.target.clone())}function N(){const{clientWidth:D,clientHeight:F}=n;!D||!F||(i.setSize(D,F,!1),o.aspect=D/F,o.updateProjectionMatrix())}return new ResizeObserver(N).observe(n),N(),o.position.set(...Ec.angle).setLength(w()),a.addEventListener("start",()=>U=null),t.addEventListener("dblclick",()=>S("front")),i.setAnimationLoop(D=>{if(n.clientWidth){if(U){const F=Math.min(1,(D-U.start)/350),V=F*(2-F);a.target.lerpVectors(U.fromTarget,U.target,V),o.position.lerpVectors(U.from,U.to,V),F===1&&(U=null)}if(f.visible&&!e){const F=g.geometry.attributes.position;for(let V=0;V<F.count;V++){const W=F.getY(V)-.35;F.setY(V,W<-400?400:W)}F.needsUpdate=!0}a.update(),i.render(r,o)}}),{show:R,grow:M,view:S,fit:X,zoom:Y,setMaterial:D=>_.setValues(bc[D]),setScene:D=>f.visible=D==="winter",toggleRotation:()=>a.autoRotate=!a.autoRotate}}const hn=n=>document.getElementById(n);function Wx(n){const[t,e,i,r]=As(n),[s,o]=[i-t,r-e],a=s*.02,c=n.flatMap(h=>[h,...Gi(h)]).map(h=>`<polygon points="${h.join(" ")}"/>`).join("");return`<svg viewBox="${t-a} ${e-a} ${s+2*a} ${o+2*a}"
        fill="none" stroke="currentColor" stroke-width="${s/600}">${c}</svg>`}function $x(){let n=null;return()=>n||(n=Vx(hn("scad-3d"),hn("scad-3d-canvas")),Xx(n),n)}function Xx(n){const t={"zoom-in":()=>n.zoom(1.25),"zoom-out":()=>n.zoom(.8),fit:()=>n.fit(),front:()=>n.view("front"),angle:()=>n.view("angle"),side:()=>n.view("side"),rotate:()=>{const s=n.toggleRotation();document.querySelector('[data-3d="rotate"]').setAttribute("aria-pressed",s)}};for(const s of document.querySelectorAll("[data-3d]"))s.addEventListener("click",t[s.dataset["3d"]]);const e=hn("view-material"),i=hn("view-scene");e.addEventListener("change",()=>n.setMaterial(e.value)),i.addEventListener("change",()=>n.setScene(i.value)),n.setMaterial(e.value),n.setScene(i.value);const r={"+":"zoom-in","=":"zoom-in","-":"zoom-out",0:"fit",1:"front",2:"angle",3:"side",r:"rotate"};addEventListener("keydown",s=>{const o=s.target.closest?.("input, textarea, select");document.body.dataset.screen==="3d"&&!o&&!s.ctrlKey&&!s.metaKey&&r[s.key]&&t[r[s.key]]()})}function qx(n){const t=$x();function e(){const o=document.body.dataset.screen;if(o==="edit")return;hn("scad-code").innerHTML=kx(hh(n.params));const a=br(n.params);o==="2d"?hn("scad-visual").innerHTML=Wx(a):t().show(a,n.params.height)}function i(o){document.body.dataset.screen==="3d"&&t().grow(o,()=>Cd(n.params))}function r(o){document.body.dataset.screen=o;for(const a of document.querySelectorAll("[data-screen-button]"))a.setAttribute("aria-pressed",a.dataset.screenButton===o);e()}for(const o of document.querySelectorAll("[data-screen-button]"))o.addEventListener("click",()=>r(o.dataset.screenButton));hn("copy-scad").addEventListener("click",async()=>{await navigator.clipboard.writeText(hn("scad-code").textContent);const o=hn("copy-scad").querySelector("[data-i18n]");o.textContent=k("copied"),setTimeout(()=>o.textContent=k("copy"),1200)});const s=document.querySelector(".topbar");return new ResizeObserver(()=>document.documentElement.style.setProperty("--header-bottom",`${s.getBoundingClientRect().bottom}px`)).observe(s,{box:"border-box"}),r("edit"),{grow:i,refresh:e}}hu();fu(document.getElementById("theme-switch"));pu(document.getElementById("lang-switch"));gu(document.getElementById("snow"));const Le={params:ln.params,selected:0,tab:"shape",collapsed:Lc.matches,replace(n){this.params=ln.params=n,this.selected=0},changed:()=>Yx()},Yx=ff(document.getElementById("panel"),Le),jx=Ad(Le),Kx=Su(document.getElementById("grow"),We),nu=qx(Le);let wc="";function iu(){requestAnimationFrame(iu);const n=Kx();if(document.body.dataset.screen!=="edit")return nu.grow(n);const t=Le.params,{area:e,key:i}=xu(),r=`${i} ${n} ${Le.selected} ${Hn.loopColor} ${JSON.stringify(t)}`;if(r===wc)return;wc=r;const s=ws(t),o=Math.max(ud(t),...s?.outer.map(([a,l])=>Math.hypot(a,l))??[]);Mu(e,o*1.07),ln.draw(er,t,n),n===1&&!Es(t)&&jx(er)}iu();Nx(document.getElementById("open-model"),document.getElementById("model-file"),document.getElementById("notice"),n=>{Le.replace(n),Le.changed(),nu.refresh()});const ls=document.getElementById("about");document.getElementById("open-about").addEventListener("click",()=>ls.showModal());ls.addEventListener("click",n=>{(n.target===ls||n.target.closest("[data-close]"))&&ls.close()});Fx(document.getElementById("export"),document.getElementById("export-list"),{json:()=>Zi(`${ln.name}.json`,Dx(Le.params),"application/json"),stl:()=>Zi(`${ln.name}.stl`,yx(br(Le.params),Le.params.height)),scad:()=>Zi(`${ln.name}.scad`,hh(Le.params)),png:async()=>Zi(`${ln.name}.png`,await Ux(Le.params),"image/png"),svg:()=>Zi(`${ln.name}.svg`,Ax(Le.params),"image/svg+xml")});
