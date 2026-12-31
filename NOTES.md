# لعبة الجنود والوحوش — ملاحظات التطوير

## ما تغيّر (آخر جولات)
- أربعة أبطال KayKit مختلفين تمامًا (CC0): فارس آدم، سارة الخفية، عمر العملاق، ليلى الساحرة — أسلحة ودروع مدمجة في اليد، ملفات مضغوطة ~0.5MB لكل بطل.
- الفرقة خلف القائد فرسان KayKit موحّدون (جنود عاديون)، والقائد أكبر ومميز.
- حذف الشبورة البيضاء نهائيًا: لا fog، لا طبقة بيضاء فوق القائمة، سماء مشبعة، توهج شمس صغير، جوانب طريق خضراء/رملية بلا غسلة بيضاء.
- كل ليفل يبدأ بشخص واحد (الجنود لا تُرحَّل)، وبيئة مختلفة كل ليفل: مدينة، صحرا، طريق جبلي، مصنع، كهوف خفافيش.
- بوابات متنوعة: ثلاث، اثنتان + مسار فارغ، واحدة كبيرة + مساران فارغان؛ موجب/سالب/سلاح/خطر.
- حذف زراري القفز والانحناء؛ بدلًا منهما 💣 قنبلة و🚀 صاروخ إضافيان بأقواس ناعمة ووقت رجوع.
- طلقات خطوط نور ناعمة متصلة + وميض فوهة + ارتداد؛ وحوش Quaternius CC0 أكبر وأقوى تباينًا، وتكبر وتقوى كل ليفل؛ الزعيم يكبر ويقوى تدريجيًا.
- خريطة حملة مرسومة: طريق متعرج ومحطات تدوس عليها (منجزة ✅ / حالية 🚩 / مقفلة 🔒)، بلا نجوم فوق المحطات.
- إصلاح خطأ البوابة (s.opt): حراسة + قيمة آمنة + تسجيل gateId/waveIndex + إعادة تهيئة المسار الفارغ؛ رسالة الخطأ تختفي تلقائيًا.
- قناة رسائل معركة واحدة بالأولوية (حرج > زعيم > سلاح)، بطاقة التلميح تختفي بعد أول سحب أو 3 ثوانٍ، أزرار غير جاهزة باهتة.
- عرض الصف محدود داخل المسارات عند 28-30 جنديًا، تنعيم مراكز مستقل عن معدل الإطارات، طور مشي لكل جندي ومزامنة سرعة الجري مع سرعة التقدم.

## ما بقي / حدود صادقة
- النماذج low-poly مجانية (KayKit + Quaternius CC0)، ليست واقعية فوتوغرافية — سقف المجاني الحالي.
- مستودع GitHub ‏soldiers-game غير موجود/غير مختار لصلاحيات الموصّل وإنشاء المستودعات غير متاح له، فلا فرع animation-upgrade أُنشئ.
- أداء آيفون الحقيقي غير مقاس؛ الحفظ داخل الجلسة فقط.

## HeroRig (كود مصطفى، مدمج 2026-12-29)
- خامات الأبطال الأربعة: envMapIntensity 1.15، roughness مقصوصة 0.25–0.85 من قيمة النموذج، metalness 0.75 لقطع الدرع/المعدن (خوذة/درع/سيف/فأس/قوس نشّاب — أسماء KayKit الفعلية) و0.35 كحد أقصى لغيرها.
- توحيد طول كل بطل 1.8 والوقوف على y=0 (قياس skinned فعلي).
- CrossFade بين الحركات 0.18 ثانية (crossFadeTo)، وسرعة الحركة مزامنة مع سرعة التقدم مقصوصة 0.5–2.2.
- ترقية بصرية حسب tier = مستوى السلاح: حجم +4% لكل مستوى (حتى +20%) وتوهج أخضر (≥2) / أزرق (≥3) / ذهبي (≥5). خامة الأطلس الواحدة بلا أجزاء trim/glow، فالتوهج تدرّج خفيف على الجسم + حلقة ملونة عند القدمين.
- وميض إصابة أحمر 75ms عند ضرر الفرقة، ويرجع للـ emissive الأصلي/توهج الـ tier (إصلاح: الكود الأصلي كان يرجّع trim/glow فقط، فكان البطل سيبقى أحمر).
- فرع GitHub animation-upgrade موجود ومرفوع عليه HeroRig.js وNOTES.md (تحديث لملاحظة قديمة أعلاه).

## Hero Clash — أمر 2026-12-30 (ياسمين/الفريق، بالترتيب)
النص الواصل مقطوع عند `props/e` في آخر المرحلة 3؛ نُفّذ ما وصل فقط.
كل التغييرات في `index.html` (سورس اللعبة) ما لم يُذكر غير ذلك.

### 1) Branding, Main Menu & Hero Cards
- الاسم: `<title>` وH1 القائمة و`setLang/document.title` وقاموس `I18N` → «مواجهة الأبطال» / `Hero Clash`.
- HUD: `#levelPill` أصغر؛ عدّادا الفرقة والعملات اندمجا في `.counterBar` واحدة (نفس ids: `squadVal/coinVal/levelVal`).
- بطاقات الأبطال أطول على الموبايل (`.heroCanvas` aspect 4/5.1 بدل 4/4.3).
- `frameModelBox3(camera,model,aspect,pad)` جديد: تأطير بحدود `THREE.Box3` + padding في `makeHeroStage` و`openPreview`، وإعادة تأطير في `paintHeroStage` عند تغيّر الـaspect؛ قيم Box3 غير المعقولة للـskinned تُقصّ لطول البطل المعروف.
- Rim light أقوى قليلًا في البطاقة والمعاينة (`rimL`)؛ ليلى `HEROES.weapon` → «عصا وكتاب» + ترجمة `Staff & Book` (آدم سيف ودرع، سارة قوس، عمر فأس كما هي).

### 2) Noise Reduction, Biomes & Route Map
- تقليل زحمة: مباني 14→11، شجيرات 8→6، لافتات 4→3، أقماع 6→4، أعمدة كهربا 7→5، billboard/tower 2→1؛ بوابة: beacon واحد وchevron واحد بدل 3/2. `makeTex` anisotropy حتى 8 (بكسلات أقل).
- `LEVEL_THEMES`: مفاتيح `city/desert/mountain/factory/caves` + أيقونة و`sunTint/hemiTint` لكل بيئة، `applyEnv` يستخدمها، و`biomeForLevel(lv)` جديد.
- خريطة الطريق `buildCampaignMap`: شريط `.biomeLegend` بالبيئات الخمس + وسم `.stBiome` على كل محطة + CSS لثيمات desert/mountain/caves.
- حماية بوابات: `gateLog(reason,gate,laneIndex)` يسجّل `{gateId,waveIndex,laneIndex,reason}`؛ حراسات في `spawnGate` (options غير صالحة→مسارات فارغة)، `applyGate(opt,gate,laneIndex)`، عبور البوابة، `hitGate` عبر `gateSideSafe`، `refreshGateSide`، و`targetList`. المسار الفارغ = عبور نظيف، بلا بانر أحمر.

### 3) Squad Cap, Locomotion & First-Shot Juice
- حد مرئي صلب: `MAX_VISIBLE=20` (≤30) + `Math.min(squad,MAX_VISIBLE,30)` في `rebuildFormation`؛ `slotPos` يقصّ x عند ±2.3 داخل الطريق.
- `damp(cur,target,lambda,dt)=cur+(target-cur)*(1-exp(-lambda*dt))` جديد، مستخدم في حركة اللاعب والجنود والـlean ومعاينة 360.
- Phase offsets حتمية لكل جندي `(i*2.399)%6.283`؛ `AnimationAction.timeScale` مزامن لسرعة التقدم ومقصوص 0.5–2.2 في `setGlbAction`، و`crossFadeTo` 0.18s بين Idle/Walk/Run.
- طلقة أولى: في `fireBullet` الجندي المنفرد (≤2) tracer أعرض وglow أقوى/أكبر؛ muzzle flash 70ms؛ `flashLight` أقوى وهزة كاميرا خفيفة .055 للطلقة المنفردة.
- Hit-flash: عدو 75ms، صندوق/زعيم 80ms (داخل 60–90ms). Hit-stop عند القتل فقط `hitStopT=.045` مع cooldown .3s ويُحترم reduced-motion، في `killEnemy` وحلقة `loop`.
- Pooling موجود أصلًا (bullets/ebulletPool/floatPool/particles) و`InstancedMesh` للـscatter؛ لم يُعاد بناؤهما.
- `window.GAME` أضيف له `maxVisible/biome/title` للفحص.

### تحقق فعلي / غير متحقق — بصراحة
- ✅ `node --check` على سكربت اللعبة المستخرج: سليم (بعد إصلاح فاصلة زائدة مسكها الفحص).
- ✅ فحوص محلية (هبة): damp مستقل عن معدل الإطارات (60 مقابل 120Hz نفس النتيجة)، ووجود كل الرموز أعلاه وغياب العنوان القديم.
- ❌ غير متحقق: تشغيل بصري كامل (لا متصفح متاح في جلسة المهمة)، وأداء/لمس iPhone Safari الحقيقي، وبطاقات GLB بعد التأطير الجديد على جهاز حقيقي.
- ⚠️ بلوكر شحن: `artifact.edit` من جلسة فرعية فشل بـ`missing session id`، فالتعديلات في سورس `index.html` فقط ولم تُبنَ/تُنشَر في نسخة اللعبة الحية بعد؛ تحتاج إعادة إرسال من الجلسة الرئيسية. لا GitHub push ولا commit (لا مستودع محلي، والنشر محتاج موافقة مصطفى).
- ⚠️ كليبات Shoot/Hit غير موجودة في ملفات KayKit (Idle/Walking_A/Running_A فقط)؛ `setGlbAction` يرجع للحركة الحالية + recoil/flash، ولا ندّعي كليبًا غير موجود.

### 4) Boss Overhaul & Grounded Animation (تكملة نفس الأمر)
- الزعيم أرضي: `bp.y=0` دائمًا (ملك الخفافيش ما عاد يطفو +0.35)، و`poseBoss` idle ثقيل `body.position.y` ‏.09→.045، أرجل/أذرع/فك/أجنحة كما هي مع telegraph موجود (رفع الذراع + `spawnSlamZone` حلقة تحذير + بانر).
- HUD الزعيم مضغوط خارج خط النظر: `#bossHud` عرض `min(430px,86vw)` (كان 640) أعلى الشاشة بخلفية شفافة، `#bossName` ‏15px، `#bossTrack` ‏11px، وlabel الرقم فوق الزعيم `makeLabelSprite(4.6)` بدل 6.4.
- Rim/aura موجودان أصلًا (`aura` sprite + `rim` light عام)؛ لم يُضف ضوء ديناميكي جديد.

### 5) Single-Channel HUD, Audio & iOS 60 FPS Guardrails
- قناة واحدة: `banner(main,sub,alert,prio)` أولويات حرج 3 > زعيم 2 > سلاح/معلومة 1، TTL ‏1.6–2.0s؛ `weaponToast` ينتظر فقط لو البانر الحالي أولوية ≥2 وTTL ‏1.8s. تلميح السحب يختفي عند أول تغيير مسار أو 3s (`hintT`/`setLane`).
- `#errBox`: لم يعد بانرًا أحمر بعرض الشاشة؛ صندوق dev داكن صغير أعلى الشاشة يختفي بعد 2s (البوابات نفسها بلا بانر أصلًا، `gateLog` فقط).
- أزرار جانبية غير جاهزة أبهت وأصغر: `.moveBtn.cooling` opacity .42/scale .86، و`#abilityBtn.cooling` scale .9/opacity .75.
- صوت: `masterGain` ‏0.85 + `DynamicsCompressor` في `initAudio`، و`tone/noiseSnd` يمران عليه (attenuation/headroom)؛ أصوات أسلحة مميزة وcooldowns موجودة في `sndWeapon(lv)` لكل مستوى 1–7.
- Dev HUD قابل للتبديل: زر `FPS` في قائمة الإيقاف أو مفتاح `F` → `#devHud` يعرض FPS/tier/pixelRatio/draw calls/triangles (`renderer.info.render`) وحالة الـpools (`poolCounts`: tracers/enemy) والفرقة المرئية/الحد. تحديثه داخل `qualityTick` كل 0.5s.
- Auto-quality: النزول عند `QUALITY.fps<40` (كان 42)، pixelRatio مقصوص 1.75 كحد أقصى (≤2)، والصعود في القائمة فقط حتى لا يحدث hitch أثناء الجري.
- `window.GAME` أضيف له `devHud/drawCalls` للفحص.

### 6) Handoff — ملفات/رموز/تحقق/فجوات
- الملفات المعدّلة في هذا الأمر كله: `index.html` + `NOTES.md` فقط. لا أصول جديدة، لا حذف ميكانيكيات.
- رموز مفتاحية: `frameModelBox3` (+إعادة تأطير عند استبدال GLB في البطاقة والمعاينة، وقصّ حجم أضيق حتى يملأ البطل الكارت)، `LEVEL_THEMES/biomeForLevel/applyEnv`، `gateLog/gateSideSafe`، `MAX_VISIBLE=20` (≤30)، `damp`، `hitStopT/hitStopCd`، `poseBoss/spawnBoss`، `banner/weaponToast`، `masterGain/sndWeapon`، `devHudTick/poolCounts/qualityTick/applyQuality`.
- ✅ متحقق: syntax السكربت، فحص audit بصري (قائمة/موبايل، صفر أخطاء console من اللعبة، صفر تجاوز أفقي)، وقيادة probe للعب (انظر تقرير التسليم).
- ❌ غير متحقق على جهاز حقيقي: iPhone Safari FPS/حرارة/ذاكرة/لمس، وسلاسة المشي على آيفون مصطفى تحديدًا — دي محتاجة تجربته.
- فجوات باقية نحو النطاق الكامل: كليبات Shoot/Hit غير موجودة في KayKit (Idle/Walk/Run فقط + recoil/flash)؛ 8 وحوش archetypes كاملة غير موجودة (3 GLB + إجرائي)؛ زعيم 3 مراحل موجود لكن مدته ليست 60–90s مضمونة؛ جولة 5–7 دقائق متعددة المناطق/جسر منهار/حفظ دائم غير موجودة (حفظ جلسة فقط، بلا localStorage بقاعدة الصفحة الثابتة)؛ النماذج low-poly CC0 ليست AAA.
- Git: مجلد اللعبة ليس مستودع git محليًا (`git status` = not a git repository)، فلا commit hash من هنا؛ النشر على فرع `animation-upgrade` في GitHub يتم من الجلسة الرئيسية بموافقة مصطفى.
- ملحوظة فحص probe (software WebGL، ليس آيفون): dev HUD أظهر ~884 draw calls و172k tris و4 FPS في بيئة الفحص البطيئة؛ الرقم على جهاز حقيقي غير مقاس، وتقليل draw calls (دمج props) فجوة أداء معروفة. خطأ `coinGain is not defined` ظهر في اللعب وأُصلح (سطر killEnemy كان مدمجًا في تعليق).

## Senior Three.js order — forward cone / noise / grounding / biomes / FPS (2026-12-30)
All changes in `index.html` + this `NOTES.md`. No new assets, no mechanics removed.
Forward in this game is **-Z**, so "ahead" is `target.z < squad.z` (order's `>` assumed +Z-forward rig).

### 1) Forward-only combat
- `CONE_COS=cos(20°)≈0.9397`, `CONE_RANGE=62`, `inForwardCone(ox,oz,tx,tz,range)`: `dz=oz-tz>0.4`, `dz/|toTarget|>=CONE_COS`.
- `targetList()`: ahead-only (`z<-0.4`) for enemies/crates/barrels/gates/specials; sets `coneTargetCount`.
- Per-unit selection in firing loop: each soldier picks best target **inside its own cone**; none → holds fire (no spray, no sound, `fireT=.08` retry). Sound only if `fired>0`.
- Flame: `inRange` + damage gated by `inForwardCone(...,w.range)` (flame half-width stays narrower than 20°).
- Bullets: target behind tracer (`tz>=b.z-.2`) → straight ahead, never homing backwards.
- `nearestTargetPoint` (grenade/rocket) and Sara beam cone-gated. Explosions/pierce remain forward/area as designed.
- Pool cap: `MAX_ACTIVE_TRACERS=96` in `fireBullet` (pool 150); enemy pool 26 (trooper volley already <6); float-text pool capped; muzzle flash = 1 sprite/soldier (squad cap 20).
- Hit-flash 75–80ms + kill-only hit-stop `.045s` (existing, verified in code).

### 2) Road noise / pillars / clutter
- `asphaltTex` rebuilt: clean matte lanes, subtle dividers, solid edge lines; patches/tyre-bands/cracks/9000-speckle removed (700 faint). `roadMat` bumpScale .42→.06, roughness .98.
- Debris scatter 110→32 road-edge only; tufts 200→110; manholes removed from lanes; crosswalks 6→3 at .5 opacity; power poles 5→3.
- `buildZoneProp(2)`: overhead tunnel beam/strip deleted → slim side floodlight posts at x±7.6. Boss-arena pillars x±7.3→±8.9, lower.
- Gate labels number-only (sub-line removed); GLB monster name labels mini-boss only; boss floating HP label 4.6→2.5 offset x+3.1 (main bar = top HUD).
- Contact discs: `initContactDiscs/updateContactDiscs` — one `InstancedMesh` (cap 44, DynamicDrawUsage) for enemies+boss; per-enemy/boss blob hidden in `spawnEnemy/spawnBoss` (`userData.isBlob`). Soldiers keep parented blob (jump shrink). Gates: existing `gateLog{gateId,waveIndex,laneIndex,reason}` + `gateSideSafe` guards kept, zero red banners.

### 3) Grounding / animation / lights
- `SkeletonUtils.clone` already used in `makeGlbSoldier/makeGlbMonster`; skinned-vertex measure plants feet y=0 (Box3 lies on these exports — documented in code).
- CrossFade band 0.08–0.15s: hero `.12`, monster hit `.08`/attack `.08`/walk-run `.12–.14`; `setMonsterAnim` now `crossFadeTo` (was fadeIn/fadeOut); both use `setEffectiveTimeScale` velocity-synced (hero clamp .5–2.2). Hit/attack/death `LoopOnce+clampWhenFinished` (existing).
- Ground enemies snap `p.y=0` in update (bat flies by design, spider/jumper leap arcs); boss `bp.y=0` except dive attack.
- Rim + hemisphere + single `DirectionalLight`: sun position+target and rim now follow `player.x` in `render()` (shadow frustum tracks squad).

### 4) Five biomes + route map / HUD / hero cards
- `LEVEL_THEMES` city/desert/mountain/factory/caves now carry `fog/fogNear/fogFar/sunMul/hemiI/rim/rimI/side/hide[]`. `applyEnv` sets coloured **distance** fog (near 38–85, far 130–210 — never white haze on the lanes, per Mostafa's rule), sun/hemi/rim intensity+tint, road+sidewalk tint. `applyZone` sun respects `sunMul`. Skyline takes fog.
- `propThemeVisible`: per-biome prop sets via `hide[]` (desert palms/sandbags/tower; mountain trees/tower; factory crates/dumpsters/trucks; caves sparse/dark; city GLB street set).
- Route map, compact HUD, enlarged hero cards, hint auto-dismiss (3s/first lane change): existing from previous order, kept.
- `frameModelBox3`: Box3 **+ bounding Sphere** fit (`fitS`) so crown/weapon diagonals never clip.

### 5) iOS FPS guardrails + dev overlay
- Dev overlay (`F` / FPS button): FPS, tier/mode, pixelRatio, draw calls, tris, pools, **biome, cone targets**, squad/cap. `window.GAME` adds `coneTargets/coneCos/fog/contactDiscs`.
- Auto-quality existing: FPS<40 steps tier down (pixelRatio 1.75→1.35→1, shadow 1024→768→off, bloom off below top tier, scatter off at low); step-up only in menu (no mid-run hitch).

### Tested vs NOT tested / gaps / git
- ✅ `node --check` extracted game script: clean. ✅ Cone unit cases (node): ahead/behind/beside/far-lane/20° boundary/range/boss — all pass.
- ✅ Audit + probe play: see delivery report (menu + gameplay screenshots, console, GAME hook values).
- ❌ NOT tested on real iPhone Safari: FPS, thermals, memory, touch, GLB card framing on device. Software-GL audit FPS is not a phone number.
- Gaps: boss is procedural (no skeletal GLB boss asset in bundle); KayKit clips Idle/Walk/Run only (no Shoot/Hit — recoil/flash instead); tracers/flashes are pooled meshes/sprites, not InstancedMesh (props scatter + contact discs are); models are CC0 low-poly, not AAA.
- Git: artifact folder is **not a git repository** (`git status` → fatal: not a git repository), so no local commit hash; `animation-upgrade` branch push is from the main session with Mostafa's approval. Exact files changed here: `index.html`, `NOTES.md`.

### Add-on: runner patterns + lighting/PBR (DanielLin0516/SUBWAY-SURFERS, muneebhashone/pepsiman-runner)
Patterns applied, **no assets/code copied** (repos not fetched in this session — declared no public-web capability; patterns are the standard runner techniques named in the order):
- Pooling, no per-frame allocation in hot paths: bullets/ebullets/particles/float-texts/flame cones preallocated; `updateContactDiscs` reuses preallocated Matrix4/Quaternion/Vector3. (`targetList` still allocates small entry objects per volley because bullets hold references — pooling those would corrupt in-flight targets.)
- `InstancedMesh` for static/repeated: ground scatter (tufts/debris/reflectors), enemy+boss contact discs. Never skinned soldiers.
- City-block recycling: props/street GLB wrap `z-=168` (`placeProp`), scatter repeats by period, crosswalks wrap — endless street, fixed memory.
- Static-geometry merging: not done (procedural props are shared-geometry/shared-material; merging would break per-biome visibility + sway). Draw calls in probe fell 884→~480–512 after label/disc/clutter cuts (software GL, tier 0).
- Dynamic pixelRatio: tier PR (1.75/1.35/1) × `QUALITY.prScale`; 40–45 FPS steps prScale down to 0.7 before tier drop; restore only in menu.
- Lighting/PBR: ACES Filmic (exposure 1.12) + selective UnrealBloom (top tier only, threshold .88) + PMREM sky environment — already in bundle (`assets/three.min.js` contains EffectComposer/UnrealBloomPass/GLTFLoader/SkeletonUtils, verified by grep).
- AO: **N8AO / pmndrs postprocessing / SSAOPass cannot be installed in this static classic-script build** (no ES modules/npm; bundle has no SSAOPass/N8AO — grep-verified). Lightweight equivalent shipped: instanced contact discs + blob shadows + hemisphere ground tint + vignette, `AO.on` auto-off under 45 FPS (`blobMat.opacity .85→.55`), back on in menu >57 FPS; shown in dev overlay + `GAME.ao/prScale`.
- Probe-verified this session: menu hero cards unclipped; gameplay started, squad 1→2 through ×2 gate, kills/coins accruing, dev overlay `biome city | cone targets 7→5 | pools 3/150 tracers | 478–512 draw calls`, zero console errors. FPS 4 in software-GL audit env — not an iPhone number.
- `NOTES.md` also copied to `assets/NOTES.md` so the handoff ships inside the artifact (only `index.html`+`assets/` are served).

## Production character & skeletal animation upgrade (2026-12-30)
All changes in `index.html` + this `NOTES.md` (copied to `assets/NOTES.md`). No new assets, no new dependencies, plain classic-script Three.js (not React Three Fiber), gameplay/stats/formations preserved.

### Models & licenses (already bundled, verified in-file)
- Knight `assets/hero-knight.glb`, Archer (hooded crossbow + quiver/arrows on chest bone) `assets/hero-rogue.glb`, Skirmisher (leather/hat agile axe infantry, shield removed for the slot) `assets/hero-barbarian.glb`, Mage leader option `assets/hero-mage.glb` — KayKit Adventurers, CC0. Clips in each file: `Idle`, `Walking_A`, `Running_A`, `Hit_A` (verified by parsing GLB JSON). No Shoot/Death clip exists in these exports.
- Monsters/boss `assets/Orc.glb`, `assets/Skeleton.glb`, `assets/Spider.glb` — Quaternius, CC0. Orc/Skeleton clips include Idle/Walk/Run/Weapon-or-Sword/HitReact/Death; Spider includes Idle/Walk/Attack/Death.
- Every unit is `SkeletonUtils.clone()` + its own `AnimationMixer`/skeleton; squad clones share geometry/materials only. Visible cap stays 20.

### What changed
- `UNIT_ARCHETYPES` + `SQUAD_ARCHETYPE_PATTERN`: ordinary soldiers now rotate Knight/Archer/Skirmisher silhouettes behind the selected hero leader (was uniform Knights). Archetype scale + walk/run reference speeds per class.
- Locomotion state machine: Idle/Walk/Run by actual `worldSpeed`, `crossFadeTo` 0.12s, `setEffectiveTimeScale(worldSpeed/refSpeed)` clamped 0.5–1.65, delta-time mixer updates, feet planted y=0 via cached skinned-vertex normalization (model origin offsets absorbed in holder).
- `Hit_A` wired as LoopOnce+clamp one-shot (`triggerGlbHit`, cooldown, never restarted per frame): leader/front rank on squad damage, casualties play it while toppling with mixer still updating. Attack = authored additive skeletal clip on the same rig (`makeSoldierRigClips`: upper-arm/forearm/chest/head quaternion tracks, `makeClipAdditive`, LoopOnce, throttled) over locomotion + muzzle flash/recoil; Death = authored full-body skeletal clip (hips/chest/arms/legs/head, LoopOnce+clamp, 1.1s) completing before casualty removal at 1.45s, never standing back up.
- Monster bug fixed: `setMonsterAnim` no longer resets attack/hit one-shots every frame; locomotion timeScale = ground-relative walk speed / per-type reference (Orc 1.35/2.7, Skeleton 1.55/3.0, Spider 3.1), Orc charges only when close. Death LoopOnce completes before sink/removal.
- Boss is now skeletal: `attachGlbBoss` scales Orc/Skeleton/Spider GLB heavy at y=0 (procedural shell keeps aura/wings/core glow; mechanics/phases/rewards unchanged; procedural fallback if GLB not loaded). Weighted entrance run, idle, LoopOnce attack, throttled HitReact stagger, Death completes upright before sinking. Boss HP only in top HUD bar + numeric `#bossHpText`; floating boss label removed.
- Hit-stop is exactly 2 rendered frames, kill-only, throttled, reduced-motion respected.
- Performance: dynamic shadow casting only leader + front rows (8 of 20 skinned units; blob/contact discs ground the rest), shared geometry/materials, pooled tracers/flashes unchanged, selective UnrealBloom threshold 0.88 top-tier only with directional+rim+hemisphere lighting unchanged.
- `disposeRigGroup`: stops/uncaches mixers, disposes leader-cloned materials, label textures, sprite/bar materials and unique procedural geometry on soldier/enemy/casualty/boss/card/preview removal; shared GLB geometry/materials and cached materials are never disposed.
- Acceptance hooks: `GAME.squadArchetypes`, `GAME.bossGlb`, `GAME.hitStopFrames`.

### Honest limitations
- Stylised CC0 low-poly, not photoreal/AAA; Archer carries a crossbow (no bow/quiver model in bundle), Skirmisher is the Barbarian axe model.
- Soldier Shoot/Death clips do not exist in the bundled KayKit exports, so Attack/Death are authored in code on the real bone hierarchy (additive attack overlay; full-body death) rather than imported clips.
- World speed is stylised runner scale; timeScale is velocity-synced to per-archetype reference speeds and clamped for smoothness (Mostafa's priority), so it is not a literal metres-per-second foot-lock.
- Real iPhone Safari FPS/thermals/memory still unverified; software-GL audit numbers are not phone numbers. Git branch/commit handled from main session (artifact folder is not a git repo).

## Environment & architectural realism (2026-12-30)
All changes in `index.html` + this `NOTES.md` (copied to `assets/NOTES.md`). No new assets, mechanics untouched, bright daytime kept.

### 1) Detailed building meshes
- `buildBuilding` rewritten: modular multi-part volumes (podium proud of tower → tower → setback crown), plinth, podium/setback/crown cornice ledges, parapet, corner pilasters, per-floor string-course ledges, and truly inset windows on road (+x) and camera (+z) faces: dark reveal gap, recessed glass, protruding stone frame jambs/header, sill ledge, metal mullions. Shopfront = 3 inset glass panels in the podium. Painted-window facade textures (`buildingTex/buildingTexs`) deleted.
- Parts are instanced: `archParts(parts,material,cast)` = one `InstancedMesh` per material family per building (~7 draw calls/building: concrete/trim/reveal/glass/glassWarm/metal/roof), `userData.archCast` respected by `initProps._addProp` so architectural shadows are not overridden.
- City GLB buildings (`streetInstance`): architectural trim overlay fitted to the GLB bounding box — plinth, two string-course ledges, crown cornice, four corner pilasters — as one instanced trim mesh per building. Distant skyline is now modular silhouettes (tower + setback crown + antenna) in ONE `InstancedMesh` with per-instance shade, retinted per biome in `applyEnv`.

### 2) Material & texture pipeline
- `ARCH` dedicated `MeshPhysicalMaterial`s with generated maps (canvas, linear/NoColorSpace for data maps): `concreteNormal/concreteRough` (panel joints, grime streaks → matte concrete, roughnessMap-driven, clearcoat .05), `trimNormal/trimRough` (tooled stone lines, clearcoat .28 → trim depth), `glassNormal/glassRough` + clearcoat 1 / envMapIntensity 1.85 / specularIntensity 1.25 (glass glare off the PMREM sky env), warm lit glass, metal mullions, matte roof. Shared palette: 4 concrete tints cycled by biome via `buildingMats`.
- GLB street buildings upgraded to `MeshPhysicalMaterial` (map preserved, concrete normal/roughness, clearcoat .16). Honest limit: each Kenney building GLB is ONE mesh + ONE colormap atlas with windows painted in, so its glass cannot be split into a separate glare material; inset-glass geometry is on the procedural buildings + shopfronts. Street-light `Glass` nodes do get `ARCH.glass`.

### 3) Grounded directional shadows
- Sun shadow map 2048×2048 at top quality tier, 1024 mid, off low/software (`applyQuality`); frustum widened to ±27/30/-22, far 95, following the squad, so roadside buildings project onto terrain/sidewalk. Procedural concrete+trim+roof instanced parts and GLB street buildings (`cast:true` in `STREET_DEFS`) cast; glass/reveal/mullions do not. Buildings receive.

### 4) Silhouette & atmospheric fog
- Global exponential fog: `THREE.FogExp2` in `applyEnv`, per-biome `fogDensity` (city .0048, desert .0056, mountain .006, factory .0065, caves .009), colour = biome sky tint, never white. Built-in materials include the fog shader chunks, so distant buildings/skyline blend into the horizon with no harsh clipping/pop-in. At the squad/road start (~15m) fog factor ≈1% — no white fog at start or road sides (Mostafa's rule); skyline (~160m) ≈45% blended in the city. Sky/clouds/sun sprites stay `fog:false`.
- Hooks: `GAME.fog` → `{type:'exp2',density}`, `GAME.arch` → `{shadowMap,archProps,archParts}`; dev HUD shows fog density + sun shadow size.

### Verified / NOT verified — honestly
- ✅ `node --check` extracted game script clean; audit probe play (software GL, mobile viewport): menu → level 1 started, squad 1→7 through gates, coins/kills accruing (7/25), tracers firing, trim ledges/plinth/pilasters visible on city buildings, skyline fog-blended, bright daytime, no white fog at start/road sides, zero console errors, no horizontal overflow.
- ⚠️ Audit baseline capture timed out (software-WebGL harness slowness, fonts egress-blocked); the same build loaded and played in the probe session above. Named here, not hidden.
- ❌ NOT verified: real iPhone Safari FPS/thermals/memory; 2048 shadow anchoring visually (shadows are off under software GL in the audit — code + frustum verified, pixels not); procedural-building inset windows in non-city biomes not screenshot-verified this round (city shows GLB+trim). Models remain CC0 low-poly, not AAA photoreal.
- Git: artifact folder is not a git repo; `animation-upgrade` branch/commit handled from main session with Mostafa's approval.

## دورة 1 — تطوير شامل 8 ساعات (2026-12-30)
تقييم صارم: أضعف نقطة بصرية/حركية كانت كاميرا اللعب. البطل ~9% من ارتفاع الشاشة،
~45% أسفلت داكن فارغ في المقدمة، الصف الأخير من الفرقة مقصوص تحت الأزرار،
وإحساس السرعة ضعيف رغم سرعة 13.5. رفضنا الإطار الثابت العالي (y9.5/z13.2/FOV59).
- Gemini: قائمة النماذج ردّت (50 نموذجًا) لكن طلب النقد رجع 503 مرتين — لم يُستخدم،
  ولا ندّعي رأيه. الأنماط من GitHub الموثقة سابقًا (Subway/Pepsiman: كاميرا قريبة
  منخفضة + FOV واسع + سحب الكاميرا مع نمو الفرقة) بلا نسخ كود/أصول.
- كاميرا واعية بالفرقة في `render()`: فردي portrait ‏y5.2/z8.6، وكل صف +1.2y/+1.6z
  حتى 20 جنديًا (y8.8/z13.4)، lookY1.0/lookZ-10-0.4rows، قائمة y6.2/z10.4،
  زعيم lookZ أبعد 2.5. هدف النظر صار damped ‏(_lookY/_lookZ) فلا قفزات.
- FOV بورتريه 59→66 (أفقي 50→54) ودفعة سرعة أقوى: +1.1 لكل وحدة فوق 11 حتى +5.5.
- عمق التشكيل انضغط: صف z=1.0+row*.92 (كان 1.25+row*1.12)؛ القائد scale ‏.99→1.06
  والفرقة .90/.86/.93 — سيلويت أكبر من الخلف.
- الطريق: أسفلت #484d54→#767d85 (نهار منوّر، بلا شبورة)، خطوط مسارات repeat
  ‏26→34 وأطول/أعرض، curb ‏90→110، عاكسات كل 5.25م وألمع — إيقاع أرضي أسرع بصريًا.
  مقسّمات التمرير اتحدثت بنفس الأرقام فسرعة الأرض = worldSpeed بالضبط:
  المشية الناعمة وtimeScale المزامن لم يُلمسا، والقتال الأمامي (مخروط 20°) لم يُلمس.
- خطاف فحص جديد `GAME.camFrame` ‏{y,z,fov,lookZ}.
- ✅ فحص probe فعلي (موبايل، software GL): بدء ليفل 1، البطل أكبر بوضوح،
  الفرقة 1→9 والكاميرا رجعت بسلاسة والصفوف فوق الأزرار، أعداء/طلقات أمامية،
  عملات 4، صفر أخطاء console، صفر تجاوز أفقي.
- ⚠️ لقطة desktop في الـaudit علّقت (timeout بيئة software-GL، معروفة من قبل)؛
  الموبايل اشتغل ولعب. أداء/سلاسة آيفون مصطفى الحقيقي غير مقاسة بعد.
- درجة صادقة بعد الدورة 1: 7/10 كلعبة موبايل قابلة للعب (كانت 6.5): الإطار
  والسرعة اتصلحوا، لكن السكاي لاين مسطح أزرق، أشرطة HP فوق كل جندي زحمة،
  والنماذج CC0 low-poly ليست AAA — دي أهداف الدورات الجاية.

## دورة وحوش/جرافيك 1 من 6 ساعات (2026-12-30)
بحث ورفض: رفضنا وحوشًا بلا ترخيص واضح/مدفوعة/ناقصة الحركات، ورفضنا
LowPoly Brute Purple الكرتوني الضعيف وأغلب وحوش Quaternius اللطيفة.
المدمج فعليًا داخل اللعبة فقط (لا إعادة توزيع ملفات خام):
- Monster Horde free pack (Vaelntn, itch.io): Ice Brute, Shadow
  Stalker, Shadow Hound, Red Scorpion. الترخيص المرفق يسمح بألعاب
  شخصية/تجارية غير محدودة والتعديل، ويمنع بيع/إعادة توزيع الملفات
  الخام كحزمة أصول. كل وحش 12-15k مثلث، 8 حركات، خامة 1024 بعد
  التحسين المحلي.
- KayKit Skeletons CC0: Warrior/Mage/Rogue/Minion بأسلحة مدمجة
  (فأس+درع/عصا/قوس نشاب/نصل)، ألوان مميزة لكل نوع، مكتبة حركات
  واحدة في ملف Warrior وتُعاد مواءمتها بالعظام للباقي.
- Quaternius Ultimate Monsters CC0: Ghost للطائرين وOrc محسّن.
- حذف Orc/Skeleton/Spider القديمة؛ مجموع وحوش جديدة 4.3MB بعد
  حذف حركات غير مستخدمة وتكميم هندسي آمن، تحميل متدرج وfallback.
- كل أنواع الأعداء صارت GLB مميزة الشكل/اللون/الحجم؛ الزعماء:
  Ghost/Ice Brute/Red Scorpion/Skeleton Warrior/Shadow Stalker
  بهالة وتباين نهاري، صحة في HUD العلوي فقط، مشي/هجوم/ضربة/موت
  LoopOnce يكمل قبل الاختفاء، وميض إصابة لكل وحش وحده.
- عدد فرقة صادق: SQUAD_CAP=MAX_VISIBLE=30، المعلن = الظاهر دائمًا،
  الفائض يتحول عملات (شوهد +21 عند السقف = +84 عملة، و×2 = +120)،
  أهداف الجمع 18/22/25/28/30 قابلة للتحقيق.
- أرقام ضرر: دلو واحد كل 0.3 ثانية، رقم واحد بجانب الزعيم لا فوق
  رأسه، وبقية النصوص تتدفق حوله بلا تكدس.
- صحة الزعيم خُففت من 42× DPS إلى 24× بعد لعب فعلي (86,487 صحة،
  فرقة 30→9) لقتال 15-20 ثانية بدل ماراثون.
إثبات لعب فعلي 390x844 (software GL): قائمة كاملة بلا تمرير، بدء
بشخص واحد نهارًا بلا شبورة، بوابة +7، هياكل/ذئب/عقرب/شبح/عملاق
جليد ظاهرون، فرقة 30 ظاهرة، خسارة متعمدة وإعادة نظيفة بشخص واحد،
زعيم هاجم وصحته نقصت 86,487→0 عبر 3 مراحل ومات، هدية +165 فُتحت،
فوز وزر مستوى تالٍ بدأ المستوى 2 بشخص واحد، إنجليزية تعمل، صفر
أخطاء كونسول وصفر تجاوز أفقي في جلسة اللعب. الـaudit الآلي علّق في
التحميل (software WebGL معروف) لكن جلسة probe لعبت الحلقة كاملة.
درجة صادقة: 7.4/10. أضعف نقطة: الأبطال ما زالوا KayKit لطيفين
مقابل وحوش مفصلة، وأداء آيفون الحقيقي غير مقاس، والوحوش المفصلة
تظهر صغيرة من بعيد رغم قراءتها عند الاقتراب. ليست AAA/واقعية.

## دورة آدم/البحر/الموشن (2026-12-30 مساءً)
Gemini شارك مطورًا ومراجعًا (النموذج الافتراضي 429، فاستُخدم
gemini-3.1-flash-lite). أخذنا: لون أفتح، تباين أهدى، وقفة ذراع مرفوعة
إضافية، موج بحر في الـshader، اختبار سيلويت. رفضنا: رفع metalness
(يغمّق بلا env ساطع) وInstancedSkinnedMesh (غير موجود في الباقة).
- آدم: metalness درع .68→.42 وجسم .42→.24، tint أفتح، فلتر خامة
  contrast1.26/saturate.92 → 1.16/.98. كان جذعه أسود، ثم مغسول أبيض
  في محاولة أولى، واستقر فولاذيًا مقروءًا بلقطة probe.
- السيف المنخفض: سبب جذري — GLTFLoader ينظّف أسماء العقد
  (upperarm.r → upperarmr) فبحث العظام بالاسم الدقيق كان يرجع فاضيًا؛
  الوقفة وحركات Attack/Death الإجرائية لم تحرّك عظمة أبدًا. أُصلح
  بـnormBoneName في الوقفة والـrig clips وقبضة السلاح (handslot).
  البطاقة والمعاينة: Idle + رفع ذراع إضافي محسوب من محاور GLB
  (upperarm x+1.15، لف معصم lowerarm y+.95) فالسيف/الفأس/العصا/
  القوس النشاب مرفوع في القبضة. مقارنة الأربعة بلقطات probe.
- بحر المستوى 3 (جسر): كان مخفيًا تحت مستوى أرض معتم y=-.03 فوقه.
  الآن الأرض وعشب الـscatter مخفيان في biome الجسر، البحر y=-.58
  بموج vertex-shader (onBeforeCompile، normals تحليلية، صفر CPU)
  ورغوة نابضة عند حافة السطح وعارضة ذهبية تحت الرصيف.
  ⚠️ لقطة لعب للمستوى 3 لم تكتمل: جلسة probe علّقت (main thread
  >30s) في software GL عند فرقة 25 قبل زعيم المستوى 1، فلم نصل
  للمستوى 3 في هذه الجلسة. البحر مثبت بالكود وخطاف GAME.sea،
  واللقطة ما زالت مطلوبة على جهاز حقيقي/جلسة أخف.
- موشن بصري: أزرار معاينة يقف/يصوّب/يجري/إصابة/موت/احتفال؛
  الإصابة والموت (يسقط ويبقى) والاحتفال (يُحيا بعد الموت) شوهدت
  بلقطات probe على ليلى. في اللعب: Hit عند الإصابة، Death للخسائر،
  Victory عند الفوز (موجودة أصلًا ومربوطة).
- أداء: موج البحر CPU+computeVertexNormals → shader؛ slotPos بلا
  تخصيص لكل فريم. لا قياس FPS آيفون حقيقي بعد — أرقام software GL
  ليست أرقام هاتف.
- بلا وحش حليف، بلا إعادة تصميم، مجاني فقط (KayKit CC0 + Mixamo).
- مراجعة Gemini جولة 2: 5.5/10 صارمة؛ المثبت: العظام/الوقفة/الخامات/
  أزرار الموشن، وغير المثبت: أداء عند فرقة كبيرة ولقطة بحر مستوى 3
  وFPS آيفون. أولوية تالية عنده: عنق زجاجة الخيط الرئيسي عند فرقة 25
  في software GL ثم قياس جهاز حقيقي. خففنا تحديث يد السلاح للصفوف
  الخلفية لفريم/فريمين.

## 2026-12-30 — Gemini co-development: sea proof, measured perf, hero comparison, combat motion
- Gemini (`gemini-3.1-flash-lite`) participated as developer + reviewer. Adopted: remove flat water rectangles, frame-time p95/p99 measurement, lower hero-stage exposure, verify weapon-in-hand, short throttled hit-stop, no device-performance claim from software GL. Rejected generic advice that would redesign the pipeline. Final Gemini review scored 6/10 from text evidence, weakest point performance/draw calls; Muse honest score 7.1/10 as a playable prototype, not AAA and not 10/10.
- Level 3 sea: fixed a real GLSL preprocessor bug (`#ifdef USE_TANGENT` was not at line start, so the sea shader failed to compile). Removed flat translucent water slabs; sea now has denser geometry, vertex waves, crest foam/wave lines/sun glint in fragment shader, concrete piers + cross beams + pulsing foam collars scrolling with the bridge, distant islands and bobbing sailboats; green hills/city skyline/grass/land are hidden on the bridge so the horizon is open sea. Land props (lamps/signs/sandbags/wrecks/barriers/jerseys/cones) are hidden on the bridge.
- Sea proof: actual mobile gameplay screenshot at level 3 (`audits/2026-12-30T18-33-41Z-363823558/observe-010.png`) shows sea on both sides of the golden bridge with x2/+2/+4 gates ahead. Level 3 was temporarily unlocked only as a proof fixture, then progression was restored (`bestLevel=1`); no cheat shipped.
- Hero comparison: all four heroes screenshot-checked. Adam bright readable steel, sword/shield in frame; Sara face visible, crossbow in hand; Omar face/beard, axe in hand, shield visible; Layla face, staff orb in hand, book visible, hat in frame. Per-hero stance pose/pad/yaw, gentler material tints/filters, Neutral tone mapping stage lighting, layered stage background (sky/sun/clouds/mountains/city/trees/plaza/halo). Stage renderer draws directly to the visible canvas (no off-screen copy).
- Combat motion: additive anticipation→impact→recovery attack retimed, recoil translation/rotation/lift, muzzle-flash pulse synced to attack, pooled impact flashes at confirmed hits, deterministic enemy hit reaction with cooldown, boss reaction counter, 2-frame hit-stop only on elite kills/boss crits with cooldown and reduced-motion respect. No ally monsters (`allyMonsters:0`); squad is soldiers only. Gameplay counters reached shots 77 / attacks 28 / hits 48 / enemy reacts 6.
- Performance measurement: PERF ring buffer (240 RAF intervals) with FPS, p50/p95/p99, CPU p95 split update/render, long-frame counts, tier/pixel-ratio/draw-calls/triangles, software-GL flag; dev HUD via F/FPS button and `window.GAME.perf`. Auto-quality now reacts to p95. Optimizations: prop distance by tier (46/68/92), far-detail LOD (building clutter, fruit/flowers), far shadow-caster LOD, near-only vegetation sway, half-rate menu backdrop and clouds/birds, cached prop theme visibility, early-out floating texts, deterministic muzzle rotation, high-performance/no-stencil renderers.
- Measured in audit software WebGL (NOT Mostafa's iPhone): before LOD ~417–554 calls / 100–177k tris at squad 1–3; after LOD 345–391 calls / 82–98k tris early, 386–508 calls / 175–248k tris in crowded combat; RAF p50 ~500–600ms and CPU p95 144ms in that throttled software environment. These numbers prove the measurement system and relative draw-call reduction only; real iPhone smoothness remains unmeasured and 60 FPS is not claimed.
- Free only: no paid assets/services added; existing KayKit/Quaternius/free assets retained. No redesign: same game, camera, road, UI, progression and controls.

## 2026-12-30 crowd/draw-call pass (Gemini co-developer + reviewer)
- Gemini (gemini-3.1-flash-lite, text evidence only) advised instancing/merging and measured before/after; VTF skinned rewrite rejected as redesign risk. Final Gemini review: 7.2/10, weakest point formation-switch feel/CPU skinning; its frustum concern is mitigated because merges are per-prop with frustumCulled=true, not scene-wide.
- mergeStaticGroup: static prop/gate/crate/barrel/hazard/special/quiver meshes merged by material+detail+shadow flags; sway subtrees separate; skinned bodies untouched.
- Instanced: contact discs (soldiers/enemies/boss/crates/barrels/props), monster rings, enemy HP bars, tracers+glows, enemy projectiles, fireball/impact billboards, bird wings; one painted sprite per cloud; merged crosswalks/hills/weapon-evolution ring tiers; opacity-0 sprites hidden; campaign map no longer simulates/renders the scene behind it.
- Detail without extra draws: building AC units/balcony planters+rails/sign bulbs/shopfront mullions/roof vents (instanced families), tree canopy clusters/fruit/vines, denser ground scatter + sidewalk blooms, hero stage/preview facades/balconies/awnings/layered trees/textured ground. Adam steel darkened from washed white to mid grey-blue; Sara greens deepened.
- Motion: formation-switch staggered hop + per-soldier lean/turn from own lateral velocity; enemy hit squash; gate panel pulse phases.
- Ordering/balance: segment plan regenerated (gates every 3 segments/6s, 4 around gift beats, exactly 2 crates >=2 segments from gates, weapon gate before midpoint, calm 4-segment tail, longer levels insert beats); invariants verified levels 1-12 both seeds. Formation DPS Arrow 1.104 / Wall 0.883+survival / Spread 1.058+coverage. No ally monsters; squad is soldiers only.
- TEMPORARY: ALL_LEVELS_OPEN=true unlocks all 20 levels for owner inspection (map banner says so); flip to false to restore locking exactly as before.
- Play proof (software WebGL probe, NOT iPhone): map shows all 20 open; every level 1-20 entered from its station with screenshots; level 1 combat reached squad 4, formation switched Arrow->Wall, gift crate visible, shots/hits registering. Dev HUD draw calls 361 (squad 4) and 251 (squad 2, crate on field) vs prior crowded baseline 386-508 calls / 175-248k tris; tris 166-189k. Software-GL fps (~1.4) is not a device number; real iPhone FPS/thermals still unmeasured.
- Free/licensed only: KayKit Adventurers CC0 verified on GitHub (KayKit-Game-Assets LICENSE.txt), existing Quaternius CC0 + Mixamo clips; no new paid asset, no GitHub push.
- Honest score: Muse 7.3/10 playable prototype, Gemini 7.2/10 text-evidence. Not AAA, not 10/10. Weakest: skinned-soldier draw calls at full 30 squad + unmeasured real-device performance.

## 2026-12-30 late — Manus-guided safe slice + skinned crowd merge
- Scope honored: inspected first; no redesign, no ally monster, no paid
  asset/service, no balance/asset replacement, no GitHub push. All 20
  levels remain temporarily open (`ALL_LEVELS_OPEN=true`); flip to
  `false` to restore locking exactly as before.
- Affected files: `index.html`, `NOTES.md`, `assets/NOTES.md` only.
- Skinned-part merge: visible KayKit body parts sharing cloned bones,
  parent, material and shadow flags merge into one SkinnedMesh with
  cached geometry and fallback to originals. Tuned front soldiers
  6→2 skinned draws, shared-material back soldiers 6→1, Skeleton
  Warrior 9→2. Weapons/shields/hats/capes remain separate. At squad 30,
  soldier skinned draws 180→34 (146 saved); triangles unchanged by merge.
- Animation LOD: accumulated real dt; front 6 every frame, rows 7–16
  ~30Hz, back rows ~24Hz; hit/death/attack/formation/boss/victory update
  immediately. At 30 soldiers/60Hz mixer updates 18→16.6 per frame.
- Game feel: hazard warning stripes + light label pulse; lane swipe
  52→34px with faster damped lean; ordinary-shot camera shake removed;
  throttled light hit sound; pooled coin tokens fly to HUD; gate panel
  flash + edge sparks (multiplier gold + shockwave); smaller bottom HUD.
  Reduced-motion limits pulse/fly/gate sparks.
- Sources/licenses: KayKit Adventurers GitHub LICENSE verified CC0;
  `natepac/crowdbake` rejected (no LICENSE found); existing Mixamo clips
  retained, no new motion asset needed. User repo checked read-only.
- Gemini: developer/reviewer on text evidence only (did not see/play).
  Rejected VTF/instanced soldier rewrite as redesign risk. Final slice
  review 7.5/10; warned about bind/culling, GPU triangle load, cache
  memory and non-identical before/after scenes. Mitigations in code:
  same bones/bind matrix, `frustumCulled=false`, bounded per-model cache,
  deterministic draw arithmetic reported separately from scene samples.
- Probe proof (software WebGL, NOT iPhone): menu, map all 20 open,
  level 1 combat/formation switch/clean loss, level 20 entered from map,
  no console errors. Before samples: L1 squad3 263–303 calls/126–155k
  tris. After samples in different busier scene: L1 squad4 288–297
  calls/168–171k tris, merge counter 193→31 (162 saved); L20 start
  92–95 calls/47k tris, cumulative merge 228→36 (192 saved). Software-GL
  FPS/CPU is not a phone measurement; real iPhone frame time, thermals
  and touch remain unverified. Honest score remains about 7.4/10.

## Night cycle 2026-12-30/31 (v42 -> lobby + gold shop)
- Campaign end fixed: winning level 20 no longer invents a ghost level
  21; it shows campaign-complete and replays 20. bestLevel capped at 20.
- Safe disposal: disposeOwnedGroup frees entity-owned merged geometry,
  label textures and one-off materials (gates/crates/barrels/hazards/
  specials/zone props/lasers/zones/waves/beams/throwables), preserving
  shared GEO geometry, mat() cache, ARCH materials and shared maps.
  GAME.resources counters added.
- Smoothness: compactInPlace for per-frame entity lists (no new arrays),
  rawDt clamp 0.12 -> 0.08 so lag slows the world instead of teleporting.
- Feel: per-side gate frame material (shared-material recolour bug),
  gate pass pulse, landing squash, ranged-enemy wind-up telegraphs.
  FEEL counters gatePulse/landSquash/enemyTelegraphs.
- Hero colours (Mostafa: other three faded vs Adam): removed hue-shifting
  material tints over the atlas; per-hero atlas grade Adam saturate1.28,
  Sara1.52, Omar1.50, Layla1.55 + contrast/brightness; neutral stage and
  preview lights. Four-hero screenshots checked straight-front.
- Display stance: stageYaw 0 for all, small natural weapon-arm lift,
  chest twist removed, sway +-0.018 rad; preview opens straight,
  dt-scaled inertia, 0.30 rad/s turntable, real elapsed time.
- Gold shop (no real money): 6 tracks x 10 levels - weapon +8% dmg/lv,
  helmet -4% losses/lv, armor starting shield 0.7s/lv, outfit +6%
  gold/lv + halo colour, style aura/ring colour per level, special
  +10% ability power and -6% cooldown/lv. Costs base 15-40 scaling
  lv^1.55. Proved in play: daily reward +50, bought weapon Lv2 and
  style Lv2, gold 50 -> 0, summary power 1/54 -> 2/54.
- Lobby UI in the spirit of Mostafa's reference (original, not copied):
  top bar level/gold/gems/language/settings, side buttons daily
  rewards (claimable +50 once/session), tournaments (campaign map),
  missions (objective banner), confrontation (start), treasure and
  upgrades (shop), hero name ribbon + weapon pill, gold start button,
  bottom nav home/heroes/map/rank/friends - all functional. Fits one
  phone screen uncropped (observe-038).
- Stronger monsters: enemy/boss HP growth 1.10 -> 1.115 per level,
  boss target seconds 20+min(7,level), balanced by upgrade tracks.
- Crispness: phone pixel-ratio cap 1.35 -> 1.6 (stage/preview 2.0),
  gate/crate label canvases 256 -> 512, atlas anisotropy 16.
- Play proof this cycle: level 1 squad 1 -> 5 via +4 gate, coins to 30,
  weapon to SMG Lv2, formation switch earlier; shop purchases above.
  Full boss-to-victory loop was NOT re-proved this cycle (proved in
  earlier cycles); software-WebGL probe timeouts, audit timed out at
  180s with no content/security findings.
- Gemini co-developer/reviewer: proposed cleanup direction (generic
  overstatements rejected), final text-evidence score 8.2/10, weakest
  point unmeasured real-iPhone FPS/thermals. Muse honest 7.6/10.
- GitHub searches (runner, pooling/instancing) returned zero results;
  no GitHub code/assets used. Free only, no ally monsters, no redesign
  of gameplay, all 20 levels still temporarily open for inspection.

## 2026-12-31 — Adam rock/epic proportions + VFX slice + opening hook/name/logo
- Lobby: Adam stands ON a faceted 3D rock (flat top y=0, cliff, gold ring, cracks, moss, contact shadow); model y=0, breathing in Idle chest + sword sway, 360 drag + aura kept. Huge halo sprite removed (it painted the pale canvas rectangle); CSS ellipse platform hidden; canvas transparent/full-width. Same rock on character screen.
- Adam mature proportions on the same CC0 KayKit rig: head .44/.5, chest/spine longer, legs 1.5/1.45, arms slimmer; flat breastplate + gold emblem/trim, layered pauldrons, knee guards, angry brow ridge, blue plume, shield .44 with gold cross/boss on the camera face, cape longer. Leader/display only for attachments (no crowd draw cost). Still stylised CC0, not AAA/photoreal — honest ceiling.
- VFX slice (no new libraries: three.quarks/three-realistic-vfx/charged-blast are ESM/npm-style and licences unverifiable offline in this classic-script static build; patterns reimplemented in the pooled system): shader Points pools — additive sparks/energy (420) + alpha smoke/dust (170), per-particle size/alpha/grow/drag/turbulence, directional impact sparks along reflected normal, layered fireball (hot core + outer, eased growth), smoke lingering, projectile trails from damped motion-sample anchors (tapered lathe segments), rocket acceleration + directional exhaust smoke/flame, sniper vapour, energy/magic spark trails + hot cores feeding selective bloom (threshold .88), flame diagonal volume plane + tip smoke + ember pool, grenade fuse sparks/smoke, boss charge converging sparks + core swell, GAME.vfx counters. Caps/pooling/delta-time kept; no per-frame allocation added.
- Opening hook (level 1): first gate ~2.5s (centre +5), monsters in range from frame one so fire starts instantly and shots grow the gate, x2 gate ~8s, barrels/enemies/weapon gate/crate inside 30s, short banner, gold power burst. Squad still starts at 1 every level.
- Name/logo: «فرقة الأبطال: مواجهة الوحوش | Hero Squad: Monster Clash» applied to title/lobby/translations; original generated logo/store icon `assets/logo-icon.webp` (helmet/sword/lion shield/monster claw, no text) in lobby avatar + confront card. Store kit for review in `assets/store-kit.md`; no publishing/subscription/payment.
- All 20 levels still temporarily open; free only; no ally monsters.
- Character page (reference distribution, then Mostafa correction): top back/characters/gold/gems/home; VERTICAL layout — real 3D hero model on top (drag 360, arrows), below it crown name ribbon, role+weapon, description, health/attack/defense bars, skills; hero cards (icon+name+real power, no ready-made portraits, no invented locked heroes); bottom motion preview / gold choose / upgrade. One phone screen.
- Map page (reference-close): top back/map/gold/gems/home, colony tabs + colony card with real stars (x/15, done/5, boss), green winding-path board, circular nodes with icons + stars above + number pedestal, current gold glowing, selected-level panel below (image, mission, real expected gift coins 120+L*45 x coinMul, stars left, trophy), gold play-level button, bottom nav 5 with map selected. All 20 levels open.
- Lobby correction (Mostafa): NO rock/platform in the middle — hero stands normally on the ground with contact shadow + aura ring, framed to fit the screen, sword tip inside frame (stance arm 1.02, lobby sword .72).
- Play proof this cycle (desktop probe, software WebGL): start via Enter; opening gate centre grew +5->+7 by shots, squad 1->9, coins 29, weapon pistol->SMG->shotgun, x2/+6 gate and +8 gate seen, enemies firing. Counter>30/flame/gift/boss-zero/victory/next-level-one/loss-retry NOT re-proved this cycle (probe click/key timeouts in software GL); mechanics unchanged from earlier proved cycles. Real iPhone FPS unmeasured.
- Store screenshots from real play: assets/store-lobby.png, store-gameplay.png, store-map.png + logo-icon.webp + store-kit.md. No publishing/payment/subscription.
- Morning cycle: merged old-good (reference lobby slots, gold start, side rails, bottom nav, strong colours) with new (name/logo, VFX pools, opening hook, map/character systems). Lobby hero grounded on plaza (canvas lowered, sword .62, tip in frame, no rock). Gameplay held-weapon growth capped proportional (1.0->1.48). Character page clean backdrop (hills/buildings/trees decor removed), wider framing pad 1.95.
- Gemini review attempted 2026-12-31: models list OK (50), ask returned 429 (default) and 503 (flash-lite) — no Gemini verdict this cycle, do not attribute. Own review cycles + screenshots instead.
- Honest score: 7.8/10 playable prototype (not 9-10: CC0 stylised models ceiling, boss/victory/flame/counter>30 not re-proved this cycle, real iPhone FPS unmeasured).

## 2026-12-31 night cycle — Adam grounded + full-loop play proof + GitHub/ZIP
- Adam (lobby + character page): real ground disc (stone plaza -> grass,
  alpha-faded edge) at y=0, dark contact shadow, groundModel() lifts by
  real Box3 lowest point so boots plant exactly; mature proportions
  (head .36/.42, legs 1.62/1.55, chest 1.3/1.38, taller Y 1.13);
  draped royal cape (stacked widening bands, gold hem, clasps) visible
  from front; faulds, greaves, cheek/nasal guards, angled pectorals,
  bigger shield, glowing blade edge on the real sword; framing refits
  with stance applied first (full body + raised sword in frame).
  Fixed undefined `h` in replacePreviewWithGlb. Still stylised CC0
  KayKit, not AAA/photoreal — honest ceiling.
- Gemini co-developer cycle (gemini-3.1-flash-lite, text evidence):
  warned bone-scale artifacts/shadow detach; suggested IK/toon/camera
  juice (IK/toon rejected as redesign risk); ceiling 7/10 by its read.
- Play proof 390x844 (software WebGL probe, NOT iPhone): map all levels
  open (no locks); level 1 start 1 hero; gates +3/+1/+4 then +10, -3,
  -4; gift crate seen + victory gift opened (+165, coins 196->361);
  weapon in hand evolved pistol->SMG->shotgun->sniper (Lv1->4);
  bombs fired (explosion +23 coins); squad counter 52 (>30, visible
  cap 30); boss Bat King 30,928 -> 22,067 -> 7,428 -> 0; victory
  3 stars; next level 2 starts with 1 hero. Deliberate loss + clean
  retry NOT re-proved this cycle (proved in earlier cycles).
- GitHub: text snapshot (index.html, NOTES.md, HeroRig.js latest from
  branch, assets text) pushed to animation-upgrade; binary GLB/WEBP
  models cannot go through the connector snapshot (UTF-8 only) — full
  project incl. models is in the ZIP. v40 (~4h ago) preserved on
  branch backup-4h-ago + separate ZIP; current version untouched.
- Honest score: Muse 7.9/10 playable prototype. Not 9-10: CC0 model
  ceiling, real iPhone FPS/thermals unmeasured, loss/retry not
  re-proved this cycle. All 20 levels still open; free/licensed only;
  no ally monsters; no redesign; repo stays private.
- Fighter display final: home Adam pad 2.5 (same size as others, full
  head-to-foot + sword, grounded plaza); fighters screen hero full,
  name + ability line + info button (details hidden) + choose cards,
  drag 360 / pinch zoom / idle breathing; map vertical scroll all
  regions, big numbered nodes, boss node larger, hero badge on
  current, clouds/water/decor motion, small bottom level card.
