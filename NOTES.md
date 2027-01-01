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

## Night fit cycle 2026-12-31 (Mostafa full authority)
- Heroes nav badge clip fixed: bottom/campaign nav padding-top + badge inset inside, z-index above start glow; verified unclipped in mobile probe (home + map).
- Exact Box3 framing: frameModelBox3 targetFrac. Home hero+weapon = 85% of stage height; fighters stage row 76% x hero .86 = ~65% of screen, name/ability/info strip + picker + actions below, details as overlay sheet behind معلومات. Adam + Sara screenshot-verified full head-to-feet incl weapon, same size; Omar/Layla same code path, not re-screenshot this session (probe timeout in software GL).
- Map: board clamp(290px,42dvh,400px), stations 64/84px, points x 15-85 so nothing clips board edges; first five stages visible centered without scrolling, small level strip below. All 20 levels still temporarily open (ALL_LEVELS_OPEN=true).
- Gemini (gemini-3.1-flash-lite, text evidence only) reviewed: strict 6.5/10, weakest asset-style mismatch + unproven device perf. Adopted drag deadzone (home 6px, preview 3px) + gate haptics (navigator.vibrate, reduced-motion respected). Its batching/pooling/dynamic-resolution points already exist in code.
- Play proof: map -> level 1 started, squad 1, gates +3/+10/+4 ahead, zero console errors, no overflow. Boss/victory loop not re-proved this session; real iPhone FPS still unmeasured.
- Honest score: Muse 7.9/10 playable prototype, Gemini 6.5/10 text-only. Not 10/10: CC0 stylised heroes vs detailed monsters ceiling + unmeasured real-device performance.

## Night cycle 2026-12-31 (Omar/Layla + PBR + Adam restyle, Mostafa full authority)
- Omar/Layla screenshot-verified BOTH screens (390x844): home full
  head-to-feet uncropped, fighters ~65% with name/ability/info +
  picker below. Bug fixed: openPreview never scaled the display
  weapon when the GLB was already ready (fighters axe/staff were
  screen-eating); central displayWeaponScale adam .7/sara .7/
  omar .74/layla .72 on every display path. Omar stance arm 1.14,
  Layla 1.1 (weapon held up). Detail pass display/leader only:
  Omar fur mantle/pauldrons, war strap, chief medallion+gem, belt;
  Layla hat star (moved onto cone after forehead miss), brooch,
  robe trim, glowing book runes. Contact shadow lighter/smaller.
- Free-model research: rejected Grab3D barbarian (31MB, ~800k tris)
  and rigid no-skeleton city mage (breaks smooth grounded walking);
  KayKit CC0 rigs kept and enhanced instead. No paid asset.
- Balance: Sara dmg 2.1->2.0, Omar speed .88->.92, Layla dmg .82/
  rate 1.32/speed 1.10 (hero DPS multipliers ~1.08-1.10 all).
- Perf/smoothness: display renderers pixelRatio cap 2->1.6 phone;
  dynamic resolution now recovers upward gradually when fps>=57
  and p95<18 (was down-only). Quality tiers/pooling/LOD untouched.
- PBR lighting (performance first): HDR PMREM env (sun card
  RGB 7/6.2/4.6 + warm/cool bounce cards, scene envIntensity .58,
  stage/preview .42), physical categories (blade metal .55/shield
  .45/helmet .4, cloth rough .84-.86, skin .55, wood/leather .58),
  roughness maps on metal/asphalt/stone, generic mat() env response
  from roughness/metalness, PCFSoft shadows with phone map KEPT
  1024 (1536 tried then reverted: no device measure to justify),
  tighter shadow frustum, exposure 1.28, fog .0022, no white haze.
  Before/after: home audits/2026-12-31T01-26-24Z-509243954/
  screenshot-mobile.png -> observe-002.png; gameplay observe-016
  (01-15 audit) -> observe-011/018/026 (01-26 audit, flame+boss).
  Software GL skips ENV_TEX, so env reflections are not visible in
  audit screenshots; real-device look still unverified.
- Adam radical restyle (Mostafa: style rejected): removed boxy
  pectoral plates/layered pauldrons/angry brow/box plume/fauld/
  greave/cheek slabs; balanced bone proportions (head .56, chest
  1.07, upper leg 1.16, foot .85), natural face, one soft pauldron,
  small emblem, softer narrower cape, shield .6/sword .86, stance
  sword readable, NO dark disc (blob off on display, contact
  shadow .3 opacity), aura sparkles kept, description = sword+
  shield front-line knight. Before: audits/2026-12-31T01-56-38Z-
  180515768/observe-001 (home) + observe-002 (fighters). After:
  observe-009 (home), observe-008 (fighters), observe-010 (game).
- Full loop play-proved 390x844 (software WebGL): L1 squad 1->33
  (counter past 30), gates incl +10/-3, gift crate seen, weapon
  pistol->SMG->shotgun->sniper->flame lv5 real flame, boss King of
  Bats 40,151->0 (phases 1/3->3/3, aggregated damage -604/-1358),
  victory 3 stars, gift +165 claimed (coins 278->443), level 2
  starts squad 1. Deliberate loss L20 via -22 gate squad 0,
  retry clean squad 1. Map first five centered visible, all 20
  levels still temporarily open (ALL_LEVELS_OPEN=true).
- Gemini (gemini-3.1-flash-lite, text evidence only): 7.5/10,
  weakest = unmeasured real-iPhone FPS/thermals/memory, next =
  stress test on iPhone 12+ with flame/boss particles.
- Honest score: Muse 8.0/10 playable prototype. Not 9-10: CC0
  stylised ceiling + real iPhone performance unmeasured.

- AAA brief stages (Mostafa, in order, no rebuild): (1) audit/protect —
  existing systems kept, all 20 levels still temporarily open;
  (2) characters — Adam softer: smaller head/helmet/shield/sword,
  longer legs, slimmer torso/arms, narrower shorter cape, soft sash +
  rosette over the red badge, gentler atlas grade; (3) skeletal
  animation — knight stride matched to ground speed (runRef 11.6),
  0.26s crossfades, slower stance ease; (4) VFX/motion — gentler
  lane lean, fewer particles; (5) PBR/env/camera — existing PBR kept,
  Adam satin materials retained; (6) UI/UX — trick gate label now
  reads ⚠ ×2; (7) gameplay logic — trick x2 guaranteed once per
  level on EVERY stage kind (snow/chain/bridge/fork previously
  overrode that segment), halves squad, trickLast recorded and
  exposed via GAME.trick (lane/z/before/after); zero-squad loss
  guard in addSoldiers so no path leaves a zombie run; retry =
  startLevel resets squad/distance/trick counters; (8) mobile perf —
  phone pixel-ratio cap 1.5, particle budget down, prop distance
  82m, boss GLB parse deferred off the start tap; (9) assets — no
  new assets, existing CC0/free-licensed GLBs only; (10) tests —
  build + audit pass, lobby screenshots desktop/mobile, language
  toggle probed live. NOT proven this round: entering the trick
  gate and loss/retry by actual play (probe start-click timed out
  >30s in software WebGL, game did not start in that session), and
  real-iPhone FPS/thermals. Gemini (gemini-3.1-flash-lite, text
  evidence only): strict 6.5/10, weakest = start-up stability in
  software WebGL. Honest Muse score: 7.9/10 playable prototype —
  not AAA, CC0 stylised ceiling + unmeasured device performance.
  Remaining: play-prove trick entry + loss/retry on a real device
  or faster GL, iPhone FPS/thermal stress test, then balance.

## AAA deep cycle 2026-12-31 (Mostafa full authority, no rebuild)
- Perf measured deeper: perfSnapshot += frameMaxMs, jank33 (missed
  30Hz frames), renderer memory (geometries/textures/programs),
  heapMB where exposed; dev HUD shows them. Existing caps kept:
  phone pixelRatio 1.5 tier2, shadow map 1024 phone, one dynamic
  flash light, bloom desktop-only, dynamic resolution + tier step.
- Footfall sync: runPhase PI-crossings drive leader step sound
  (sndStep existed but was never called) + pooled dust puffs at the
  feet, tier/reduced-motion gated, FEEL.footSteps counter.
- Auto-pause on visibilitychange/blur during play/boss (resume is
  always the player's tap); GAME.autoPauses counter.
- Prop silhouette range extended past detail range (detail/cast
  already LOD off far) so buildings/trees no longer pop at propDist
  in near-unfogged daylight. Fog unchanged (.0022, no white haze).
- Home hero framing .85 -> .87 of stage height (critic confirmed
  full/large/uncropped on mobile); fighters ~65% and map first-five
  unchanged. All 20 levels still temporarily open, no ally monster.
- FULL LOOP PLAY-PROVED 390x844 (software WebGL, screenshots in
  audits/2026-12-31T02-35-32Z + 02-47-35Z): start 1 hero, first gate
  shot-grown squad 1->8, true x2 8->16, trick x2 entered 22->11
  (16+6 then halved, orange warning), gift crate collected in-run,
  weapon pistol->SMG->shotgun->sniper while firing, counter past 30
  (peak 42), aggregated damage floats (-447/-646/-668), boss King
  of Bats 36,680 -> phases 1/3,2/3,3/3 -> 0, victory 3 stars,
  boss gift +165 claimed (coins 117->286) into level 2 squad 1,
  deliberate loss on L2 (trick entered, squad 0, loss screen),
  retry clean (L2 restart, squad 1->2, weapon carried).
- NOT proven: real-iPhone FPS/thermals/memory (software GL only,
  start/gift clicks time out in probe settle though they land),
  footstep audio audibility, auto-pause trigger on a real device.
- Honest score: Muse 8.0/10 playable prototype. Weakest point:
  unmeasured real-device performance + CC0 stylised model ceiling.

## Deep cycle 2026-12-31 (Mostafa full authority + AAA brief, no rebuild)
- Simulation substeps: gameplay dt > 1/30 integrates in up to 3 equal
  slices (total time unchanged, stops slicing on end state) so gates/
  contacts/projectiles cannot tunnel on a hitching phone. GAME.sim
  counters (frames/substeps/maxSub/lastDt/lastSub).
- Characters: boss hit-squash (xz +5%, y -7% at hitFlash peak, origin
  at feet so grounded), reduced-motion exempt. GAME.bossSquash.
- Environments: one-draw biome ambient motes (90 cap, 45 mid tier,
  off low tier + reduced-motion): pollen/sand/embers/spores/snow/sea
  spray colours per biome in applyEnv, streaming past the squad.
  GAME.ambient. NOT visually verified: software-GL audit is tier 0,
  which hides them by design; real-GPU look unconfirmed.
- VFX: pooled fireballs 16->24, impact flashes 10->18, same single
  instanced draw each; GAME.vfx exposes caps + active impacts.
- UI/accessibility: visible :focus-visible ring, native Enter/Space
  on focused buttons (gameplay shortcuts no longer swallow them),
  hero canvas tabindex/role=button with arrows + Enter/Space,
  Escape closes preview/map/shop, global reduced-motion calming.
- Verified: node --check OK; build + audit pass, zero console errors,
  mobile lobby intact; probe Enter started level 1 (keyboard path),
  squad 1->8 via gates, coins/weapon XP/aggregated damage/loss float,
  x2 gate ahead, zero console errors. Boss squash + ambient motes
  not screenshot-verified this cycle; real iPhone FPS/thermals still
  unmeasured. All 20 levels still temporarily open, no ally monster,
  free only.
- Gemini (gemini-3.1-flash-lite, text evidence only): strict 7.8/10,
  weakest = unverified on target hardware, next = iPhone profiling.
- Honest score: Muse 8.0/10 playable prototype. Not 9-10: CC0
  stylised ceiling + unmeasured real-device performance.

## Authority cycle 2026-12-31 (characters/environments/UI/performance/motion + map dock)
- Map correction (Mostafa): selected level/colony card is now the last,
  compact bottom dock under navigation; language pill moved above nav.
  First colony board and all five stations fully visible on 390x844;
  card no longer covers the map. Play from the dock verified.
- Characters/motion: clamped secondary body/weapon lag for leader/front
  rank from lane velocity, damped, reduced-motion exempt; display heroes
  decay to neutral. FEEL.weaponLag exposed.
- Environments: instanced natural horizon silhouettes per biome
  (dunes/peaks/spires; city/factory skyline only there; bridge open sea)
  plus 84 instanced road-edge guide posts with biome glow colours,
  hidden on low tier. FEEL.horizon*/guide* exposed. Software-GL tier 0
  hides guide posts, so real-GPU look still needs device confirmation.
- UI/motion: transform/opacity screen settle + button press feedback,
  boss phase ticks, circular cooldown sweeps for ability/grenade/rocket
  updated only on rounded-bucket change.
- Performance: style-material application signature-cached; identical
  style/outfit/tier/hit/halo states skip emissive rewrites.
  FEEL.styleApplies/styleSkips exposed; leader tier braces corrected.
- Verified: node --check OK; audits pass, zero artifact console errors,
  mobile overflow 0; probe map screenshot + Play started level 1,
  squad grew through gates (+9 float), pause screen intact. Extended
  probe play timed out in software WebGL, so boss/win/loss loop was not
  re-proved this cycle (proved in prior cycles). Real iPhone FPS,
  thermals, memory and touch remain unmeasured. All 20 levels still
  temporarily open, one-hero start, no ally monster, free only.
- Gemini (gemini-3.1-flash-lite, text evidence only, did not see/play):
  strict 7.5/10; weakest = monolithic index.html; next = resource
  chunking/asset manager.
- Honest score: Muse 8.1/10 playable prototype. Not 9-10: CC0 stylised
  ceiling + unmeasured real-device performance.

## Authority cycle 2026-12-31 (danger clarity + music + audio perf, map dock kept)
- Map: selected level/colony card STAYS the compact dock at the very
  bottom under navigation (Mostafa correction preserved, screenshot
  390x844: first colony board + all five stations fully visible, card
  at y~770, map uncovered). Dock meta now shows biome icon + colony
  n/4, shortened so nothing truncates.
- Danger clarity: squad counter pulses red only after the squad grew
  (maxSquad>5) then fell to <=5 — never at the one-hero start (critic
  P1 fixed + verified). One warning banner+vibration per level when it
  falls to <=3 after reaching >=8: pick a +N gate. FEEL.dangerWarns.
- Music: quiet heroic A-minor triangle arpeggio + bass root over the
  war drum during play; boss drops an octave. FEEL.musicNotes.
- Performance: noiseSnd buffers cached by duration bucket (shooting
  allocated a fresh AudioBuffer per volley before). No visual cost.
- Verified: node --check OK; build+audit pass, zero artifact console
  errors, mobile overflow 0; probe 390x844 map screenshot + Play from
  the bottom dock started level 1 squad 1, gates +4/+9/+3 ahead, no
  false danger pulse. Full boss/win/loss loop NOT re-proved this cycle
  (proved in prior cycles, mechanics untouched); real iPhone FPS/
  thermals/memory/touch still unmeasured. All 20 levels still
  temporarily open, one-hero start, no ally monster, free only.
- Honest score: Muse 8.1/10 playable prototype. Not 9-10: CC0 stylised
  ceiling + unmeasured real-device performance.

## OpenCode report merge + full-loop proof 2026-12-31 (Mostafa full authority)
- Verified in source (report only, his code never arrived): guaranteed
  trick x2 once/round on every stage kind, fixed under fire, orange
  frame + down chevron + ⚠ label, halves on entry; +1 grows by shots
  to +6 cap (cap=v+5); -N melts by shots through 0 to +1; gate absorbed
  on arrival (done/absorbed, hidden, never passes through); level-state
  reset in startLevel; end-loop watchdog; gateValues syntax valid
  (node --check OK); language pill top:59px scale(.46) clear of hero
  head (390x844 screenshot); unified navy/gold HUD.
- Implemented this cycle: central closeAllScreens() — shop/map/fighters/
  end/pause/settings/toMenu/startLevel each close every other overlay
  (no stacked screens); trick chance in classic layout .45 -> .36
  (guarantee kept); startLevel also resets kills/shake/slowmo/flash/
  hit-stop/bossDieT/fireT; GAME.screens + GAME.trickChance exposed.
- FULL LOOP PLAY-PROVED 390x844 (software WebGL, audits/2026-12-31T04-07-52Z):
  lobby Adam full/uncropped, fighters ~65%, map 5 stations + level dock
  at very bottom, all 20 levels open; L1 squad 1, centre gate shot-grown
  +5->+7, squad 7, true gold x2 centre, trick ⚠x2 orange seen and dodged
  to +4, counter past 30 (31/38/45/50), gift crate collected, weapon
  pistol->SMG->shotgun while firing, aggregated damage (-304/-640/-1503),
  boss King of Bats 36,724 -> phases 1/3,2/3,3/3 -> 0, victory 3 stars,
  gift +165 (coins 179->344 via next-level claim), L2 starts squad 1.
  L2 trick entered 26->13 (-13 float), +1 gate shot-grown to +6, flame
  lv5 real flame, rockets lv6. Deliberate loss L20: trick 2->1, squad 0,
  loss screen, retry clean L20 squad 1. Zero console errors.
- NOT proven: real iPhone FPS/thermals/memory/touch (software GL only;
  start/gift clicks sometimes time out in probe settle), -20 melt and
  +1->+6 cap exact endpoints by play (+6 seen, melt code-verified),
  audio audibility. No new features this cycle per night directive.
- Honest score: Muse 8.1/10 playable prototype. Not 10/10: CC0 stylised
  model ceiling + unmeasured real-device performance. Free only, no
  ally monster, all 20 levels still temporarily open, nothing published.

## Authority cycle 2026-12-31 (feel/grounding/reward, Mostafa full authority)
- Bug fixed: ability slow-mo was swallowed by a trailing comment
  (`moveslowmoT=...` never ran); now slowmoT .42 on every special.
  FEEL.abilitySlowmos.
- Lobby + fighters preview grounding: flat .3-opacity circle replaced
  by two-layer soft radial contact shadow (shadowTex wide + tight
  core at the soles); hero stands on the plaza, no disc, no float.
- Squad counter pops on every gain (green swell) / loss (red dip),
  transform-only, 180ms throttle, reduced-motion exempt.
  FEEL.counterPops.
- Combo milestones (every 25) now visible: 🔥 ×N +coins float +
  coin flight + pickup sound (bonus was silent before).
  FEEL.comboRewards.
- Victory stars pop in one by one (CSS stagger .28s, reduced-motion
  off). FEEL.starPops. Level-1 hint pulses and stays 7s or until
  first lane change (was fixed 3s).
- Verified: node --check OK; build + audit pass, zero console
  errors, mobile overflow 0; probe 390x844 lobby Adam full/grounded,
  Enter started L1 squad 1, hint pill visible, gates +4/+6/+3,
  squad 1->5, coins 6, weapon pistol->SMG Lv2, ability banner fired.
  Full boss/win/loss loop NOT re-proved this cycle (proved previous
  cycle, mechanics untouched); real iPhone FPS/thermals/memory/touch
  still unmeasured. All 20 levels still temporarily open, one-hero
  start, no ally monster, free only, nothing published.
- Honest score: Muse 8.2/10 playable prototype. Not 10/10: CC0
  stylised model ceiling + unmeasured real-device performance.

## Authority cycle 2026-12-31 (real quests/rank/squad + full loop proof)
- Dead-end buttons fixed: المهام/الترتيب/الأصدقاء (lobby + map nav) were
  banner-only; now one navy/gold panel, three tabs. Quests = 8 session
  objectives fed by real counters (kills/gates/best squad/boss kills/
  wins/gold earned) with claimable once-only gold rewards and a live
  badge count. Rank = title by stars, campaign stars /60, best level,
  upgrade power /54, colonies fallen, per-colony star bars. Squad =
  lead hero, session stats, six upgrade tracks, open-heroes button.
  Session-only label kept; reset clears session quests too.
  closeAllScreens + Escape integrated; ar/en dictionary entries added;
  GAME.quests exposed. Number direction fixed for RTL (ltr numerals).
- Audio/motion: distinct victory fanfare + defeat sting (sndWin/
  sndLose in endScreen); boss phase 2/3 camera push-in (bossCamT).
- FULL LOOP PLAY-PROVED 390x844 (software WebGL, audits/
  2026-12-31T05-24-14Z): L1 start squad 1, gates grew squad (10 seen,
  best 24), trick x2 banner entered (20->10, orange, distinct), true
  gold x2 later 1->2 on L2 and L20 (fixed, never rises), weapon
  pistol->SMG->shotgun->sniper->flame lv5 while firing, aggregated
  damage (-515/-1,490/-1,656), boss King of Bats 33,385 -> 26,927 ->
  11,922 (2/3) -> 0 (3/3) while squad fell 18->10 to its attacks,
  victory 3 stars, kills 52, gift +165 claimed (coins 259->424),
  L2 starts squad 1. Quest panel after play: kills 54, gates 8,
  bestSquad 24, bosses 1, gold 428, wins 1, badge 2; claimed +40
  (428->468) and +80 (468->548), gold quest then ready 500/500.
  Map dock at very bottom preserved; L20 selected from map, deliberate
  loss squad 0, loss screen, retry clean L20 squad 1. Zero console
  errors throughout.
- NOT proven this cycle: true counter past 30 (best squad this run 24;
  proved 42/50 in prior cycles, code untouched), in-run gift crate
  pickup (boss gift proved), real iPhone FPS/thermals/memory/touch,
  audio audibility. All 20 levels still temporarily open, one-hero
  start, no ally monster, free only, nothing published.
- Honest score: Muse 8.2/10 playable prototype. Not 10/10: CC0
  stylised model ceiling + unmeasured real-device performance.

## Authority cycle 2026-12-31 (help + settings + loss tip, Mostafa full authority)
- How-to-play: ❓ إزاي تلعب in pause/settings opens a 6-card navy/gold
  panel (move, gates incl. gold x2 vs orange trick, formations,
  abilities, boss weak point, upgrades) with sticky back button,
  closeAllScreens + Escape integrated, ar/en dictionary entries.
- Settings: 🎵 music on/off gates the drum/arpeggio scheduler;
  📳 vibration on/off gates all haptics via buzz(). Session-only.
  GAME.settings exposed.
- Loss tip: end screen shows one specific 💡 hint from the actual
  run (trick gate last / boss still strong / close boss / small
  squad / weak weapon / formation advice); hidden on victory.
- Bug fixed: Continue did nothing when settings were opened from
  the lobby; now it closes back to the lobby.
- Verified: node --check OK; build+audit pass x2, zero console
  errors, mobile overflow 0; probe 390x844 settings -> toggles off
  (screenshot changed) -> help panel screenshot -> sticky back ->
  pause -> Continue closed to lobby -> Enter started L1, squad
  1->10, gates +9 ahead, HUD live. Loss tip code-verified, not
  play-proved this cycle; full loop proved prior cycle, mechanics
  untouched. Real iPhone FPS/thermals/memory/touch unmeasured.
  All 20 levels still temporarily open, one-hero start, no ally
  monster, free only, nothing published.
- Honest score: Muse 8.2/10 playable prototype. Not 10/10: CC0
  stylised model ceiling + unmeasured real-device performance.

## AAA Graphics Overhaul brief (ChatGPT master prompt) 2026-12-31
- Audit first: existing PBR ARCH buildings (inset glass, balconies,
  AC, shopfronts), PMREM IBL, PCFSoft shadows, contact-disc AO,
  shader sea, pooled VFX, auto-quality + perf HUD already shipped in
  earlier cycles; this round closed the remaining brief gaps only,
  no rebuild, no white haze/fog added (Mostafa rule kept).
- Sky/environment: flat gradient plane + 2 sun sprites replaced by a
  shader sky dome (zenith/mid/horizon gradient, layered sun halo +
  disc, faint cirrus, 1 draw). applyEnv recolours it per biome
  (desert horizon warms from fog tint, caves deepen); dome follows
  camera x. GAME.sky exposed.
- Quality presets Low/Medium/High/Ultra/Cinematic (+Auto): Ultra =
  pr cap 1.75 phone/2 desktop, 2048 shadows on phones, propDist 96,
  particles .7, anisotropy 16 via TEX_REGISTRY; Cinematic = pr 2,
  propDist 110, particles .85, bloom+grade composer also on phones
  (opt-in only). Auto/High phone caps unchanged for thermals.
  GAME.gfx exposes mode/tier/pr/shadow/propDist/particles/bloom/
  grade/anisotropy/textures.
- Post: ShaderPass colour grade after OutputPass (saturation,
  contrast, warm highlights, cool shadows, soft vignette), strength
  .55 High / .8 Ultra / 1 Cinematic; bloom strength/radius/threshold
  scale per preset. Direct-renderer phones untouched.
- Buildings/materials: ARCH.glassDark (deep reflective unlit glass)
  + ARCH.curtain (fabric) join the PBR palette; windows now roll
  warm-lit/dark/sky glass with curtains or blinds behind some panes
  (instanced, no new programs beyond 2 shared materials); recessed
  double entrance door + handles + twin lanterns; base AO contact
  pool per building (CONTACT_MAX 176->224) so towers stay grounded
  on the low tier with sun shadows off.
- Water: sea shader gains grazing-angle sky reflection (fresnel by
  view distance) + roughness variation from wave bands/foam so sun
  glitter polishes and roughens with the waves. Still zero CPU cost.
- Camera: look target leads into lane changes (playerVelX), damped
  as before; animation systems untouched.
- Verified: node --check OK both inline scripts; build+audit pass,
  zero console errors, mobile overflow 0; probe 390x844 lobby Adam
  full, settings shows 6 quality presets in two rows, Cinematic
  selected then back to Auto, Enter started L1 squad 1, gates ahead,
  squad 1->10 + coins, building facade/balcony/awning visible, sky
  gradient with no haze. Start-button click timed out in software-GL
  probe settle (known), Enter path worked.
- NOT proven: real iPhone FPS/thermals/memory/touch, Cinematic
  composer cost on a real phone (software GL never runs it), grade/
  bloom look on real GPU, bridge sea fresnel screenshot this round,
  full boss/win/loss loop (proved prior cycles, mechanics untouched).
  All 20 levels still temporarily open, one-hero start, no ally
  monster, free only, nothing published.
- Honest score: Muse 8.2/10 playable prototype. Not AAA photoreal:
  CC0 stylised model ceiling + unmeasured real-device performance.

## OpenCode next steps + Antigravity fixes 2026-12-31
- Trick gate: guaranteed from segment idx>=2 (75% in player's lane
  at spawn), counters (trickSpawned/trickGates/trickLast/
  trickLastSeg/currentSegIdx/spawnGate._n) reset every start/retry.
  Bullets never target trick/mul/risk gates (targetList + hitGate
  guard); halving is safe (keep=max(1,ceil(squad/2)), one hero
  stays one); trick banner is top priority. Extra tricks max 2/run,
  >=6 segments apart.
- + gate cap unified: GATE_ADD_GROWTH=5, gateAddCap(v)=v+5 at spawn
  and on sub->add flip; documented in How to Play (AR+EN);
  GAME.gateDetails exposes baseV/cap, GAME.gateAddGrowth=5.
- Snow hazard: new ice patch (blue slick, cracks, snow banks, cyan
  warning ring, snowflake label) replaces pit/spikes on snow
  stages; grounded entry slips (-1 soldier, shake, slowmo), jump
  clears it. GAME.hazardTypes exposed.
- iPhone readiness: pixelRatio hard cap 2 in applyQuality; shadow
  map <=1024 on touch/coarse pointers in every preset (2048 only
  non-touch desktop >=620px at tier 2); overscroll none,
  touch-callout none, touch-action none on game/hero/preview
  canvases + ability/rocket/bomb/formation/pause/sound buttons
  (overlays keep pan-y scroll). GAME.iphoneCaps exposes live values.
- Screens: SCREEN_IDS + closeAllScreens(except) cover preview/
  campaign/shop/end/pause/quest/help; GAME.screens lists open ones.
  GLB heroes idle-load with <=3 retries; opaque screens pause the
  main scene render; dead hero-stage scenery build removed.
- Checkpoint saves/restores formation, cooldowns, shield/rage, run
  time, best combo, trick state, spawn flags and RNG state;
  restore only from gameover, regenerates post-checkpoint segments,
  clears transient battle UI. gameOver only from playing/boss.
- Play-proved 390x844 (software WebGL probe, NOT iPhone): all
  screens (lobby/heroes/map bottom-docked card/ranking/quests/
  friends/shop/settings/help with +5 cap text) no overlap/overflow;
  L2 snow trick spawned early centre, stayed fixed under fire while
  side + gate grew, entered 8->4 with red trick banner; +2 gate
  grew to +7 and stopped (cap); loss before checkpoint with trick
  tip, retry restarted clean squad 1; second run avoided trick,
  checkpoint saved, ice patch slipped 14->13 with slip text, squad
  counter reached 48, boss Horned Ogre 32,401 and dropping.
  Earlier same cycle L1: Sara run, trick 15->8, weapon flame Lv5,
  boss King of Bats 34,021->0, 3-star win, gift +165.
- NOT proven: checkpoint restore button in live play (run reached
  boss instead of losing after checkpoint; restore is code+audit
  verified only), real iPhone FPS/thermals/touch/memory, GLB look
  on device. Audit pass, zero game console errors, mobile
  overflow 0 (Google Fonts failure = audit egress lockdown).
  All 20 levels still temporarily open, one-hero start, no ally
  monster, free only, nothing published or spent.
- Honest score: Muse 8.2/10 playable prototype (OpenCode report
  scored its own build 8.0/10). Not 10/10: free low-poly model
  ceiling + unmeasured real-device performance.

## Realism pass: models review 2026-12-31
- Mixamo "Swat Guy / Rifle Run / FBX With Skin" was downloaded on
  Mostafa's iPhone browser; the file is NOT here yet. True
  photoreal soldier waits for his upload (convert FBX->GLB, swap
  Adam's model, keep rig/clips/grounded stride). GAME.realism
  reports mixamoSoldier:'awaiting-upload'. Nothing paid.
- Meanwhile, soldier-first then generalised on the free models:
  adult proportions for ALL heroes (Sara/Omar/Layla bone scales:
  smaller head, longer legs, slimmer torso; Adam strengthened
  further), smooth shading for every hero + single-material
  monster meshes (cached geometry, no extra draws), natural
  daylight atlas grade (saturation 1.62-1.66 cartoon -> 1.02-1.10),
  shared procedural micro-detail bump+roughness maps (grain,
  scratches, scuffs, dirt) on heroes by category, monsters
  (hide/bone/chitin), street props (bark, worn metal), ambulance
  clearcoat paint, ARCH concrete/trim micro-relief.
- Monster grade desaturated to believable hide/bone; flatShading
  off for kaykit/toon monsters and all heroes.
- 15-technique pack already shipped earlier (displacement terrain,
  ridged noise, HDRI PMREM, shadow maps, volumetric shafts,
  decals, particles, procedural materials/wood, cloth banners,
  Gerstner+foam sea, rain, dynamic lightning); this pass adds the
  micro-displacement/bump layer to characters/props/architecture.
- Honest ceiling unchanged: geometry is still stylised free
  low-poly; proportions/materials now lean realistic, photoreal
  needs the Mixamo file. Real iPhone FPS/thermals unmeasured.
  All 20 levels still temporarily open, one-hero start, no ally
  monster, free only, nothing published.

## Realistic Swat prototype — one soldier first (2026-12-31)
- Source: Mixamo Swat Guy + Rifle Run FBX (110MB, With Skin) supplied
  by Mostafa; converted locally in Blender 4.2, raw FBX never shipped
  or redistributed. Output `assets/hero-swat.glb` 2.1MB.
- Mobile optimisation: 46,301 -> 17,594 tris (collapse decimate),
  9x 4096 textures -> diffuse/normal 1024 + roughness 512 WebP,
  specular-IOR + emission maps dropped, metallic 0, animation
  channels pruned (scale + non-hips location removed).
- Rifle Run forward root motion stripped (hips travel held constant,
  vertical/lateral bob kept); Idle + Fire ready-stance clips authored
  in Blender from the grounded run pose (breathing / recoil pulse).
- Mixamo character holds an imaginary rifle: a detailed rifle
  (receiver, handguard, barrel, muzzle brake, red-dot, stock,
  curved magazine, foregrip) was built in Blender, aligned
  grip->foregrip, rigid-skinned to mixamorig:RightHand and joined
  into the body mesh (5 materials, one skinned mesh).
- In game: leader/card/preview only (`GLB_HEROES.adam.realistic`).
  Ordinary knight soldiers keep KayKit (`knightUnit` def) — one
  realistic soldier until Mostafa approves generalising to the
  squad, buildings and trees. Warm lighting/fog/dust/explosion
  systems untouched.
- Realistic guards: no KayKit atlas grade/tune/smoothing/epic bone
  scales/stance pose/Mixamo-clip retarget on the Swat rig; authored
  PBR + normal maps kept, daylight lift only. Grounding measured
  over the whole run cycle (lowest foot plant on y=0). Hit =
  additive flinch overlay, Death = procedural rig clip via
  mixamorig bone aliases. `window.GAME.swat` exposes status/anim.
- Honest limits: 2.1MB leader download; other heroes/monsters/
  buildings/trees still stylised; real iPhone FPS unmeasured
  (audit is software WebGL). Short turntable video rendered from
  the GLB for Mostafa's approval before any generalisation.

## Swat generalised x4 + smoothness + weapon fix + high-end gfx + lobby entrance (2026-12-31)
- Mostafa liked the one-soldier Swat prototype, asked for more
  smoothness and "three more": Sara (sniper, slate/rose), Omar
  (heavy, broader build, sand/ammo boxes), Layla (medic, teal,
  red-cross medkit) are now the same realistic Mixamo model with
  variant uniform/gear tints + bone-riding equipment kits (pack,
  armband, antenna/scope tube/ammo belt/medkit). Ordinary squad
  soldiers rotate sniper/heavy/medic behind the leader. ONE GLB
  download/parse shared by all four (donor adoption in loadGlbHero).
- Smoothness: Walk/Run are the same Rifle_Run clip — switching used
  to reset() the stride (snap at speed threshold); now phase is kept
  and only retimed, with Walk/Run hysteresis, damped timeScale,
  0.34s crossfades, golden-ratio phase offsets, tier-aware anim LOD
  (back rows 30Hz on high tier).
- Weapon fix (Mostafa: rifle graphics not applied + movement
  glitch): rifle materials now worn blued steel (scratched gun-metal
  map + bump + roughness variation, metalness .68, env highlight),
  polymer furniture in kit colour with fabric grain, glowing red
  dot. Two-hand skin blend (grip->foregrip .35 toward left hand) so
  both hands hold it and muzzle direction steadies in run/fire/hit.
  The per-shot additive SWORD-SWING overlay was the glitch: replaced
  for realistic soldiers with a small both-arms/chest recoil clip;
  whole-body recoil reduced. Muzzle flash/tracers now leave the
  exact skinned barrel-tip vertex. Crowd LOD merges rifle groups:
  3 draws/soldier instead of 5.
- Buildings/trees: facade fins + stone base band + roof railing
  (instanced parts, zero new draws); alpha-tested leaf-card shells
  (one InstancedMesh per tree, detail-LOD) over procedural canopy
  blobs and the street GLB tree.
- High-end graphics (not light versions): High/Ultra/Cinematic =
  pixelRatio up to 1.75/2/2, shadow maps 1536/2048/2048 even on
  phones, particleMul .9/1.15/1.4, propDist 94/108/124, detail
  distance 66/76/88, 16x anisotropy, bloom+grade on phones
  (ultra/cinematic). Auto keeps the measured phone caps and steps
  resolution/tier down on real p95 frame time — performance guard.
- Lobby entrance: selected hero runs in from far (Rifle_Run,
  ease-out), stops centre, own greeting (Adam salute, Sara
  scope-check dip, Omar power flex+hop, Layla bow+wave), settles
  into idle stance. Drag cancels, reduced-motion skips. Stronger
  facial modelling: warm key + close warm face light (stage+preview).
- Honest limits: greetings are procedural bone overlays on the
  authored clips, not new Mixamo animations; real iPhone FPS still
  unmeasured (audit is software WebGL); all 20 levels still open.
- AAA rendering pass: shadow normalBias/radius tuned for skinned
  meshes, IBL environmentIntensity scales with preset, foot-plant
  contact discs breathe with stride phase, death dust burst.
  Files changed this session: index.html + NOTES.md only; no new
  assets (shared hero-swat.glb reused x4, procedural leaf/gun/fabric
  textures generated in-code). Actual-scene test = audit captures +
  probe hero cycling; gameplay start in software-GL probe timed out
  on settle (not a device measurement).

## استيراد نماذج خارجية وتطويرها (2026-12-31)
مصطفى رفض تطوير النموذج الداخلي فقط وطلب استيراد نماذج من برة وتطويرها.
المستورد فعليًا (كله مجاني CC0، المصادر والتراخيص والهاشات في `assets/CREDITS.md`):
- مباني KayKit City Builder Bits ‏B/D/F/H + برج مياه (CC0) — كانت المباني
  الخارجية القديمة موقوفة (`streetBuilding` retired) والمباني إجرائية فقط؛
  دلوقتي المباني المستوردة على جانبي الطريق في المدينة/المصنع وتخفي الإجرائية.
- بيوت PBR من Low Poly City Kit ‏(sobrado/attic/media، CC0) بخامات
  albedo/normal/roughness في المدينة/الجبل/الثلج/الصحرا.
- أشجار بلوط Quaternius Ultimate Stylized Nature ‏NormalTree_1/3/5 (CC0)
  + صنوبر/نخيل/شجرة مفصلة/شجيرة/صخرة Kenney Nature Kit (CC0)، موزعة
  حسب البيئة (صنوبر جبل/ثلج، نخيل صحرا) بدل الإجرائية.
- وحشان جداد Quaternius Ultimate Monsters (CC0): الشيطان الأزرق واليتي،
  في موجات الـbrute والميني-بوس ودوران الزعماء، بحركات Walk/Run/Weapon/
  Punch/HitReact/Death.
التطوير فوق الاستيراد: تطبيع مقاس وتثبيت على y=0، خامات MeshPhysicalMaterial
بـclearcoat وانعكاس بيئة، طبقات تفاصيل (وسخ/خطوط/شقوق/غبار أرضي/rim) ملزوقة
بالمتر، trim معماري على المباني، قشرة أوراق حقيقية وتمايل رياح على الأشجار،
ظلال شمس حقيقية، خامات ≤512px وحذف حركات/meshes غير مستخدمة للموبايل.
إثبات لعب probe ‏390×844: بيت بسقف أحمر وشجرة بلوط مفصلة ظاهرين على جانبي
الطريق في المستوى 1، وحوش وفرقة وبوابات شغالة، صفر أخطاء console. المباني
قُرّبت داخل الإطار (x13.9) والسكاي لاين خُفف لونه وزيد ضباب المسافة بعد اللقطة.
⚠️ أداء آيفون الحقيقي غير مقاس؛ النماذج low-poly CC0 ليست AAA فوتوغرافية.
- أنظمة مدمجة في الحلقة الرئيسية: `PlayerLocomotion` (damp مستقل عن
  الفريمات + ميلان جانبي + سرعة ملساء + dt مقصوص فلا قفزات)،
  `PortalTransition` (حلقة بوابة ملونة عند عبور البوابات/الأقسام، بلا
  شبورة بيضاء)، `TrailPool` (آثار حركة Instanced خلف الجنود، تتوقف على
  الجودة الخفيفة)، `setupMobileRenderer` + `updateChaseCamera` (رندر
  وكاميرا مطاردة ملساء، `QUALITY.isLowPreset` مربوط بالجودة)،
  `enforceSolidCharacter` (جنود/وحوش صلبة معتمة PBR كاملة، ظل تلامس
  مثبت، ظل حقيقي للصفوف الأمامية وLOD للباقي). خطاف فحص `GAME.systems`.

## إصلاح ظهور المجسمات من بعيد + تدريب الفريق (2026-12-31)
مصطفى: «المجسمات ما بتظهرش غير لما أقرب منها» + استمرار البناء طبقة فوق
طبقة والاستعانة بالخارج وبـGemini + تدريب الموظفين على مواد البرمجة لحد
ما يوصلوا لمطورين محترفين. استُشير Gemini فعليًا (رد موثق في جلسة
2026-12-31) وطُبقت أرقامه بعد تكييفها مع هندسة اللعبة (الأفق عند
~160-175م فالكاميرا far=260 لا 200 حتى لا تُقص التلال/السكاي لاين).

### التشخيص (السبب الجذري)
- المجسمات تُعاد تدويرها عند z≈-148م لكن `propDist` على درجات auto كان
  يخفيها بعد 50/76/104م → تظهر فجأة في نص الشاشة. التفاصيل (قشرة
  الأوراق/الزخارف) كانت تُخفى بعد 38-54م فتبدو المجسمات «فارغة» لحد
  ما تقرب. ضباب FogExp2 لم يكن يغطي خط الظهور.

### الإصلاح المطبق
- LOD مرحلتين للموبايل: مرحلة 1 silhouette لكل الأنواع الكبيرة عبر
  مدى التدوير كاملًا على كل الدرجات (148/158/168م auto، 164-168 عالي)
  بعامل لكل نوع `FAR_KIND` (مباني/أشجار 0.96-1.0، مخاريط/لافتات
  0.52-0.58)؛ مرحلة 2 تفاصيل لحد 92-150م حسب الدرجة، وظلال لحد
  40-52م فقط (حيث يصل إطار الشمس فعلًا — توفير بلا خسارة بصرية).
- طبقة L9 في مكدس الطبقات: تلاشي dither بالـdiscard بين 128-150م
  (خامات صلبة معتمة، بلا شفافية ولا مشاكل ترتيب)، الأرض مستثناة.
- طبقة L10: بقع لونية واسعة + حبيبات دقيقة تكسر تكرار الخامات.
- ضباب خطي بلون أفق البيئة (بلا شبورة بيضاء): يبدأ 68-90م وينتهي
  204-242م؛ الحارات صافية والمجسمات عند حافة التدوير ذائبة ~55%.
- كاميرا far ‏420→260 وقبة سماء 238 (دقة عمق أفضل، الأفق سليم).
- `computeBoundingSphere` صريح + تضخيم نصف القطر ×1.3 للمدمج
  والمستورد GLB (بحارس ضد التضخيم المتكرر على geometry مشتركة) فلا
  يُقص مجسم طويل وطرفه لسه على الشاشة. خطاف فحص `GAME.farProps`.

### منهج تدريب الفريق (معايير ملزمة لكل تعديل جاي)
1. **مسافات الرؤية**: أي مجسم يُولد/يُدوَّر عند مسافة D لازم يكون
   مرئيًا (silhouette) من D على أضعف درجة جودة، أو يتلاشى تدريجيًا
   قبلها. ممنوع خط ظهور حاد داخل مجال الرؤية. اختبار القبول: عدّ
   `GAME.farProps.beyond100m` > 0 أثناء اللعب.
2. **LOD مرحلتين**: silhouette بعيد رخيص (مدمج، بلا ظل) + تفاصيل/ظل
   قريب. التوفير يكون في التفاصيل والظلال والبكسلات، لا في إخفاء
   العالم.
3. **Culling**: skinned/instanced المتحرك `frustumCulled=false`؛
   الثابت المدمج bounding sphere صريح مضخم ×1.3؛ geometry مشتركة
   تُضخم مرة واحدة بحارس.
4. **الضباب**: خطي بلون الأفق، يبدأ بعد منطقة اللعب وينتهي قبل
   الأفق بقليل، لا أبيض أبدًا فوق الحارات (قاعدة مصطفى).
5. **الطبقات**: كل خامة Standard/Physical تمر بمكدس الطبقات
   (L1-L10)؛ طبقة جديدة = uniform مشترك بلا إعادة ترجمة shader عند
   تغيير الجودة، وتُوثق هنا برقمها.
6. **الاستيراد من الخارج**: نماذج CC0/مجانية فقط مع مصدر وترخيص
   وهاش في `assets/CREDITS.md`، ثم تطويرها (مقاس/تثبيت y=0/خامات
   PBR/طبقات/ظلال) لا وضعها خامًا.
7. **الإثبات قبل الادعاء**: كل إصلاح يُثبت بلعب فعلي probe ‏390×844
   وأرقام (draw calls/fps/عدّادات GAME)؛ أداء آيفون الحقيقي يبقى
   «غير مقاس» لحد تجربة مصطفى، ولا يُنسب عمل لـGemini إلا إذا رد
   فعليًا في الجلسة.

## دراسة مستودعات GitHub الرسومية (2027-01-01)
المحرك الفعلي: Three.js (MIT، مدمج محليًا `assets/three.min.js`) —
WebGLRenderer + Neutral tone mapping + PCFSoft shadows + PMREM IBL +
bloom/grade اختياري + طبقات PBR ‏(layerize) + AnimationMixer/crossFade
+ جسيمات مجمعة (pools) + جودة تكيفية بأرقام p95 حقيقية.
- Babylon.js (Apache-2.0): محرك مختلف — لم يُستبدل ولم يُنسخ كود.
  نُقلت تقنيات منشورة فقط: L11 specular anti-aliasing (توسيع
  roughness بتباين النورمال الهندسي)، L12 sky-occlusion/cavity AO
  بدل SSAO كامل، ضبط shadow bias حسب حجم خريطة الظل، وsoft-particle
  near fade بدون depth texture.
- THREE.js-PathTracing-Renderer: تتبع أشعة GPU بجودة أوفلاين —
  غير متوافق مع لعب موبايل لحظي؛ لم يُدمج (الانعكاسات عندنا PMREM).
- OpenWorldJS / three-game-engine / MyGraphicEngineOpenGL: مشاريع
  تعليمية/محركات بديلة (الأخير OpenGL أصلي لا ويب) — لم تُنسخ ولم
  تُدمج؛ تقنياتها العامة (instancing/LOD/pooling) موجودة أصلًا هنا.
لا مكتبات ولا أصول جديدة أُضيفت في هذه الجولة؛ التكلفة صفر.
- جولة ثانية بنفس الدراسة: L13 wind sway لقمم الأشجار في vertex
  shader (جذع ثابت، طور لكل شجرة، يُطفأ مع reduced-motion)، شدة
  انعكاسات IBL حسب البيئة (كهوف أخفت، جسر/ثلج/صحراء أعلى)،
  ومزامنة طور الخطوة عند تبديل كليبات المشي/الجري/النار فلا تقفز
  الأقدام لإطار صفر. بلا تغيير لعب ولا مكتبات ولا أصول جديدة.
