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
- **مهمة 0 — التجهيز (تمت)**: السحب، الفرع، فك الـ base64، السيرفر، والتحميل في Chrome هيدلس (1280×800): ما فيش أخطاء كونسول، فقط تحذيرات أداء WebGL (GPU stall due to ReadPixels) من السويفتشيفتر. الرئيسية ظاهرت بالـ hero-swat كامل.
- **مهمة 1–10**: لم تبدأ.
