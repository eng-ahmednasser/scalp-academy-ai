/* =========================================================
   وسائل إيضاح الوحدات المتقدمة (عربي)
   ========================================================= */

const ADV_FIGS_AR = {
  routing: {
    title: "رحلة أمرك: من الضغطة للتنفيذ",
    html: `
      <div class="fig-road">
        <div class="road-step"><b>1</b><strong>أمرك</strong><span>Limit / Market / Stop</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>2</b><strong>الوسيط + SMART Routing</strong><span>يختار أفضل مسار وسعر</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>3</b><strong>أماكن التنفيذ</strong><span>بورصات · Market Makers · ECN · Internalization</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step gold"><b>4</b><strong>التنفيذ</strong><span>بسعر NBBO أو أحسن — وممكن يختلف بسنّتات</span></div>
      </div>
      <p class="fig-note">الـ NBBO = أفضل Bid وأقل Ask على كل البورصات. PFOF (زي نموذج IBKR Lite) بيوجه الأوامر لصانع سوق مقابل عائد للوسيط — SEC وFINRA بيراقبوا أفضل تنفيذ والإفصاحات.</p>`
  },

  ordertypes: {
    title: "Stop وStop Limit وTrailing وTIF",
    html: `
      <div class="fig-pricing">
        <div class="pr-card pro"><small>وقف قياسي</small><b>Stop (STP)</b><p>عند سعر التفعيل يتحول لأمر سوق — مضمون التنفيذ (لو فيه سيولة)، لكن السعر ممكن يكون بعيد.</p></div>
        <div class="pr-card fixed"><small>وقف بسعر محدود</small><b>Stop Limit</b><p>عند التفعيل يتحول لأمر Limit — يحمي من السعر السيئ، لكن ممكن ما يتنفذش لو السعر طار.</p></div>
        <div class="pr-card lite"><small>وقف متحرك</small><b>Trailing Stop</b><p>يفضل على مسافة ثابتة/نسبة خلف السعر في اتجاه الصفقة؛ لا يتراجع ضدك.</p></div>
        <div class="pr-card tiered"><small>مدة الصلاحية</small><b>DAY · GTC · IOC · FOK</b><p>يوم · لحد الإلغاء · نفّذ الباقي فورًا وألغِ الباقي · الكل أو ألغِ. مش كل نوع أمر يدعم كل TIF.</p></div>
      </div>
      <p class="fig-note">القاعدة: في الخروج السريع لك قلب سهم رقيق، الـ Stop Market أسرع لكنه قد ينفذ بعيد؛ الـ Stop Limit أرحم لكنه قد يفوتك. اختبر الفرق على الديمو، وراجع جدول TIF من الوسيط.</p>`
  },

  ssr: {
    title: "SSR — Rule 201: لما الشورت مش قادر يضرب البيد",
    html: `
      <div class="fig-plan">
        <div class="plan-item"><i>📉</i><div><b>الشرط</b><span>السهم يهبط 10% أو أكثر من إغلاق اليوم السابق (خلال الجلسة الرسمية).</span></div></div>
        <div class="plan-item"><i>⏱️</i><div><b>المدة</b><span>لباقي اليوم + يوم التداول التالي بالكامل (بما فيه Pre/After).</span></div></div>
        <div class="plan-item"><i>🚫</i><div><b>القيد</b><span>البيع على المكشوف مسموح فقط بسعر أعلى من أفضل Bid وطني (NBB) — مش على البيد أو تحته.</span></div></div>
        <div class="plan-item"><i>🧠</i><div><b>ليه يهم اللونج؟</b><span>بيقل ضغط بيع الشورت اللحظي، لكنه مش إشارة شراء! المالكين لسه يبيعوا والسهم ممكن يكمل هبوط.</span></div></div>
        <div class="plan-item"><i>🔎</i><div><b>Locate</b><span>حتى قبل SSR، لازم تأكيد توفر أسهم للاقتراض (Locate) وعمولة إقراض — الأسهم الصعبة (Hard-to-Borrow) بتبقى مكلفة جدًا.</span></div></div>
      </div>
      <p class="fig-note">SSR لا يمنع الشورت ولا يضمن ارتداد السهم؛ بيتحكم فقط في سعر البيع المسموح.</p>`
  },

  luld: {
    title: "نطاقات LULD والإيقافات",
    html: `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>السعر</th><th>Tier 2 (باقي الأسهم)</th><th>Tier 1 (كبار السوق)</th></tr></thead>
        <tbody>
          <tr><td>أكثر من $3.00</td><td><b>10%</b></td><td>5%</td></tr>
          <tr><td>$0.75 – $3.00</td><td><b>20%</b></td><td>20%</td></tr>
          <tr><td>أقل من $0.75</td><td>الأقل من $0.15 أو 75%</td><td>الأقل من $0.15 أو 75%</td></tr>
        </tbody>
      </table></div>
      <div class="fig-road">
        <div class="road-step"><b>1</b><strong>الوصول للحد</strong><span>السعر عند الحد العلوي/السفلي</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>2</b><strong>Limit State</strong><span>تنفيذ بيتوقف عند الباند</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>3</b><strong>15 ثانية</strong><span>لو مرجعتش داخل النطاق</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step gold"><b>4</b><strong>Trading Pause</strong><span>5 دقائق (قابلة للتمديد) ثم Auction</span></div>
      </div>
      <p class="fig-note">النطاقات بتتضاعف في آخر 25 دقيقة، والـ LULD للجلسة الرسمية فقط. قواطع السوق العامة: S&amp;P 500 −7% أو −13% ← وقف 15 دقيقة (قبل 3:25م)، −20% ← إغلاق لليوم.</p>`
  },

  dilution: {
    title: "عرض تخفيف (424B5) — المعروض الجديد فين؟",
    html: `<div class="mock-chart" data-mock="offering"></div>
      <div class="fig-check">
        <span>📰 افحص الأخبار وEDGAR (424B5 · S-3 · 8-K)</span>
        <span>💵 سعر العرض = منطقة ضغط/جذب</span>
        <span>📈 Warrants فوق = عبء محتمل إضافي</span>
        <span>📊 حجم العرض نسبة للفلوت</span>
      </div>
      <p class="fig-note">مش كل عرض بيوقع السهم — ممكن يحصل Squeeze — لكن لما تلاقي عرضًا جديدًا على سهم صعد +90%، الاحتمال والـ R:R في صف البائعين. القرار غالبًا: تجاوز أو انتظار استقرار.</p>`
  },

  spoofing: {
    title: "Iceberg وSpoofing وDark Pools",
    html: `
      <div class="fig-pricing">
        <div class="pr-card pro"><small>أمر حقيقي مخفي</small><b>Iceberg</b><p>حجم كبير بيتعرض صغير ويتجدد تلقائيًا؛ على الشريط تشوف أحجامًا صغيرة متكررة على نفس السعر.</p></div>
        <div class="pr-card lite"><small>وهمي وغير قانوني</small><b>Spoofing / Layering</b><p>أوامر ضخمة تظهر لإيهام ضغط ثم تتلغى قبل التنفيذ. الجدران الوهمية جزء من اللعبة لكنها مخالفة.</p></div>
        <div class="pr-card fixed"><small>بعيد عن الدفتر</small><b>Dark Pools / ATS</b><p>تنفيذ خارج الدفتر العلني ولا يظهر في NBBO؛ بعض بياناته بتظهر متأخرة أو في تقارير منفصلة.</p></div>
        <div class="pr-card tiered"><small>حجم وهمي</small><b>Wash Trading</b><p>صفقات متقابلة بين أطراف مرتبطة لخلق حجم مضلل — ممارسة غير قانونية.</p></div>
      </div>
      <p class="fig-note">الخلاصة: الجدار مش ضمان. اقرأ الـ Absorption والتنفيذات على T&amp;S وحركة السعر مع بعض.</p>`
  },

  orb: {
    title: "HOD Break بعد توطيد (وعيلة ORB)",
    html: `<div class="mock-chart" data-mock="hod-break"></div>
      <div class="fig-plan">
        <div class="plan-item"><i>🕘</i><div><b>Opening Range (5/15/30 دقيقة)</b><span>قمة وقاع أول فترة من الجلسة الرسمية. الأقصر = أسرع وأكثر فخاخ؛ الأطول = أنضف وأوسع وقف.</span></div></div>
        <div class="plan-item"><i>🚀</i><div><b>الدخول</b><span>كسر قمة النطاق أو HOD بحجم وإغلاق واضح؛ أو على Retest للمستوى.</span></div></div>
        <div class="plan-item"><i>🛑</i><div><b>الوقف</b><span>تحت قاع شمعة الكسر أو منتصف النطاق/قاع التوطيد.</span></div></div>
      </div>
      <p class="fig-note">ORB وHOD Break من أقوى أنماط الاستمرار — بشرط الحجم والسياق، وبعيدًا عن سهم عليه عرض تخفيف (424B5).</p>`
  },

  maemfe: {
    title: "MAE وMFE: شكل الرحلة مش النتيجة بس",
    html: `
      <svg class="fig-svg" viewBox="0 0 640 250" role="img" aria-label="MAE وMFE">
        <defs><linearGradient id="mfeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22e3a5" stop-opacity=".25"/><stop offset="1" stop-color="#22e3a5" stop-opacity="0"/></linearGradient></defs>
        <line x1="40" y1="128" x2="610" y2="128" stroke="#8d9bb5" stroke-dasharray="6 5"/>
        <text x="612" y="132" fill="#8d9bb5" font-size="11" text-anchor="end" direction="rtl">سعر الدخول</text>
        <path d="M40 128 C110 150 130 190 200 196 C270 202 300 150 350 130 C420 95 480 55 560 40" fill="none" stroke="#5aa9ff" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="40" cy="128" r="5" fill="#5aa9ff"/><circle cx="200" cy="196" r="5" fill="#ff5c7a"/><circle cx="560" cy="40" r="5" fill="#22e3a5"/>
        <line x1="200" y1="128" x2="200" y2="196" stroke="#ff5c7a" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="200" y="226" text-anchor="middle" fill="#ff8fa1" font-size="12.5" font-weight="700">MAE — أقصى حركة ضدك</text>
        <text x="200" y="242" text-anchor="middle" fill="#b9c6db" font-size="11">تتقيّم بيها الوقف والدخول (بوحدة R)</text>
        <line x1="560" y1="40" x2="560" y2="128" stroke="#22e3a5" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="560" y="24" text-anchor="middle" fill="#7ff0d0" font-size="12.5" font-weight="700">MFE — أقصى ربح عائم</text>
        <text x="560" y="154" text-anchor="middle" fill="#b9c6db" font-size="11">تتقيّم بيها الأهداف والخروج</text>
        <text x="300" y="28" fill="#c8d3e6" font-size="12" direction="rtl">مسار الصفقة: ممكن تتحمل ضغط كبير… وبعدها تنطلق — أو العكس!</text>
      </svg>
      <p class="fig-note">سجّل MAE وMFE لكل صفقة من الشارت بعد الخروج: لو الرابحين دايمًا MAE صغير → دخولك ممتاز؛ لو MFE أكبر بكتير من هدفك → فكّر في جزء Runner.</p>`
  },

  ifthen: {
    title: "قواعد IF-THEN: اكتب التنبيه والفعل",
    html: `
      <div class="fig-plan">
        <div class="plan-item"><i>🛑</i><div><b>IF</b> خسرت صفقتين متتاليتين — <b>THEN</b><span>أقفل المنصة 30 دقيقة ولا أدخل أي صفقة قبل نهاية المؤقت.</span></div></div>
        <div class="plan-item"><i>✋</i><div><b>IF</b> حسيت برغبة في تحريك الوقف أبعد — <b>THEN</b><span>أسيب الماوس، أكتب السبب في الجورنال، وأراجع الستوب الأصلي.</span></div></div>
        <div class="plan-item"><i>🏃</i><div><b>IF</b> السهم طار +X% قبل ما أدخل — <b>THEN</b><span>أعتبره «مش ليا» وأرجع لقائمة المراقبة بدون مطاردة.</span></div></div>
        <div class="plan-item"><i>🧘</i><div><b>IF</b> وصلت حد الخسارة اليومي — <b>THEN</b><span>أقفل التداول لليوم وأفتح الجورنال للمراجعة فقط.</span></div></div>
      </div>
      <p class="fig-note">قاعدة قوية = تنبيه تلاحظه بدون تفسير + فعل سلوكي محدد. ده أفضل من «كن منضبطًا» و«متتداولش وأنت متضايق».</p>`
  },

  aplus: {
    title: "قائمة A+ Setup (10 نقاط)",
    html: `
      <div class="fig-check">
        <span>✅ الفلتر الخماسي أخضر</span>
        <span>✅ محفز حديث وقوي</span>
        <span>✅ RVOL عالي</span>
        <span>✅ السوق والقطاع داعمين</span>
        <span>✅ السعر فوق VWAP وEMA9</span>
        <span>✅ تدفق أوامر داعم</span>
        <span>✅ مفيش عرض/تخفيف</span>
        <span>✅ مفيش حدث خطر قريب</span>
        <span>✅ نموذج واضح من الـ Playbook</span>
        <span>✅ R:R ≥ 1.5–2 ووقف منطقي</span>
      </div>
      <p class="fig-note">10/10 = A+ (المخاطرة الكاملة المخططة). 8–9 = B (حجم أصغر أو تجاوز). أقل من 8 = لا صفقة.</p>`
  },

  expectancy: {
    title: "Expectancy: الـ Edge بالأرقام",
    html: `
      <div class="fig-formula">
        <div class="fx"><small>نسبة الفوز</small><b>40%</b><strong>0.40</strong></div>
        <span class="fx-arrow">×</span>
        <div class="fx"><small>متوسط الربح</small><b>2R</b><strong>2.0</strong></div>
        <span class="fx-arrow">−</span>
        <div class="fx"><small>نسبة الخسارة</small><b>60% × 1R</b><strong>0.60</strong></div>
        <span class="fx-arrow">=</span>
        <div class="fx ok"><small>التوقع لكل صفقة</small><b>E</b><strong>+0.20R</strong></div>
      </div>
      <p class="fig-note">نفس الـ 0.2R ممكن يتحقق بنسبة فوز 40% وربح 2R (عينة أقل، خسائر متتالية أطول) أو 55% وربح 1R (تجانس أعلى). الـ Profit Factor = إجمالي الأرباح ÷ إجمالي الخسائر؛ E موجب ⟺ PF &gt; 1.</p>`
  },

  drawdown: {
    title: "المخاطرة المركبة × سلاسل الخسائر",
    html: `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>مخاطرة/صفقة</th><th>بعد 5 خسائر</th><th>بعد 10 خسائر</th><th>بعد 15 خسارة</th><th>خسائر للوصول −50%</th></tr></thead>
        <tbody>
          <tr><td>0.5%</td><td>2.5%</td><td>4.9%</td><td>7.2%</td><td>≈ 139</td></tr>
          <tr><td>1%</td><td>4.9%</td><td>9.6%</td><td>14.0%</td><td>≈ 69</td></tr>
          <tr><td>2%</td><td>9.6%</td><td>18.3%</td><td>26.1%</td><td>≈ 35</td></tr>
          <tr><td>3%</td><td>14.1%</td><td>26.3%</td><td>36.7%</td><td>≈ 23</td></tr>
          <tr><td>5%</td><td>22.6%</td><td>40.1%</td><td>53.7%</td><td>≈ 14</td></tr>
        </tbody>
      </table></div>
      <p class="fig-note">حتى نظام فوز 50% معرّض لسلسلة 5 خسائر على الأقل في 100 صفقة باحتمال ~81% (وسلسلة 7 خسائر ~32%). اختار مخاطرة تسمح لك تتحمل السلسلة «الطبيعية» وما تكسرش حسابك ولا نفسيتك.</p>`
  },

  execution: {
    title: "Aggressive vs Passive",
    html: `
      <div class="fig-pricing">
        <div class="pr-card pro"><small>أمر داخل السبريد</small><b>Passive (Limit)</b><p>أمر Limit على Bid+ أو داخل السبريد. تنفيذ أفضل وتكلفة أقل، لكن ممكن ما يتنفذش لو السعر جرى منك.</p></div>
        <div class="pr-card lite"><small>تنفيذ أسرع</small><b>Aggressive</b><p>Limit على Ask+ سنتات أو Market. بتلحق الحركة لكن بتدفع السبريد/انزلاق — خطر في كتاب رقيق.</p></div>
      </div>
      <p class="fig-note">قاعدة عملية: ادخل بسرعة لما الاختراق مؤكد وحجم الصفقة صغير نسبيًا؛ اخرج بأوامر Limit ومقسمة في السهم الضعيف. احسب السبريد والانزلاق ضمن مسافة الوقف قبل ما تحدد عدد الأسهم.</p>`
  },

  washsale: {
    title: "Wash Sale (لأمريكا): نافذة 61 يومًا",
    html: `
      <div class="fig-road">
        <div class="road-step"><b>−30</b><strong>30 يومًا قبل البيع</strong><span>أي شراء لنفس الورقة هنا يدخل في الحساب</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>0</b><strong>يوم البيع بخسارة</strong><span>لو اشتريت نفس الورقة خلال النافذة → الخسارة تُرفض حاليًا</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>+30</b><strong>30 يومًا بعد البيع</strong><span>الخسارة المرفوضة تُضاف لتكلفة الشراء الجديد</span></div>
      </div>
      <p class="fig-note">في أمريكا: البيع بمكسب والرجوع لنفس السهم مش Wash Sale؛ القاعدة للخسائر. وبلدك قد يكون له نظام مختلف — استشر مختصًا ضريبيًا، والسكالبينج اليومي على نفس السهم بيكرر النافذة باستمرار.</p>`
  },

  gates: {
    title: "بوابات الانتقال من الديمو للحقيقي",
    html: `
      <div class="fig-check">
        <span>≥ 40–60 صفقة ديمو بنفس القواعد</span>
        <span>التزام موثق ≥ 90%</span>
        <span>E موجب على عينة كافية</span>
        <span>3 أسابيع بدون مخالفة صارخة</span>
        <span>حد أقصى للتراجع محسوب ومحترم</span>
        <span>إجادة تنفيذ كل الأوامر</span>
        <span>أول 4–8 أسابيع حقيقي: أصغر حجم</span>
        <span>توسّع تدريجي بعد 30–50 صفقة مستقرة</span>
      </div>
      <p class="fig-note">الانتقال قرار مبني على بوابات واضحة، مش على الزهق أو الحماس. لو كسرت القواعد → توقف وراجع (وممكن ترجع للديمو لفترة).</p>`
  }
};

const ADV_LESSON_FIGURES = {
  m9l1: "routing", m9l2: "ordertypes", m9l3: "ssr", m9l4: "luld", m9l5: "dilution", m9l6: "spoofing",
  m10l2: "orb", m10l3: "maemfe", m10l4: "ifthen", m10l5: "aplus",
  m11l1: "expectancy", m11l2: "drawdown", m12l1: "execution", m12l3: "washsale", m12l4: "gates"
};
