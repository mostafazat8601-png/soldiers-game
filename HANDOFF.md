# HANDOFF — فرع opencode-work

آخر تحديث: 2027-01-01 00:45 UTC (03:45 الرياض)

## الوضع
- الفرع: `opencode-work` (محلي ومرفوع على origin)، متفرع من `origin/opencode-test` (وهو آخر كود فعلي أحدث من `animation-upgrade`).
- `index.html` كما هو من `opencode-test` (823386 بايت، نفس نسخة الزيب اللي مصطفى بعته) — لم يُستبدل بقديم.
- المجسمات: فُك `opencode-test.zip.b64` (13 جزء، sha256 مطابق للمانيفست) واستُخرج `assets/` فقط (63 ملف) — زاد `hero-swat.glb` و`monster-yeti.glb` و`monster-blue-demon.glb` و`ext-*`.
- المفروض أن `soldiers-game-latest.zip.b64` أقدم (index.html 639641 بايت) فلم يُستخدم للكود.

## سيرفر الاختبار
```
cd ~/repos/soldiers-game && python3 -m http.server 8765 --bind 127.0.0.1
```

## سجل المهام
- **مهمة 3 — الوحوش (تمت)**: الوحوش العادية ×1.5 (COMMON_SCALE=1.5، الـtrooper مستثنى لأنه بشري والبروت كان 1.5 أصلًا)، والتصادم اتعدّل: ارتفاع التصويب للوحوش الإجرائية × scaleMul، قطر الانفجار + (scaleMul-1)*0.45، ومدى لمس الفرقة اتقدّم (scaleMul-1)*0.30. الموجة 4→6 (صف الـtroopersEasy + صفوف الزومبي في rescue/barrels). موازنة: enemyHpBase 26→20. كل وحش له stepRate 0.86–1.14 (إجرائي + timeScale للـGLB) وتمايل خفيف per-monster (body rotation.z إجرائي / group rotation.z بسيط للـGLB). خطاف فحص جديد GAME.enemyScales. تحقق: zombie@1.5x0.87, runner@1.5x0.95, crawler@1.5x1.06, trooper@1x1.05 — صفر أخطاء console.
- **مهمة 2 — وضوح الجيش (تمت)**: MAX_VISIBLE 30→12 (العداد يفضل بالعدد الحقيقي)، FORM_COLS 5→4، مسافات slotPos أوسع في التشكيلات الثلاثة (dx 1.05–1.45، dz/z0 1.30–1.70، stagger .30k، جدار z=1.05+row*1.15، انتشار .32، سهم x*.74/z*1.06+|x|*.55، clamp ±3.2؛ أقل مسافة بين جنديين 1.11م عند 10–12)، squadShrink ثابت 1.2 (الجندي أكبر 20% ومش بيصغر)، حلقات الجنود مقفولة (SHOW_SOLDIER_RINGS=false) وسايبين الظل وهالة القائد، وكاميرا الصفوف اتظبطت (rowsF*1.75/2.45) بعد ما المسافات كبرت. صفر أخطاء console على 390×844.
- **مهمة 1 — قص المقاتل (تمت)**: الفيكس اللي طُلب (`v.applyMatrix4(o.matrixWorld)` بعد `applyBoneTransform` + تحديث المصفوفات أول الدالة، `model.updateWorldMatrix(true,true)`) موجود أصلاً في `visibleModelBox3` من كوميت 870ee4d قبل كده — مفيش تعديل فيه. اتأكدت بالصور إن الأربعة (آدم/سارة/عمر/ليلى) ظاهرين كاملين على الرئيسية وشاشة الأبطال (390×844) وعلى 1280×800: صفر console errors. لقيت ومعالجت مشكلة layout في شاشة الأبطال: مع ليلى كان السطر `#pvRole` الطويل يوسّع عمود الشاشة لـ413px فتتزحلق وتحشر زر معاينة الحركة — ضفت `min-width:0` لـ`#previewMenu .pvCard` فبقى العرض 366px والسطر يتقصّ بـ...
- **مهمة 0 — التجهيز (تمت)**: السحب، الفرع، فك الـ base64، السيرفر، والتحميل في Chrome هيدلس (1280×800): ما فيش أخطاء كونسول، فقط تحذيرات أداء WebGL (GPU stall due to ReadPixels) من السويفتشيفتر. الرئيسية ظاهرت بالـ hero-swat كامل.
- **مهمة 4–10**: لم تبدأ.
