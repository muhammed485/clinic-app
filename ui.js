/* ui.js — the whole app. Reads window.__MEDREF__ (cards, specs, sections, images). */
import { CALCS } from './calcs.js';

/* ---------- interface language ----------
   Arabic is the default and the primary language. Every piece of app chrome
   (navigation, buttons, headings, filters, calculator labels, placeholders)
   has an English string in UI_EN below; card content stays Arabic and is
   never touched by this pass (content nodes carry data-noi18n). */
const UI_EN = {
  'مرجع الأطباء': 'Clinical Reference',
  'الرئيسية': 'Home',
  'الأقسام': 'Sections',
  'الطوارئ': 'Emergency',
  'العيادات': 'Clinics',
  'الحالات المحجوزة': 'Inpatient',
  'تصفح': 'Browse',
  'كل التخصصات': 'All specialties',
  'فهرس العروض': 'Presentation index',
  'فهرس العروض A-Z': 'Presentation index A-Z',
  'فهرس التشخيصات': 'Diagnosis index',
  'أداة الحالة': 'Case tool',
  'الحاسبات والمقاييس': 'Calculators & scores',
  'الحاسبات': 'Calculators',
  'وضع التعلّم': 'Learn mode',
  'التعلّم': 'Learn',
  'المرجع': 'Reference',
  'اللي اتغير في الأدلة': 'What changed in the guidelines',
  'عن المرجع والمصادر': 'About & sources',
  'عن المرجع': 'About',
  'الوضع الليلي / النهاري': 'Dark / light mode',
  'الوضع الليلي': 'Dark mode',
  'الوضع النهاري': 'Light mode',
  'التخصصات': 'Specialties',
  'الحالة': 'Case',
  'حاسبات': 'Calculators',
  'تعلّم': 'Learn',
  'ابحث: عرض، تشخيص، اختصار (SOB، ACS، DKA)…': 'Search: presentation, diagnosis, abbrev…',
  '/ أو Ctrl+K للبحث · ↑↓ للتنقل · Enter للفتح': '/ or Ctrl+K to search · ↑↓ to move · Enter to open',
  'مرجع تعليمي مساعد. راجع بروتوكول مكان عملك قبل أي قرار أو جرعة.': 'Educational aid. Check your local protocol before any decision or dose.',
  'بحث': 'Search',
  'ابحث': 'Search',
  'اكتب اسم عرض أو تشخيص أو اختصار (SOB، ACS، DKA) بالعربي أو الإنجليزي.': 'Type a presentation, diagnosis or abbreviation (SOB, ACS, DKA) in Arabic or English.',
  'كل فروع الطب في مكان واحد: بطاقة لكل عرض، مقسومة على الطوارئ والعيادات والحالات المحجوزة. عربي مع المصطلح الإنجليزي، ويشتغل بدون إنترنت.': 'Every branch of medicine in one place: a card per presentation, split across Emergency, Clinics and Inpatient. Arabic with the English term, and it works offline.',
  'بطاقة': 'cards',
  'مكتوبة بالكامل': 'written in full',
  'حاسبة ومقياس': 'calculators & scores',
  'تخصص': 'specialties',
  'مرجع تعليمي مساعد، مش بديل عن بروتوكول مكان عملك ولا عن حكم الطبيب المسؤول. راجع كل جرعة قبل الاستخدام.': 'Educational aid, not a substitute for your local protocol or the judgement of the responsible clinician. Check every dose before use.',
  'الأكثر استخداماً على الشفت': 'Most used on shift',
  'المفضلة عندك': 'Your favourites',
  'آخر ما فتحت': 'Recently opened',
  'فهارس سريعة': 'Quick indexes',
  'قسم غير موجود': 'Section not found',
  'تخصص غير موجود': 'Specialty not found',
  'البطاقة غير موجودة': 'Card not found',
  'الحاسبة غير موجودة': 'Calculator not found',
  'العرض': 'Presentation',
  'في المفضلة': 'In favourites',
  'أضف للمفضلة': 'Add to favourites',
  'راجعتها': 'Reviewed',
  'علّم كمراجَعة': 'Mark for review',
  'نسخة للطباعة': 'Print view',
  'اطبع / احفظ PDF': 'Print / save PDF',
  'رجوع للبطاقة': 'Back to card',
  'في المتصفح: اطبع ← اختر "حفظ كـ PDF".': 'In the browser: print → choose "Save as PDF".',
  'مبدئية': 'stub',
  'أول تقييم': 'First assessment',
  'في الاستقبال، أول 5 دقايق': 'In reception, first 5 minutes',
  'الخطوات': 'Steps',
  'بالترتيب': 'in order',
  'أعلام حمراء': 'Red flags',
  'لا تتأخر': 'do not delay',
  'الفحوصات وتفسيرها': 'Workup & interpretation',
  'العلاج بالجرعات': 'Treatment with doses',
  'النص من البروتوكول — مفيش وصفة تلقائية': 'protocol text — no automatic prescription',
  'القرار': 'Disposition',
  'دخول / تحويل / عناية': 'admit / refer / critical care',
  'امتى يتحول لطوارئ': 'When to escalate to emergency',
  'المراقبة': 'Monitoring',
  'المضافات': 'Additions',
  'المضاعفات': 'Complications',
  'معايير الخروج': 'Discharge criteria',
  'المتابعة': 'Follow-up',
  'نقاط حرجة وأخطاء شائعة': 'Pitfalls & common errors',
  'تشخيصات محتملة': 'Possible diagnoses',
  'بطاقات مكتوبة في نفس التخصص': 'Written cards in this specialty',
  'صور ومخططات': 'Images & diagrams',
  'حاسبات مرتبطة': 'Related calculators',
  'بطاقات مرتبطة': 'Related cards',
  'المصدر:': 'Source:',
  'غير محدد': 'not specified',
  'آخر مراجعة للمحتوى:': 'Content last reviewed:',
  '(من نسخة الطوارئ والعناية السابقة)': '(from the earlier ER/ICU build)',
  'راجع البطاقة دي على بروتوكول مكان عملك وعلى أحدث إصدار من الدليل قبل الاستخدام. لو الدليل بيتغير في نقطة أو جرعة، القيمة الأساسية هنا هي المرجع المذكور، والاختلاف بيتكتب في البطاقة.': 'Check this card against your local protocol and the latest edition of the guideline before use. If the guideline changes a point or a dose, the value here is the cited reference and the difference is noted in the card.',
  'البطاقة دي لسه مبدئية': 'This card is still a stub',
  'العرض والتشخيصات المحتملة متسجلين، لكن الخطوات والجرعات والفحوصات لسه مش مكتوبة. البطاقة بتظهر في البحث والفهارس عشان متبقاش ناقصة من الهيكل، ومش المفروض تُستخدم كمرجع سريري قبل ما تتكتب وتراجع.': 'The presentation and possible diagnoses are recorded, but the steps, doses and workup are not written yet. The card appears in search and indexes so the structure is complete; do not use it as a clinical reference before it is written and reviewed.',
  'التخصص:': 'Specialty:',
  'القسم:': 'Section:',
  'نتائج البحث': 'Search results',
  'عن ': 'for ',
  ' — اختار بالسهم ثم Enter.': ' — pick with the arrow keys, then Enter.',
  'مفيش نتايج مطابقة. جرّب كلمة أعم أو اختصار إنجليزي.': 'No matches. Try a broader word or an English abbreviation.',
  'عرض. الترتيب على الاسم الإنجليزي، والعربي ظاهر مع كل عرض.': 'presentations. Sorted by English name; the Arabic appears with each one.',
  'مصطلح. اضغط على أي مصطلح تشوف البطاقات اللي بتوصله.': 'terms. Tap a term to see the cards it leads to.',
  'اختار العرض الأساسي، وبعدين العلامات الموجودة. الأداة بترتب البطاقات القريبة وتقول قوة التطابق بكلمة، وبعدها تفتح البطاقة وتقرأ خطواتها وعلاجها بنفسك.': 'Pick the main presentation, then the findings present. The tool ranks the nearest cards and states the match strength as a word, then you open the card and read its steps and treatment yourself.',
  '1. العرض الأساسي': '1. Main presentation',
  '2. العلامات الموجودة': '2. Findings present',
  'اعرض الاحتمالات': 'Show possibilities',
  'امسح': 'Clear',
  'الاحتمالات المرشحة': 'Candidate possibilities',
  'الترتيب على أساس تطابق العرض والعلامات مع نص البطاقة. القوة وصفية (قوي/متوسط/ضعيف) ومش نسبة احتمال.': 'Ranked by how well the presentation and findings match the card text. Strength is descriptive (strong/moderate/weak), not a probability.',
  'تطابق قوي': 'strong match',
  'متوسط': 'moderate',
  'ضعيف': 'weak',
  'علامات متطابقة:': 'Matched findings:',
  'مفيش بطاقات مطابقة. جرّب علامة أقل أو عرض أعم.': 'No matching cards. Try one fewer finding or a broader presentation.',
  'كل حاسبة فيها المعادلة والتفسير والمصدر. النتيجة للاسترشاد، والقرار سريري.': 'Each calculator shows the formula, interpretation and source. The result is guidance; the decision is clinical.',
  'احسب': 'Calculate',
  'المعادلة': 'Formula',
  'التفسير': 'Interpretation',
  'ملاحظة': 'Note',
  'الحاسبة أداة حساب فقط. راجع القيم والوحدات قبل الاعتماد عليها، والأولوية لحكم الطبيب المسؤول.': 'A calculator is an arithmetic tool only. Check the values and units before relying on it; the responsible clinician decides.',
  'أقل من': 'under',
  'من': 'from',
  'نفس البطاقات اللي بتستخدمها في الشغل، بتراجعها بفواصل متباعدة واختبار قصير. التقدّم بيتخزن على جهازك بس.': 'The same cards you use at work, reviewed at spaced intervals with a short quiz. Progress is stored on your device only.',
  'مستحقة للمراجعة': 'due for review',
  'بطاقة بدأت مراجعتها': 'cards started',
  'في مراحل متقدمة': 'in later stages',
  'اختبار قصير (6 أسئلة)': 'Short quiz (6 questions)',
  'إزاي بيشتغل': 'How it works',
  'كل بطاقة بتتراجع على فترات: يوم، 3 أيام، أسبوع، 16 يوم، 35 يوم. لو قلت "صعبة" بترجع أقرب.': 'Each card comes back at increasing intervals: 1 day, 3 days, 1 week, 16 days, 35 days. If you mark it hard, it returns sooner.',
  'الاختبار بيتولد من نفس البطاقات: أعلام حمراء، وعرض يوصلك للبطاقة الصح.': 'The quiz is generated from the same cards: red flags, and a presentation that leads you to the right card.',
  'مفيش بيانات مرضى ولا حساب على السيرفر. التقدّم محلي على المتصفح.': 'No patient data and no server account. Progress is local to the browser.',
  'مراجعة': 'Review',
  'مفيش بطاقات مستحقة دلوقتي. ارجع بعدين أو ابدأ اختبار.': 'Nothing due right now. Come back later or start a quiz.',
  'رجوع': 'Back',
  'افتح البطاقة كاملة': 'Open the full card',
  'أعرفها': 'I know it',
  'صعبة': 'Hard',
  'أظهر الإجابة': 'Show answer',
  'النتيجة': 'Result',
  'الأسئلة اللي غلطت فيها بترجع في المراجعة القادمة.': 'Questions you got wrong come back in the next review.',
  'اختبار جديد': 'New quiz',
  'التالي': 'Next',
  'صح.': 'Correct.',
  'الإجابة الصح مظللة.': 'The right answer is highlighted.',
  'مفيش أسئلة كفاية دلوقتي (محتاج بطاقات مكتوبة).': 'Not enough questions yet (needs written cards).',
  'الصفحة دي متولدة من بيانات المصادر جوه البطاقات نفسها، مش مكتوبة بخط اليد. كل بطاقة بتذكر اسم الدليل وإصداره، والصفحة بتجمعها حسب التخصص.': 'This page is generated from the source metadata inside the cards themselves, not written by hand. Every card names its guideline and edition; the page groups them by specialty.',
  'الإصدارات دي هي اللي البطاقة اتبنت عليها. لو دليل جديد صدر بعد كده، راجعه قبل الاعتماد على البطاقة.': 'These are the editions the cards were built on. If a newer guideline has since been published, check it before relying on the card.',
  'مرجع سريري عربي/إنجليزي لكل فروع الطب، مقسوم على ثلاثة أماكن: الطوارئ، العيادات، والحالات المحجوزة. منظم بالعرض اللي المريض بيجي بيه مش بالتشخيص.': 'An Arabic/English clinical reference across every branch of medicine, split by where you are: Emergency, Clinics, Inpatient. Organised by the presentation the patient arrives with, not by diagnosis.',
  'الأرقام': 'The numbers',
  'بطاقة في الهيكل': 'cards in the structure',
  'مبدئية (محتوى لسه)': 'stubs (content pending)',
  'حاسبة': 'calculators',
  'قواعد السلامة': 'Safety rules',
  'مفيش وصفة تلقائية: البطاقة بتعرض نص العلاج بالجرعات من البروتوكول، والقرار للطبيب.': 'No automatic prescription: the card shows the protocol treatment text with doses; the decision is the clinician\'s.',
  'مفيش بيانات مرضى، ومفيش أي شيء بيطلع من الجهاز.': 'No patient data, and nothing leaves the device.',
  'مفيش سياسة محلية مخترعة ولا توفر أدوية مفترض: لو البطاقة بتذكر بديل، بتبقى من الدليل نفسه.': 'No invented local policy and no assumed drug availability: any alternative named in a card comes from the guideline itself.',
  'لو الأدلة اختلفت في جرعة أو حد، البطاقة بتذكر القيمة الأساسية والاختلاف.': 'Where guidelines differ on a dose or threshold, the card states the primary value and the difference.',
  'كل بطاقة فيها سطر مصدر وإصدار وتاريخ مراجعة، وسطر "راجع بروتوكول مكان عملك".': 'Every card carries a source line with edition and review date, plus the "check your local protocol" line.',
  'إزاي بنتبني': 'How it is built',
  'المحتوى منفصل عن التطبيق: ملف لكل تخصص، وكل بطاقة سجل واحد بنفس الحقول. التطبيق بيتبني من الملفات.': 'Content is separate from the app: one file per specialty, each card a single record with the same fields. The app is built from those files.',
  'البطاقة المبدئية بتظهر باسمها وعرضها وتشخيصاتها، ومكتوب عليها إنها لسه مش مكتوبة.': 'A stub card shows its name, presentation and diagnoses, and says plainly that it is not written yet.',
  'الصور: مخططات مرسومة داخلياً، وصور بترخيص مفتوح مع ذكر المصدر والترخيص تحت كل صورة.': 'Images: diagrams drawn in-house, and openly licensed images with source and licence under each one.',
  'على الجهاز': 'On your device',
  'النسخة المنشورة بتشتغل أونلاين، والنسخة المستقلة (ملف واحد) بتشتغل بدون إنترنت.': 'The published build runs online; the standalone single-file build runs offline.',
  'المفضلة والتقدّم في المراجعة بيتخزنوا على جهازك، ومش بيتزامنوا بين الأجهزة.': 'Favourites and review progress are stored on your device and do not sync between devices.',
  'اختيار التخصص بيفتح بطاقاته مقسومة على الأقسام الثلاثة. الرقم بيبين المكتوب من إجمالي البطاقات.': 'Choosing a specialty opens its cards split across the three sections. The number shows how many are written out of the total.',
  'كمّل كل الحقول بقيم صحيحة.': 'Fill every field with a valid value.',
  'مش قادر أحسب بالقيم دي. راجع الوحدات.': 'Cannot compute with these values. Check the units.',
  'النتيجة غير محدودة — راجع القيم (مثلاً القسمة على صفر).': 'Result is not finite — check the values (e.g. division by zero).',
  'الطباعة متاحة في النسخة المستقلة أو من متصفحك (اطبع ← حفظ كـ PDF).': 'Printing is available in the standalone build or from your browser (print → save as PDF).',
  '★ في المفضلة': '★ In favourites',
  '☆ أضف للمفضلة': '☆ Add to favourites',
  '✓ راجعتها': '✓ Reviewed',
  '☐ علّم كمراجَعة': '☐ Mark for review',
  '⎙ نسخة للطباعة': '⎙ Print view',
  '⎙ اطبع / احفظ PDF': '⎙ Print / save PDF',
  '← رجوع للبطاقة': '← Back to card',
  'اختبار قصير': 'Short quiz',
  '2. السن والجنس': '2. Age and sex',
  '3. العلامات الحيوية': '3. Vital signs',
  '4. العلامات الموجودة': '4. Findings present',
  '5. أهم التحاليل': '5. Key labs',
  'السن': 'Age',
  'الجنس': 'Sex',
  'ذكر': 'Male',
  'أنثى': 'Female',
  'سنة': 'years',
  'علامات حمراء في اللي دخلته': 'Red flags in what you entered',
  'تطابق متوسط': 'Medium match',
  'تطابق ضعيف': 'Weak match',
  'اكتب العرض والعلامات الحيوية وأهم التحاليل. الأداة بترتب البطاقات القريبة وتقول قوة التطابق بكلمة (قوي/متوسط/ضعيف) — مفيش نسبة احتمال ومفيش تشخيص. التحليل جوه الجهاز، ومفيش خانة للاسم.': 'Enter the presentation, vital signs and key labs. The tool ranks the nearest cards and states the match strength as a word (strong/medium/weak). No probabilities and no diagnosis. The analysis runs on the device and there is no field for a name.',
  'لسه مفيش بيانات. اختار العرض الأساسي، أو علّم علامة واحدة على الأقل، أو اكتب السن والعلامات الحيوية، وبعدها اضغط "اعرض الاحتمالات".': 'No data yet. Pick the main presentation, tap at least one finding, or enter age and vital signs, then press show possibilities.',
  'دخلت أرقام من غير عرض أو علامة. العلامات الحيوية لوحدها مش بتحدد احتمالات — اختار العرض الأساسي من فوق (أو علّم علامة) وبعدها اعرض الاحتمالات. العلامات الحمراء فوق شغالة بالكامل من الأرقام.': 'You entered numbers without a presentation or finding. Vitals alone do not rank protocols. Pick the main presentation above (or tap a finding), then show possibilities. The red flags above work from the numbers alone.',
  'مفيش بطاقات مطابقة للعرض والعلامات اللي اختارتها. جرّب عرض أعم، أو علّم علامة أقل، أو ابحث بالكلمة من فوق.': 'No cards match the presentation and findings you chose. Try a broader presentation, untick a finding, or search by word above.',
  'مفيش علامة حمراء في الأرقام والعلامات اللي دخلتها. ده مش معناه إن الحالة سليمة: العلامات بتتغير بسرعة، وقيّم المريض سريرياً.': 'No red flag in the numbers and findings you entered. That does not mean the patient is safe: values change quickly, so assess the patient clinically.',
  'GCS من 3 (غيبوبة عميقة) إلى 15 (طبيعي). سيب أي خانة فاضية لو مش متاحة.': 'GCS runs from 3 (deep coma) to 15 (normal). Leave any field empty if it is not available.',
  'أدوات التفسير': 'Interpretation tools',
  'تفسير غازات الدم': 'Blood gas interpretation',
  'الاضطراب والتعويض وفجوة الأنيونات والأكسجة': 'Disorder, compensation, anion gap, oxygenation',
  'نوع العينة': 'Sample type',
  'شرياني ABG': 'Arterial ABG',
  'وريدي VBG': 'Venous VBG',
  'الأساسيات': 'Basics',
  'فجوة الأنيونات': 'Anion gap',
  'إضافات مفيدة': 'Useful extras',
  'فسّر': 'Interpret',
  'الحالة الأساسية': 'Primary disorder',
  'التعويض المتوقع': 'Expected compensation',
  'فجوة الأنيونات والدلتا': 'Anion gap and delta ratio',
  'الأكسجة': 'Oxygenation',
  'ما تجيب عنه العينة الوريدية': 'What a venous sample answers',
  'حدود العينة الوريدية': 'Limits of a venous sample',
  'الأرقام ناقصة': 'Missing numbers',
  'اكتب pH وPCO₂ وHCO₃، والأداة تطلع الاضطراب الأساسي والتعويض المتوقع بمعادلته، وفجوة الأنيونات المصححة ونسبة الدلتا، وفي العينة الشريانية نسبة P/F وفرق الأكسجين السنخي-الشرياني.': 'Enter pH, PCO2 and HCO3. The tool gives the primary disorder, the expected compensation with its formula, the albumin-corrected anion gap and delta ratio, and for an arterial sample the P/F ratio and the alveolar-arterial gradient.',
  'المفضلة': 'Favourites',
  'الكروت والحاسبات اللي علّمتها': 'Cards and calculators you starred',
  'الكروت': 'Cards',
  'كل المفضلة': 'All favourites',
  'شيل من المفضلة': 'Remove from favourites',
  'افتح الطوارئ': 'Open emergency',
  'افتح الحاسبات': 'Open calculators',
  'اللي علّمته بنجمة ★ من الكروت والحاسبات. بيتخزن على جهازك، وبيفتح من غير نت.': 'What you starred with ★ across cards and calculators. Stored on your device, opens with no network.',
  'المفضلة فاضية لسه': 'Nothing starred yet',
  'افتح أي كارت حالة أو أي حاسبة، واضغط النجمة ☆ اللي جنب العنوان. أول ما تضغطها بتبقى ★ وتظهر هنا على طول.': 'Open any case card or any calculator and tap the ☆ star next to the title. It turns ★ and shows up here right away.',
  'النجمة في كل كارت وفي كل حاسبة. ضغطة واحدة وخلاص، مفيش تأكيد ولا نافذة تطلعلك.': 'The star is on every card, every calculator and the case tool too. One tap and it is saved, with no confirmation and no dialog.',
  'مفيش كروت في المفضلة لسه — النجمة موجودة في كل كارت حالة.': 'No cards starred yet — the star is on every case card.',
  'مفيش حاسبات في المفضلة لسه — النجمة موجودة في كل حاسبة.': 'No calculators starred yet — the star is on every calculator.',
  'English version not available yet': 'English version not available yet',
  'كل فروع الطب في مكان واحد. اختار من هنا، وكل تاب بيفتح قوايمه.': 'All of medicine in one place. Pick a tab; each one opens its own lists.',
  'نزيف، صدمة، توقف قلب، إصابات': 'Bleeding, shock, cardiac arrest, trauma',
  'أعراض بتشوفها في العيادة': 'Presentations seen in clinic',
  'مرضى الداخلي والمتابعة': 'Admitted patients and follow-up',
  'من العرض والعلامات للقرار': 'From presentation and findings to a decision',
  'معادلة وتفسير ومصدر لكل واحدة': 'Formula, interpretation and source for each',
  'مراجعة متباعدة واختبار قصير': 'Spaced review and a short quiz',
  'المصادر والأدلة': 'Sources and guidelines',
  'الإصدارات اللي البطاقات اتبنت عليها': 'The editions the cards were built on',
  'كل بطاقات القسم': 'All cards in this section',
  'الفئات': 'Categories',
  'ابدأ من هنا': 'Start here',
  'مراجعة البطاقات المستحقة': 'Due card review',
  'بالفواصل المتباعدة': 'Spaced intervals',
  '6 أسئلة من نفس البطاقات': 'Six questions from the same cards',
};

/* count- and date-bearing chrome lines, matched by pattern */
const UI_RX = [
  [/^(\d+) بطاقة$/, '$1 cards'],
  [/^(\d+) بطاقة، منها (\d+) مكتوبة بالكامل\. البطاقات المبدئية بتوضح العرض والتشخيصات المحتملة، والمحتوى الكامل بيتضاف تدريجياً\.$/, '$1 cards, $2 of them written in full. Stub cards show the presentation and possible diagnoses; full content is being added in stages.'],
  [/^(\d+) عرض\. الترتيب على الاسم الإنجليزي، والعربي ظاهر مع كل عرض\.$/, '$1 presentations. Sorted by English name; the Arabic appears with each one.'],
  [/^(\d+) مصطلح\. اضغط على أي مصطلح تشوف البطاقات اللي بتوصله\.$/, '$1 terms. Tap a term to see the cards it leads to.'],
  [/^نسخة (.*) — مبني على (\d+) بطاقة\. راجع عن المرجع والمصادر\.$/, 'Version $1 — built on $2 cards. See About & sources.'],
  [/^(\d+) من (\d+)$/, '$1 of $2'],
  [/^(\d+) من (\d+) — صح (\d+)$/, '$1 of $2 — correct $3'],
  [/^مراجعة (.*)$/, 'Reviewed $1'],
  [/^من (\d+)$/, 'of $1'],
  [/^ابدأ مراجعة \((.*)\)$/, 'Start review ($1)'],
  [/^اختبار قصير \((\d+) أسئلة\)$/, 'Short quiz ($1 questions)'],
  [/^(\d+) بطاقة\.$/, '$1 cards.'],
  [/^عن «(.*)» — اختار بالسهم ثم Enter\.$/, 'For "$1" — pick with the arrow keys, then Enter.'],
  [/^(\d+) بطاقة في الهيكل$/, '$1 cards in the structure'],
  [/^إصدار (.*)$/, 'edition $1']
];

function uiTranslate(src, lang) {
  if (lang !== 'en') return src;
  const raw = String(src);
  const k = raw.trim();
  if (!k) return raw;
  if (Object.prototype.hasOwnProperty.call(UI_EN, k)) return raw.replace(k, UI_EN[k]);
  for (let i = 0; i < UI_RX.length; i++) {
    if (UI_RX[i][0].test(k)) return k.replace(UI_RX[i][0], UI_RX[i][1]);
  }
  return raw;
}

export function startApp() {
  const D = window.__MEDREF__ || { cards: [], specs: [], sections: [], imgs: [] };
  const $ = (s, r) => (r || document).querySelector(s);
  const view = $('#view');
  const CARDS = D.cards;
  const BYID = new Map(CARDS.map((c) => [c.id, c]));
  const SPEC = new Map(D.specs.map((s) => [s.id, s]));
  const SEC = new Map(D.sections.map((s) => [s.id, s]));
  const IMG = new Map((D.imgs || []).map((i) => [i.id, i]));
  const CALC = new Map(CALCS.map((c) => [c.id, c]));

  /* ---------- text helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]))
      .replace(/(\d+(?:[.,]\d+)?)\s*[-–—]\s*(\d+(?:[.,]\d+)?)/g, '<span class="num">$1-$2</span>');
  }
  function attr(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function N(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem('mr.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('mr.' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- abbreviations ---------- */
  const ABBR = {
    sob: 'ضيق نفس shortness breath dyspnoea dyspnea', cp: 'الم صدر chest pain', acs: 'متلازمه تاجيه حاده acute coronary syndrome',
    stemi: 'احتشاء عضله القلب st elevation mi', nstemi: 'احتشاء non st', mi: 'احتشاء عضله القلب myocardial infarction',
    dka: 'حماض كيتوني سكري diabetic ketoacidosis', hhs: 'فرط اسموزي hyperosmolar', aki: 'فشل كلوي حاد acute kidney injury',
    ckd: 'كلى مزمنه chronic kidney disease', cap: 'التهاب رئه مجتمعي community acquired pneumonia', hap: 'التهاب رئه مستشفي hospital acquired',
    copd: 'انسداد رئوي مزمن chronic obstructive', pe: 'جلطه رئه pulmonary embolism', dvt: 'جلطه وريديه عميقه deep vein thrombosis',
    uti: 'التهاب بول urinary tract infection', apn: 'التهاب كليه وحوض pyelonephritis', sah: 'نزيف تحت العنكبوتيه subarachnoid',
    ich: 'نزيف مخي intracerebral haemorrhage', cva: 'سكته دماغيه stroke', tia: 'نقص ترويه عابر transient ischaemic',
    se: 'تشنج مستمر status epilepticus', gcs: 'مقياس الغيبوبه glasgow coma', icp: 'ضغط المخ intracranial pressure',
    af: 'رجفان اذيني atrial fibrillation', svt: 'تسارع فوق بطيني supraventricular', vt: 'تسارع بطيني ventricular tachycardia',
    vf: 'رجفان بطيني ventricular fibrillation', apo: 'وذمه رئويه حاده acute pulmonary oedema', hf: 'هبوط قلب heart failure',
    ugib: 'نزيف هضمي علوي upper gi bleed', lgib: 'نزيف هضمي سفلي lower gi', sbo: 'انسداد امعاء bowel obstruction',
    ibd: 'التهاب امعاء crohn colitis', gerd: 'ارتجاع مريئي reflux', pud: 'قرحه معده peptic ulcer',
    fn: 'نقص عدلات مع حراره febrile neutropenia', dic: 'تجلط منتشر intravascular coagulation', ttp: 'انحلالي مع نقص صفائح thrombotic',
    vte: 'جلطه وريديه thromboembolism', doac: 'مضاد تخثر فموي direct oral anticoagulant', inr: 'نسبه زمن البروثرومبين',
    nstemi2: '', sjs: 'تقشر جلد stevens johnson', ten: 'انحلال بشره toxic epidermal necrolysis',
    nf: 'التهاب لفافي مميت necrotising fasciitis', cdiff: 'كلوستريديوم clostridioides difficile', vap: 'التهاب رئه منفس ventilator',
    clabsi: 'عدوى خط مركزي central line', mrsa: 'مقاومه للميثيسيلين', tb: 'درن tuberculosis', hiv: 'نقص مناعه',
    dka2: '', gbs2: '', gbs: 'متلازمه جيلان باريه guillain barre', mg: 'وخز عضلي myasthenia', ms: 'تصلب متعدد multiple sclerosis',
    pd: 'باركنسون parkinson', ocd: 'وسواس قهري obsessive', ptsd: 'صدمه نفسيه post traumatic', nms: 'متلازمه ذهانيه خبيثه neuroleptic',
    ss: 'متلازمه سيروتونين serotonin', aws: 'سحب كحول alcohol withdrawal', ciwa: 'سحب كحول ciwa',
    ftt: 'قله زياده وزن failure thrive', gdm: 'سكر حمل gestational diabetes', pet: 'ما قبل تسمم حمل preeclampsia',
    pph: 'نزيف بعد الولاده postpartum haemorrhage', prom: 'نزول ماء preterm rupture', pid: 'التهاب حوض pelvic inflammatory',
    aub: 'نزيف رحمي abnormal uterine bleeding', bph: 'تضخم بروستاتا benign prostatic', luts: 'اعراض تبول',
    osa: 'توقف تنفس نوم sleep apnoea', ild: 'تليف رئوي interstitial', ards: 'اصابه رئويه حاده acute respiratory distress',
    niv: 'تنفس غير باضع non invasive', rsi: 'تنبيب سريع rapid sequence', crrt: 'غسيل مستمر continuous renal',
    icu: 'عنايه مركزه intensive care', ed: 'استقبال emergency', er: 'استقبال',
    wbc: 'كريات بيضا', hb: 'هيموجلوبين', plt: 'صفائح platelets', cr: 'كرياتينين creatinine', bun: 'يوريا urea',
    na: 'صوديوم sodium', k: 'بوتاسيوم potassium', ca: 'كالسيوم calcium', mg2: 'ماغنيسيوم magnesium',
    abg: 'غازات دم arterial blood gas', cxr: 'اشعه صدر chest xray', ecg: 'رسم قلب electrocardiogram', ekg: 'رسم قلب',
    lp: 'بزل قطني lumbar puncture', csf: 'سائل نخاعي cerebrospinal', ct: 'مقطعيه computed tomography', mri: 'رنين مغناطيسي',
    us: 'موجات صوتيه ultrasound', bmi: 'كتله الجسم', map: 'متوسط الضغط', spo2: 'تشبع الاكسجين saturation',
    aed: 'مضاد صرع antiepileptic', acei: 'مثبط انزيم المحول', arb: 'حاصر مستقبلات الانجيوتنسين', nsaid: 'مسكن مضاد التهاب',
    ppi: 'مثبط مضخه البروتون', h2: 'حاصر هستامين', tca: 'مضاد اكتئاب ثلاثي', ssri: 'مضاد اكتئاب', snri: 'مضاد اكتئاب',
    im: 'عضلي intramuscular', iv: 'وريدي intravenous', po: 'فموي oral', sc: 'تحت الجلد subcutaneous', pr: 'شرجي',
    rr: 'معدل التنفس', hr: 'النبض', bp: 'الضغط', jvp: 'ضغط وريد رقبه', cbg: 'سكر بالدم', hba1c: 'سكر تراكمي',
    tsh: 'هرمون الغده الدرقيه', t3: 'هرمون درقي', t4: 'هرمون درقي', lft: 'انزيمات كبد', rft: 'وظائف كلى',
    inr2: '', aptt: 'زمن الثرومبوبلاستين', esr: 'سرعه ترسيب', crp: 'بروتين سي التفاعلي', procalcitonin: 'بروكالسيتونين',
    anc: 'عدلات مطلقه', g6pd: 'نقص انزيم', ckd2: '', dka3: ''
  };

  /* ---------- search index ---------- */
  const IDX = CARDS.map((c) => {
    const sp = SPEC.get(c.spec) || {};
    const body = ['first', 'steps', 'red', 'workup', 'tx', 'disp', 'follow', 'emergent', 'monitor', 'complic', 'discharge', 'pit']
      .map((k) => (c[k] || []).join(' ')).join(' ');
    return {
      c,
      title: N((c.title.ar || '') + ' ' + (c.title.en || '')),
      pres: N((c.pres.ar || '') + ' ' + (c.pres.en || '')),
      meta: N([(c.dx || []).join(' '), (c.tags || []).join(' '), sp.ar, sp.en, (c.scope || '')].join(' ')),
      body: N(body)
    };
  });

  function search(q) {
    const toks = N(q).split(' ').filter(Boolean);
    if (!toks.length) return [];
    const out = [];
    for (const it of IDX) {
      let score = 0, ok = true;
      for (const t of toks) {
        const alts = [t].concat((ABBR[t] || '').split(' ').filter(Boolean).map(N));
        let hit = 0;
        for (const a of alts) {
          if (!a) continue;
          if (it.title.includes(a)) hit = Math.max(hit, 6);
          else if (it.pres.includes(a)) hit = Math.max(hit, 5);
          else if (it.meta.includes(a)) hit = Math.max(hit, 4);
          else if (it.body.includes(a)) hit = Math.max(hit, 1);
        }
        if (!hit) { ok = false; break; }
        score += hit;
      }
      if (ok) out.push({ c: it.c, s: score + (it.c.status !== 'stub' ? 2 : 0) });
    }
    out.sort((a, b) => b.s - a.s || a.c.pres.ar.localeCompare(b.c.pres.ar, 'ar'));
    return out.map((x) => x.c);
  }

  /* ---------- state ---------- */
  const S = {
    q: '', sel: 0, results: [], route: { name: 'home', p: {} },
    theme: store.get('theme', 'light'),
    lang: store.get('lang', 'ar'),
    fav: new Set(store.get('fav', [])),
    favc: new Set(store.get('favc', [])),
    recent: store.get('recent', []),
    rev: new Set(store.get('rev', [])),
    srs: store.get('srs', {}),
    quiz: null
  };
  document.documentElement.setAttribute('data-theme', S.theme);

  /* ---------- language switching ---------- */
  const T = (ar) => uiTranslate(ar, S.lang);
  function applyChrome(root) {
    if (!root) return;
    const tw = document.createTreeWalker(root, 4, null);
    const nodes = [];
    while (tw.nextNode()) nodes.push(tw.currentNode);
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const p = n.parentElement;
      if (!p || (p.closest && p.closest('[data-noi18n]'))) continue;
      const tag = (p.tagName || '').toUpperCase();
      if (tag === 'SCRIPT' || tag === 'STYLE') continue;
      if (n.__ar == null) n.__ar = n.nodeValue;
      const want = S.lang === 'en' ? uiTranslate(n.__ar, 'en') : n.__ar;
      if (n.nodeValue !== want) n.nodeValue = want;
    }
    const els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title]') : [];
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      for (const a of ['placeholder', 'aria-label', 'title']) {
        const cur = el.getAttribute(a);
        if (cur == null) continue;
        const store_key = '__ar_' + a;
        if (el[store_key] == null) el[store_key] = cur;
        const want = S.lang === 'en' ? uiTranslate(el[store_key], 'en') : el[store_key];
        if (cur !== want) el.setAttribute(a, want);
      }
    }
  }
  function applyLang() {
    document.documentElement.setAttribute('data-lang', S.lang);
    document.documentElement.setAttribute('dir', S.lang === 'en' ? 'ltr' : 'rtl');
    const lb = document.querySelectorAll('[data-act="lang"]');
    for (let i = 0; i < lb.length; i++) lb[i].textContent = S.lang === 'en' ? 'ع' : 'EN';
    applyChrome(document.body);
  }

  function saveFav() { store.set('fav', [...S.fav]); store.set('favc', [...S.favc]); }
  function touch(id) {
    S.recent = [id].concat(S.recent.filter((x) => x !== id)).slice(0, 24);
    store.set('recent', S.recent);
  }

  /* ---------- routing ---------- */
  function parse(h) {
    const s = String(h || '').replace(/^#\/?/, '');
    const [name, ...rest] = s.split('/');
    if (!name) return { name: 'home', p: {} };
    return { name, p: { id: rest.join('/') } };
  }
  function go(h) {
    S.route = parse(h);
    S.sel = 0;
    render();
    try { if (location.hash !== '#/' + h) location.hash = '#/' + h; } catch (e) {}
  }
  window.addEventListener('hashchange', () => { const r = parse(location.hash); if (r.name !== S.route.name || r.p.id !== S.route.p.id) { S.route = r; render(); } });

  /* ---------- shared fragments ---------- */
  const secBadge = (id) => {
    const s = SEC.get(id) || { ar: id };
    return `<span class="tag sec-${id}">${esc(s.ar)}</span>`;
  };
  const specBadge = (id) => {
    const s = SPEC.get(id) || { ar: id, code: '' };
    return `<span class="tag spec">${esc(s.code)} ${esc(s.ar)}</span>`;
  };
  const stubTag = (c) => c.status === 'stub' ? `<span class="tag stub">مبدئية</span>` : '';
  function row(c, opts) {
    const o = opts || {};
    const sub = o.en === false ? '' : `<div class="row-en">${esc(c.pres.en || '')}</div>`;
    return `<button class="row" data-go="card/${c.id}">
      <span class="row-main"><span class="row-ar" data-noi18n>${md(c.pres.ar)}</span>${sub}
      <span class="row-tags">${o.sec ? secBadge(c.sec) : ''}${o.spec ? specBadge(c.spec) : ''}${stubTag(c)}</span></span>
      <span class="chev">›</span></button>`;
  }
  const empty = (t) => `<p class="empty">${esc(t)}</p>`;

  /* ---------- views ---------- */
  function tile(go, icon, ar, en, hint, n) {
    const cls = 't-' + go.replace(/[^a-z]/g, '');
    return `<button class="tile ${cls}" data-go="${go}">
      <span class="tile-ico">${icon}</span>
      <span class="tile-txt"><span class="tile-ar">${esc(ar)}</span>
      <span class="tile-en">${esc(en)}</span>
      <span class="tile-hint">${esc(hint)}</span></span>
      ${n != null ? `<span class="tile-n">${n}</span>` : ''}
      <span class="chev">›</span></button>`;
  }

  /* ---------- favourites ---------- */
  const favCalc = (id) => S.favc.has(id);
  function starBtn(kind, id, on) {
    const act = kind === 'calc' ? 'favc' : 'fav';
    const lbl = on ? 'في المفضلة' : 'أضف للمفضلة';
    return `<button class="star${on ? ' on' : ''}" data-act="${act}" data-id="${id}" aria-pressed="${on ? 'true' : 'false'}" aria-label="${esc(lbl)}" title="${esc(lbl)}"><span class="star-ico">${on ? '★' : '☆'}</span><span class="star-txt">${esc(lbl)}</span></button>`;
  }
  const favCards = () => [...S.fav].map((id) => BYID.get(id)).filter(Boolean);
  const favCalcs = () => [...S.favc].map((id) => CALC.get(id)).filter(Boolean);
  function favRowCard(c) {
    return `<div class="favrow">
      <button class="fav-main" data-go="card/${c.id}">
        <span class="row-ar" data-noi18n>${md(c.pres.ar)}</span>
        <span class="row-en">${esc(c.pres.en || '')}</span>
        <span class="row-tags">${specBadge(c.spec)}${secBadge(c.sec)}</span>
      </button>
      <button class="fav-rm" data-act="fav-rm" data-kind="card" data-id="${c.id}" aria-label="شيل من المفضلة" title="شيل من المفضلة">✕</button>
    </div>`;
  }
  function favRowCalc(k) {
    const line = String(k.formula || '').replace(/\s+/g, ' ').trim();
    return `<div class="favrow">
      <button class="fav-main" data-go="calc/${k.id}">
        <span class="row-ar">${esc(k.ar)}</span>
        <span class="row-en">${esc(k.en || '')}</span>
        <span class="row-tags"><span class="tag spec">${esc(k.cat)}</span><span class="row-hint" data-noi18n>${esc(line.slice(0, 64))}</span></span>
      </button>
      <button class="fav-rm" data-act="fav-rm" data-kind="calc" data-id="${k.id}" aria-label="شيل من المفضلة" title="شيل من المفضلة">✕</button>
    </div>`;
  }
  function viewFav() {
    const cs = favCards(), ks = favCalcs();
    const total = cs.length + ks.length;
    const head = `<div class="crumb"><button class="link" data-go="">الرئيسية</button> / المفضلة</div>
      <h1 class="page">المفضلة <span class="h-en">${total}</span></h1>
      <p class="lead">اللي علّمته بنجمة ★ من الكروت والحاسبات. بيتخزن على جهازك، وبيفتح من غير نت.</p>`;
    if (!total) {
      return head + `<div class="fav-empty">
        <div class="fe-star">★</div>
        <h2>المفضلة فاضية لسه</h2>
        <p>افتح أي كارت حالة أو أي حاسبة، واضغط النجمة ☆ اللي جنب العنوان. أول ما تضغطها بتبقى ★ وتظهر هنا على طول.</p>
        <p>النجمة في كل كارت وفي كل حاسبة. ضغطة واحدة وخلاص، مفيش تأكيد ولا نافذة تطلعلك.</p>
        <div class="quick">
          <button class="qbtn" data-go="sec/em">افتح الطوارئ</button>
          <button class="qbtn" data-go="calcs">افتح الحاسبات</button>
        </div>
      </div>`;
    }
    return head
      + (cs.length ? `<section class="group"><h2>الكروت <span class="h-en">${cs.length}</span></h2><div class="list">${cs.map(favRowCard).join('')}</div></section>` : '')
      + (ks.length ? `<section class="group"><h2>الحاسبات <span class="h-en">${ks.length}</span></h2><div class="list">${ks.map(favRowCalc).join('')}</div></section>` : '')
      + (!cs.length ? `<p class="lead">مفيش كروت في المفضلة لسه — النجمة موجودة في كل كارت حالة.</p>` : '')
      + (!ks.length ? `<p class="lead">مفيش حاسبات في المفضلة لسه — النجمة موجودة في كل حاسبة.</p>` : '');
  }

  function viewHome() {
    const written = CARDS.filter((c) => c.status !== 'stub').length;
    const hot = HOT.filter(Boolean);
    const rec = S.recent.map((id) => BYID.get(id)).filter(Boolean).slice(0, 6);
    const fav = [...S.fav].map((id) => BYID.get(id)).filter(Boolean).slice(0, 6);
    const secN = (id) => CARDS.filter((c) => c.sec === id).length;
    const q = String(S.q || '').trim();
    const hits = q ? search(q).slice(0, 12) : [];
    const resBox = q
      ? `<div id="homeres"><div class="list">${hits.map((c) => row(c, { sec: true, spec: true })).join('') || empty('مفيش نتايج مطابقة. جرّب كلمة أعم أو اختصار إنجليزي.')}</div></div>`
      : '<div id="homeres"></div>';
    return `<section class="welcome">
      <h1>مرجع الأطباء</h1>
      <p class="lead">كل فروع الطب في مكان واحد. اختار من هنا، وكل تاب بيفتح قوايمه.</p>
      <div class="herosearch"><span class="mag">⌕</span><input id="qhome" type="search" placeholder="ابحث: عرض، تشخيص، اختصار (SOB، ACS، DKA)…" aria-label="بحث" autocomplete="off" enterkeyhint="search" value="${esc(S.q || '')}"></div>
      <div class="kbd">/ أو Ctrl+K للبحث &middot; ↑↓ للتنقل &middot; Enter للفتح</div>
      ${resBox}
      <div class="tiles" id="hometiles"${q ? ' style="display:none"' : ''}>
        ${tile('fav', '★', 'المفضلة', 'Favourites', 'الكروت والحاسبات اللي علّمتها', S.fav.size + S.favc.size)}
        ${tile('sec/em', '✚', 'الطوارئ', 'Emergency', 'نزيف، صدمة، توقف قلب، إصابات', secN('em'))}
        ${tile('sec/cl', '⌁', 'العيادات', 'Clinics', 'أعراض بتشوفها في العيادة', secN('cl'))}
        ${tile('sec/ip', '▤', 'الحالات المحجوزة', 'Inpatient', 'مرضى الداخلي والمتابعة', secN('ip'))}
        ${tile('tool', '◉', 'أداة الحالة', 'Case tool', 'من العرض والعلامات للقرار')}
        ${tile('calcs', '∑', 'الحاسبات والمقاييس', 'Calculators', 'معادلة وتفسير ومصدر لكل واحدة', CALCS.length)}
        ${tile('learn', '◎', 'وضع التعلّم', 'Learn mode', 'مراجعة متباعدة واختبار قصير')}
        ${tile('about', 'ⓘ', 'المصادر والأدلة', 'Sources', 'الإصدارات اللي البطاقات اتبنت عليها')}
      </div>
      <div class="stats">
        <div><b>${CARDS.length}</b><span>بطاقة</span></div>
        <div><b>${written}</b><span>مكتوبة بالكامل</span></div>
        <div><b>${CALCS.length}</b><span>حاسبة ومقياس</span></div>
        <div><b>${D.specs.length}</b><span>تخصص</span></div>
      </div>
      <div class="warn-line">مرجع تعليمي مساعد، مش بديل عن بروتوكول مكان عملك ولا عن حكم الطبيب المسؤول. راجع كل جرعة قبل الاستخدام.</div>
    </section>
    ${hot.length ? `<section class="group"><h2>الأكثر استخداماً على الشفت</h2><div class="list">${hot.map((c) => row(c, { sec: true })).join('')}</div></section>` : ''}
    ${(fav.length || S.favc.size) ? `<section class="group"><h2>المفضلة عندك <span class="h-en">${S.fav.size + S.favc.size}</span></h2><div class="list">${fav.map((c) => row(c, { sec: true })).join('')}${favCalcs().slice(0, 3).map((k) => `<button class="row crow" data-go="calc/${k.id}"><span class="row-main"><span class="row-ar">${esc(k.ar)}</span><span class="row-en">${esc(k.en || '')}</span></span><span class="chev">›</span></button>`).join('')}</div><div class="quick"><button class="qbtn" data-go="fav">كل المفضلة</button></div></section>` : ''}
    ${rec.length ? `<section class="group"><h2>آخر ما فتحت</h2><div class="list">${rec.map((c) => row(c, { sec: true })).join('')}</div></section>` : ''}
    <section class="group"><h2>التخصصات</h2><div class="specgrid">
      ${D.specs.map((s) => `<button class="specchip" data-go="spec/${s.id}">
        <span class="spec-code">${esc(s.code)}</span>
        <span class="spec-ar">${esc(s.ar)}</span>
        <span class="spec-n">${s.full}/${s.n}</span></button>`).join('')}
    </div></section>
    <section class="group"><h2>فهارس سريعة</h2><div class="quick">
      <button class="qbtn" data-go="az">فهرس العروض A-Z</button>
      <button class="qbtn" data-go="dx">فهرس التشخيصات</button>
      <button class="qbtn" data-go="changes">اللي اتغير في الأدلة</button>
      <button class="qbtn" data-go="about">عن المرجع والمصادر</button>
    </div></section>
    <footer class="foot">نسخة ${esc(D.v)} — مبني على ${CARDS.length} بطاقة. راجع <button class="link" data-go="about">عن المرجع والمصادر</button>.</footer>`;
  }

  function filterBar() {
    const cur = S.route;
    const chip = (go, label, on) => `<button class="fchip${on ? ' on' : ''}" data-go="${go}">${label}</button>`;
    const allOn = cur.name === 'specs';
    return `<div class="filterbar">${chip('', T('الرئيسية'), cur.name === 'home')}${chip('sec/em', T('الطوارئ'), cur.p.id === 'em')}${chip('sec/cl', T('العيادات'), cur.p.id === 'cl')}${chip('sec/ip', T('الحالات المحجوزة'), cur.p.id === 'ip')}${chip('specs', T('كل التخصصات'), allOn)}</div>`;
  }
  function viewSection(id) {
    const s = SEC.get(id);
    if (!s) return empty('قسم غير موجود');
    const mine = CARDS.filter((c) => c.sec === id);
    const bySpec = D.specs.map((sp) => ({ sp, n: mine.filter((c) => c.spec === sp.id).length })).filter((x) => x.n);
    const full = mine.filter((c) => c.status !== 'stub').length;
    return filterBar() + `<div class="crumb"><button class="link" data-go="">الرئيسية</button> / ${esc(s.ar)}</div>
      <h1 class="page">${esc(s.ar)} <span class="h-en">${esc(s.en)}</span></h1>
      <p class="lead">${esc(s.hint)} — ${mine.length} بطاقة، منها ${full} مكتوبة بالكامل.</p>
      <section class="group"><h2>التخصصات <span class="h-en">${bySpec.length}</span></h2>
        <div class="specgrid">${bySpec.map((x) => `<button class="specchip" data-go="spec/${x.sp.id}">
          <span class="spec-code">${esc(x.sp.code)}</span><span class="spec-ar">${esc(x.sp.ar)}</span>
          <span class="spec-n">${x.n}</span></button>`).join('')}</div></section>
      <section class="group"><h2>كل بطاقات القسم <span class="h-en">${mine.length}</span></h2>
        <div class="list">${mine.map((c) => row(c, { spec: true })).join('')}</div></section>`;
  }

  function viewSpec(id) {
    const sp = SPEC.get(id);
    if (!sp) return empty('تخصص غير موجود');
    const mine = CARDS.filter((c) => c.spec === id);
    const full = mine.filter((c) => c.status !== 'stub').length;
    return filterBar() + `<div class="crumb"><button class="link" data-go="">الرئيسية</button> / ${esc(sp.ar)}</div>
      <h1 class="page">${esc(sp.ar)} <span class="h-en">${esc(sp.en)}</span></h1>
      <p class="lead">${mine.length} بطاقة، منها ${full} مكتوبة بالكامل. البطاقات المبدئية بتوضح العرض والتشخيصات المحتملة، والمحتوى الكامل بيتضاف تدريجياً.</p>
      ${D.sections.map((s) => {
        const list = mine.filter((c) => c.sec === s.id);
        if (!list.length) return '';
        return `<section class="group"><h2>${esc(s.ar)} <span class="h-en">${esc(s.en)}</span></h2>
          <div class="list">${list.map((c) => row(c, {})).join('')}</div></section>`;
      }).join('')}`;
  }

  const BLOCKS = [
    ['first', 'أول تقييم', 'في الاستقبال، أول 5 دقايق'],
    ['steps', 'الخطوات', 'بالترتيب'],
    ['red', 'أعلام حمراء', 'لا تتأخر'],
    ['workup', 'الفحوصات وتفسيرها', ''],
    ['tx', 'العلاج بالجرعات', 'النص من البروتوكول — مفيش وصفة تلقائية'],
    ['disp', 'القرار', 'دخول / تحويل / عناية'],
    ['emergent', 'امتى يتحول لطوارئ', ''],
    ['monitor', 'المراقبة', ''],
    ['complic', 'المضاعفات', ''],
    ['discharge', 'معايير الخروج', ''],
    ['follow', 'المتابعة', ''],
    ['pit', 'نقاط حرجة وأخطاء شائعة', '']
  ];
  const BLOCK_ICON = {
    first: '◉', steps: '≡', red: '⚑', workup: '⌬', tx: '℞', disp: '⇥',
    emergent: '⚠', monitor: '◔', complic: '⊘', discharge: '⌂', follow: '↻', pit: '✕'
  };

  function viewCard(id) {
    const c = BYID.get(id);
    if (!c) return empty('البطاقة غير موجودة');
    const EN = c.en || null;
    const useEn = S.lang === 'en' && !!EN;
    const bodyCard = useEn ? Object.assign({}, c, EN) : c;
    touch(id);
    const sp = SPEC.get(c.spec) || {};
    const fav = S.fav.has(c.id);
    const rev = S.rev.has(c.id);
    const head = `<div class="crumb"><button class="link" data-go="">الرئيسية</button> / <button class="link" data-go="spec/${c.spec}">${esc(sp.ar)}</button> / ${esc(SEC.get(c.sec) ? SEC.get(c.sec).ar : '')}</div>
      <header class="card-head">
        <div class="chips">${specBadge(c.spec)}${secBadge(c.sec)}${c.status === 'stub' ? '<span class="tag stub">مبدئية</span>' : ''}${rev ? '<span class="tag ok">راجعتها</span>' : ''}</div>
        <h1>${md(c.title.ar || c.pres.ar)}</h1>
        <div class="h-en big">${esc(c.title.en || c.pres.en || '')}</div>
        <div class="pres-line"><span class="lbl">العرض</span> <span data-noi18n>${esc(useEn ? (c.pres.en || c.pres.ar) : c.pres.ar)}${(!useEn && c.pres.en) ? ' — ' + esc(c.pres.en) : ''}</span></div>
        ${bodyCard.scope ? `<p class="scope" data-noi18n>${md(bodyCard.scope)}</p>` : ''}
        ${(S.lang === 'en' && !EN && c.status !== 'stub') ? '<div class="en-note">English version not available yet — showing the Arabic card.</div>' : ''}
        <div class="card-actions">
          ${starBtn('card', c.id, fav)}
          <button class="act${rev ? ' on' : ''}" data-act="rev" data-id="${c.id}">${rev ? '✓ راجعتها' : '☐ علّم كمراجَعة'}</button>
          <button class="act" data-go="print/${c.id}">⎙ نسخة للطباعة</button>
        </div>
      </header>`;

    if (c.status === 'stub') {
      const sibs = CARDS.filter((x) => x.spec === c.spec && x.status !== 'stub' && x.sec === c.sec).slice(0, 6);
      return head + `<div class="stub-note">
        <h2>البطاقة دي لسه مبدئية</h2>
        <p>العرض والتشخيصات المحتملة متسجلين، لكن الخطوات والجرعات والفحوصات لسه مش مكتوبة. البطاقة بتظهر في البحث والفهارس عشان متبقاش ناقصة من الهيكل، ومش المفروض تُستخدم كمرجع سريري قبل ما تتكتب وتراجع.</p>
        <p>التخصص: <b>${esc(sp.ar)}</b> — القسم: <b>${esc((SEC.get(c.sec) || {}).ar || '')}</b></p>
      </div>
      ${(c.dx || []).length ? `<section class="blk"><h3>${BLOCK_ICON.disp} تشخيصات محتملة</h3><div class="chips">${c.dx.map((d) => `<button class="tag dx" data-go="dx/${encodeURIComponent(d)}">${esc(d)}</button>`).join('')}</div></section>` : ''}
      ${sibs.length ? `<section class="blk"><h3>${BLOCK_ICON.follow} بطاقات مكتوبة في نفس التخصص</h3><div class="list">${sibs.map((x) => row(x, { sec: true })).join('')}</div></section>` : ''}`;
    }

    const body = BLOCKS.map(([k, label, hint]) => {
      const items = bodyCard[k];
      if (!items || !items.length) return '';
      const tag = k === 'steps' ? 'ol' : 'ul';
      const cls = k === 'red' ? ' blk-red' : (k === 'tx' ? ' blk-tx' : (k === 'pit' ? ' blk-pit' : ''));
      return `<section class="blk${cls}">
        <h3><span class="bi">${BLOCK_ICON[k]}</span> ${label}${hint ? `<span class="bh">${hint}</span>` : ''}</h3>
        <${tag} data-noi18n>${items.map((t) => `<li>${md(t)}</li>`).join('')}</${tag}></section>`;
    }).join('');

    const figs = (c.img || []).map((iid) => IMG.get(iid)).filter(Boolean).map((im) => `
      <figure class="fig"><img src="${im.src}" alt="${esc(im.cap)}" loading="lazy">
      <figcaption>${esc(im.cap)}${im.lic ? ` — <span class="lic">${esc(im.lic)}</span>` : ''}${im.url ? ` — <a class="link" href="${im.url}" target="_blank" rel="noopener">المصدر</a>` : ''}</figcaption></figure>`).join('');

    const calcs = (c.calc || []).map((id) => CALC.get(id)).filter(Boolean);
    const rels = (c.rel || []).map((id) => BYID.get(id)).filter(Boolean);

    return head + body + `
      ${figs ? `<section class="blk"><h3><span class="bi">▣</span> صور ومخططات</h3><div class="figs">${figs}</div></section>` : ''}
      ${calcs.length ? `<section class="blk"><h3><span class="bi">∑</span> حاسبات مرتبطة</h3><div class="quick">${calcs.map((x) => `<button class="qbtn" data-go="calc/${x.id}">${esc(x.ar)}</button>`).join('')}</div></section>` : ''}
      ${(c.dx || []).length ? `<section class="blk"><h3><span class="bi">⊞</span> تشخيصات محتملة</h3><div class="chips">${c.dx.map((d) => `<button class="tag dx" data-go="dx/${encodeURIComponent(d)}">${esc(d)}</button>`).join('')}</div></section>` : ''}
      ${rels.length ? `<section class="blk"><h3><span class="bi">↔</span> بطاقات مرتبطة</h3><div class="list">${rels.map((x) => row(x, { sec: true })).join('')}</div></section>` : ''}
      <section class="src">
        <div><b>المصدر:</b> ${esc(c.src && c.src.name || 'غير محدد')}${c.src && c.src.ver ? ` — إصدار ${esc(c.src.ver)}` : ''}</div>
        <div><b>آخر مراجعة للمحتوى:</b> ${esc(c.rev || '—')}${c.seed ? ' (من نسخة الطوارئ والعناية السابقة)' : ''}</div>
        <div class="src-note">راجع البطاقة دي على بروتوكول مكان عملك وعلى أحدث إصدار من الدليل قبل الاستخدام. لو الدليل بيتغير في نقطة أو جرعة، القيمة الأساسية هنا هي المرجع المذكور، والاختلاف بيتكتب في البطاقة.</div>
      </section>`;
  }

  function viewPrint(id) {
    const c = BYID.get(id);
    if (!c) return empty('البطاقة غير موجودة');
    const sp = SPEC.get(c.spec) || {};
    const body = BLOCKS.map(([k, label]) => {
      const items = c[k];
      if (!items || !items.length) return '';
      return `<h2>${label}</h2><${k === 'steps' ? 'ol' : 'ul'} data-noi18n>${items.map((t) => `<li>${md(t)}</li>`).join('')}</${k === 'steps' ? 'ol' : 'ul'}>`;
    }).join('');
    return `<div class="printbar"><button class="act" data-go="card/${c.id}">← رجوع للبطاقة</button>
      <button class="act" data-act="print">⎙ اطبع / احفظ PDF</button>
      <span class="hint">في المتصفح: اطبع ← اختر "حفظ كـ PDF".</span></div>
      <article class="sheet">
        <h1>${esc(c.title.ar || c.pres.ar)}</h1>
        <div class="sheet-en">${esc(c.title.en || '')}</div>
        <div class="sheet-meta">${esc(sp.ar)} — ${esc((SEC.get(c.sec) || {}).ar || '')} — العرض: ${esc(c.pres.ar)}</div>
        ${c.scope ? `<p class="scope">${md(c.scope)}</p>` : ''}
        ${body}
        <div class="sheet-src"><b>المصدر:</b> ${esc((c.src && c.src.name) || '—')} ${esc((c.src && c.src.ver) || '')} — آخر مراجعة ${esc(c.rev || '—')} — نسخة ${esc(D.v)}<br>راجع بروتوكول مكان عملك. مرجع تعليمي مساعد وليس بديلاً عن الحكم السريري.</div>
      </article>`;
  }

  function viewSearch() {
    const res = S.results;
    if (!S.q.trim()) return `<h1 class="page">ابحث</h1><p class="lead">اكتب اسم عرض أو تشخيص أو اختصار (SOB، ACS، DKA) بالعربي أو الإنجليزي.</p>`;
    return `<h1 class="page">نتائج البحث <span class="h-en">${res.length}</span></h1>
      <p class="lead">عن «${esc(S.q)}» — اختار بالسهم ثم Enter.</p>
      <div class="list">${res.length ? res.map((c, i) => `<div class="selwrap${i === S.sel ? ' sel' : ''}">${row(c, { sec: true, spec: true })}</div>`).join('') : empty('مفيش نتائج. جرّب كلمة أعم أو اختصار إنجليزي.')}</div>`;
  }

  function viewAZ() {
    const letters = {};
    for (const c of CARDS) {
      const en = (c.pres.en || '#').trim();
      const L = /^[A-Za-z]/.test(en) ? en[0].toUpperCase() : '#';
      (letters[L] = letters[L] || []).push(c);
    }
    const keys = Object.keys(letters).sort((a, b) => (a === '#' ? 1 : b === '#' ? -1 : a.localeCompare(b)));
    return `<h1 class="page">فهرس العروض <span class="h-en">A-Z</span></h1>
      <p class="lead">${CARDS.length} عرض. الترتيب على الاسم الإنجليزي، والعربي ظاهر مع كل عرض.</p>
      <div class="aznav">${keys.map((k) => `<button class="azl" data-act="azjump" data-id="${k}">${k}</button>`).join('')}</div>
      ${keys.map((k) => `<section class="group" id="az-${k}"><h2>${k}</h2><div class="list">${letters[k].sort((a, b) => (a.pres.en || '').localeCompare(b.pres.en || '')).map((c) => row(c, { sec: true })).join('')}</div></section>`).join('')}`;
  }

  function viewDx() {
    const map = new Map();
    for (const c of CARDS) for (const d of (c.dx || [])) map.set(d, (map.get(d) || 0) + 1);
    const list = [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    return `<h1 class="page">فهرس التشخيصات</h1><p class="lead">${list.length} مصطلح. اضغط على أي مصطلح تشوف البطاقات اللي بتوصله.</p>
      <div class="chips big">${list.map(([d, n]) => `<button class="tag dx" data-go="dx/${encodeURIComponent(d)}">${esc(d)} <b>${n}</b></button>`).join('')}</div>`;
  }

  function viewDxTerm(term) {
    const t = decodeURIComponent(term || '');
    const mine = CARDS.filter((c) => (c.dx || []).some((d) => d.toLowerCase() === t.toLowerCase()));
    return `<div class="crumb"><button class="link" data-go="dx">فهرس التشخيصات</button> / ${esc(t)}</div>
      <h1 class="page">${esc(t)} <span class="h-en">${mine.length}</span></h1>
      <div class="list">${mine.map((c) => row(c, { sec: true, spec: true })).join('')}</div>`;
  }

  /* ---------- case tool ---------- */
  const COMPLAINTS = [
    ['cp', 'ألم صدر', ['الم صدر', 'chest pain', 'صدر']],
    ['dysp', 'ضيق نفس', ['ضيق نفس', 'dyspnoea', 'dyspnea', 'shortness']],
    ['head', 'صداع', ['صداع', 'headache']],
    ['abd', 'ألم بطن', ['الم بطن', 'abdominal pain', 'بطن']],
    ['loc', 'فقدان وعي', ['فقدان وعي', 'syncope', 'coma', 'غيبوبه']],
    ['fever', 'حمى', ['حمي', 'حراره', 'fever', 'sepsis']],
    ['bleed', 'نزيف', ['نزيف', 'bleed', 'haemorrhage']],
    ['dizz', 'دوخة/دوار', ['دوخه', 'دوار', 'vertigo', 'dizziness']],
    ['seiz', 'تشنج', ['تشنج', 'seizure', 'convulsion']],
    ['weak', 'ضعف أو خدر', ['ضعف', 'خدر', 'weakness', 'numbness', 'stroke']],
    ['palp', 'خفقان', ['خفقان', 'palpitation', 'tachycardia']],
    ['cough', 'كحة', ['كحه', 'cough']],
    ['vomit', 'قيء', ['قيء', 'vomiting', 'nausea']],
    ['diarr', 'إسهال', ['اسهال', 'diarrhoea', 'diarrhea']],
    ['urine', 'اضطراب بول', ['بول', 'urine', 'urinary']],
    ['back', 'ألم ظهر', ['الم ظهر', 'back pain']],
    ['trauma', 'إصابة/حادث', ['اصابه', 'trauma', 'injury', 'كسر']],
    ['poison', 'تسمم', ['تسمم', 'poison', 'overdose', 'جرعه زياده']],
    ['preg', 'حمل', ['حمل', 'pregnan', 'postpartum']],
    ['conf', 'تشوش/هياج', ['تشوش', 'هياج', 'delirium', 'agitation', 'confusion']],
    ['rash', 'طفح/حكة', ['طفح', 'هرش', 'rash', 'urticaria', 'itch']],
    ['sore', 'ألم زور', ['زور', 'throat', 'tonsil']],
    ['eye', 'احمرار/ألم عين', ['عين', 'eye', 'vision']],
    ['wound', 'جرح/خراج', ['جرح', 'خراج', 'wound', 'abscess']],
    ['swell', 'تورم', ['تورم', 'oedema', 'edema', 'swelling']]
  ];
  const FINDINGS = [
    ['tearing', 'ألم نازل للظهر', ['نازل للظهر', 'tearing', 'dissection']],
    ['pleuritic', 'ألم جنبي', ['جنبي', 'pleuritic']],
    ['legswell', 'تورم ساق واحدة', ['تورم ساق', 'unilateral leg', 'dvt']],
    ['focal', 'عجز عصبي بؤري', ['عجز بؤري', 'focal', 'hemiparesis', 'شلل نصفي']],
    ['nuchal', 'تصلب رقبة', ['تصلب رقبه', 'nuchal', 'meningism']],
    ['petech', 'نمشات/طفح نمشي', ['نمشات', 'petech', 'purpura', 'meningococcal']],
    ['hemate', 'قيء دم', ['قيء دم', 'hematemesis', 'haematemesis']],
    ['melena', 'براز أسود', ['براز اسود', 'melena']],
    ['hemopt', 'دم مع الكحة', ['نفث دم', 'haemoptysis', 'hemoptysis']],
    ['periton', 'ألم بطن منتشر مع دفاع', ['دفاع عضلي', 'rigid', 'peritonitis', 'منتشر']],
    ['wheeze', 'صفير بالصدر', ['صفير', 'wheeze', 'asthma']],
    ['crackles', 'خراخر بالصدر', ['خراخر', 'crackles', 'crepitations']],
    ['cold', 'أطراف باردة/تعرق', ['اطراف بارده', 'cold', 'clammy', 'mottled']],
    ['jvd', 'انتفاخ وريد الرقبة', ['وريد رقبه', 'jvd', 'jvp']],
    ['olig', 'قلة بول', ['قله بول', 'oliguria', 'anuria']],
    ['hypot', 'هبوط ضغط', ['هبوط ضغط', 'hypotension', 'shock', 'صدمه']],
    ['tachyp', 'تنفس سريع', ['تنفس سريع', 'tachypnoea', 'tachypnea']],
    ['hypox', 'نقص أكسجة', ['نقص اكسجه', 'hypoxia', 'spo2', 'hypoxaemia']],
    ['fever-high', 'حرارة عالية', ['حراره عاليه', 'fever', 'hyperthermia']],
    ['rigors', 'رجفة مع حرارة', ['رجفه', 'rigors', 'chills']],
    ['confusion', 'تشوش ذهني', ['تشوش', 'confusion', 'delirium']],
    ['hypogly', 'هبوط سكر', ['هبوط سكر', 'hypoglycaemia', 'hypoglycemia']],
    ['ketotic', 'تنفس عميق مع سكر مرتفع', ['تنفس عميق', 'kussmaul', 'ketone', 'dka']],
    ['preg-test', 'احتمال حمل', ['حمل', 'pregnan', 'ectopic']],
    ['anticoag', 'على مضاد تخثر', ['مضاد تخثر', 'anticoagul', 'warfarin', 'doac']],
    ['immunosupp', 'نقص مناعة/كيماوي', ['نقص مناعه', 'neutropen', 'chemo', 'immunosuppress']],
    ['trauma-mech', 'آلية إصابة خطيرة', ['اليه اصابه', 'حادث', 'trauma', 'mechanism']],
    ['burn', 'حرق', ['حرق', 'burn']],
    ['olig-anuria', 'انقطاع بول', ['انقطاع بول', 'anuria']],
    ['neck-stiff', 'ألم رقبة بعد حادث', ['الم رقبه', 'cervical', 'cspine']],
    ['unresponsive', 'غير مستجيب / مش بيرد', ['غير مستجيب', 'unresponsive', 'لا يستجيب', 'not responding', 'توقف القلب', 'cardiac arrest']],
    ['nopulse', 'بلا نبض مركزي', ['بلا نبض', 'no pulse', 'pulseless', 'نبض غائب']]
  ];
  S.tool = S.tool || { comp: '', finds: new Set(), ran: false };

  function toolScore(c, compProbe, probes) {
    const text = N([c.pres.ar, c.pres.en, c.title.ar, c.title.en, (c.dx || []).join(' '), (c.tags || []).join(' '),
      (c.first || []).join(' '), (c.steps || []).join(' '), (c.red || []).join(' '), (c.workup || []).join(' '),
      (c.tx || []).join(' '), (c.disp || []).join(' '), (c.scope || '')].join(' '));
    let compHit = 0;
    if (compProbe) {
      const terms = compProbe.terms || [];
      for (const t of terms) if (text.includes(N(t))) { compHit = 1; break; }
    }
    const matched = [];
    for (const p of probes) {
      const terms = p.terms || [];
      if (terms.some((t) => text.includes(N(t)))) matched.push(p.label);
    }
    const score = compHit * 2 + matched.length * 2 + (c.status !== 'stub' ? 1 : 0);
    return { c, score, matched, compHit };
  }

  /* Arrest and post-arrest protocols only exist for a patient who is not
     talking to you: unresponsive, no central pulse, or GCS 8 or less. */
  const TOOL_GATE = new Set(['arrest', 'rosc', 'cr-post-arrest-care', 'post-arrest-ttm']);
  /* Procedure, support and ethics cards are references, never a differential. */
  const TOOL_NORANK = new Set(['treatment-limits', 'brain-death', 'lines-transport', 'icu-procedures', 'pocus-icu',
    'vte-prophylaxis', 'icu-nutrition', 'ett-trach-care', 'ecmo', 'niv-hfnc', 'sedation-withdrawal']);
  const TOOL_DERIVED_VAL = { hypot: 'sbp', hypox: 'spo2', tachyp: 'rr', 'fever-high': 'temp', confusion: 'gcs', olig: 'cr' };

  function toolArrestTriggered(t) {
    if (t.finds.has('unresponsive') || t.finds.has('nopulse')) return true;
    const g = tNum(t.vals.gcs);
    return g > 0 && g <= 8;
  }

  /* ---------- case tool ---------- */
  const TOOL_NUM = [
    ['hr', 'النبض HR', '/min'], ['sbp', 'ضغط انقباضي SBP', 'mmHg'], ['dbp', 'ضغط انبساطي DBP', 'mmHg'],
    ['rr', 'التنفس RR', '/min'], ['spo2', 'تشبع O₂ SpO₂', '%'], ['temp', 'الحرارة °C', '°C'], ['gcs', 'GCS', '3-15'],
    ['glu', 'سكر الدم', 'mg/dL'], ['lac', 'لاكتات', 'mmol/L'], ['k', 'بوتاسيوم K', 'mmol/L'], ['na', 'صوديوم Na', 'mmol/L'],
    ['cr', 'كرياتينين', 'mg/dL'], ['hb', 'هيموجلوبين Hb', 'g/dL'], ['wbc', 'WBC', '×10³'], ['plt', 'صفائح', '×10³'],
    ['trop', 'تروبونين', 'ng/mL'], ['ph', 'pH', ''], ['pao2', 'PaO₂', 'mmHg'], ['paco2', 'PaCO₂', 'mmHg'],
    ['hco3', 'HCO₃', 'mmol/L'], ['inr', 'INR', ''], ['bili', 'بيليروبين', 'mg/dL'], ['lip', 'ليباز', 'U/L']
  ];
  const TOOL_VIT = ['hr', 'sbp', 'dbp', 'rr', 'spo2', 'temp', 'gcs'];
  const TOOL_LAB = ['glu', 'lac', 'k', 'na', 'cr', 'hb', 'wbc', 'plt', 'trop', 'ph', 'pao2', 'paco2', 'hco3', 'inr', 'bili', 'lip'];
  const TOOL_SEX = [['m', 'ذكر'], ['f', 'أنثى']];

  function toolState() {
    if (!S.tool) S.tool = { comp: '', finds: new Set(), sex: '', vals: {}, ran: false };
    if (!S.tool.finds) S.tool.finds = new Set();
    if (!S.tool.vals) S.tool.vals = {};
    return S.tool;
  }
  const tNum = (v) => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(x) ? x : NaN; };

  /* Vitals that behave like findings, so an entered number can rank a protocol
     the same way a tapped chip does. */
  const TOOL_DERIVED = [
    ['hypot', (n) => n('sbp') < 90],
    ['hypox', (n) => n('spo2') < 92],
    ['tachyp', (n) => n('rr') >= 22],
    ['fever-high', (n) => n('temp') >= 38.3],
    ['confusion', (n) => n('gcs') > 0 && n('gcs') <= 13],
    ['unresponsive', (n) => n('gcs') > 0 && n('gcs') <= 8],
    ['olig', (n) => n('cr') >= 2.5]
  ];

  const TOOL_RED = [
    [(n) => n('sbp') < 90, 'ضغط انقباضي أقل من 90 — صدمة. سوائل وريدية، ونورأدرينالين لو الضغط مش بيرتفع، وحدد السبب.', 'Systolic under 90 — shock. IV fluids, noradrenaline if the pressure does not respond, and find the cause.'],
    [(n) => n('spo2') < 90, 'تشبع أقل من 90% — نقص أكسجة. أكسجين عالي التركيز، وقيّم الحاجة للتنفس الصناعي.', 'Saturation under 90% — hypoxia. High-flow oxygen and assess the need for ventilatory support.'],
    [(n) => n('rr') >= 30 || (n('rr') > 0 && n('rr') <= 8), 'معدل تنفس خطر (30 أو أكثر، أو 8 أو أقل) — فشل تنفسي وشيك أو إرهاق عضلي.', 'Dangerous respiratory rate (30 or more, or 8 or less) — impending respiratory failure or muscle fatigue.'],
    [(n) => n('gcs') > 0 && n('gcs') <= 8, 'GCS 8 أو أقل — مجرى هواء غير محمي. فكّر في التنبيب.', 'GCS 8 or less — unprotected airway. Consider intubation.'],
    [(n) => n('k') >= 6.5, 'بوتاسيوم 6.5 أو أكثر — خطر اضطراب نظم قاتل. كالسيوم وريدياً فوراً ثم إنسولين/جلوكوز.', 'Potassium 6.5 or more — risk of a fatal arrhythmia. IV calcium now, then insulin with glucose.'],
    [(n) => n('na') > 0 && n('na') <= 120, 'صوديوم 120 أو أقل — خطر تشنج وتورم دماغي. محلول ملحي مفرط التركيز ببطء.', 'Sodium 120 or less — risk of seizures and cerebral oedema. Hypertonic saline, slowly.'],
    [(n) => n('glu') > 0 && n('glu') < 54, 'سكر الدم أقل من 54 — نقص سكر. دكستروز وريدياً ثم أعد القياس.', 'Glucose under 54 — hypoglycaemia. IV dextrose, then recheck.'],
    [(n) => n('lac') >= 4, 'لاكتات 4 أو أكثر — نقص إرواء شديد. تعامل معها كصدمة لحد ما يثبت العكس.', 'Lactate 4 or more — severe hypoperfusion. Treat as shock until proven otherwise.'],
    [(n) => n('hb') > 0 && n('hb') <= 7, 'هيموجلوبين 7 أو أقل — أنيميا شديدة. قيّم النزيف والحاجة لنقل الدم.', 'Haemoglobin 7 or less — severe anaemia. Assess bleeding and the need for transfusion.'],
    [(n) => n('ph') > 0 && n('ph') < 7.2, 'pH أقل من 7.2 — حماض شديد. ابحث عن السبب (DKA، صدمة، تسمم).', 'pH under 7.2 — severe acidosis. Find the cause (DKA, shock, poisoning).'],
    [(n) => n('temp') >= 40, 'حرارة 40 أو أكثر — ضربة حرارة أو إنتان شديد. تبريد فوري وزراعة وسيولة.', 'Temperature 40 or more — heat stroke or severe sepsis. Cool now, take cultures, give fluids.'],
    [(n) => n('hr') > 150 || (n('hr') > 0 && n('hr') < 40), 'نبض أكثر من 150 أو أقل من 40 — اضطراب نظم خطر. رسم قلب فوراً وقيّم الاستقرار.', 'Heart rate over 150 or under 40 — dangerous rhythm. ECG now and assess stability.'],
    [(n, f) => n('inr') >= 3 && (f.has('hemate') || f.has('melena') || f.has('petech')), 'نزيف نشط مع INR مرتفع — راجع مضادات التخثر وفكّر في عكسها.', 'Active bleeding with a raised INR — review anticoagulation and consider reversal.'],
    [(n, f) => f.has('periton'), 'بطن خشبي أو منتشر مع دفاع — جراحة فوراً، ولا طعام ولا شراب.', 'Rigid or generalised abdomen with guarding — surgery now, and nothing by mouth.'],
    [(n, f) => f.has('nuchal') && n('temp') >= 38.5, 'تصلب رقبة مع حمى — التهاب سحايا محتمل. مضاد حيوي فوراً بعد الزرع.', 'Neck stiffness with fever — possible meningitis. Antibiotics now, after cultures.'],
    [(n, f) => f.has('focal') && f.has('anticoag'), 'عجز عصبي بؤري عند مريض على مضاد تخثر — صورة دماغية عاجلة، وسجّل وقت البداية.', 'Focal deficit on anticoagulation — urgent brain imaging, and record the onset time.'],
    [(n) => n('sbp') >= 220 || n('dbp') >= 120, 'ضغط مرتفع جداً (220/120 أو أكثر) — قيّم إصابة العضو النهائي واخفض تدريجياً.', 'Very high blood pressure (220/120 or more) — assess end-organ damage and lower it gradually.'],
    [(n) => n('temp') >= 38.3 && n('hr') > 120 && n('rr') > 22, 'حرارة مع تسرع قلب وتنفس — إنتان محتمل. زرع ومضاد حيوي خلال ساعة.', 'Fever with tachycardia and tachypnoea — probable sepsis. Cultures and antibiotics within the hour.'],
    [(n) => n('plt') > 0 && n('plt') < 20, 'صفائح أقل من 20 — خطر نزف تلقائي. راجع أمراض الدم قبل أي إجراء.', 'Platelets under 20 — risk of spontaneous bleeding. Discuss with haematology before any procedure.'],
    [(n, f, v) => tNum(v.age) >= 65 && n('gcs') > 0 && n('gcs') < 15, 'كبير سن مع تغير في الوعي — فكّر في الهذيان وابحث عن سبب عضوي (عدوى، أدوية، جفاف).', 'Older patient with altered consciousness — think delirium and look for a physical cause (infection, drugs, dehydration).']
  ];

  function toolRedFlags(t) {
    const n = (k) => tNum(t.vals[k]);
    const out = [];
    for (const r of TOOL_RED) {
      let hit = false;
      try { hit = !!r[0](n, t.finds, t.vals); } catch (e) { hit = false; }
      if (hit) out.push(S.lang === 'en' ? r[2] : r[1]);
    }
    return out;
  }

  function toolDerived(t) {
    const n = (k) => tNum(t.vals[k]);
    const out = [];
    for (const d of TOOL_DERIVED) {
      let hit = false;
      try { hit = !!d[1](n); } catch (e) { hit = false; }
      if (hit && !t.finds.has(d[0])) out.push(d[0]);
    }
    return out;
  }

  function toolChipRow(list, onSet, act) {
    return `<div class="chips big">${list.map(([k, ar]) => `<button class="tag ${onSet.has(k) ? 'on' : ''}" data-act="${act}" data-id="${k}">${esc(ar)}</button>`).join('')}</div>`;
  }

  function toolField(k, label, unit, val) {
    return `<label class="tfield"><span>${esc(label)}${unit ? ` <em>${esc(unit)}</em>` : ''}</span>
      <input type="number" inputmode="decimal" step="any" data-tool="${attr(k)}" value="${attr(val == null ? '' : val)}" placeholder="${attr(unit || '')}"></label>`;
  }

  function viewTool() {
    const t = toolState();
    const comp = COMPLAINTS.find((x) => x[0] === t.comp);
    const finds = FINDINGS.filter((f) => t.finds.has(f[0]));
    const derived = toolDerived(t);
    const entered = TOOL_NUM.filter((x) => String(t.vals[x[0]] || '').trim() !== '');
    const red = toolRedFlags(t);
    let out = '';

    if (t.ran) {
      const derivedFinds = FINDINGS.filter((f) => derived.indexOf(f[0]) > -1);
      const arrestNow = toolArrestTriggered(t);
      const probes = [];
      for (const f of finds) probes.push({ label: f[1], terms: f[2] });
      for (const f of derivedFinds) {
        const vk = TOOL_DERIVED_VAL[f[0]];
        const vv = vk ? t.vals[vk] : '';
        probes.push({ label: f[1] + (vv ? ' (' + vk.toUpperCase() + ' ' + vv + ')' : ''), terms: f[2] });
      }
      const compProbe = comp ? { label: comp[1], terms: comp[2] } : null;
      let scored = [];
      if (compProbe || probes.length) {
        scored = CARDS
          .filter((c) => !TOOL_NORANK.has(c.id) && (!TOOL_GATE.has(c.id) || arrestNow))
          .map((c) => toolScore(c, compProbe, probes))
          .filter((x) => x.compHit || x.matched.length);
        for (const x of scored) if (x.c.id === 'arrest') x.score += 4;
        scored.sort((a, b) => b.score - a.score);
      }
      const top = scored.slice(0, 12);

      const parts = [];
      if (comp) parts.push('العرض: ' + comp[1]);
      if (t.vals.age) parts.push('السن: ' + t.vals.age);
      if (t.sex) parts.push('الجنس: ' + (t.sex === 'f' ? 'أنثى' : 'ذكر'));
      if (finds.length) parts.push('علامات مختارة: ' + finds.map((f) => f[1]).join('، '));
      if (derivedFinds.length) parts.push('علامات من الأرقام: ' + derivedFinds.map((f) => f[1]).join('، '));
      if (entered.length) parts.push('قيم مدخلة: ' + entered.map((x) => x[0].toUpperCase() + ' ' + t.vals[x[0]]).join(' · '));
      if (!arrestNow && (comp || probes.length)) parts.push('بروتوكولات توقف القلب مستبعدة: مفيش فقدان وعي ولا غياب نبض ولا GCS 8 أو أقل');

      const banner = red.length
        ? `<div class="tool-alert"><h3>علامات حمراء في اللي دخلته</h3><ul>${red.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>`
        : ((entered.length || finds.length)
          ? `<div class="tool-ok">مفيش علامة حمراء في الأرقام والعلامات اللي دخلتها. ده مش معناه إن الحالة سليمة: العلامات بتتغير بسرعة، وقيّم المريض سريرياً.</div>`
          : '');
      const summary = parts.length
        ? `<div class="tool-sum">${parts.map((x) => `<span>${esc(x)}</span>`).join('')}</div>`
        : '';

      let body;
      if (!comp && !finds.length && !entered.length) {
        body = `<p class="empty">لسه مفيش بيانات. اختار العرض الأساسي، أو علّم علامة واحدة على الأقل، أو اكتب السن والعلامات الحيوية، وبعدها اضغط "اعرض الاحتمالات".</p>`;
      } else if (!comp && !allFinds.length) {
        body = `<p class="empty">دخلت أرقام من غير عرض أو علامة. العلامات الحيوية لوحدها مش بتحدد احتمالات — اختار العرض الأساسي من فوق (أو علّم علامة) وبعدها اعرض الاحتمالات. العلامات الحمراء فوق شغالة بالكامل من الأرقام.</p>`;
      } else if (!top.length) {
        body = `<p class="empty">مفيش بطاقات مطابقة للعرض والعلامات اللي اختارتها. جرّب عرض أعم، أو علّم علامة أقل، أو ابحث بالكلمة من فوق.</p>`;
      } else {
        body = `<section class="group"><h2>الاحتمالات المرشحة <span class="h-en">${top.length}</span></h2>
          <p class="lead">الترتيب على أساس تطابق العرض والعلامات مع نص البطاقة. القوة وصفية (قوي/متوسط/ضعيف) ومش نسبة احتمال.</p>
          <div class="list">${top.map((x) => {
            const cls = x.score >= 6 ? 'strong' : (x.score >= 4 ? 'mid' : 'weak');
            const strength = x.score >= 6 ? 'تطابق قوي' : (x.score >= 4 ? 'تطابق متوسط' : 'تطابق ضعيف');
            return `<button class="row tool-row" data-go="card/${x.c.id}">
              <span class="row-main"><span class="row-ar">${md(x.c.pres.ar)} <span class="strength st-${cls}">${strength}</span></span>
              <span class="row-en">${esc(x.c.title.en || '')}</span>
              <span class="row-tags">${specBadge(x.c.spec)}${secBadge(x.c.sec)}${stubTag(x.c)}</span>
              ${(() => {
                const why = [];
                if (x.compHit && comp) why.push('العرض: ' + comp[1]);
                for (const m of x.matched) why.push(m);
                if (TOOL_GATE.has(x.c.id)) why.push('توقف قلب / غير مستجيب');
                return why.length ? `<span class="matched">ليه ظهر: ${esc(why.join(' · '))}</span>` : '';
              })()}</span>
              <span class="chev">›</span></button>`;
          }).join('')}</div></section>`;
      }
      out = `<div id="tool-res">${banner}${summary}${body}</div>`;
    }

    return `<div class="crumb"><button class="link" data-go="">الرئيسية</button> / أداة الحالة</div>
      <h1 class="page">أداة الحالة <span class="h-en">Case tool</span></h1>
      <p class="lead">اكتب العرض والعلامات الحيوية وأهم التحاليل. الأداة بترتب البطاقات القريبة وتقول قوة التطابق بكلمة (قوي/متوسط/ضعيف) — مفيش نسبة احتمال ومفيش تشخيص. التحليل جوه الجهاز، ومفيش خانة للاسم.</p>
      <div class="tool-sec"><h2>1. العرض الأساسي</h2>
        ${toolChipRow(COMPLAINTS.map(([k, ar]) => [k, ar]), new Set(t.comp ? [t.comp] : []), 'tool-comp')}
      </div>
      <div class="tool-sec"><h2>2. السن والجنس</h2>
        <div class="tool-grid two">
          <label class="tfield"><span>السن <em>سنة</em></span><input type="number" inputmode="numeric" step="1" data-tool="age" value="${attr(t.vals.age || '')}" placeholder="سنة"></label>
          <div class="tfield"><span>الجنس</span><div class="chips">${TOOL_SEX.map(([k, ar]) => `<button class="tag ${t.sex === k ? 'on' : ''}" data-act="tool-sex" data-id="${k}">${esc(ar)}</button>`).join('')}</div></div>
        </div>
      </div>
      <div class="tool-sec"><h2>3. العلامات الحيوية</h2>
        <div class="tool-grid">${TOOL_VIT.map((k) => { const d = TOOL_NUM.find((x) => x[0] === k); return toolField(k, d[1], d[2], t.vals[k]); }).join('')}</div>
        <div class="kbd">GCS من 3 (غيبوبة عميقة) إلى 15 (طبيعي). سيب أي خانة فاضية لو مش متاحة.</div>
      </div>
      <div class="tool-sec"><h2>4. العلامات الموجودة</h2>
        ${toolChipRow(FINDINGS.map(([k, ar]) => [k, ar]), t.finds, 'tool-find')}
      </div>
      <div class="tool-sec"><h2>5. أهم التحاليل</h2>
        <div class="tool-grid">${TOOL_LAB.map((k) => { const d = TOOL_NUM.find((x) => x[0] === k); return toolField(k, d[1], d[2], t.vals[k]); }).join('')}</div>
      </div>
      <div class="tool-sec tool-actions">
        <button class="act primary" data-act="tool-run">اعرض الاحتمالات</button>
        <button class="act" data-act="tool-reset">امسح</button>
      </div>
      ${out}`;
  }

  /* ---------- blood gas interpreter ---------- */
  const ABG_NUM = [
    ['ph', 'pH', ''], ['pco2', 'PCO₂', 'mmHg'], ['hco3', 'HCO₃', 'mmol/L'],
    ['na', 'صوديوم Na', 'mmol/L'], ['cl', 'كلوريد Cl', 'mmol/L'], ['alb', 'ألبومين', 'g/dL'],
    ['lac', 'لاكتات', 'mmol/L'], ['glu', 'سكر الدم', 'mg/dL'], ['age', 'العمر', 'سنة'],
    ['pao2', 'PaO₂ (شرياني)', 'mmHg'], ['fio2', 'FiO₂', '%']
  ];
  function abgState() {
    if (!S.abg) S.abg = { sample: 'a', vals: {}, ran: false };
    if (!S.abg.vals) S.abg.vals = {};
    return S.abg;
  }
  function abgField(k, label, unit, val, show) {
    if (show === false) return '';
    return `<label class="tfield"><span>${esc(label)}${unit ? ` <em>${esc(unit)}</em>` : ''}</span>
      <input type="number" inputmode="decimal" step="any" data-abg="${attr(k)}" value="${attr(val == null ? '' : val)}" placeholder="${attr(unit || '')}"></label>`;
  }

  function abgCompute(t) {
    const n = (k) => tNum(t.vals[k]);
    const venous = t.sample === 'v';
    const ph = n('ph'), pco2 = n('pco2'), hco3 = n('hco3');
    const R = venous
      ? { phLo: 7.31, phHi: 7.41, co2Lo: 41, co2Hi: 51, hcoLo: 22, hcoHi: 29 }
      : { phLo: 7.35, phHi: 7.45, co2Lo: 35, co2Hi: 45, hcoLo: 22, hcoHi: 26 };
    const out = { ok: false, rows: [], comp: [], gap: [], oxy: [], notes: [] };
    if (!isFinite(ph) || !isFinite(pco2) || !isFinite(hco3)) return out;
    out.ok = true;

    const acidemic = ph < R.phLo, alkalemic = ph > R.phHi;
    const co2Hi = pco2 > R.co2Hi, co2Lo = pco2 < R.co2Lo;
    const hcoHi = hco3 > R.hcoHi, hcoLo = hco3 < R.hcoLo;

    let respAcid = co2Hi, respAlk = co2Lo, metAcid = hcoLo, metAlk = hcoHi;
    let kind = 'none';
    if (acidemic) kind = (metAcid && respAcid) ? 'mixed-acid' : (metAcid ? 'met-acid' : (respAcid ? 'resp-acid' : 'acid-other'));
    else if (alkalemic) kind = (metAlk && respAlk) ? 'mixed-alk' : (metAlk ? 'met-alk' : (respAlk ? 'resp-alk' : 'alk-other'));
    else if (co2Hi && hcoHi) kind = 'comp-met-alk';
    else if (co2Lo && hcoLo) kind = 'comp-met-acid';
    else if (co2Hi) kind = 'comp-resp-acid';
    else if (co2Lo) kind = 'comp-resp-alk';
    else if (hcoLo) kind = 'comp-met-acid';
    else if (hcoHi) kind = 'comp-met-alk';
    out.kind = kind;
    const parts = [];
    if (acidemic) {
      if (respAcid) parts.push('حماض تنفسي');
      if (metAcid) parts.push('حماض أيضي');
      if (!parts.length) parts.push('حماض — التصنيف غير واضح من الأرقام، راجع العينة');
    } else if (alkalemic) {
      if (respAlk) parts.push('قلاء تنفسي');
      if (metAlk) parts.push('قلاء أيضي');
      if (!parts.length) parts.push('قلاء — التصنيف غير واضح من الأرقام، راجع العينة');
    } else {
      if (respAcid && metAlk) parts.push('تعويض كامل بين حماض تنفسي وقلاء أيضي');
      else if (respAlk && metAcid) parts.push('تعويض كامل بين قلاء تنفسي وحماض أيضي');
      else if (co2Hi) parts.push('PCO₂ مرتفع مع pH طبيعي — حماض تنفسي معوّض');
      else if (co2Lo) parts.push('PCO₂ منخفض مع pH طبيعي — قلاء تنفسي معوّض');
      else if (hcoLo) parts.push('HCO₃ منخفض مع pH طبيعي — حماض أيضي معوّض');
      else if (hcoHi) parts.push('HCO₃ مرتفع مع pH طبيعي — قلاء أيضي معوّض');
      else parts.push('pH طبيعي مع PCO₂ وHCO₃ طبيعيين');
    }
    const primary = parts.join(' + ');
    out.rows.push(['الحالة الأساسية', primary + (parts.length > 1 ? ' (اضطرابان معاً)' : '')]);
    out.rows.push(['pH', ph.toFixed(2) + (acidemic ? ' — حماضية' : (alkalemic ? ' — قلوية' : ' — في المدى'))]);
    out.rows.push(['PCO₂ / HCO₃', pco2.toFixed(0) + ' mmHg / ' + hco3.toFixed(0) + ' mmol/L']);

    /* compensation */
    const f1 = (x) => (Math.round(x * 10) / 10).toString();
    if (kind === 'mixed-acid' || kind === 'mixed-alk') {
      out.comp.push('اضطرابان أساسيان معاً: لا يمكن تقييم التعويض بمعادلة واحدة هنا. عالج السببين وقيّم الاستجابة بالتكرار.');
    } else if (kind === 'met-acid' || kind === 'comp-met-acid') {
      const exp = 1.5 * hco3 + 8, lo = exp - 2, hi = exp + 2;
      const fits = pco2 >= lo && pco2 <= hi;
      out.comp.push(`حماض أيضي: PCO₂ المتوقع = 1.5 × HCO₃ + 8 ± 2 = ${f1(lo)}-${f1(hi)} mmHg (معادلة Winter). المقاس ${pco2.toFixed(0)}: ${fits ? 'تعويض تنفسي مناسب' : (pco2 < lo ? 'تعويض زائد — قلاء تنفسي مصاحب محتمل' : 'تعويض غير كافٍ — حماض تنفسي مصاحب محتمل')}.`);
    } else if (kind === 'met-alk' || kind === 'comp-met-alk') {
      const exp = 0.7 * (hco3 - 24) + 40, lo = exp - 5, hi = exp + 5;
      const fits = pco2 >= lo && pco2 <= hi;
      out.comp.push(`قلاء أيضي: PCO₂ المتوقع = 0.7 × (HCO₃ − 24) + 40 ± 5 = ${f1(lo)}-${f1(hi)} mmHg. المقاس ${pco2.toFixed(0)}: ${fits ? 'تعويض مناسب' : 'تعويض غير مناسب — اضطراب تنفسي مصاحب محتمل'}.`);
    } else if (kind === 'resp-acid' || kind === 'comp-resp-acid') {
      const a = 24 + 0.1 * (pco2 - 40), c = 24 + 0.35 * (pco2 - 40);
      out.comp.push(`حماض تنفسي: HCO₃ المتوقع حاد = ${f1(a)} (24 + 0.1 × ΔPCO₂)، ومزمن = ${f1(c)} (24 + 0.35 × ΔPCO₂). المقاس ${hco3.toFixed(0)}: ${Math.abs(hco3 - a) <= 2 ? 'يقع في المدى الحاد' : (Math.abs(hco3 - c) <= 3 ? 'يقع في المدى المزمن' : 'أعلى أو أقل من المدى المتوقع — اضطراب أيضي مصاحب محتمل')}.`);
    } else if (kind === 'resp-alk' || kind === 'comp-resp-alk') {
      const a = 24 - 0.2 * (40 - pco2), c = 24 - 0.4 * (40 - pco2);
      out.comp.push(`قلاء تنفسي: HCO₃ المتوقع حاد = ${f1(a)} (24 − 0.2 × ΔPCO₂)، ومزمن = ${f1(c)} (24 − 0.4 × ΔPCO₂). المقاس ${hco3.toFixed(0)}: ${Math.abs(hco3 - a) <= 2 ? 'يقع في المدى الحاد' : (Math.abs(hco3 - c) <= 3 ? 'يقع في المدى المزمن' : 'خارج المدى المتوقع — اضطراب أيضي مصاحب محتمل')}.`);
    } else {
      out.comp.push('لا يوجد اضطراب واضح يستدعي حساب تعويض.');
    }

    /* anion gap and delta */
    const na = n('na'), cl = n('cl'), alb = n('alb');
    if (isFinite(na) && isFinite(cl)) {
      const ag = na - (cl + hco3);
      out.gap.push(`فجوة الأنيونات = Na − (Cl + HCO₃) = ${ag.toFixed(0)} mmol/L (المدى 8-12).`);
      let agc = ag;
      if (isFinite(alb)) {
        agc = ag + 2.5 * (4.0 - alb);
        out.gap.push(`المصححة للألبومين = ${ag.toFixed(0)} + 2.5 × (4.0 − ${alb}) = ${agc.toFixed(0)} mmol/L.`);
      }
      if (agc > 12) {
        out.gap.push('الفجوة مرتفعة: حماض أيضي مرتفع الفجوة (حماض لاكتيك، كيتوني، كلوي، أو تسمم).');
        if (hco3 < 24) {
          const dr = (agc - 12) / (24 - hco3);
          out.gap.push(`نسبة الدلتا = (${agc.toFixed(0)} − 12) ÷ (24 − ${hco3.toFixed(0)}) = ${dr.toFixed(2)}.`);
          if (dr < 0.4) out.gap.push('أقل من 0.4: حماض أيضي عادي الفجوة مصاحب — اضطراب مختلط.');
          else if (dr < 0.8) out.gap.push('0.4-0.8: مختلط بين مرتفع الفجوة وعادي الفجوة.');
          else if (dr <= 2) out.gap.push('0.8-2: حماض أيضي مرتفع الفجوة وحده.');
          else out.gap.push('أكثر من 2: قلاء أيضي مصاحب (أو حماض تنفسي مزمن) مع الحماض المرتفع الفجوة.');
        } else {
          out.rows[0][1] = 'حماض أيضي مرتفع الفجوة مخفي مع قلاء أيضي مصاحب (اضطرابان معاً، وpH الطبيعي لا ينفيهما)';
          out.comp.length = 0;
          out.comp.push('الاضطرابان معاً: لا تُقيَّم هذه الحالة بمعادلة تعويض واحدة. اقرأ الفجوة ونسبة الدلتا أسفل، وقيّم الاستجابة بالتكرار بعد العلاج.');
          out.gap.push('HCO₃ طبيعي أو مرتفع مع فجوة مرتفعة: نسبة الدلتا لا تُحسب (المقام صفر أو سالب). وجود الفجوة المرتفعة مع HCO₃ غير منخفض يعني حماضاً مرتفع الفجوة مع قلاء أيضي مصاحب في الوقت نفسه.');
        }
      } else if (agc <= 12 && hco3 < 22) {
        out.gap.push('الفجوة طبيعية مع انخفاض HCO₃: حماض أيضي عادي الفجوة (فقد بيكربونات أو حماض أنبوبي أو إسهال).');
      }
    } else {
      out.gap.push('أضف الصوديوم والكلوريد لحساب الفجوة ونسبة الدلتا.');
    }

    /* oxygenation */
    if (!venous) {
      const pao2 = n('pao2'), fio2 = n('fio2'), age = n('age');
      if (isFinite(pao2) && isFinite(fio2) && fio2 > 0) {
        const pf = pao2 / (fio2 / 100);
        const aa = (fio2 / 100) * (760 - 47) - pco2 / 0.8 - pao2;
        out.oxy.push(`PaO₂/FiO₂ = ${pao2.toFixed(0)} ÷ ${(fio2 / 100).toFixed(2)} = ${pf.toFixed(0)} mmHg.`);
        out.oxy.push(pf > 400 ? 'أكثر من 400: أكسجة سليمة.' : (pf > 300 ? '300-400: نقص خفيف.' : (pf > 200 ? '200-300: نقص متوسط (ARDS متوسط حسب برلين).' : '200 أو أقل: نقص شديد (ARDS شديد حسب برلين).')));
        out.oxy.push(`فرق الأكسجين السنخي-الشرياني = ${aa.toFixed(0)} mmHg.`);
        if (isFinite(age)) out.oxy.push(`المتوقع حسب العمر = العمر ÷ 4 + 4 = ${(age / 4 + 4).toFixed(0)} mmHg: ${aa > (age / 4 + 4) + 5 ? 'الفرق أوسع من المتوقع — خلل في تبادل الغازات.' : 'الفرق قريب من المتوقع.'}`);
        else out.oxy.push('أضف العمر لمقارنة الفرق بالقيمة المتوقعة (العمر ÷ 4 + 4).');
      } else {
        out.oxy.push('أضف PaO₂ وFiO₂ لحساب نسبة P/F وفرق الأكسجين السنخي-الشرياني.');
      }
    } else {
      out.oxy.push('العينة وريدية: لا تُحسب منها نسبة P/F ولا فرق الأكسجين السنخي-الشرياني ولا تشبع الأكسجين الشرياني. PvO₂ يعكس استخلاص الأنسجة للأكسجين، وليس أكسجة الدم الشرياني.');
    }

    /* venous caveats */
    if (venous) {
      out.notes.push('غازات الدم الوريدية تجيب عن الحالة الحمضية-القلوية واللاكتات: pH وHCO₃ الوريديان يقاربان الشرياني، وPvCO₂ أعلى من الشرياني بنحو 6 mmHg (3-10).');
      out.notes.push('PvCO₂ طبيعي ينفي فرط ثاني أكسيد الكربون الشرياني تقريباً، لكن PvCO₂ المرتفع وحده لا يثبت فرط تهوية نقصي — يحتاج عينة شريانية.');
      out.notes.push('لا تجيب عن الأكسجة: لا PaO₂ ولا P/F ولا A-a، ولا يمكن الاعتماد عليها في قرارات الأكسجين أو تشخيص ARDS. لو السؤال أكسجة، العينة شريانية.');
      out.notes.push('HCO₃ الوريدي محسوب غالباً من pH وPvCO₂ وليس مقاساً، وقد يختلف في الحالات الحادة.');
    }
    return out;
  }

  function viewABG() {
    const t = abgState();
    const venous = t.sample === 'v';
    const r = t.ran ? abgCompute(t) : null;
    const num = (k) => { const d = ABG_NUM.find((x) => x[0] === k); return abgField(k, d[1], d[2], t.vals[k]); };
    let out = '';
    if (t.ran && r) {
      if (!r.ok) {
        out = `<div class="tool-alert"><h3>الأرقام ناقصة</h3><ul><li>الأداة تحتاج pH وPCO₂ وHCO₃ على الأقل. أضفها وبعدها اضغط فسّر.</li></ul></div>`;
      } else {
        out = `<div id="abg-res">
          <section class="blk"><h3><span class="bi">◉</span> الحالة الأساسية</h3>
            <ul>${r.rows.map((x) => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul></section>
          <section class="blk"><h3><span class="bi">≡</span> التعويض المتوقع</h3>
            <ul>${r.comp.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
          <section class="blk"><h3><span class="bi">∑</span> فجوة الأنيونات والدلتا</h3>
            <ul>${r.gap.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
          <section class="blk"><h3><span class="bi">◔</span> ${venous ? 'ما تجيب عنه العينة الوريدية' : 'الأكسجة'}</h3>
            <ul>${r.oxy.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
          ${r.notes.length ? `<section class="blk"><h3><span class="bi">!</span> حدود العينة الوريدية</h3><ul>${r.notes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
        </div>`;
      }
    }
    return `<div class="crumb"><button class="link" data-go="calcs">الحاسبات</button> / تفسير غازات الدم</div>
      <div class="page-head"><h1 class="page">تفسير غازات الدم <span class="h-en">ABG / VBG</span></h1>${starBtn('calc', 'abg', favCalc('abg'))}</div>
      <p class="lead">اكتب pH وPCO₂ وHCO₃، والأداة تطلع الاضطراب الأساسي والتعويض المتوقع بمعادلته، وفجوة الأنيونات المصححة ونسبة الدلتا، وفي العينة الشريانية نسبة P/F وفرق الأكسجين السنخي-الشرياني.</p>
      <div class="tool-sec"><h2>نوع العينة</h2>
        <div class="chips big">
          <button class="tag ${venous ? '' : 'on'}" data-act="abg-sample" data-id="a">شرياني ABG</button>
          <button class="tag ${venous ? 'on' : ''}" data-act="abg-sample" data-id="v">وريدي VBG</button>
        </div>
        <div class="kbd">${venous ? 'المدى الوريدي: pH 7.31-7.41، PvCO₂ 41-51، HCO₃ 22-29.' : 'المدى الشرياني: pH 7.35-7.45، PaCO₂ 35-45، HCO₃ 22-26.'}</div>
      </div>
      <div class="tool-sec"><h2>الأساسيات</h2><div class="tool-grid">${num('ph')}${num('pco2')}${num('hco3')}</div></div>
      <div class="tool-sec"><h2>فجوة الأنيونات</h2><div class="tool-grid">${num('na')}${num('cl')}${num('alb')}</div></div>
      <div class="tool-sec"><h2>إضافات مفيدة</h2><div class="tool-grid">${num('lac')}${num('glu')}${num('age')}${venous ? '' : num('pao2') + num('fio2')}</div></div>
      <div class="tool-sec tool-actions">
        <button class="act primary" data-act="abg-run">فسّر</button>
        <button class="act" data-act="abg-reset">امسح</button>
      </div>
      ${out}
      <section class="src"><div><b>المعادلات والمدى — المصادر:</b></div>
      <ul class="src-list">
        <li>التعويض في الحماض الأيضي (Winter): Albert MS, Dell RB, Winters RW — Ann Intern Med 1967;66:312.</li>
        <li>التعويض في القلاء الأيضي والاضطرابات التنفسية (قواعد بوسطن): ملخّصة في Habib T وآخرين — S Afr Fam Pract 2025;67(1):6058.</li>
        <li>نسبة الدلتا: Narins RG, Emmett M — Medicine 1980;59:161.</li>
        <li>تصحيح فجوة الأنيونات بالألبومين: Figge J وآخرون — Crit Care Med 1998;26:1807.</li>
        <li>نسبة P/F وتعريف برلين لـ ARDS: ARDS Definition Task Force — JAMA 2012;307:2526.</li>
        <li>فرق الأكسجين السنخي-الشرياني المتوقع = العمر ÷ 4 + 4: Raine JM, Bishop JM — J Appl Physiol 1963;18:284.</li>
        <li>المدى الشرياني (pH 7.35-7.45، PaCO₂ 35-45، HCO₃ 22-26): المدى المرجعي القياسي لغازات الدم الشرياني.</li>
        <li>المدى الوريدي وPvCO₂ أعلى من الشرياني بنحو 6 mmHg (3-10): Kelly AM — Emerg Med Australas 2010;22:493؛ Walkey AJ وآخرون — J Intensive Care Med 2010.</li>
      </ul>
      <div class="src-note">الأداة تفسّر أرقاماً ولا تشخّص. العينة الوريدية لا تجيب عن الأكسجة. راجع بروتوكول مكانك قبل أي قرار علاجي. آخر مراجعة 2026-12-11.</div></section>`;
  }

  /* ---------- calculators ---------- */
  function viewCalcs() {
    const cats = [...new Set(CALCS.map((c) => c.cat))];
    const nOf = (cat) => CALCS.filter((c) => c.cat === cat).length;
    return `<div class="crumb"><button class="link" data-go="">الرئيسية</button> / الحاسبات والمقاييس</div>
      <h1 class="page">الحاسبات والمقاييس <span class="h-en">${CALCS.length}</span></h1>
      <p class="lead">كل حاسبة فيها المعادلة والتفسير والمصدر. النتيجة للاسترشاد، والقرار سريري.</p>
      <section class="group"><h2>أدوات التفسير</h2>
        <div class="tiles">
          <button class="tile t-learn" data-go="abg"><span class="tile-ico">⌁</span>
            <span class="tile-txt"><span class="tile-ar">تفسير غازات الدم</span>
            <span class="tile-en">ABG / VBG interpreter</span>
            <span class="tile-hint">الاضطراب والتعويض وفجوة الأنيونات والأكسجة</span></span>
            <span class="chev">›</span></button>
        </div>
      </section>
      <section class="group"><h2>الفئات <span class="h-en">${cats.length}</span></h2>
        <div class="quick">${cats.map((cat, i) => `<button class="qbtn" data-act="catjump" data-id="${i}">${esc(cat)} <b>${nOf(cat)}</b></button>`).join('')}</div></section>
      ${cats.map((cat, i) => {
        const items = CALCS.filter((c) => c.cat === cat);
        return `<section class="group" id="cat-${i}"><h2>${esc(cat)} <span class="h-en">${items.length}</span></h2><div class="list">
        ${items.map((c) => `<button class="row crow" data-go="calc/${c.id}">
          <span class="row-main"><span class="row-ar">${esc(c.ar)}</span>
          <span class="row-en">${esc(c.en || '')}</span></span><span class="chev">›</span></button>`).join('')}
      </div></section>`;
      }).join('')}`;
  }

  function viewCalc(id) {
    const k = CALC.get(id);
    if (!k) return empty('الحاسبة غير موجودة');
    if (k.tool === 'abg') return viewABG();
    const inputs = k.inputs.map((inp) => {
      if (inp.t === 'n') return `<label class="field"><span>${esc(inp.ar)}${inp.unit ? ` <em>${esc(inp.unit)}</em>` : ''}</span><input type="number" step="any" inputmode="decimal" data-k="${inp.k}" placeholder="0"></label>`;
      if (inp.t === 'd') return `<label class="field"><span>${esc(inp.ar)}</span><input type="date" data-k="${inp.k}"></label>`;
      return `<label class="field"><span>${esc(inp.ar)}</span><select data-k="${inp.k}">${inp.opts.map((o) => `<option value="${esc(String(o[1]))}">${esc(o[0])}</option>`).join('')}</select></label>`;
    }).join('');
    return `<div class="crumb"><button class="link" data-go="calcs">الحاسبات</button> / ${esc(k.cat)}</div>
      <div class="page-head"><h1 class="page">${esc(k.ar)} <span class="h-en">${esc(k.en)}</span></h1>${starBtn('calc', k.id, favCalc(k.id))}</div>
      <div class="calc-grid">${inputs}</div>
      <button class="act primary" data-act="calc-run" data-id="${k.id}">احسب</button>
      <div id="calc-out" class="calc-out"></div>
      <section class="blk"><h3><span class="bi">ƒ</span> المعادلة</h3><p class="mono" data-noi18n>${esc(k.formula)}</p></section>
      ${k.bands ? `<section class="blk"><h3><span class="bi">▤</span> التفسير</h3><ul data-noi18n>${k.bands.map((b, i) => `<li>${i === 0 ? 'أقل من' : 'من'} ${esc(String(b[0]))}${i === k.bands.length - 1 ? ' أو أكثر' : ''}: ${esc(b[1])}</li>`).join('')}</ul></section>` : ''}
      ${k.note ? `<section class="blk"><h3><span class="bi">!</span> ملاحظة</h3><p>${md(k.note)}</p></section>` : ''}
      <section class="src"><div><b>المصدر:</b> ${esc(k.src)}</div>
      <div class="src-note">الحاسبة أداة حساب فقط. راجع القيم والوحدات قبل الاعتماد عليها، والأولوية لحكم الطبيب المسؤول.</div></section>`;
  }

  /* ---------- learner mode ---------- */
  const IVL = [0, 1, 3, 7, 16, 35];
  const fullCards = () => CARDS.filter((c) => c.status !== 'stub');
  function dueQueue() {
    const now = Date.now();
    const due = fullCards().filter((c) => { const r = S.srs[c.id]; return !r || r.due <= now; });
    due.sort((a, b) => (((S.srs[a.id] || {}).box) || 0) - (((S.srs[b.id] || {}).box) || 0));
    return due.slice(0, 30).map((c) => c.id);
  }
  function rateCard(id, ok) {
    const r = S.srs[id] || { box: 0, due: 0 };
    r.box = ok ? Math.min(5, (r.box || 0) + 1) : Math.max(0, (r.box || 0) - 1);
    r.due = Date.now() + IVL[r.box] * 86400000;
    r.last = Date.now();
    S.srs[id] = r;
    store.set('srs', S.srs);
  }
  function srsStats() {
    const ids = Object.keys(S.srs);
    const boxes = [0, 0, 0, 0, 0, 0];
    ids.forEach((k) => { const b = S.srs[k].box || 0; boxes[b]++; });
    const dueNow = fullCards().filter((c) => { const r = S.srs[c.id]; return r && r.due <= Date.now(); }).length;
    return { started: ids.length, boxes, dueNow };
  }

  function viewLearn() {
    const st = srsStats();
    return `<div class="crumb"><button class="link" data-go="">الرئيسية</button> / وضع التعلّم</div>
      <h1 class="page">وضع التعلّم <span class="h-en">Learn mode</span></h1>
      <p class="lead">نفس البطاقات اللي بتستخدمها في الشغل، بتراجعها بفواصل متباعدة واختبار قصير. التقدّم بيتخزن على جهازك بس.</p>
      <section class="group"><h2>ابدأ من هنا</h2>
        <div class="tiles">
          <button class="tile t-learn" data-act="study-start"><span class="tile-ico">◎</span>
            <span class="tile-txt"><span class="tile-ar">مراجعة البطاقات المستحقة</span>
            <span class="tile-en">Due review</span><span class="tile-hint">بالفواصل المتباعدة</span></span>
            <span class="tile-n">${st.dueNow || 0}</span><span class="chev">›</span></button>
          <button class="tile t-learn" data-act="quiz-start"><span class="tile-ico">?</span>
            <span class="tile-txt"><span class="tile-ar">اختبار قصير</span>
            <span class="tile-en">Short quiz</span><span class="tile-hint">6 أسئلة من نفس البطاقات</span></span>
            <span class="chev">›</span></button>
        </div>
      </section>
      <div class="stats">
        <div><b>${st.dueNow}</b><span>مستحقة للمراجعة</span></div>
        <div><b>${st.started}</b><span>بطاقة بدأت مراجعتها</span></div>
        <div><b>${st.boxes[3] + st.boxes[4] + st.boxes[5]}</b><span>في مراحل متقدمة</span></div>
      </div>
      <section class="group"><h2>إزاي بيشتغل</h2>
        <ul class="plain">
          <li>كل بطاقة بتتراجع على فترات: يوم، 3 أيام، أسبوع، 16 يوم، 35 يوم. لو قلت "صعبة" بترجع أقرب.</li>
          <li>الاختبار بيتولد من نفس البطاقات: أعلام حمراء، وعرض يوصلك للبطاقة الصح.</li>
          <li>مفيش بيانات مرضى ولا حساب على السيرفر. التقدّم محلي على المتصفح.</li>
        </ul>
      </section>`;
  }

  function viewStudy() {
    const s = S.study;
    if (!s || !s.queue.length) return `<h1 class="page">مراجعة</h1><p class="lead">مفيش بطاقات مستحقة دلوقتي. ارجع بعدين أو ابدأ اختبار.</p>
      <button class="act primary" data-go="learn">رجوع</button>`;
    const c = BYID.get(s.queue[s.i]);
    if (!c) { S.study = null; return viewLearn(); }
    const sp = SPEC.get(c.spec) || {};
    const back = s.show ? `<div class="study-back">
        <h3>${esc(c.title.ar)} <span class="h-en">${esc(c.title.en || '')}</span></h3>
        ${(c.first || []).length ? `<h4>أول تقييم</h4><ul>${c.first.slice(0, 3).map((t) => `<li>${md(t)}</li>`).join('')}</ul>` : ''}
        ${(c.steps || []).length ? `<h4>الخطوات</h4><ol>${c.steps.slice(0, 4).map((t) => `<li>${md(t)}</li>`).join('')}</ol>` : ''}
        ${(c.red || []).length ? `<h4>أعلام حمراء</h4><ul>${c.red.slice(0, 3).map((t) => `<li>${md(t)}</li>`).join('')}</ul>` : ''}
        ${(c.tx || []).length ? `<h4>العلاج</h4><ul>${c.tx.slice(0, 3).map((t) => `<li>${md(t)}</li>`).join('')}</ul>` : ''}
        <button class="link" data-go="card/${c.id}">افتح البطاقة كاملة</button>
      </div>
      <div class="quick"><button class="act primary" data-act="study-rate" data-id="1">أعرفها</button>
      <button class="act" data-act="study-rate" data-id="0">صعبة</button></div>`
      : `<button class="act primary" data-act="study-reveal">أظهر الإجابة</button>`;
    return `<div class="crumb"><button class="link" data-go="learn">التعلّم</button> / مراجعة</div>
      <div class="study-prog">${s.i + 1} من ${s.queue.length}</div>
      <div class="study-card">
        <div class="chips">${specBadge(c.spec)}${secBadge(c.sec)}</div>
        <h2>${esc(c.pres.ar)}</h2>
        <div class="h-en">${esc(c.pres.en || '')}</div>
        <p class="lead">${esc(sp.ar)} — ${esc((SEC.get(c.sec) || {}).ar || '')}</p>
        ${back}
      </div>`;
  }

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function makeQuiz(n) {
    const pool = shuffle(fullCards().slice());
    const qs = [];
    for (const c of pool) {
      if (qs.length >= n) break;
      const red = c.red || [];
      if (red.length && Math.random() < 0.5) {
        const correct = red[Math.floor(Math.random() * red.length)];
        const others = shuffle(pool.filter((x) => x.id !== c.id && (x.red || []).length)).slice(0, 3)
          .map((x) => x.red[Math.floor(Math.random() * x.red.length)]);
        if (others.length < 3) continue;
        const opts = shuffle([correct].concat(others));
        qs.push({ q: `أي من دول من الأعلام الحمراء في «${c.title.ar || c.pres.ar}»؟`, opts, ans: opts.indexOf(correct), note: `البطاقة: ${c.title.ar}`, cardId: c.id });
      } else {
        const others = shuffle(pool.filter((x) => x.id !== c.id && x.pres.ar !== c.pres.ar)).slice(0, 3);
        if (others.length < 3) continue;
        const opts = shuffle([c].concat(others)).map((x) => `${x.pres.ar} — ${x.title.en || x.pres.en || ''}`);
        const correct = opts.findIndex((o) => o.startsWith(c.pres.ar));
        qs.push({ q: `المريض جاي بـ«${c.pres.ar}» (${c.pres.en || ''}). أنهي بطاقة أنسب؟`, opts, ans: correct, note: `التخصص: ${(SPEC.get(c.spec) || {}).ar}`, cardId: c.id });
      }
    }
    return { qs, i: 0, score: 0, picked: null };
  }
  function viewQuiz() {
    const q = S.quiz;
    if (!q || !q.qs.length) return `<h1 class="page">اختبار</h1><p class="lead">مفيش أسئلة كفاية دلوقتي (محتاج بطاقات مكتوبة).</p><button class="act primary" data-go="learn">رجوع</button>`;
    if (q.i >= q.qs.length) {
      return `<h1 class="page">النتيجة</h1><div class="stats"><div><b>${q.score}</b><span>من ${q.qs.length}</span></div></div>
        <p class="lead">الأسئلة اللي غلطت فيها بترجع في المراجعة القادمة.</p>
        <div class="quick"><button class="act primary" data-act="quiz-start">اختبار جديد</button><button class="act" data-go="learn">رجوع</button></div>`;
    }
    const it = q.qs[q.i];
    const opts = it.opts.map((o, i) => {
      let cls = 'opt';
      if (q.picked != null) {
        if (i === it.ans) cls += ' right';
        else if (i === q.picked) cls += ' wrong';
      }
      return `<button class="${cls}" data-act="quiz-answer" data-id="${i}"${q.picked != null ? ' disabled' : ''} data-noi18n>${esc(o)}</button>`;
    }).join('');
    return `<div class="crumb"><button class="link" data-go="learn">التعلّم</button> / اختبار</div>
      <div class="study-prog">${q.i + 1} من ${q.qs.length} — صح ${q.score}</div>
      <div class="study-card"><h2 class="q">${esc(it.q)}</h2><div class="opts">${opts}</div>
      ${q.picked != null ? `<div class="fb">${q.picked === it.ans ? 'صح.' : 'الإجابة الصح مظللة.'} <button class="link" data-go="card/${it.cardId}">${esc(it.note)}</button></div>
        <button class="act primary" data-act="quiz-next">التالي</button>` : ''}</div>`;
  }

  /* ---------- guideline change log ---------- */
  function viewChanges() {
    const rows = [];
    for (const sp of D.specs) {
      const mine = CARDS.filter((c) => c.spec === sp.id && c.src && c.src.ver);
      if (!mine.length) continue;
      const years = mine.map((c) => (String(c.src.ver).match(/(20\d\d)/) || [])[1]).filter(Boolean).map(Number);
      const newest = years.length ? Math.max.apply(null, years) : 0;
      rows.push({ sp, mine, newest });
    }
    rows.sort((a, b) => b.newest - a.newest);
    return `<h1 class="page">اللي اتغير في الأدلة</h1>
      <p class="lead">الصفحة دي متولدة من بيانات المصادر جوه البطاقات نفسها، مش مكتوبة بخط اليد. كل بطاقة بتذكر اسم الدليل وإصداره، والصفحة بتجمعها حسب التخصص.</p>
      <div class="warn-line">الإصدارات دي هي اللي البطاقة اتبنت عليها. لو دليل جديد صدر بعد كده، راجعه قبل الاعتماد على البطاقة.</div>
      ${rows.map((r) => `<section class="group"><h2>${esc(r.sp.ar)} <span class="h-en">${r.newest || ''}</span></h2>
        <div class="list">${r.mine.sort((a, b) => String(b.src.ver).localeCompare(String(a.src.ver))).map((c) => `
          <button class="row" data-go="card/${c.id}"><span class="row-main">
          <span class="row-ar">${md(c.pres.ar)}</span>
          <span class="row-en">${esc(c.src.name)}${c.src.ver ? ' — ' + esc(String(c.src.ver)) : ''}</span>
          <span class="row-tags">${secBadge(c.sec)}<span class="tag">مراجعة ${esc(c.rev || '—')}</span></span></span><span class="chev">›</span></button>`).join('')}</div>
      </section>`).join('')}`;
  }

  function viewAbout() {
    const written = fullCards().length;
    return `<h1 class="page">عن المرجع</h1>
      <p class="lead">مرجع سريري عربي/إنجليزي لكل فروع الطب، مقسوم على ثلاثة أماكن: الطوارئ، العيادات، والحالات المحجوزة. منظم بالعرض اللي المريض بيجي بيه مش بالتشخيص.</p>
      <section class="group"><h2>الأرقام</h2><div class="stats">
        <div><b>${CARDS.length}</b><span>بطاقة في الهيكل</span></div>
        <div><b>${written}</b><span>مكتوبة بالكامل</span></div>
        <div><b>${CARDS.length - written}</b><span>مبدئية (محتوى لسه)</span></div>
        <div><b>${CALCS.length}</b><span>حاسبة</span></div>
      </div></section>
      <section class="group"><h2>قواعد السلامة</h2><ul class="plain">
        <li>مفيش وصفة تلقائية: البطاقة بتعرض نص العلاج بالجرعات من البروتوكول، والقرار للطبيب.</li>
        <li>مفيش بيانات مرضى، ومفيش أي شيء بيطلع من الجهاز.</li>
        <li>مفيش سياسة محلية مخترعة ولا توفر أدوية مفترض: لو البطاقة بتذكر بديل، بتبقى من الدليل نفسه.</li>
        <li>لو الأدلة اختلفت في جرعة أو حد، البطاقة بتذكر القيمة الأساسية والاختلاف.</li>
        <li>كل بطاقة فيها سطر مصدر وإصدار وتاريخ مراجعة، وسطر "راجع بروتوكول مكان عملك".</li>
      </ul></section>
      <section class="group"><h2>إزاي بنتبني</h2><ul class="plain">
        <li>المحتوى منفصل عن التطبيق: ملف لكل تخصص، وكل بطاقة سجل واحد بنفس الحقول. التطبيق بيتبني من الملفات.</li>
        <li>البطاقة المبدئية بتظهر باسمها وعرضها وتشخيصاتها، ومكتوب عليها إنها لسه مش مكتوبة.</li>
        <li>الصور: مخططات مرسومة داخلياً، وصور بترخيص مفتوح مع ذكر المصدر والترخيص تحت كل صورة.</li>
        <li>إصدارات الأدلة المذكورة في البطاقات اتُحققت من صفحات الجهات المصدّرة في 11 ديسمبر 2026 (منها GINA 2026، GOLD 2026، ADA Standards of Care 2026، Surviving Sepsis Campaign 2026، ESC ACS 2023).</li>
        <li>النسخة: ${esc(D.v)} — تاريخ البناء ${esc(D.built || '')}.</li>
      </ul></section>
      <section class="group"><h2>على الجهاز</h2><ul class="plain">
        <li>النسخة المنشورة بتشتغل أونلاين، والنسخة المستقلة (ملف واحد) بتشتغل بدون إنترنت.</li>
        <li>المفضلة والتقدّم في المراجعة بيتخزنوا على جهازك، ومش بيتزامنوا بين الأجهزة.</li>
      </ul></section>`;
  }

  function viewSpecs() {
    return `<h1 class="page">التخصصات <span class="h-en">${D.specs.length}</span></h1>
      <p class="lead">اختيار التخصص بيفتح بطاقاته مقسومة على الأقسام الثلاثة. الرقم بيبين المكتوب من إجمالي البطاقات.</p>
      <div class="specgrid">${D.specs.map((s) => `<button class="specchip" data-go="spec/${s.id}">
        <span class="spec-code">${esc(s.code)}</span><span class="spec-ar">${esc(s.ar)}</span>
        <span class="spec-n">${s.full}/${s.n}</span></button>`).join('')}</div>`;
  }

  /* ---------- most used on shift ---------- */
  const HOT_PREF = ['arrest', 'anaphyl', 'sepsis', 'stemi', 'stroke', 'dka', 'asthma', 'bleed', 'shock', 'aki', 'pe', 'apo'];
  function hotCards() {
    const w = fullCards();
    const picked = [];
    for (const p of HOT_PREF) {
      const f = w.find((c) => (c.id + ' ' + (c.title.en || '')).toLowerCase().includes(p) && picked.indexOf(c) < 0);
      if (f) picked.push(f);
    }
    for (const c of w) { if (picked.length >= 8) break; if (picked.indexOf(c) < 0) picked.push(c); }
    return picked.slice(0, 8);
  }
  const HOT = hotCards();

  /* ---------- case tool inputs ---------- */
  function wireTool() {
    const t = toolState();
    const els = view.querySelectorAll('[data-tool]');
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const sync = () => {
        const k = el.getAttribute('data-tool');
        const v = String(el.value || '').trim();
        if (v === '') delete t.vals[k]; else t.vals[k] = v;
      };
      el.addEventListener('input', sync);
      el.addEventListener('change', sync);
    }
  }

  /* ---------- blood gas inputs ---------- */
  function wireABG() {
    const t = abgState();
    const els = view.querySelectorAll('[data-abg]');
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const sync = () => {
        const k = el.getAttribute('data-abg');
        const v = String(el.value || '').trim();
        if (v === '') delete t.vals[k]; else t.vals[k] = v;
      };
      el.addEventListener('input', sync);
      el.addEventListener('change', sync);
    }
  }

  /* ---------- welcome search ---------- */
  function wireHome() {
    const h = document.getElementById('qhome');
    if (!h) return;
    h.value = S.q || '';
    h.addEventListener('input', () => {
      S.q = h.value;
      S.results = search(S.q);
      S.sel = 0;
      const box = document.getElementById('homeres');
      const tiles = document.getElementById('hometiles');
      if (!box) return;
      const q = String(S.q || '').trim();
      if (!q) { box.innerHTML = ''; if (tiles) tiles.style.display = ''; return; }
      if (tiles) tiles.style.display = 'none';
      const hits = S.results.slice(0, 12);
      box.innerHTML = `<div class="list">${hits.map((c) => row(c, { sec: true, spec: true })).join('') || empty('مفيش نتايج مطابقة. جرّب كلمة أعم أو اختصار إنجليزي.')}</div>`;
      applyChrome(box);
    });
    h.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && S.results && S.results.length) { e.preventDefault(); go('card/' + S.results[0].id); }
      else if (e.key === 'Escape') { h.value = ''; S.q = ''; S.results = []; render(); }
    });
  }

  /* ---------- render ---------- */
  function render(keepScroll) {
    const keepY = keepScroll ? (window.scrollY || window.pageYOffset || 0) : 0;
    const r = S.route;
    let html = '';
    switch (r.name) {
      case 'sec': html = viewSection(r.p.id); break;
      case 'specs': html = viewSpecs(); break;
      case 'spec': html = viewSpec(r.p.id); break;
      case 'card': html = viewCard(r.p.id); break;
      case 'print': html = viewPrint(r.p.id); break;
      case 'search': html = viewSearch(); break;
      case 'az': html = viewAZ(); break;
      case 'dx': html = r.p.id ? viewDxTerm(r.p.id) : viewDx(); break;
      case 'calcs': html = viewCalcs(); break;
      case 'fav': html = viewFav(); break;
      case 'abg': html = viewABG(); break;
      case 'calc': html = viewCalc(r.p.id); break;
      case 'learn': html = viewLearn(); break;
      case 'study': html = viewStudy(); break;
      case 'quiz': html = viewQuiz(); break;
      case 'changes': html = viewChanges(); break;
      case 'about': html = viewAbout(); break;
      case 'tool': html = viewTool(); break;
      default: html = viewHome();
    }
    view.innerHTML = html;
    applyChrome(view);
    const card = (r.name === 'card' || r.name === 'print') ? BYID.get(r.p.id) : null;
    const tab = (r.name === 'home') ? 'home'
      : (r.name === 'sec') ? (r.p.id === 'em' || r.p.id === 'cl' || r.p.id === 'ip' ? r.p.id : 'all')
      : (r.name === 'calcs' || r.name === 'calc' || r.name === 'abg') ? 'calcs'
      : (r.name === 'fav') ? 'fav'
      : (r.name === 'learn' || r.name === 'study' || r.name === 'quiz') ? 'learn'
      : (r.name === 'tool') ? 'tool'
      : card ? (card.sec || 'all') : 'all';
    document.documentElement.setAttribute('data-tab', r.name === 'print' ? 'print' : tab);
    wireHome();
    wireTool();
    wireABG();
    const navKey = r.name === 'home' ? 'home'
      : (r.name === 'fav') ? 'fav'
      : (r.name === 'calcs' || r.name === 'calc' || r.name === 'abg') ? 'calcs'
      : (r.name === 'learn' || r.name === 'study' || r.name === 'quiz') ? 'learn'
      : (r.name === 'specs' || r.name === 'spec' || r.name === 'sec') ? 'specs'
      : r.name === 'tool' ? 'tool' : '';
    const navs = document.querySelectorAll('[data-nav]');
    for (let i = 0; i < navs.length; i++) navs[i].classList.toggle('on', navs[i].getAttribute('data-nav') === navKey);
    try { window.scrollTo(0, keepY); } catch (e) {}
  }

  /* ---------- toast ---------- */
  function toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    setTimeout(() => t.classList.remove('on'), 2800);
  }

  /* ---------- calculator run ---------- */
  function runCalc(k, root) {
    const out = document.getElementById('calc-out');
    if (!out) return;
    const v = {};
    let bad = false;
    const fields = root.querySelectorAll('[data-k]');
    for (let i = 0; i < fields.length; i++) {
      const el = fields[i];
      const key = el.getAttribute('data-k');
      const inp = k.inputs.find((x) => x.k === key) || {};
      if (inp.t === 'n') { const x = parseFloat(el.value); if (isNaN(x)) bad = true; v[key] = x; }
      else if (inp.t === 'd') { if (!el.value) bad = true; v[key] = el.value; }
      else { const num = parseFloat(el.value); v[key] = isNaN(num) ? el.value : num; }
    }
    if (bad) { out.innerHTML = '<div class="calc-err">كمّل كل الحقول بقيم صحيحة.</div>'; return; }
    let val;
    try { val = k.fn(v); } catch (e) { out.innerHTML = '<div class="calc-err">مش قادر أحسب بالقيم دي. راجع الوحدات.</div>'; return; }
    if (typeof val === 'number' && !isFinite(val)) { out.innerHTML = '<div class="calc-err">النتيجة غير محدودة — راجع القيم (مثلاً القسمة على صفر).</div>'; return; }
    let shown = val, interp = '';
    if (typeof val === 'number') {
      const dp = k.dp == null ? 1 : k.dp;
      shown = val.toFixed(dp).replace(/\.0+$/, '');
      if (k.bands) {
        for (let i = 0; i < k.bands.length; i++) { if (val < k.bands[i][0]) { interp = k.bands[i][1]; break; } }
        if (!interp) interp = k.bands[k.bands.length - 1][1];
      }
      if (k.interp) { try { interp = k.interp(val, v) || interp; } catch (e) {} }
    } else if (k.interp) { try { interp = k.interp(val, v) || ''; } catch (e) {} }
    out.innerHTML = `<div class="calc-res"><div class="val">${esc(String(shown))}${k.unit && typeof val === 'number' ? ' <em>' + esc(k.unit) + '</em>' : ''}</div>
      ${interp ? `<div class="interp">${esc(interp)}</div>` : ''}</div>`;
  }

  /* ---------- actions ---------- */
  function handleAct(act, el) {
    const id = el.getAttribute('data-id');
    switch (act) {
      case 'theme': {
        S.theme = S.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', S.theme);
        store.set('theme', S.theme);
        el.setAttribute('aria-label', S.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي');
        break;
      }
      case 'lang': {
        S.lang = S.lang === 'en' ? 'ar' : 'en';
        store.set('lang', S.lang);
        applyLang();
        render();
        break;
      }
      case 'fav': {
        if (S.fav.has(id)) S.fav.delete(id); else S.fav.add(id);
        saveFav(); render(true); break;
      }
      case 'favc': {
        if (S.favc.has(id)) S.favc.delete(id); else S.favc.add(id);
        saveFav(); render(true); break;
      }
      case 'fav-rm': {
        const kind = el.getAttribute('data-kind');
        if (kind === 'calc') S.favc.delete(id); else S.fav.delete(id);
        saveFav(); render(true); break;
      }
      case 'rev': {
        if (S.rev.has(id)) S.rev.delete(id); else S.rev.add(id);
        store.set('rev', [...S.rev]); render(); break;
      }
      case 'print': {
        let ok = false;
        try { window.print(); ok = true; } catch (e) { ok = false; }
        if (!ok) toast('الطباعة متاحة في النسخة المستقلة أو من متصفحك (اطبع ← حفظ كـ PDF).');
        break;
      }
      case 'tool-comp': { const t = toolState(); t.comp = t.comp === id ? '' : id; t.ran = false; render(); break; }
      case 'tool-sex': { const t = toolState(); t.sex = t.sex === id ? '' : id; t.ran = false; render(); break; }
      case 'tool-find': { const t = toolState(); if (t.finds.has(id)) t.finds.delete(id); else t.finds.add(id); t.ran = false; render(); break; }
      case 'tool-run': { const t = toolState(); t.ran = true; render(); break; }
      case 'tool-reset': { S.tool = { comp: '', finds: new Set(), sex: '', vals: {}, ran: false }; render(); break; }
      case 'abg-sample': { const t = abgState(); t.sample = id === 'v' ? 'v' : 'a'; t.ran = false; render(); break; }
      case 'abg-run': { const t = abgState(); t.ran = true; render(); break; }
      case 'abg-reset': { S.abg = { sample: 'a', vals: {}, ran: false }; render(); break; }
      case 'calc-run': { const k = CALC.get(id); if (k) runCalc(k, view); break; }
      case 'study-start': { S.study = { queue: dueQueue(), i: 0, show: false }; go('study'); break; }
      case 'study-reveal': { if (S.study) S.study.show = true; render(); break; }
      case 'study-rate': {
        if (S.study) { rateCard(S.study.queue[S.study.i], id === '1'); S.study.i++; S.study.show = false; render(); }
        break;
      }
      case 'quiz-start': { S.quiz = makeQuiz(6); go('quiz'); break; }
      case 'quiz-answer': {
        if (S.quiz && S.quiz.picked == null) {
          S.quiz.picked = Number(id);
          if (S.quiz.picked === S.quiz.qs[S.quiz.i].ans) S.quiz.score++;
          render();
        }
        break;
      }
      case 'quiz-next': { if (S.quiz) { S.quiz.i++; S.quiz.picked = null; render(); } break; }
      case 'catjump': {
        const t = document.getElementById('cat-' + id);
        if (t) { try { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { t.scrollIntoView(); } catch (e2) {} } }
        break;
      }
      case 'azjump': {
        const t = document.getElementById('az-' + id);
        if (t) { try { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { t.scrollIntoView(); } catch (e2) {} } }
        break;
      }
      default: break;
    }
  }

  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const g = t.closest('[data-go]');
    if (g) { e.preventDefault(); go(g.getAttribute('data-go')); return; }
    const a = t.closest('[data-act]');
    if (a) { e.preventDefault(); handleAct(a.getAttribute('data-act'), a); }
  });

  /* ---------- search box ---------- */
  const qi = $('#q');
  if (qi) {
    qi.addEventListener('input', () => {
      S.q = qi.value;
      S.results = search(S.q);
      S.sel = 0;
      if (S.q.trim()) S.route = { name: 'search', p: {} };
      else if (S.route.name === 'search') S.route = { name: 'home', p: {} };
      render();
    });
    qi.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (S.route.name === 'search' && S.results.length) {
          e.preventDefault();
          S.sel = Math.max(0, Math.min(S.results.length - 1, S.sel + (e.key === 'ArrowDown' ? 1 : -1)));
          render();
          const items = document.querySelectorAll('#view .selwrap');
          if (items[S.sel]) { try { items[S.sel].scrollIntoView({ block: 'nearest' }); } catch (err) {} }
        }
      } else if (e.key === 'Enter') {
        if (S.results.length) { e.preventDefault(); go('card/' + S.results[S.sel].id); }
      } else if (e.key === 'Escape') {
        qi.value = ''; S.q = ''; S.results = []; qi.blur(); go('');
      }
    });
  }
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'select' || tag === 'textarea';
    if ((e.metaKey || e.ctrlKey) && String(e.key).toLowerCase() === 'k') { e.preventDefault(); if (qi) { qi.focus(); qi.select(); } return; }
    if (e.key === '/' && !typing) { e.preventDefault(); if (qi) { qi.focus(); qi.select(); } return; }
    if (typing) return;
    if (e.key === 'Escape') { if (S.route.name === 'search') { S.q = ''; if (qi) qi.value = ''; go(''); } }
  });

  /* ---------- start ---------- */
  try { const h = location.hash; if (h) S.route = parse(h); } catch (e) {}
  try {
    const qp = /[?&]lang=(ar|en)\b/.exec(location.search);
    if (qp) { S.lang = qp[1]; store.set('lang', S.lang); }
    const qt = /[?&]theme=(light|dark)\b/.exec(location.search);
    if (qt) { S.theme = qt[1]; store.set('theme', S.theme); document.documentElement.setAttribute('data-theme', S.theme); }
  } catch (e) {}
  applyLang();
  render();
}
