/* =========================================================
   وسائل إيضاح بصرية للدروس (رسوم SVG / HTML تفاعلية بسيطة)
   ========================================================= */

const FIGS = {
  sessions: {
    title: "جلسات السوق الأمريكي بتوقيت القاهرة (شتاءً)",
    html: `
      <svg class="fig-svg" viewBox="0 0 720 170" role="img" aria-label="جدول جلسات السوق الأمريكي">
        <defs>
          <linearGradient id="gPre" x1="0" x2="1"><stop offset="0" stop-color="#f5c451" stop-opacity=".85"/><stop offset="1" stop-color="#f5c451" stop-opacity=".45"/></linearGradient>
          <linearGradient id="gReg" x1="0" x2="1"><stop offset="0" stop-color="#22e3a5"/><stop offset="1" stop-color="#2bb4ff"/></linearGradient>
          <linearGradient id="gAft" x1="0" x2="1"><stop offset="0" stop-color="#b98cff"/><stop offset="1" stop-color="#7c6cff"/></linearGradient>
        </defs>
        <rect x="20" y="64" width="680" height="46" rx="12" fill="rgba(255,255,255,.05)"/>
        <rect x="133" y="64" width="156" height="46" rx="10" fill="url(#gPre)"/>
        <rect x="289" y="64" width="184" height="46" rx="10" fill="url(#gReg)"/>
        <rect x="473" y="64" width="113" height="46" rx="10" fill="url(#gAft)"/>
        <rect x="289" y="60" width="61" height="54" rx="8" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-opacity=".55" stroke-dasharray="4 4"/>
        <text x="211" y="47" text-anchor="middle" fill="#f5c451" font-size="14" font-weight="700">Pre-Market</text>
        <text x="211" y="92" text-anchor="middle" fill="#0b1220" font-size="13" font-weight="800">11:00 ص – 4:30 م</text>
        <text x="380" y="47" text-anchor="middle" fill="#22e3a5" font-size="14" font-weight="700">Regular Market</text>
        <text x="381" y="92" text-anchor="middle" fill="#06131a" font-size="13" font-weight="800">4:30 م – 11:00 م</text>
        <text x="529" y="47" text-anchor="middle" fill="#c4a8ff" font-size="14" font-weight="700">After-Hours</text>
        <text x="529" y="92" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">11:00 م – 3:00 ص</text>
        <text x="320" y="140" text-anchor="middle" fill="#cfe8ff" font-size="12.5">⭐ أول ساعتين من الجلسة الرسمية = غالبًا أفضل سيولة وحركة للسكالبينج</text>
        <text x="20" y="24" fill="#8d9bb5" font-size="12" text-anchor="start" direction="rtl">الشتاء: نيويورك متأخرة 7 ساعات عن القاهرة · الصيف: 6 ساعات (الجلسة الرسمية تبدأ 5:30 م)</text>
      </svg>`
  },

  spread: {
    title: "Bid و Ask و Spread",
    html: `
      <div class="fig-spread">
        <div class="spread-side bid"><span>Bid</span><strong>$5.00</strong><small>أعلى سعر يدفعه المشترون</small></div>
        <div class="spread-mid"><span>Spread</span><strong>$0.06</strong><small>الفرق = تكلفة صامتة</small></div>
        <div class="spread-side ask"><span>Ask</span><strong>$5.06</strong><small>أقل سعر يطلبه البائعون</small></div>
      </div>
      <p class="fig-note">لو اشتريت بـ Market هتدفع 5.06، ولو بعت فورًا هتاخد 5.00 — الفرق 6 سنتات اتحسبت عليك قبل ما السعر يتحرك.</p>`
  },

  candle: {
    title: "تشريح الشمعة اليابانية",
    html: `
      <svg class="fig-svg" viewBox="0 0 620 286" role="img" aria-label="تشريح الشمعة">
        <!-- green candle -->
        <line x1="160" y1="34" x2="160" y2="222" stroke="#22e3a5" stroke-width="3" stroke-linecap="round"/>
        <rect x="131" y="78" width="58" height="98" rx="5" fill="#22e3a5"/>
        <text x="160" y="22" text-anchor="middle" fill="#22e3a5" font-size="13" font-weight="700">أعلى سعر High</text>
        <text x="200" y="90" fill="#e7edf7" font-size="13" font-weight="700">إغلاق Close</text>
        <line x1="190" y1="86" x2="165" y2="80" stroke="#8ea0bb" stroke-width="1.2"/>
        <text x="200" y="172" fill="#e7edf7" font-size="13" font-weight="700">افتتاح Open</text>
        <line x1="190" y1="168" x2="165" y2="174" stroke="#8ea0bb" stroke-width="1.2"/>
        <text x="160" y="246" text-anchor="middle" fill="#22e3a5" font-size="13" font-weight="700">أدنى سعر Low</text>
        <text x="60" y="128" text-anchor="middle" fill="#b8c2d6" font-size="12.5">الجسم</text>
        <text x="160" y="270" text-anchor="middle" fill="#8d9bb5" font-size="12">شمعة خضراء: الإغلاق أعلى من الافتتاح</text>
        <!-- red candle -->
        <line x1="450" y1="50" x2="450" y2="226" stroke="#ff5c7a" stroke-width="3" stroke-linecap="round"/>
        <rect x="421" y="92" width="58" height="90" rx="5" fill="#ff5c7a"/>
        <text x="450" y="38" text-anchor="middle" fill="#ff5c7a" font-size="13" font-weight="700">High</text>
        <text x="492" y="104" fill="#e7edf7" font-size="13" font-weight="700">افتتاح</text>
        <line x1="485" y1="100" x2="455" y2="95" stroke="#8ea0bb" stroke-width="1.2"/>
        <text x="492" y="182" fill="#e7edf7" font-size="13" font-weight="700">إغلاق</text>
        <line x1="485" y1="178" x2="455" y2="179" stroke="#8ea0bb" stroke-width="1.2"/>
        <text x="450" y="248" text-anchor="middle" fill="#ff5c7a" font-size="13" font-weight="700">Low</text>
        <text x="450" y="270" text-anchor="middle" fill="#8d9bb5" font-size="12">شمعة حمراء: الإغلاق أقل من الافتتاح</text>
      </svg>
      <p class="fig-note">الذيل الطويل معناه رفض السعر لمستوى معين. جسم كبير على حجم قوي = سيطرة واضحة لطرف.</p>`
  },

  timeframes: {
    title: "هرم الفريمات الزمنية",
    html: `
      <div class="fig-tf">
        <div class="tf-row" style="--w:100%"><b>4H</b><span>الاتجاه العام والمستويات الكبيرة</span></div>
        <div class="tf-row" style="--w:86%"><b>15m</b><span>السياق اليومي ومناطق الدعم والمقاومة</span></div>
        <div class="tf-row" style="--w:72%"><b>1m</b><span>تحديد الـ Setup والدخول والستوب</span></div>
        <div class="tf-row" style="--w:58%"><b>10s</b><span>متابعة لحظية وتنفيذ الخروج</span></div>
      </div>
      <p class="fig-note">الفريمات الكبيرة للاتجاه، والصغيرة للتوقيت والتنفيذ فقط.</p>`
  },

  funnel: {
    title: "الفلتر الخماسي: من آلاف الأسهم لقائمة قصيرة",
    html: `
      <div class="fig-funnel">
        <div class="funnel-chips">
          <span class="f-chip">السعر $2–$20</span>
          <span class="f-chip">تغير +10% أو أكثر</span>
          <span class="f-chip">RVOL 5x+</span>
          <span class="f-chip">محفز جديد</span>
          <span class="f-chip">فلوت منخفض</span>
        </div>
        <div class="funnel-arrow">↓</div>
        <div class="funnel-out">2 – 5 أسهم على قائمة المراقبة</div>
        <div class="funnel-arrow">↓</div>
        <div class="funnel-out ghost">شارت + خطة + مخاطرة = قرار</div>
      </div>
      <p class="fig-note">الفلاتر شروط مراقبة، مش ضمان ربح.</p>`
  },

  rvol: {
    title: "RVOL: 6 أضعاف الحجم المعتاد",
    html: `
      <svg class="fig-svg" viewBox="0 0 620 210" role="img" aria-label="مقارنة الحجم النسبي">
        <defs>
          <linearGradient id="gRvol" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2bb4ff"/><stop offset="1" stop-color="#22e3a5"/></linearGradient>
        </defs>
        <line x1="60" y1="170" x2="580" y2="170" stroke="rgba(255,255,255,.15)"/>
        <rect x="150" y="140" width="110" height="30" rx="6" fill="#5a6b86"/>
        <text x="205" y="128" text-anchor="middle" fill="#c7d2e4" font-size="14" font-weight="700">20,000 سهم</text>
        <text x="205" y="190" text-anchor="middle" fill="#8d9bb5" font-size="12.5">المتوسط المعتاد (نفس الوقت)</text>
        <rect x="380" y="30" width="110" height="140" rx="6" fill="url(#gRvol)"/>
        <text x="435" y="20" text-anchor="middle" fill="#22e3a5" font-size="15" font-weight="800">120,000 سهم</text>
        <text x="435" y="190" text-anchor="middle" fill="#8d9bb5" font-size="12.5">اليوم حتى الآن</text>
        <text x="60" y="34" fill="#f5c451" font-size="15" font-weight="800" direction="rtl">RVOL = 120,000 ÷ 20,000 = 6x</text>
      </svg>
      <p class="fig-note">الحجم الخام لوحده مش كفاية — RVOL بيقارن النهارده بالمعتاد عشان يقولك هل فيه اهتمام استثنائي فعلًا.</p>`
  },

  vwap: {
    title: "VWAP وEMA9: مراجع الاتجاه اللحظي",
    html: `<div class="mock-chart" data-mock="vwap"></div>
      <p class="fig-note">🟡 VWAP = متوسط السعر المرجّح بالحجم (مرجع المؤسسات) · 🔵 EMA9 = متوسط سريع للاتجاه. السعر فوق الاتنين = ميل صاعد، والارتداد لهما ممكن يكون فرصة.</p>`
  },

  levels: {
    title: "المستويات المفتاحية على الشارت",
    html: `
      <div class="fig-levels">
        <div class="lvl-row top"><span>HOD — قمة اليوم</span><i style="--p:92%"></i></div>
        <div class="lvl-row"><span>أعلى سعر Pre-Market</span><i style="--p:78%"></i></div>
        <div class="lvl-row"><span>افتتاح الجلسة</span><i style="--p:62%"></i></div>
        <div class="lvl-row"><span>رقم دولار كامل — 5.00$</span><i style="--p:50%"></i></div>
        <div class="lvl-row"><span>إغلاق اليوم السابق PDC</span><i style="--p:38%"></i></div>
        <div class="lvl-row bottom"><span>قاع اليوم</span><i style="--p:16%"></i></div>
      </div>
      <p class="fig-note">تعامل مع المستويات كمناطق تفاعل لا كخطوط سحرية؛ راقب رد فعل السعر والحجم عندها.</p>`
  },

  breakretest: {
    title: "Break → Retest → Hold",
    html: `<div class="mock-chart" data-mock="breakretest"></div>
      <p class="fig-note">1) كسر المقاومة بحجم &nbsp;→&nbsp; 2) عودة لاختبار المنطقة &nbsp;→&nbsp; 3) تثبيت فوقها &nbsp;→&nbsp; الدخول فوق قمة شمعة التثبيت والستوب تحت قاع الاختبار.</p>`
  },

  falsebreak: {
    title: "الاختراق الكاذب — الفخ",
    html: `<div class="mock-chart" data-mock="falsebreak"></div>
      <p class="fig-note">كسر فوق المقاومة ثم إغلاق سريع تحتها على حجم بيعي = إبطال. لا تدخل، ولو داخل التزم بالستوب.</p>`
  },

  orderbook: {
    title: "قراءة Level 2: الجدران والأرضية",
    html: `
      <div class="fig-ladder">
        <div class="lad-head"><span>البيع Ask</span><span>الحجم</span><span>الدور</span></div>
        <div class="lad-row ask wall"><span class="px">5.06</span><div class="bar" style="--w:100%"><em>Offer Wall</em></div><span class="sz">18,000</span></div>
        <div class="lad-row ask"><span class="px">5.05</span><div class="bar" style="--w:26%"></div><span class="sz">4,700</span></div>
        <div class="lad-row ask"><span class="px">5.04</span><div class="bar" style="--w:14%"></div><span class="sz">2,500</span></div>
        <div class="lad-spread">— Spread $0.02 —</div>
        <div class="lad-row bid"><span class="px">5.02</span><div class="bar" style="--w:10%"></div><span class="sz">1,800</span></div>
        <div class="lad-row bid"><span class="px">5.01</span><div class="bar" style="--w:18%"></div><span class="sz">3,200</span></div>
        <div class="lad-row bid wall"><span class="px">5.00</span><div class="bar" style="--w:85%"><em>Floor / Bid Wall</em></div><span class="sz">15,000</span></div>
        <div class="lad-head bottom"><span>الشراء Bid</span><span>الحجم</span><span>الدور</span></div>
      </div>
      <p class="fig-note">جدار البيع فوق ممكن يوقف الصعود، وجدار الشراء تحت ممكن يدعم السعر — والاتنين ممكن يتشالوا في أي لحظة.</p>`
  },

  absorption: {
    title: "Absorption: العرض بيتاكل والطلب ثابت",
    html: `
      <div class="fig-abs">
        <div class="abs-col">
          <div class="abs-card bidhold"><small>Bid 5.00</small><b>6,500</b><span>ثابت ✔</span></div>
          <div class="abs-card bidhold"><small>Bid 5.00</small><b>6,500</b><span>ثابت ✔</span></div>
          <div class="abs-card bidhold"><small>Bid 5.00</small><b>6,500</b><span>ثابت ✔</span></div>
          <div class="abs-card bidhold"><small>Bid 5.00</small><b>6,500</b><span>ثابت ✔</span></div>
        </div>
        <div class="abs-arrows"><span>←</span><span>←</span><span>←</span><span>←</span></div>
        <div class="abs-col">
          <div class="abs-card offer"><small>عرض 5.02</small><b>18,000</b><span>البداية</span></div>
          <div class="abs-card offer"><small>عرض 5.02</small><b>11,500</b><span>بيتاكل</span></div>
          <div class="abs-card offer"><small>عرض 5.02</small><b>4,000</b><span>بيتاكل</span></div>
          <div class="abs-card offer gone"><small>عرض 5.02</small><b>0</b><span>اختفى 🚀</span></div>
        </div>
      </div>
      <p class="fig-note">لما أمر بيع كبير يتاكل تدريجيًا والـ Bid تحته ما يتزحزحش، ده مشترٍ قوي بيشتري بهدوء. اختفاء العرض بعدها ممكن يسبق انطلاق حركة سريعة.</p>`
  },

  tape: {
    title: "Time & Sales: مين اللي بينفذ فعلًا؟",
    html: `
      <div class="fig-tape">
        <div class="tape-row buy"><span class="t">15:42:01</span><span class="p">5.02</span><span class="s">4,000</span><span class="tag">شراء على Ask ▲</span></div>
        <div class="tape-row buy"><span class="t">15:42:02</span><span class="p">5.02</span><span class="s">3,000</span><span class="tag">شراء على Ask ▲</span></div>
        <div class="tape-row sell"><span class="t">15:42:03</span><span class="p">5.01</span><span class="s">800</span><span class="tag">بيع على Bid ▼</span></div>
        <div class="tape-row buy"><span class="t">15:42:04</span><span class="p">5.02</span><span class="s">3,500</span><span class="tag">شراء على Ask ▲</span></div>
        <div class="tape-row buy"><span class="t">15:42:05</span><span class="p">5.02</span><span class="s">2,500</span><span class="tag">شراء على Ask ▲</span></div>
      </div>
      <p class="fig-note">الأخضر = صفقة تمت على سعر البيع Ask (مشترون بياخدوا المعروض) · الأحمر = صفقة تمت على سعر الشراء Bid (بائعون بينفذون). الحجم والتسلسل أهم من اللون.</p>`
  },

  rr: {
    title: "R:R — المخاطرة مقابل المكافأة",
    html: `
      <div class="fig-rr">
        <div class="rr-line">
          <span class="rr-mark stop">وقف 4.90<br><small>−1R</small></span>
          <span class="rr-mark entry">دخول 5.00</span>
          <span class="rr-mark target">هدف 5.30<br><small>+3R</small></span>
        </div>
        <div class="rr-bar rtl-bar">
          <div class="rr-risk" style="--w:25%">مخاطرة 0.10$ = 1R</div>
          <div class="rr-reward" style="--w:75%">مكافأة 0.30$ = 3R</div>
        </div>
      </div>
      <p class="fig-note">R:R = (5.30 − 5.00) ÷ (5.00 − 4.90) = 3R. الهدف لازم يكون واقعي وقابل للتحقق فعلًا — مش رقم على الورق.</p>`
  },

  sizing: {
    title: "Position Sizing في 3 خطوات",
    html: `
      <div class="fig-formula">
        <div class="fx"><small>1) المبلغ المخاطَر</small><b>$5,000 × 0.5%</b><strong>$25</strong></div>
        <span class="fx-arrow">→</span>
        <div class="fx"><small>2) مسافة الوقف</small><b>5.00 − 4.90</b><strong>$0.10</strong></div>
        <span class="fx-arrow">→</span>
        <div class="fx"><small>3) عدد الأسهم</small><b>25 ÷ 0.10</b><strong>250 سهم</strong></div>
        <span class="fx-arrow">→</span>
        <div class="fx ok"><small>قيمة الصفقة</small><b>250 × 5.00</b><strong>$1,250</strong></div>
      </div>
      <p class="fig-note">نفس الـ 25$ مخاطرة: لو الوقف أقرب (0.05$) الحجم يبقى 500 سهم، ولو أبعد (0.20$) يبقى 125 سهم. الوقف هو اللي يحدد الحجم، مش العكس.</p>`
  },

  scaleout: {
    title: "خطة الخروج التدريجي (Scale Out)",
    html: `
      <div class="fig-scale">
        <div class="scale-step s1"><b>1R</b><span>خروج جزئي 50%</span><small>ثبّت جزء من الربح</small></div>
        <div class="scale-line"></div>
        <div class="scale-step s2"><b>2R</b><span>خروج جزئي 25%</span><small>حرّك الوقف للتعادل/أعلى</small></div>
        <div class="scale-line"></div>
        <div class="scale-step s3"><b>Runner</b><span>25% الباقي</span><small>ستوب متحرك مع الهيكل</small></div>
      </div>
      <p class="fig-note">الهدف: تثبيت أرباح وتقليل مخاطرة الباقي مع ترك مساحة للحركة الكبيرة. النسب والأهداف تُحدَّد قبل الدخول.</p>`
  },

  fomo: {
    title: "الفخ: مطاردة سهم ممتد",
    html: `<div class="mock-chart" data-mock="fomo"></div>
      <p class="fig-note">السعر بعيد جدًا عن EMA9 وVWAP بعد صعود رأسي. الدخول هنا = مطاردة. الاحتراف إنك تستنى إعدادًا جديدًا أو تصحيحًا منظّمًا.</p>`
  },

  roadmap: {
    title: "طريق التعلم في المجتمع (خطوة بخطوة)",
    html: `
      <div class="fig-road">
        <div class="road-step"><b>1</b><strong>فيديوهات أحمد</strong><span>الأساس + تجميع الأسئلة</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>2</b><strong>الديسكورد واللايف</strong><span>تطبيق يومي مع الـ Mentors</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>3</b><strong>الورشة / البرايفت</strong><span>تعميق وربط النظري بالعملي</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step gold"><b>4</b><strong>ديمو… ثم حقيقي</strong><span>بعد إثبات الالتزام</span></div>
      </div>
      <p class="fig-note">التطبيق ده رفيقك في الخطوة الأولى والتدريب العملي. الاشتراك والورش تفاصيل خاصة بالمجتمع وتتأكد من قنواته الرسمية.</p>`
  },

  routine: {
    title: "روتين المتداول اليومي",
    html: `
      <div class="fig-routine">
        <div class="rt before"><small>قبل السوق</small><b>تجهيز</b><span>سكانر · قائمة مراقبة · مستويات · خطة مكتوبة</span></div>
        <div class="rt during"><small>أثناء الجلسة</small><b>تنفيذ</b><span>التزام بالخطة · لا مطاردة · مراقبة تدفق الأوامر</span></div>
        <div class="rt after"><small>بعد الجلسة</small><b>مراجعة</b><span>جورنال · صور شارتات · درس مستفاد</span></div>
        <div class="rt weekly"><small>أسبوعيًا</small><b>تطوير</b><span>مراجعة شاملة · نقطة تحسين واحدة</span></div>
      </div>`
  },

  plan: {
    title: "قالب خطة التداول",
    html: `
      <div class="fig-plan">
        <div class="plan-item"><i>🎯</i><div><b>الأسهم</b><span>Small Caps مفلترة بالفلتر الخماسي فقط</span></div></div>
        <div class="plan-item"><i>📐</i><div><b>الإعدادات</b><span>Break → Retest → Hold · ارتداد VWAP/EMA9</span></div></div>
        <div class="plan-item"><i>🛡️</i><div><b>المخاطرة</b><span>0.25%–0.75% لكل صفقة · حد يومي 3R أو 2–3%</span></div></div>
        <div class="plan-item"><i>⏰</i><div><b>الأوقات</b><span>أول ساعتين من الجلسة · لا تداول وقت الأخبار الكبيرة</span></div></div>
        <div class="plan-item"><i>📓</i><div><b>الجورنال</b><span>سبب الدخول · الالتزام · النتيجة · الدرس المستفاد</span></div></div>
      </div>`
  },

  checklist: {
    title: "قبل ما تدخل: 7 أسئلة",
    html: `
      <div class="fig-check">
        <span>هل السهم داخل الفلتر الخماسي؟</span>
        <span>هل في Setup واضح على الشارت؟</span>
        <span>فين الدخول والوقف والهدف بدقة؟</span>
        <span>كم عدد الأسهم من المخاطرة المسموحة؟</span>
        <span>R:R كفاية (≥ 1.5–2) وواقعي؟</span>
        <span>هل فيه جدار بيع/خطر على Level 2؟</span>
        <span>هل أنا هادي وملتزم، مش داخل أعوّض؟</span>
      </div>
      <p class="fig-note">لو إجابة أي سؤال «لا» أو «مش متأكد» — الأفضل تتجاوز وتستنى فرصة أنظف.</p>`
  },

  accounts: {
    title: "Cash vs Margin — إيه الفرق؟",
    html: `
      <div class="fig-accounts">
        <div class="acc-card cash">
          <div class="acc-head"><span class="acc-ic">💵</span><div><b>Cash Account</b><small>حساب نقدي</small></div></div>
          <ul>
            <li>بتتداول بأموالك المملوكة والمسوّاة فقط.</li>
            <li>مفيش هامش ولا بيع على المكشوف.</li>
            <li>مفيش متطلبات هامش داخل اليوم.</li>
            <li>راعي التسوية T+1 وتجنب مخالفات GFV.</li>
          </ul>
          <div class="acc-tag">مناسب للتعلم بحجم صغير</div>
        </div>
        <div class="acc-card margin">
          <div class="acc-head"><span class="acc-ic">⚖️</span><div><b>Margin Account</b><small>حساب هامش</small></div></div>
          <ul>
            <li>تقدر تقترض من الوسيط (رافعة) وتبيع على المكشوف.</li>
            <li>من 2026: FINRA استبدلت PDT وحد 25,000$ بمعايير الهامش داخل اليوم (تطبيق تدريجي حتى أكتوبر 2027).</li>
            <li>الوسيط بيراقب حقوق الملكية أثناء الجلسة مقابل المراكز.</li>
            <li>عجز الهامش لازم يتغطى بسرعة — والخسارة ممكن تكبر.</li>
          </ul>
          <div class="acc-tag">مخاطرة أعلى — مش للمبتدئ</div>
        </div>
      </div>
      <p class="fig-note">القواعد والحدود تختلف حسب البلد والوسيط، وتُحدَّث مع الوقت — راجع FINRA والوسيط الرسمي قبل الفتح. للمبتدئ: ديمو أولًا.</p>`
  },

  pricing: {
    title: "IBKR Pro vs Lite · Fixed vs Tiered",
    html: `
      <div class="fig-pricing">
        <div class="pr-card lite"><small>نوع الحساب</small><b>IBKR Lite</b><p>عمولة صفر على الأسهم الأمريكية في الأسواق المؤهلة — نموذج PFOF. التوفّر يختلف حسب البلد.</p></div>
        <div class="pr-card pro"><small>نوع الحساب</small><b>IBKR Pro</b><p>عمولة صريحة + توجيه أوامر متقدم + أدوات احترافية. غالبًا اختيار المتداول النشط.</p></div>
        <div class="pr-card fixed"><small>هيكل العمولة</small><b>Fixed</b><p>مبلغ ثابت لكل سهم بحد أدنى وأقصى للأمر — أسهل للحساب.</p></div>
        <div class="pr-card tiered"><small>هيكل العمولة</small><b>Tiered</b><p>عمولة متغيرة حسب حجم تداولك الشهري — أرخص للنشيط جدًا ومتقلبة.</p></div>
      </div>
      <p class="fig-note">الرسوم والشروط تقديرية للتوضيح وممكن تتغير. في السكالبينج: العمولة × عدد الصفقات = تكلفة حقيقية لازم تدخل في R:R.</p>`
  },

  dom: {
    title: "DOM — سلم الأسعار بالعمق",
    html: `
      <div class="fig-dom">
        <div class="dom-head"><span>أوامر الشراء</span><span>السعر</span><span>أوامر البيع</span></div>
        <div class="dom-row ask"><span></span><span class="px">5.05</span><span class="sz">4,700</span></div>
        <div class="dom-row ask"><span></span><span class="px">5.04</span><span class="sz">2,500</span></div>
        <div class="dom-row ask"><span></span><span class="px">5.03</span><span class="sz">1,800</span></div>
        <div class="dom-row cur"><span class="work">⬤ أمرك: BUY 250 LMT</span><span class="px">5.02</span><span class="sz">3,000</span></div>
        <div class="dom-row bid"><span class="sz">3,200</span><span class="px">5.01</span><span></span></div>
        <div class="dom-row bid"><span class="sz">6,500</span><span class="px">5.00</span><span></span></div>
        <div class="dom-row bid wall"><span class="sz">15,000</span><span class="px">4.99</span><span></span></div>
      </div>
      <p class="fig-note">السلم بيعرض البيع فوق والسعر في النص والشراء تحت، وتقدر تدخل وتعدل وتلغي الأمر من نفس الشاشة. من غير DOM/Level 2 حقيقيين القراءة تبقى تخمين.</p>`
  },

  bracket: {
    title: "Attached Orders — دخول مربوط بوقف وهدف",
    html: `
      <div class="fig-bracket">
        <div class="br-entry"><small>أمر الدخول</small><b>BUY 250 LMT @ 5.05</b><span>لما يتنفذ…</span></div>
        <div class="br-connector">↓</div>
        <div class="br-branches">
          <div class="br-leg stop"><small>وقف الخسارة المرفق</small><b>SELL 250 STP @ 4.94</b><span>خسارة متوقعة: 250 × 0.11 ≈ $27.5 (1R)</span></div>
          <div class="br-leg tp"><small>جني الربح المرفق</small><b>SELL 250 LMT @ 5.27</b><span>ربح متوقع: 250 × 0.22 ≈ $55 (2R)</span></div>
        </div>
        <div class="br-oca">🔗 <b>OCA — One-Cancels-All:</b> لو الوقف اتنفذ يتلغي الهدف، والعكس. والأوامر بتفضل شغالة على السيرفر حتى لو النت قطع.</div>
      </div>
      <p class="fig-note">استنى دائمًا تأكيد تنفيذ الدخول قبل ما تفترض إن الـ Bracket اشتغل، وتأكد من الأوامر في نافذة الأوامر. جرّبه على الديمو الأول.</p>`
  },

  workspace: {
    title: "Workspace: شاشة سكالبينج مرتبة",
    html: `
      <div class="fig-ws">
        <div class="ws-bar">🕘 Watchlist + Alerts + Scanner</div>
        <div class="ws-main">
          <div class="ws-chart">📈 Chart 1m — شموع + EMA9 + VWAP + Volume<small>أكبر عنصر في الشاشة، في الوسط</small></div>
          <div class="ws-side">
            <div class="ws-box">📕 Level 2 / DOM</div>
            <div class="ws-box">🧾 Time &amp; Sales</div>
            <div class="ws-box">📋 Order Entry</div>
          </div>
        </div>
        <div class="ws-bottom">
          <div class="ws-box">🟢 Buy / 🔴 Sell — Ticket ثابت</div>
          <div class="ws-box">💰 P&amp;L اليوم</div>
          <div class="ws-box">⚡ Hotkeys</div>
        </div>
      </div>
      <p class="fig-note">القاعدة: كل اللي محتاجه في خطوة واحدة من نظرك، من غير زحمة ولا تدوير. احفظ الترتيب كـ Workspace باسم واضح.</p>`
  }
};

/* ربط كل درس بوسيلة الإيضاح المناسبة */
const LESSON_FIGURES = {
  m1l2: "sessions", m1l3: "spread", m1l4: "candle",
  m2l2: "funnel", m2l3: "rvol", m2l5: "checklist",
  m3l1: "timeframes", m3l2: "vwap", m3l3: "vwap", m3l4: "levels", m3l5: "breakretest", m3l6: "falsebreak",
  m4l1: "orderbook", m4l2: "tape", m4l3: "absorption",
  m5l1: "rr", m5l2: "sizing", m5l3: "rr", m5l4: "scaleout", m5l5: "fomo", m5l6: "plan",
  m6l4: "routine", m7l2: "roadmap",
  m8l1: "accounts", m8l2: "pricing", m8l3: "dom", m8l4: "vwap", m8l5: "funnel", m8l6: "bracket", m8l7: "workspace"
};
