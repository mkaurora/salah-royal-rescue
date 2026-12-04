// Finance & Underwriting: the numbers that test a property deal. Examples use illustrative round numbers, not market data.
(self.USUL_CATEGORIES = self.USUL_CATEGORIES || []).push({
  "id": "underwriting",
  "order": 7,
  "emoji": "📐",
  "title": {
    "en": "Finance & Underwriting",
    "ar": "التمويل والتقييم الائتماني"
  },
  "blurb": {
    "en": "Cap rate, NOI, DSCR, LTV, IRR and the other numbers that test a deal.",
    "ar": "معدل الرسملة وNOI وDSCR وLTV وIRR وغيرها من الأرقام التي تختبر الصفقة."
  },
  "levels": {
    "beginner": {
      "cards": [
        {
          "id": "uw-b-c01",
          "title": {
            "en": "What underwriting is",
            "ar": "ما المقصود بالتقييم الائتماني والتحليل"
          },
          "body": {
            "en": "Underwriting is the process of testing whether a deal makes sense before money is committed. For a property, that means estimating income and expenses, checking them against evidence, deciding how much debt the asset can carry, and projecting what equity investors might earn. Lenders underwrite to decide whether and how much to lend; buyers underwrite to decide what to pay. Good underwriting is evidence-based: leases, bank statements, tax bills and inspection reports outweigh a seller’s brochure. The goal is not a precise forecast but a clear view of what has to go right and what happens if it does not.",
            "ar": "التقييم الائتماني (التحليل) هو عملية اختبار منطقية الصفقة قبل الالتزام بالمال. وفي العقار يعني ذلك تقدير الدخل والمصروفات ومطابقتها بالأدلة، وتحديد حجم الدين الذي يتحمله الأصل، وتوقع ما قد يحققه المستثمرون. فالمقرضون يحللون ليقرروا هل يقرضون وكم، والمشترون يحللون ليقرروا كم يدفعون. والتحليل الجيد قائم على الأدلة: فالعقود وكشوف الحسابات والفواتير الضريبية وتقارير الفحص أثقل وزنًا من نشرة البائع. والهدف ليس توقعًا دقيقًا، بل رؤية واضحة لما يجب أن ينجح وما يحدث إن لم ينجح."
          },
          "takeaway": {
            "en": "Underwriting asks: what must be true for this deal to work?",
            "ar": "التحليل يسأل: ما الذي يجب أن يصح لتنجح هذه الصفقة؟"
          },
          "source": {
            "title": "Investopedia: Underwriting",
            "url": "https://www.investopedia.com/terms/u/underwriting.asp"
          },
          "terms": []
        },
        {
          "id": "uw-b-c02",
          "title": {
            "en": "Building NOI step by step",
            "ar": "بناء صافي الدخل التشغيلي خطوة بخطوة"
          },
          "body": {
            "en": "Start with potential gross income (PGI): rent if every unit were let at scheduled rent, plus expected other income. Subtract vacancy and credit loss to get effective gross income (EGI). Subtract operating expenses (OpEx) to get net operating income (NOI). Example: PGI 1,000,000; vacancy and credit loss 5% (50,000); EGI 950,000; OpEx 400,000; NOI 550,000. NOI excludes debt service, income tax, depreciation and, in many models, capital expenditure. Because value and loan size are often driven by NOI, each line deserves evidence, especially vacancy and expenses that sellers may understate.",
            "ar": "ابدأ بإجمالي الدخل المحتمل (PGI): الإيجار لو أُجّرت كل الوحدات بالإيجار المقرر، مع الدخل الآخر المتوقع. اطرح الشغور وخسائر التحصيل لتحصل على إجمالي الدخل الفعلي (EGI)، ثم اطرح المصروفات التشغيلية (OpEx) لتحصل على صافي الدخل التشغيلي (NOI). مثال: PGI قدره 1,000,000، والشغور وخسائر التحصيل 5% (50,000)، فيكون EGI قدره 950,000، والمصروفات 400,000، فيكون NOI قدره 550,000. ولا يشمل NOI خدمة الدين وضريبة الدخل والإهلاك، وفي نماذج كثيرة النفقات الرأسمالية. ولأن القيمة وحجم القرض يعتمدان غالبًا على NOI، فكل سطر يستحق دليلًا، خاصة الشغور والمصروفات التي قد يقلل البائع تقديرها."
          },
          "takeaway": {
            "en": "PGI − vacancy and credit loss = EGI; EGI − OpEx = NOI.",
            "ar": "PGI − الشغور وخسائر التحصيل = EGI، وEGI − OpEx = NOI."
          },
          "source": {
            "title": "Investopedia: Net Operating Income (NOI)",
            "url": "https://www.investopedia.com/terms/n/net-operating-income.asp"
          },
          "terms": [
            "noi",
            "opex"
          ]
        },
        {
          "id": "uw-b-c03",
          "title": {
            "en": "Cap rate in underwriting",
            "ar": "معدل الرسملة في التحليل"
          },
          "body": {
            "en": "The cap rate links income and value: cap rate = NOI ÷ value, so value = NOI ÷ cap rate. An underwriter uses it in two directions. Given an asking price, it shows the initial yield the buyer is accepting. Given NOI and a market cap rate from comparable sales, it estimates value. A 6% cap on NOI of 600,000 implies 10,000,000. Cap rates are unlevered and ignore future growth and CapEx, so two buildings with the same cap rate can have very different prospects. Market cap rates shift with interest rates, credit conditions and investor demand.",
            "ar": "يربط معدل الرسملة الدخل بالقيمة: معدل الرسملة = NOI ÷ القيمة، إذن القيمة = NOI ÷ معدل الرسملة. ويستخدمه المحلل في الاتجاهين: فمع سعر معروض يُظهر العائد الأولي الذي يقبله المشتري، ومع NOI ومعدل سوقي من مبيعات مماثلة يقدّر القيمة. فمعدل 6% على NOI قدره 600,000 يعني 10,000,000. ومعدلات الرسملة لا تأخذ الرافعة في الحسبان وتتجاهل النمو والنفقات الرأسمالية المستقبلية، لذا قد يكون لمبنيين بالمعدل نفسه آفاق مختلفة جدًا. وتتحرك معدلات السوق مع أسعار الفائدة وظروف الائتمان وطلب المستثمرين."
          },
          "takeaway": {
            "en": "Cap rate turns NOI into value and back again.",
            "ar": "معدل الرسملة يحوّل NOI إلى قيمة والعكس."
          },
          "source": {
            "title": "Investopedia: Capitalization Rate",
            "url": "https://www.investopedia.com/terms/c/capitalizationrate.asp"
          },
          "terms": [
            "cap-rate",
            "noi"
          ]
        },
        {
          "id": "uw-b-c04",
          "title": {
            "en": "LTV and debt service",
            "ar": "نسبة القرض إلى القيمة وخدمة الدين"
          },
          "body": {
            "en": "Loan-to-value (LTV) is the loan amount divided by the property’s value. A 6,000,000 loan on a 10,000,000 building is 60% LTV, leaving 40% as the owner’s equity cushion. Lower LTV means more room for values to fall before the loan is underwater. Debt service is the total of interest and any principal paid on the loan each year. It is not part of NOI; it is paid out of NOI. An interest-only loan’s debt service is just interest; an amortising loan’s includes principal repayment. Lenders cap LTV and also check that NOI comfortably covers debt service.",
            "ar": "نسبة القرض إلى القيمة (LTV) هي مبلغ القرض مقسومًا على قيمة العقار. فقرض 6,000,000 على مبنى قيمته 10,000,000 يمثل LTV بنسبة 60%، ويبقى 40% وسادة ملكية للمالك. وكلما انخفضت النسبة زاد المجال لانخفاض القيم قبل أن يتجاوز القرض قيمة العقار. وخدمة الدين هي مجموع الفائدة وأي أصل يُسدد سنويًا، وهي ليست جزءًا من NOI بل تُدفع منه. فخدمة دين القرض بفائدة فقط هي الفائدة وحدها، أما القرض المطفأ فتشمل سداد الأصل أيضًا. ويضع المقرضون حدًا أقصى لـ LTV ويتحققون كذلك من أن NOI يغطي خدمة الدين بارتياح."
          },
          "takeaway": {
            "en": "LTV measures the equity cushion; debt service is paid out of NOI.",
            "ar": "LTV يقيس وسادة الملكية، وخدمة الدين تُدفع من NOI."
          },
          "source": {
            "title": "Investopedia: Loan-to-Value (LTV) Ratio",
            "url": "https://www.investopedia.com/terms/l/loantovalue.asp"
          },
          "terms": [
            "ltv"
          ]
        },
        {
          "id": "uw-b-c05",
          "title": {
            "en": "Cash-on-cash: the first equity test",
            "ar": "العائد على النقد: أول اختبار لحقوق الملكية"
          },
          "body": {
            "en": "Once debt service is paid, what is left is cash flow to equity. Cash-on-cash return divides that annual pre-tax cash flow by the cash equity invested. If NOI is 550,000, debt service is 350,000 and equity is 2,500,000, cash flow is 200,000 and cash-on-cash is 8%. It is easy to compute and easy to compare across deals, which is why it appears early in most models. Its limits are equally simple: it is one year only, and it ignores loan paydown, appreciation, sale proceeds and timing. Treat it as a first test, not a verdict.",
            "ar": "بعد دفع خدمة الدين يكون الباقي تدفقًا نقديًا لحقوق الملكية. ويقسم العائد على النقد هذا التدفق السنوي قبل الضريبة على رأس المال النقدي المستثمر. فإذا كان NOI قدره 550,000 وخدمة الدين 350,000 وحقوق الملكية 2,500,000، فالتدفق 200,000 والعائد على النقد 8%. وهو سهل الحساب وسهل المقارنة بين الصفقات، ولذلك يظهر مبكرًا في معظم النماذج. وحدوده بسيطة كذلك: فهو لسنة واحدة فقط، ويتجاهل سداد القرض وارتفاع القيمة وعوائد البيع والتوقيت. فاعتبره اختبارًا أوليًا لا حكمًا نهائيًا."
          },
          "takeaway": {
            "en": "Cash-on-cash = (NOI − debt service) ÷ equity, for one year.",
            "ar": "العائد على النقد = (NOI − خدمة الدين) ÷ حقوق الملكية، لسنة واحدة."
          },
          "source": {
            "title": "Investopedia: Cash-on-Cash Return",
            "url": "https://www.investopedia.com/terms/c/cashoncashreturn.asp"
          },
          "terms": [
            "cash-on-cash"
          ]
        },
        {
          "id": "uw-b-c06",
          "title": {
            "en": "OpEx vs CapEx in the model",
            "ar": "المصروفات التشغيلية مقابل الرأسمالية في النموذج"
          },
          "body": {
            "en": "Where a cost sits in the model changes the headline numbers. Operating expenses (OpEx) are recurring and reduce NOI: taxes, insurance, utilities, repairs, payroll, management. Capital expenditures (CapEx) are larger, less frequent outlays that extend an asset’s life, such as roofs or unit renovations, and are usually shown below NOI. Moving a cost from OpEx to CapEx raises NOI, and therefore implied value, without changing the cash actually spent. That is why careful underwriters check the classification, compare expense levels with the property’s history, and include CapEx in cash flow even when it sits below NOI.",
            "ar": "موضع التكلفة في النموذج يغيّر الأرقام الرئيسية. فالمصروفات التشغيلية (OpEx) متكررة وتخفض NOI: الضرائب والتأمين والمرافق والإصلاحات والرواتب والإدارة. أما النفقات الرأسمالية (CapEx) فهي مدفوعات أكبر وأقل تكرارًا تطيل عمر الأصل، مثل الأسقف أو تجديد الوحدات، وتظهر عادةً تحت NOI. ونقل تكلفة من OpEx إلى CapEx يرفع NOI ومن ثم القيمة الضمنية دون تغيير النقد المنفق فعلًا. ولهذا يتحقق المحلل الحريص من التصنيف، ويقارن مستويات المصروفات بتاريخ العقار، ويدرج CapEx في التدفق النقدي حتى لو جاءت تحت NOI."
          },
          "takeaway": {
            "en": "Reclassifying OpEx as CapEx flatters NOI but not cash.",
            "ar": "إعادة تصنيف OpEx إلى CapEx تجمّل NOI لا النقد."
          },
          "source": {
            "title": "Investopedia: Operating Expense",
            "url": "https://www.investopedia.com/terms/o/operating_expense.asp"
          },
          "terms": [
            "opex",
            "capex"
          ]
        },
        {
          "id": "uw-b-c07",
          "title": {
            "en": "Sources and uses, and closing costs",
            "ar": "المصادر والاستخدامات وتكاليف الإغلاق"
          },
          "body": {
            "en": "A sources-and-uses table shows where the money comes from and where it goes; the two sides must be equal. Uses typically include the purchase price, closing costs (legal fees, title or registration, transfer taxes where they apply, lender fees), any upfront renovation budget and reserves. Sources are the loan plus equity. Example: price 10,000,000, closing costs 300,000, reserves 200,000; total uses 10,500,000. With a 6,500,000 loan, equity must be 4,000,000. Forgetting closing costs understates the equity required. Which costs apply, and how large they are, depends on the country and the deal.",
            "ar": "يبيّن جدول المصادر والاستخدامات من أين يأتي المال وأين يذهب، ويجب أن يتساوى الجانبان. وتشمل الاستخدامات عادةً سعر الشراء، وتكاليف الإغلاق (الأتعاب القانونية، والتسجيل أو سند الملكية، وضرائب النقل حيث تنطبق، ورسوم المقرض)، وأي ميزانية تجديد مقدمة، والاحتياطيات. أما المصادر فهي القرض وحقوق الملكية. مثال: السعر 10,000,000، وتكاليف الإغلاق 300,000، والاحتياطيات 200,000، فإجمالي الاستخدامات 10,500,000. ومع قرض 6,500,000 يجب أن تكون حقوق الملكية 4,000,000. ونسيان تكاليف الإغلاق يقلل تقدير الملكية المطلوبة. وتعتمد التكاليف المنطبقة وحجمها على الدولة والصفقة."
          },
          "takeaway": {
            "en": "Sources must equal uses; equity fills the gap after the loan.",
            "ar": "المصادر تساوي الاستخدامات، والملكية تسد الفجوة بعد القرض."
          },
          "source": {
            "title": "Investopedia: Closing Costs",
            "url": "https://www.investopedia.com/terms/c/closingcosts.asp"
          },
          "terms": [
            "psa"
          ]
        },
        {
          "id": "uw-b-c08",
          "title": {
            "en": "Conservative vs aggressive assumptions",
            "ar": "الافتراضات المتحفظة مقابل الجريئة"
          },
          "body": {
            "en": "Every model rests on assumptions: rent growth, vacancy, expense growth, CapEx, interest rates, exit cap rate and hold period. Aggressive assumptions make returns look high: fast rent growth, low vacancy, flat expenses, a falling exit cap. Conservative ones lean the other way. Neither is automatically right; the test is whether each input is supported by evidence such as the property’s history, comparable buildings and market data. A useful habit is to note which two or three assumptions drive most of the return, and then ask what happens if each is wrong by a realistic margin.",
            "ar": "يقوم كل نموذج على افتراضات: نمو الإيجار والشغور ونمو المصروفات والنفقات الرأسمالية وأسعار الفائدة ومعدل الخروج وفترة الاحتفاظ. والافتراضات الجريئة تجعل العوائد تبدو مرتفعة: نمو إيجار سريع وشغور منخفض ومصروفات ثابتة ومعدل خروج منخفض. والمتحفظة تميل إلى العكس. ولا يصح أي منهما تلقائيًا؛ فالمعيار هو هل يسند الدليل كل مدخل، مثل تاريخ العقار والمباني المماثلة وبيانات السوق. ومن العادات المفيدة تحديد افتراضين أو ثلاثة تقود معظم العائد، ثم السؤال: ماذا يحدث لو أخطأ كل منها بهامش واقعي؟"
          },
          "takeaway": {
            "en": "Find the few assumptions that drive the return, and test them.",
            "ar": "حدد الافتراضات القليلة التي تقود العائد واختبرها."
          },
          "source": {
            "title": "Investopedia: Sensitivity Analysis",
            "url": "https://www.investopedia.com/terms/s/sensitivityanalysis.asp"
          },
          "terms": [
            "proforma"
          ]
        }
      ],
      "questions": [
        {
          "id": "uw-b-q01",
          "type": "mc",
          "q": {
            "en": "What is the main purpose of underwriting a property deal?",
            "ar": "ما الغرض الرئيسي من تحليل صفقة عقارية؟"
          },
          "options": {
            "en": [
              "To market the property to tenants",
              "To test, with evidence, whether the income and risks support the price and the loan",
              "To set the property tax rate",
              "To guarantee a minimum return"
            ],
            "ar": [
              "تسويق العقار للمستأجرين",
              "اختبار ما إذا كان الدخل والمخاطر يدعمان السعر والقرض، بالأدلة",
              "تحديد معدل ضريبة العقار",
              "ضمان حد أدنى للعائد"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Underwriting tests the deal before money is committed. It does not guarantee any return.",
            "ar": "يختبر التحليل الصفقة قبل الالتزام بالمال، ولا يضمن أي عائد."
          },
          "terms": []
        },
        {
          "id": "uw-b-q02",
          "type": "mc",
          "q": {
            "en": "What is the correct order to build NOI?",
            "ar": "ما الترتيب الصحيح لبناء NOI؟"
          },
          "options": {
            "en": [
              "NOI → EGI → PGI",
              "EGI → PGI → OpEx → NOI",
              "PGI → vacancy and credit loss → EGI → OpEx → NOI",
              "PGI → debt service → NOI"
            ],
            "ar": [
              "NOI ثم EGI ثم PGI",
              "EGI ثم PGI ثم OpEx ثم NOI",
              "PGI ثم الشغور وخسائر التحصيل ثم EGI ثم OpEx ثم NOI",
              "PGI ثم خدمة الدين ثم NOI"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Potential income, minus vacancy and credit loss, gives effective income; minus operating expenses gives NOI. Debt service is not deducted to reach NOI.",
            "ar": "الدخل المحتمل ناقص الشغور وخسائر التحصيل يعطي الدخل الفعلي، وبطرح المصروفات التشغيلية نصل إلى NOI. ولا تُطرح خدمة الدين للوصول إلى NOI."
          },
          "terms": [
            "noi"
          ]
        },
        {
          "id": "uw-b-q03",
          "type": "mc",
          "q": {
            "en": "PGI is 1,000,000, vacancy and credit loss are 5%, and OpEx is 400,000. What is NOI?",
            "ar": "PGI قدره 1,000,000، والشغور وخسائر التحصيل 5%، وOpEx قدرها 400,000. ما NOI؟"
          },
          "options": {
            "en": [
              "550,000",
              "600,000",
              "950,000",
              "400,000"
            ],
            "ar": [
              "550,000",
              "600,000",
              "950,000",
              "400,000"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "EGI = 1,000,000 − 50,000 = 950,000. NOI = 950,000 − 400,000 = 550,000. 600,000 forgets vacancy; 950,000 is EGI.",
            "ar": "EGI = 1,000,000 − 50,000 = 950,000. NOI = 950,000 − 400,000 = 550,000. أما 600,000 فتنسى الشغور، و950,000 هي EGI."
          },
          "terms": [
            "noi",
            "opex"
          ]
        },
        {
          "id": "uw-b-q04",
          "type": "mc",
          "q": {
            "en": "A property has NOI of 600,000. Comparable sales suggest a 6% cap rate. What value does that imply?",
            "ar": "عقار له NOI قدره 600,000، وتشير المبيعات المماثلة إلى معدل رسملة 6%. ما القيمة الضمنية؟"
          },
          "options": {
            "en": [
              "3,600,000",
              "36,000",
              "6,000,000",
              "10,000,000"
            ],
            "ar": [
              "3,600,000",
              "36,000",
              "6,000,000",
              "10,000,000"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Value = NOI ÷ cap rate = 600,000 ÷ 0.06 = 10,000,000.",
            "ar": "القيمة = NOI ÷ معدل الرسملة = 600,000 ÷ 0.06 = 10,000,000."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "uw-b-q05",
          "type": "mc",
          "q": {
            "en": "Which is a limitation of the cap rate?",
            "ar": "ما أحد قيود معدل الرسملة؟"
          },
          "options": {
            "en": [
              "It cannot be calculated from NOI",
              "It ignores financing, future growth and CapEx needs",
              "It only applies to new buildings",
              "It includes the loan payment"
            ],
            "ar": [
              "لا يمكن حسابه من NOI",
              "يتجاهل التمويل والنمو المستقبلي واحتياجات CapEx",
              "ينطبق على المباني الجديدة فقط",
              "يشمل قسط القرض"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Cap rate is a one-period, unlevered snapshot. Two buildings at the same cap rate can have very different growth and capital needs.",
            "ar": "معدل الرسملة لقطة لفترة واحدة دون رافعة، وقد يختلف مبنيان بالمعدل نفسه كثيرًا في النمو واحتياجات رأس المال."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "uw-b-q06",
          "type": "mc",
          "q": {
            "en": "A 6,000,000 loan is placed on a property worth 10,000,000. What is the LTV?",
            "ar": "قرض بقيمة 6,000,000 على عقار قيمته 10,000,000. ما نسبة LTV؟"
          },
          "options": {
            "en": [
              "40%",
              "167%",
              "60%",
              "6%"
            ],
            "ar": [
              "40%",
              "167%",
              "60%",
              "6%"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "LTV = loan ÷ value = 6,000,000 ÷ 10,000,000 = 60%. The other 40% is the equity cushion.",
            "ar": "LTV = القرض ÷ القيمة = 6,000,000 ÷ 10,000,000 = 60%. والـ 40% الباقية وسادة الملكية."
          },
          "terms": [
            "ltv"
          ]
        },
        {
          "id": "uw-b-q07",
          "type": "mc",
          "q": {
            "en": "Why does a lower LTV generally mean a safer loan for the lender?",
            "ar": "لماذا يعني انخفاض LTV عمومًا قرضًا أكثر أمانًا للمقرض؟"
          },
          "options": {
            "en": [
              "It means a higher interest rate",
              "It guarantees the borrower will pay",
              "There is more owner equity to absorb a fall in value before the loan is at risk",
              "It removes the need for insurance"
            ],
            "ar": [
              "لأنه يعني سعر فائدة أعلى",
              "لأنه يضمن أن المقترض سيدفع",
              "لوجود ملكية أكبر للمالك تمتص انخفاض القيمة قبل أن يتعرض القرض للخطر",
              "لأنه يلغي الحاجة إلى التأمين"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "With 60% LTV, value can fall 40% before it equals the loan. It reduces, but does not remove, credit risk.",
            "ar": "مع LTV بنسبة 60% يمكن أن تنخفض القيمة 40% قبل أن تساوي القرض. وهذا يقلل مخاطر الائتمان ولا يلغيها."
          },
          "terms": [
            "ltv"
          ]
        },
        {
          "id": "uw-b-q08",
          "type": "mc",
          "q": {
            "en": "What is debt service on a property loan?",
            "ar": "ما المقصود بخدمة الدين على قرض عقار؟"
          },
          "options": {
            "en": [
              "The total interest and principal paid on a loan over a period",
              "The lender’s origination fee only",
              "The property manager’s fee",
              "A type of operating expense inside NOI"
            ],
            "ar": [
              "إجمالي الفائدة والأصل المدفوع على القرض خلال فترة",
              "رسوم إنشاء القرض فقط",
              "أتعاب مدير العقار",
              "نوع من المصروفات التشغيلية داخل NOI"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Debt service is interest plus any scheduled principal. It is paid out of NOI, not deducted to arrive at NOI.",
            "ar": "خدمة الدين هي الفائدة مع أي أصل مجدول، وتُدفع من NOI ولا تُطرح للوصول إليه."
          },
          "terms": [
            "dscr"
          ]
        },
        {
          "id": "uw-b-q09",
          "type": "mc",
          "q": {
            "en": "NOI is 550,000, debt service is 350,000 and equity invested is 2,500,000. What is the cash-on-cash return?",
            "ar": "NOI قدره 550,000، وخدمة الدين 350,000، وحقوق الملكية المستثمرة 2,500,000. ما العائد على النقد؟"
          },
          "options": {
            "en": [
              "22%",
              "14%",
              "6%",
              "8%"
            ],
            "ar": [
              "22%",
              "14%",
              "6%",
              "8%"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Cash flow = 550,000 − 350,000 = 200,000. Cash-on-cash = 200,000 ÷ 2,500,000 = 8%. 22% uses NOI and forgets debt service.",
            "ar": "التدفق = 550,000 − 350,000 = 200,000. العائد على النقد = 200,000 ÷ 2,500,000 = 8%. و22% تستخدم NOI وتنسى خدمة الدين."
          },
          "terms": [
            "cash-on-cash"
          ]
        },
        {
          "id": "uw-b-q10",
          "type": "mc",
          "q": {
            "en": "A model moves 50,000 of annual repairs from OpEx to CapEx. What happens?",
            "ar": "ينقل نموذج 50,000 من الإصلاحات السنوية من OpEx إلى CapEx. ماذا يحدث؟"
          },
          "options": {
            "en": [
              "NOI and implied value rise, but the cash spent is unchanged",
              "Cash spent falls by 50,000",
              "NOI falls by 50,000",
              "Nothing changes in any metric"
            ],
            "ar": [
              "يرتفع NOI والقيمة الضمنية، لكن النقد المنفق لا يتغير",
              "ينخفض النقد المنفق بمقدار 50,000",
              "ينخفض NOI بمقدار 50,000",
              "لا يتغير أي مقياس"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "CapEx sits below NOI in most models, so NOI rises. The money still leaves the property, so a careful reviewer checks the classification.",
            "ar": "تأتي CapEx تحت NOI في معظم النماذج فيرتفع NOI، لكن المال يخرج من العقار رغم ذلك، فيتحقق المراجع الحريص من التصنيف."
          },
          "terms": [
            "opex",
            "capex",
            "noi"
          ]
        },
        {
          "id": "uw-b-q11",
          "type": "mc",
          "q": {
            "en": "Which is most likely a capital expenditure (CapEx)?",
            "ar": "أي مما يلي الأرجح أنه نفقة رأسمالية (CapEx)؟"
          },
          "options": {
            "en": [
              "Monthly cleaning contract",
              "Annual insurance premium",
              "Replacing all elevators",
              "Water bill for common areas"
            ],
            "ar": [
              "عقد التنظيف الشهري",
              "قسط التأمين السنوي",
              "استبدال جميع المصاعد",
              "فاتورة المياه للمناطق المشتركة"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Elevator replacement is a large, long-lived item. Cleaning, insurance and utilities are recurring OpEx.",
            "ar": "استبدال المصاعد بند كبير طويل العمر، أما التنظيف والتأمين والمرافق فهي مصروفات تشغيلية متكررة."
          },
          "terms": [
            "capex"
          ]
        },
        {
          "id": "uw-b-q12",
          "type": "mc",
          "q": {
            "en": "Which of these is an operating expense?",
            "ar": "أي مما يلي مصروف تشغيلي؟"
          },
          "options": {
            "en": [
              "Loan principal",
              "Property taxes",
              "Purchase price",
              "Equity distributions"
            ],
            "ar": [
              "أصل القرض",
              "ضرائب العقار",
              "سعر الشراء",
              "توزيعات الملكية"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Property taxes recur and reduce NOI. Principal is a financing flow, the price is an investment, and distributions go to owners.",
            "ar": "ضرائب العقار متكررة وتخفض NOI، أما أصل القرض فتدفق تمويلي، والسعر استثمار، والتوزيعات تذهب للملاك."
          },
          "terms": [
            "opex"
          ]
        },
        {
          "id": "uw-b-q13",
          "type": "mc",
          "q": {
            "en": "Uses are: price 10,000,000, closing costs 300,000, reserves 200,000. The loan is 6,500,000. How much equity is needed?",
            "ar": "الاستخدامات: السعر 10,000,000، وتكاليف الإغلاق 300,000، والاحتياطيات 200,000، والقرض 6,500,000. كم حقوق الملكية المطلوبة؟"
          },
          "options": {
            "en": [
              "3,500,000",
              "4,000,000",
              "3,800,000",
              "10,500,000"
            ],
            "ar": [
              "3,500,000",
              "4,000,000",
              "3,800,000",
              "10,500,000"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Total uses = 10,500,000. Equity = 10,500,000 − 6,500,000 = 4,000,000. 3,500,000 forgets closing costs and reserves.",
            "ar": "إجمالي الاستخدامات = 10,500,000. الملكية = 10,500,000 − 6,500,000 = 4,000,000. و3,500,000 تنسى تكاليف الإغلاق والاحتياطيات."
          },
          "terms": []
        },
        {
          "id": "uw-b-q14",
          "type": "mc",
          "q": {
            "en": "In a sources-and-uses table, what must always be true?",
            "ar": "في جدول المصادر والاستخدامات، ما الذي يجب أن يصح دائمًا؟"
          },
          "options": {
            "en": [
              "Sources exceed uses by 10%",
              "Equity equals the loan",
              "Uses exclude closing costs",
              "Total sources equal total uses"
            ],
            "ar": [
              "تزيد المصادر على الاستخدامات بنسبة 10%",
              "تساوي الملكية القرض",
              "تستثني الاستخدامات تكاليف الإغلاق",
              "إجمالي المصادر يساوي إجمالي الاستخدامات"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Every dollar used must come from somewhere. If sources fall short, the deal cannot close as planned.",
            "ar": "كل دولار مستخدم يجب أن يأتي من مصدر ما، وإذا قلّت المصادر لا يمكن إغلاق الصفقة كما خُطط."
          },
          "terms": []
        },
        {
          "id": "uw-b-q15",
          "type": "mc",
          "q": {
            "en": "Which is typically a closing cost on a property purchase?",
            "ar": "أي مما يلي يُعد عادةً من تكاليف الإغلاق في شراء عقار؟"
          },
          "options": {
            "en": [
              "Legal and title or registration fees",
              "Next year’s rent",
              "Monthly utility bills",
              "Tenant security deposits"
            ],
            "ar": [
              "الأتعاب القانونية ورسوم سند الملكية أو التسجيل",
              "إيجار السنة القادمة",
              "فواتير المرافق الشهرية",
              "تأمينات المستأجرين"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Closing costs are transaction costs such as legal, title or registration, lender and, where applicable, transfer-tax charges. They vary by country.",
            "ar": "تكاليف الإغلاق هي تكاليف المعاملة مثل الأتعاب القانونية والتسجيل ورسوم المقرض وضرائب النقل حيث تنطبق، وتختلف بين الدول."
          },
          "terms": []
        },
        {
          "id": "uw-b-q16",
          "type": "mc",
          "q": {
            "en": "Which document usually fixes the purchase price and closing date that the sources-and-uses table relies on?",
            "ar": "أي مستند يحدد عادةً سعر الشراء وموعد الإغلاق اللذين يعتمد عليهما جدول المصادر والاستخدامات؟"
          },
          "options": {
            "en": [
              "The loan application",
              "The rent roll",
              "The PSA (purchase and sale agreement)",
              "The PCA report"
            ],
            "ar": [
              "طلب القرض",
              "كشف الإيجارات",
              "اتفاقية البيع والشراء (PSA)",
              "تقرير PCA"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "The PSA is the purchase contract. Price, deposit and closing date flow from it into the model.",
            "ar": "اتفاقية PSA هي عقد الشراء، ومنها ينتقل السعر والعربون وموعد الإغلاق إلى النموذج."
          },
          "terms": [
            "psa"
          ]
        },
        {
          "id": "uw-b-q17",
          "type": "mc",
          "q": {
            "en": "Which set of assumptions is the most aggressive?",
            "ar": "أي مجموعة افتراضات هي الأكثر جرأة؟"
          },
          "options": {
            "en": [
              "Vacancy at the market average, expenses growing with inflation",
              "Exit cap equal to going-in cap",
              "Rents grow fast, vacancy near zero, expenses flat, exit cap lower than today",
              "CapEx based on a PCA"
            ],
            "ar": [
              "شغور بمتوسط السوق ومصروفات تنمو مع التضخم",
              "معدل خروج يساوي معدل الدخول",
              "نمو إيجار سريع وشغور قرب الصفر ومصروفات ثابتة ومعدل خروج أقل من اليوم",
              "نفقات رأسمالية مبنية على PCA"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Each of those choices pushes returns up. Together they leave no margin for error.",
            "ar": "كل خيار من هذه يرفع العوائد، ومجتمعة لا تترك هامشًا للخطأ."
          },
          "terms": [
            "proforma"
          ]
        },
        {
          "id": "uw-b-q18",
          "type": "mc",
          "q": {
            "en": "A 40-unit building is priced at 6,000,000. What is the price per door?",
            "ar": "مبنى من 40 وحدة سعره 6,000,000. ما السعر لكل وحدة؟"
          },
          "options": {
            "en": [
              "240,000",
              "150,000",
              "1,500,000",
              "15,000"
            ],
            "ar": [
              "240,000",
              "150,000",
              "1,500,000",
              "15,000"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Price per door = 6,000,000 ÷ 40 = 150,000. It is a quick comparison, not a substitute for income-based value.",
            "ar": "السعر لكل وحدة = 6,000,000 ÷ 40 = 150,000. وهو مقارنة سريعة لا بديل عن القيمة المبنية على الدخل."
          },
          "terms": [
            "price-per-door"
          ]
        },
        {
          "id": "uw-b-q19",
          "type": "mc",
          "q": {
            "en": "Which evidence should carry the most weight when underwriting income?",
            "ar": "أي دليل يجب أن يحمل الوزن الأكبر عند تحليل الدخل؟"
          },
          "options": {
            "en": [
              "The seller’s marketing brochure",
              "Signed leases and bank deposit records",
              "A verbal estimate from the listing agent",
              "Last year’s budget"
            ],
            "ar": [
              "نشرة البائع التسويقية",
              "العقود الموقعة وسجلات الإيداع البنكية",
              "تقدير شفهي من وسيط البيع",
              "ميزانية العام الماضي"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Signed leases and deposits show what is actually contracted and collected. Brochures and budgets are claims to be verified.",
            "ar": "العقود الموقعة والإيداعات تُظهر ما هو متعاقد عليه ومحصّل فعلًا، أما النشرات والميزانيات فادعاءات تحتاج تحققًا."
          },
          "terms": [
            "t12"
          ]
        },
        {
          "id": "uw-b-q20",
          "type": "mc",
          "q": {
            "en": "Which item is NOT part of NOI?",
            "ar": "أي بند ليس جزءًا من NOI؟"
          },
          "options": {
            "en": [
              "Vacancy loss",
              "Repairs and maintenance",
              "Insurance",
              "Income tax paid by the owner"
            ],
            "ar": [
              "خسارة الشغور",
              "الإصلاحات والصيانة",
              "التأمين",
              "ضريبة الدخل التي يدفعها المالك"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "NOI is before the owner’s income tax, debt service and depreciation, because those depend on the owner, not the property.",
            "ar": "يُحسب NOI قبل ضريبة دخل المالك وخدمة الدين والإهلاك، لأنها تعتمد على المالك لا على العقار."
          },
          "terms": [
            "noi"
          ]
        }
      ]
    },
    "intermediate": {
      "cards": [
        {
          "id": "uw-i-c01",
          "title": {
            "en": "What DSCR measures on a loan",
            "ar": "ماذا تقيس تغطية خدمة الدين على قرض"
          },
          "body": {
            "en": "The debt service coverage ratio (DSCR) is NOI divided by annual debt service. NOI of 750,000 and debt service of 600,000 give a DSCR of 1.25x. Below 1.0x, the property does not earn enough to pay the loan from operations. Lenders set a minimum DSCR and use it to size loans: maximum debt service = NOI ÷ required DSCR. Because debt service depends on the interest rate and amortisation, the same NOI supports a smaller loan when rates are higher. Required levels vary by lender, property type and market, so treat any single number as context-specific.",
            "ar": "نسبة تغطية خدمة الدين (DSCR) هي NOI مقسومًا على خدمة الدين السنوية. فـ NOI قدره 750,000 وخدمة دين 600,000 يعطيان DSCR بنسبة 1.25 مرة. وإذا قلت عن 1.0 مرة فالعقار لا يربح من التشغيل ما يكفي لسداد القرض. ويضع المقرضون حدًا أدنى لـ DSCR ويستخدمونه لتحديد حجم القرض: أقصى خدمة دين = NOI ÷ DSCR المطلوبة. ولأن خدمة الدين تعتمد على سعر الفائدة والإطفاء، فإن NOI نفسه يدعم قرضًا أصغر عند ارتفاع الفائدة. وتختلف المستويات المطلوبة بحسب المقرض ونوع العقار والسوق، فتعامل مع أي رقم منفرد بحسب سياقه."
          },
          "takeaway": {
            "en": "DSCR = NOI ÷ debt service; under 1.0x the loan is not covered.",
            "ar": "DSCR = NOI ÷ خدمة الدين، ودون 1.0 مرة لا يُغطّى القرض."
          },
          "source": {
            "title": "Investopedia: Debt-Service Coverage Ratio (DSCR)",
            "url": "https://www.investopedia.com/terms/d/dscr.asp"
          },
          "terms": [
            "dscr",
            "noi"
          ]
        },
        {
          "id": "uw-i-c02",
          "title": {
            "en": "LTC vs LTV in underwriting",
            "ar": "LTC مقابل LTV في التحليل"
          },
          "body": {
            "en": "Loan-to-cost (LTC) divides the loan by total project cost: purchase plus renovation and, depending on the lender, closing costs, interest reserves and fees. Loan-to-value (LTV) divides it by appraised value. For a stabilised purchase, cost and value are close, so the two ratios are similar. For a renovation or development, value should end up above cost, so a loan can be high on LTC but moderate on LTV. Bridge lenders often limit both: a percentage of cost and a percentage of as-stabilised value. Always check what the lender includes in “cost”, as definitions differ.",
            "ar": "تقسم نسبة القرض إلى التكلفة (LTC) القرض على إجمالي تكلفة المشروع: الشراء والتجديد، وبحسب المقرض تكاليف الإغلاق واحتياطيات الفائدة والرسوم. أما نسبة القرض إلى القيمة (LTV) فتقسمه على القيمة المقدّرة. وفي شراء عقار مستقر تتقارب التكلفة والقيمة فتتشابه النسبتان، أما في التجديد أو التطوير فيُفترض أن تتجاوز القيمة التكلفة في النهاية، فقد يكون القرض مرتفعًا بمقياس LTC ومعتدلًا بمقياس LTV. وغالبًا ما يقيّد المقرضون الجسريون الاثنين: نسبة من التكلفة ونسبة من القيمة بعد الاستقرار. فتحقق دائمًا مما يدرجه المقرض في “التكلفة” لأن التعريفات تختلف."
          },
          "takeaway": {
            "en": "LTC anchors to what you spend; LTV anchors to what it is worth.",
            "ar": "LTC يرتكز على ما تنفقه، وLTV على ما يساويه العقار."
          },
          "source": {
            "title": "Investopedia: Loan-to-Value (LTV) Ratio",
            "url": "https://www.investopedia.com/terms/l/loantovalue.asp"
          },
          "terms": [
            "ltc",
            "ltv",
            "bridge"
          ]
        },
        {
          "id": "uw-i-c03",
          "title": {
            "en": "Yield on cost",
            "ar": "العائد على التكلفة"
          },
          "body": {
            "en": "Yield on cost is stabilised NOI divided by all-in cost. It tells you the unlevered income yield on what you actually spent, once the business plan is done. If a project costs 20,000,000 in total and should stabilise at 1,300,000 of NOI, the yield on cost is 6.5%. Compare it with the market cap rate for similar stabilised assets: if those trade at 5.5%, the project may be worth more than it cost. The difference is sometimes called the development or value-creation spread. A thin spread means little room for cost overruns, slower lease-up or a higher exit cap.",
            "ar": "العائد على التكلفة هو NOI المستقر مقسومًا على التكلفة الشاملة، ويخبرك بعائد الدخل دون رافعة على ما أنفقته فعلًا بعد إنجاز خطة العمل. فإذا كلّف مشروع 20,000,000 إجمالًا ويُتوقع أن يستقر عند NOI قدره 1,300,000، فالعائد على التكلفة 6.5%. وقارنه بمعدل الرسملة السوقي لأصول مستقرة مماثلة: فإذا كانت تُتداول بـ 5.5%، فقد تفوق قيمة المشروع تكلفته. ويُسمى الفرق أحيانًا هامش التطوير أو هامش خلق القيمة. والهامش الضيق يعني مجالًا ضئيلًا لتجاوز التكاليف أو بطء التأجير أو ارتفاع معدل الخروج."
          },
          "takeaway": {
            "en": "Yield on cost minus market cap rate is the value-creation margin.",
            "ar": "العائد على التكلفة ناقص معدل السوق هو هامش خلق القيمة."
          },
          "source": {
            "title": "Investopedia: Capitalization Rate",
            "url": "https://www.investopedia.com/terms/c/capitalizationrate.asp"
          },
          "terms": [
            "yield-on-cost",
            "cap-rate"
          ]
        },
        {
          "id": "uw-i-c04",
          "title": {
            "en": "T-12, T-3, pro forma and mark-to-market",
            "ar": "T-12 وT-3 والتوقعات وإعادة التسعير بسعر السوق"
          },
          "body": {
            "en": "A T-12 shows the last twelve months of actual operations; a T-3 shows the last three months, often annualised (multiplied by four) to capture recent changes. A T-3 can reveal a recent rent increase, but it can also hide seasonal costs, so compare both. A pro forma projects future income and expenses under a plan. In-place rent is what current leases pay; mark-to-market rent assumes leases reset to current market rent. Underwriting in-place rent first, then layering in mark-to-market only as leases realistically turn over, avoids paying today for income that may not arrive.",
            "ar": "تُظهر بيانات T-12 التشغيل الفعلي لآخر اثني عشر شهرًا، وتُظهر T-3 آخر ثلاثة أشهر، وغالبًا تُحوَّل إلى سنة (بالضرب في أربعة) لالتقاط التغيرات الحديثة. وقد تكشف T-3 زيادة إيجار حديثة، لكنها قد تخفي تكاليف موسمية، فقارن بين الاثنين. أما التوقعات (برو فورما) فتسقط الدخل والمصروفات المستقبلية وفق خطة. والإيجار القائم هو ما تدفعه العقود الحالية، بينما يفترض إيجار السوق إعادة تسعير العقود إلى مستوى السوق الحالي. وتحليل الإيجار القائم أولًا، ثم إضافة إعادة التسعير تدريجيًا مع تجدد العقود فعليًا، يجنّبك دفع ثمن اليوم لدخل قد لا يأتي."
          },
          "takeaway": {
            "en": "Underwrite in-place income first; add market upside only as leases turn.",
            "ar": "حلّل الدخل القائم أولًا، وأضف ارتفاع السوق فقط مع تجدد العقود."
          },
          "source": {
            "title": "Investopedia: Trailing 12 Months (TTM)",
            "url": "https://www.investopedia.com/terms/t/ttm.asp"
          },
          "terms": [
            "t12",
            "proforma"
          ]
        },
        {
          "id": "uw-i-c05",
          "title": {
            "en": "Reserves and the PCA",
            "ar": "الاحتياطيات وتقييم حالة العقار"
          },
          "body": {
            "en": "Reserves are cash set aside for known future needs. Replacement reserves cover recurring capital items and are often modelled per unit or per square metre per year. Some lenders also require upfront reserves for immediate repairs, taxes, insurance or interest. The property condition assessment (PCA) is the main evidence for sizing capital needs: it lists immediate repairs and a schedule of replacements over coming years. If the PCA shows large near-term needs, an underwriter may raise reserves, add a CapEx budget, or reduce the price. Reserves reduce cash available for distribution, so they belong in the cash-flow model.",
            "ar": "الاحتياطيات نقد يُجنَّب لاحتياجات مستقبلية معروفة. وتغطي احتياطيات الاستبدال البنود الرأسمالية المتكررة، وتُنمذج غالبًا لكل وحدة أو لكل متر مربع سنويًا. ويشترط بعض المقرضين أيضًا احتياطيات مقدمة للإصلاحات العاجلة أو الضرائب أو التأمين أو الفائدة. وتقييم حالة العقار (PCA) هو الدليل الرئيسي لتحديد الاحتياجات الرأسمالية، إذ يسرد الإصلاحات العاجلة وجدول الاستبدال للسنوات القادمة. فإذا أظهر احتياجات كبيرة قريبة، قد يرفع المحلل الاحتياطيات أو يضيف ميزانية نفقات رأسمالية أو يخفض السعر. والاحتياطيات تقلل النقد المتاح للتوزيع، فمكانها في نموذج التدفقات النقدية."
          },
          "takeaway": {
            "en": "The PCA sizes capital needs; reserves fund them over time.",
            "ar": "PCA يحدد الاحتياجات الرأسمالية، والاحتياطيات تموّلها بمرور الوقت."
          },
          "source": {
            "title": "Investopedia: Capital Expenditure (CapEx)",
            "url": "https://www.investopedia.com/terms/c/capitalexpenditure.asp"
          },
          "terms": [
            "replacement-reserve",
            "pca",
            "capex"
          ]
        },
        {
          "id": "uw-i-c06",
          "title": {
            "en": "Amortisation and interest-only",
            "ar": "الإطفاء والفائدة فقط"
          },
          "body": {
            "en": "An amortising loan has level payments that include both interest and principal. Early on, most of each payment is interest because the balance is high; over time the principal share grows. On a 1,000,000 loan at 6%, the first monthly interest charge is 1,000,000 × 6% ÷ 12 = 5,000. An interest-only (IO) loan pays only interest, so the payment is lower and the balance does not fall. Many commercial loans combine an IO period with later amortisation, and many have a balloon: a large balance due at maturity because the amortisation schedule is longer than the loan term.",
            "ar": "للقرض المطفأ أقساط متساوية تشمل الفائدة والأصل معًا. وفي البداية يكون معظم القسط فائدة لأن الرصيد مرتفع، ثم تكبر حصة الأصل مع الوقت. فعلى قرض 1,000,000 بنسبة 6% تكون فائدة الشهر الأول 1,000,000 × 6% ÷ 12 = 5,000. أما القرض بفائدة فقط فيدفع الفائدة وحدها، فيكون القسط أقل ولا ينخفض الرصيد. وتجمع قروض تجارية كثيرة بين فترة فائدة فقط ثم إطفاء لاحق، ولكثير منها دفعة نهائية كبيرة (بالون): رصيد كبير يُستحق عند الاستحقاق لأن جدول الإطفاء أطول من مدة القرض."
          },
          "takeaway": {
            "en": "Early payments are mostly interest; IO keeps the balance flat.",
            "ar": "الأقساط الأولى فائدة في معظمها، والفائدة فقط تُبقي الرصيد ثابتًا."
          },
          "source": {
            "title": "Investopedia: Amortization",
            "url": "https://www.investopedia.com/terms/a/amortization.asp"
          },
          "terms": []
        },
        {
          "id": "uw-i-c07",
          "title": {
            "en": "Debt yield",
            "ar": "عائد الدين"
          },
          "body": {
            "en": "Debt yield is NOI divided by the loan amount. A 10,000,000 loan on a property with NOI of 800,000 has an 8% debt yield. It answers: if the lender had to take the property, what income yield would it earn on its loan? Unlike DSCR, it does not depend on the interest rate or amortisation; unlike LTV, it does not depend on an appraiser’s cap rate. That makes it a steady check when rates or values are unusual. Lenders that use it set their own minimums, which change with market conditions and property type.",
            "ar": "عائد الدين هو NOI مقسومًا على مبلغ القرض. فقرض 10,000,000 على عقار له NOI قدره 800,000 يحقق عائد دين 8%. وهو يجيب عن سؤال: لو اضطر المقرض إلى أخذ العقار، فما عائد الدخل الذي سيحققه على قرضه؟ وبخلاف DSCR لا يعتمد على سعر الفائدة أو الإطفاء، وبخلاف LTV لا يعتمد على معدل الرسملة لدى المثمّن، مما يجعله فحصًا ثابتًا حين تكون الفائدة أو القيم غير معتادة. ويضع المقرضون الذين يستخدمونه حدودهم الدنيا الخاصة، وهي تتغير مع ظروف السوق ونوع العقار."
          },
          "takeaway": {
            "en": "Debt yield = NOI ÷ loan, independent of rates and cap rates.",
            "ar": "عائد الدين = NOI ÷ القرض، مستقل عن الفائدة ومعدلات الرسملة."
          },
          "source": {
            "title": "Investopedia: Debt-Service Coverage Ratio (DSCR)",
            "url": "https://www.investopedia.com/terms/d/dscr.asp"
          },
          "terms": [
            "debt-yield"
          ]
        },
        {
          "id": "uw-i-c08",
          "title": {
            "en": "Equity multiple vs IRR",
            "ar": "مضاعف حقوق الملكية مقابل معدل العائد الداخلي"
          },
          "body": {
            "en": "Equity multiple = total distributions ÷ total equity invested. It measures size of return without regard to time. IRR is the annual discount rate that sets the net present value of all equity cash flows to zero, so it captures timing. A deal that turns 1,000,000 into 1,500,000 has a 1.5x multiple whether it takes two years or ten, but its IRR is far higher over two years. Investors who need cash back soon may favour IRR; those focused on total wealth may favour multiple. Reporting both, plus the hold period, gives a fuller picture.",
            "ar": "مضاعف حقوق الملكية = إجمالي التوزيعات ÷ إجمالي الملكية المستثمرة، وهو يقيس حجم العائد بغض النظر عن الوقت. أما IRR فهو معدل الخصم السنوي الذي يجعل صافي القيمة الحالية لكل تدفقات الملكية صفرًا، فيلتقط التوقيت. فالصفقة التي تحوّل 1,000,000 إلى 1,500,000 لها مضاعف 1.5 مرة سواء استغرقت سنتين أو عشرًا، لكن IRR أعلى بكثير على سنتين. وقد يفضّل المستثمرون الذين يحتاجون النقد قريبًا IRR، ويفضّل المركزون على الثروة الإجمالية المضاعف. وعرض الاثنين مع فترة الاحتفاظ يعطي صورة أكمل."
          },
          "takeaway": {
            "en": "Multiple measures size; IRR measures size and speed.",
            "ar": "المضاعف يقيس الحجم، وIRR يقيس الحجم والسرعة."
          },
          "source": {
            "title": "Investopedia: Internal Rate of Return (IRR)",
            "url": "https://www.investopedia.com/terms/i/irr.asp"
          },
          "terms": [
            "equity-multiple",
            "irr"
          ]
        },
        {
          "id": "uw-i-c09",
          "title": {
            "en": "Sensitivity tables",
            "ar": "جداول الحساسية"
          },
          "body": {
            "en": "A sensitivity table shows how one output, such as IRR or value, changes when one or two inputs change. A common grid puts exit cap rate on one axis and rent growth on the other, with IRR in each cell. Others test vacancy, interest rates or renovation cost. The point is not to predict which cell will happen but to see where the deal breaks: at what exit cap does equity lose money, or at what rate does DSCR fall below the loan covenant? Underwriters often pair sensitivity tables with a few named scenarios, such as base, downside and severe downside.",
            "ar": "يبيّن جدول الحساسية كيف يتغير مُخرَج واحد، مثل IRR أو القيمة، عند تغيّر مدخل أو مدخلين. ومن الجداول الشائعة وضع معدل الخروج على محور ونمو الإيجار على الآخر وIRR في كل خلية، وتختبر جداول أخرى الشغور أو الفائدة أو تكلفة التجديد. والهدف ليس توقع الخلية التي ستحدث، بل رؤية نقطة انكسار الصفقة: عند أي معدل خروج تخسر الملكية، أو عند أي سعر فائدة تنخفض DSCR تحت شرط القرض؟ وغالبًا يقرن المحللون جداول الحساسية بسيناريوهات مسماة، مثل الأساسي والسلبي والسلبي الحاد."
          },
          "takeaway": {
            "en": "Sensitivity tables show where a deal breaks, not where it will land.",
            "ar": "جداول الحساسية تُظهر أين تنكسر الصفقة لا أين ستستقر."
          },
          "source": {
            "title": "Investopedia: Sensitivity Analysis",
            "url": "https://www.investopedia.com/terms/s/sensitivityanalysis.asp"
          },
          "terms": [
            "irr",
            "cap-rate"
          ]
        }
      ],
      "questions": [
        {
          "id": "uw-i-q01",
          "type": "calc",
          "q": {
            "en": "NOI is 750,000 and annual debt service is 600,000. What is the DSCR, in x?",
            "ar": "NOI قدره 750,000 وخدمة الدين السنوية 600,000. ما DSCR (x)؟"
          },
          "answer": 1.25,
          "tolerance": 0.01,
          "unit": "x",
          "decimals": 2,
          "explain": {
            "en": "DSCR = NOI ÷ debt service = 750,000 ÷ 600,000 = 1.25x.",
            "ar": "DSCR = NOI ÷ خدمة الدين = 750,000 ÷ 600,000 = 1.25 مرة."
          },
          "terms": [
            "dscr"
          ]
        },
        {
          "id": "uw-i-q02",
          "type": "mc",
          "q": {
            "en": "A property’s DSCR is 0.9x. What does that mean?",
            "ar": "نسبة DSCR لعقار 0.9 مرة. ماذا يعني ذلك؟"
          },
          "options": {
            "en": [
              "The loan is 90% of value",
              "NOI covers only 90% of debt service, so operations alone cannot pay the loan",
              "The property is 90% occupied",
              "The interest rate is 0.9%"
            ],
            "ar": [
              "القرض 90% من القيمة",
              "يغطي NOI فقط 90% من خدمة الدين، فلا يكفي التشغيل وحده لسداد القرض",
              "العقار مشغول بنسبة 90%",
              "سعر الفائدة 0.9%"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Below 1.0x, there is a cash shortfall after debt service that must be covered from reserves or new equity.",
            "ar": "دون 1.0 مرة يوجد عجز نقدي بعد خدمة الدين يجب تغطيته من الاحتياطيات أو ملكية جديدة."
          },
          "terms": [
            "dscr"
          ]
        },
        {
          "id": "uw-i-q03",
          "type": "mc",
          "q": {
            "en": "NOI is 900,000 and a lender requires a minimum 1.25x DSCR. What is the maximum annual debt service?",
            "ar": "NOI قدره 900,000 ويشترط المقرض DSCR بحد أدنى 1.25 مرة. ما أقصى خدمة دين سنوية؟"
          },
          "options": {
            "en": [
              "1,125,000",
              "720,000",
              "900,000",
              "675,000"
            ],
            "ar": [
              "1,125,000",
              "720,000",
              "900,000",
              "675,000"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Max debt service = NOI ÷ DSCR = 900,000 ÷ 1.25 = 720,000. Multiplying gives 1,125,000, a common slip.",
            "ar": "أقصى خدمة دين = NOI ÷ DSCR = 900,000 ÷ 1.25 = 720,000. والضرب يعطي 1,125,000، وهو خطأ شائع."
          },
          "terms": [
            "dscr"
          ]
        },
        {
          "id": "uw-i-q04",
          "type": "calc",
          "q": {
            "en": "Total project cost (purchase plus renovation) is 20,000,000. The loan is 14,000,000. What is the LTC, in percent?",
            "ar": "إجمالي تكلفة المشروع (الشراء والتجديد) 20,000,000، والقرض 14,000,000. ما نسبة LTC بالنسبة المئوية؟"
          },
          "answer": 70,
          "tolerance": 0.1,
          "unit": "%",
          "decimals": 0,
          "explain": {
            "en": "LTC = loan ÷ total cost = 14,000,000 ÷ 20,000,000 = 70%.",
            "ar": "LTC = القرض ÷ التكلفة الإجمالية = 14,000,000 ÷ 20,000,000 = 70%."
          },
          "terms": [
            "ltc"
          ]
        },
        {
          "id": "uw-i-q05",
          "type": "mc",
          "q": {
            "en": "The same 14,000,000 loan sits on a property later appraised at 25,000,000. What is the LTV?",
            "ar": "القرض نفسه البالغ 14,000,000 على عقار قُدّرت قيمته لاحقًا بـ 25,000,000. ما نسبة LTV؟"
          },
          "options": {
            "en": [
              "56%",
              "70%",
              "179%",
              "44%"
            ],
            "ar": [
              "56%",
              "70%",
              "179%",
              "44%"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "LTV = 14,000,000 ÷ 25,000,000 = 56%. LTC was 70% because cost was lower than finished value.",
            "ar": "LTV = 14,000,000 ÷ 25,000,000 = 56%. وكانت LTC بنسبة 70% لأن التكلفة أقل من القيمة بعد الإنجاز."
          },
          "terms": [
            "ltv",
            "ltc"
          ]
        },
        {
          "id": "uw-i-q06",
          "type": "calc",
          "q": {
            "en": "A project costs 20,000,000 all-in and is expected to stabilise at NOI of 1,300,000. What is the yield on cost, in percent?",
            "ar": "مشروع تكلفته الشاملة 20,000,000 ويُتوقع أن يستقر عند NOI قدره 1,300,000. ما العائد على التكلفة بالنسبة المئوية؟"
          },
          "answer": 6.5,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "Yield on cost = 1,300,000 ÷ 20,000,000 = 6.5%.",
            "ar": "العائد على التكلفة = 1,300,000 ÷ 20,000,000 = 6.5%."
          },
          "terms": [
            "yield-on-cost"
          ]
        },
        {
          "id": "uw-i-q07",
          "type": "mc",
          "q": {
            "en": "Yield on cost is 6.5% and stabilised assets trade at a 5.5% cap rate. What is the value-creation spread?",
            "ar": "العائد على التكلفة 6.5% والأصول المستقرة تُتداول بمعدل رسملة 5.5%. ما هامش خلق القيمة؟"
          },
          "options": {
            "en": [
              "12 percentage points",
              "5.5 percentage points",
              "0.5 percentage points",
              "1.0 percentage point"
            ],
            "ar": [
              "12 نقطة مئوية",
              "5.5 نقطة مئوية",
              "0.5 نقطة مئوية",
              "1.0 نقطة مئوية"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Spread = 6.5% − 5.5% = 1.0 percentage point. It is a cushion for cost overruns or a higher exit cap, not a guaranteed profit.",
            "ar": "الهامش = 6.5% − 5.5% = 1.0 نقطة مئوية، وهو وسادة لتجاوز التكاليف أو ارتفاع معدل الخروج لا ربح مضمون."
          },
          "terms": [
            "yield-on-cost",
            "cap-rate"
          ]
        },
        {
          "id": "uw-i-q08",
          "type": "calc",
          "q": {
            "en": "A property’s last three months (T-3) of rental income total 300,000. What is the T-3 annualised income, in dollars?",
            "ar": "بلغ دخل الإيجار لعقار في آخر ثلاثة أشهر (T-3) مجموع 300,000. ما الدخل السنوي المحوّل من T-3 بالدولار؟"
          },
          "answer": 1200000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Annualised T-3 = 300,000 × 4 = 1,200,000. Compare with the T-12 to spot trends or seasonality.",
            "ar": "T-3 السنوي = 300,000 × 4 = 1,200,000. وقارنه بـ T-12 لرصد الاتجاهات أو الموسمية."
          },
          "terms": [
            "t12"
          ]
        },
        {
          "id": "uw-i-q09",
          "type": "mc",
          "q": {
            "en": "Why might an underwriter distrust a T-3 annualised figure that is much higher than the T-12?",
            "ar": "لماذا قد يشكك المحلل في رقم T-3 السنوي إذا كان أعلى بكثير من T-12؟"
          },
          "options": {
            "en": [
              "T-3 is always wrong",
              "Three months may miss seasonal costs, one-off income or a temporary occupancy spike",
              "T-12 includes debt service",
              "Lenders never accept T-3"
            ],
            "ar": [
              "لأن T-3 خاطئة دائمًا",
              "لأن ثلاثة أشهر قد تُغفل التكاليف الموسمية أو الدخل لمرة واحدة أو ارتفاعًا مؤقتًا في الإشغال",
              "لأن T-12 تشمل خدمة الدين",
              "لأن المقرضين لا يقبلون T-3 أبدًا"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "A short window can be unrepresentative. A real rent increase will also show in rent roll and lease data; check that it does.",
            "ar": "النافذة القصيرة قد لا تكون ممثلة. وأي زيادة إيجار حقيقية ستظهر في كشف الإيجارات وبيانات العقود أيضًا، فتحقق من ذلك."
          },
          "terms": [
            "t12"
          ]
        },
        {
          "id": "uw-i-q10",
          "type": "mc",
          "q": {
            "en": "What is the difference between in-place and mark-to-market rent?",
            "ar": "ما الفرق بين الإيجار القائم والإيجار بسعر السوق؟"
          },
          "options": {
            "en": [
              "In-place is what current leases pay; mark-to-market assumes rents reset to today’s market level",
              "They are always equal",
              "Mark-to-market is the rent after vacancy",
              "In-place includes CapEx"
            ],
            "ar": [
              "القائم ما تدفعه العقود الحالية، وبسعر السوق يفترض إعادة الإيجارات إلى مستوى السوق اليوم",
              "هما متساويان دائمًا",
              "الإيجار بسعر السوق هو الإيجار بعد الشغور",
              "الإيجار القائم يشمل CapEx"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "The gap is upside only if leases can actually reset, which depends on lease terms, turnover and local rules.",
            "ar": "الفارق مكسب محتمل فقط إذا أمكن إعادة تسعير العقود فعلًا، وهذا يعتمد على شروط العقود والتبدّل والقواعد المحلية."
          },
          "terms": [
            "proforma"
          ]
        },
        {
          "id": "uw-i-q11",
          "type": "mc",
          "q": {
            "en": "A PCA identifies 500,000 of immediate repairs. What is a typical underwriting response?",
            "ar": "حدد تقييم حالة العقار (PCA) إصلاحات عاجلة بقيمة 500,000. ما الاستجابة التحليلية المعتادة؟"
          },
          "options": {
            "en": [
              "Add it to NOI",
              "Ignore it until the next owner",
              "Fund it through an upfront reserve or CapEx budget, or negotiate the price",
              "Count it as other income"
            ],
            "ar": [
              "إضافته إلى NOI",
              "تجاهله حتى المالك التالي",
              "تمويله عبر احتياطي مقدم أو ميزانية نفقات رأسمالية، أو التفاوض على السعر",
              "احتسابه دخلًا آخر"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Lenders often require immediate-repair reserves at closing, and buyers include the cost in their uses or price.",
            "ar": "يشترط المقرضون غالبًا احتياطيات للإصلاحات العاجلة عند الإغلاق، ويدرج المشترون التكلفة في الاستخدامات أو السعر."
          },
          "terms": [
            "pca",
            "capex"
          ]
        },
        {
          "id": "uw-i-q12",
          "type": "calc",
          "q": {
            "en": "A 200-unit property is underwritten with a replacement reserve of 250 per unit per year. What is the annual reserve, in dollars?",
            "ar": "يُحلَّل عقار من 200 وحدة باحتياطي استبدال قدره 250 لكل وحدة سنويًا. ما الاحتياطي السنوي بالدولار؟"
          },
          "answer": 50000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Reserve = 200 × 250 = 50,000 a year.",
            "ar": "الاحتياطي = 200 × 250 = 50,000 سنويًا."
          },
          "terms": [
            "replacement-reserve"
          ]
        },
        {
          "id": "uw-i-q13",
          "type": "calc",
          "q": {
            "en": "A 1,000,000 amortising loan has a 6% annual interest rate, paid monthly. How much interest is charged in the first month, in dollars?",
            "ar": "قرض مطفأ بقيمة 1,000,000 بسعر فائدة سنوي 6% يُدفع شهريًا. كم الفائدة المحتسبة في الشهر الأول بالدولار؟"
          },
          "answer": 5000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Monthly interest = 1,000,000 × 6% ÷ 12 = 5,000. The rest of the first payment reduces principal.",
            "ar": "الفائدة الشهرية = 1,000,000 × 6% ÷ 12 = 5,000. وبقية القسط الأول تخفض الأصل."
          },
          "terms": []
        },
        {
          "id": "uw-i-q14",
          "type": "mc",
          "q": {
            "en": "Over the life of a level-payment amortising loan, how does each payment’s mix change?",
            "ar": "على مدى عمر قرض مطفأ بأقساط متساوية، كيف يتغير تكوين كل قسط؟"
          },
          "options": {
            "en": [
              "It stays half interest, half principal",
              "The interest share rises over time",
              "Payments become interest-only after year one",
              "The principal share rises over time as the balance falls"
            ],
            "ar": [
              "يبقى نصفه فائدة ونصفه أصلًا",
              "ترتفع حصة الفائدة مع الوقت",
              "تصبح الأقساط فائدة فقط بعد السنة الأولى",
              "ترتفع حصة الأصل مع الوقت لانخفاض الرصيد"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Interest is charged on the outstanding balance. As it falls, less of the fixed payment is interest and more is principal.",
            "ar": "تُحتسب الفائدة على الرصيد القائم، ومع انخفاضه يقل الجزء المخصص للفائدة من القسط الثابت ويزيد جزء الأصل."
          },
          "terms": []
        },
        {
          "id": "uw-i-q15",
          "type": "mc",
          "q": {
            "en": "A 5,000,000 loan is interest-only at 6%. What is the annual debt service?",
            "ar": "قرض بقيمة 5,000,000 بفائدة فقط بنسبة 6%. ما خدمة الدين السنوية؟"
          },
          "options": {
            "en": [
              "300,000",
              "25,000",
              "500,000",
              "360,000"
            ],
            "ar": [
              "300,000",
              "25,000",
              "500,000",
              "360,000"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "IO debt service = 5,000,000 × 6% = 300,000. No principal is repaid, so the balance stays 5,000,000.",
            "ar": "خدمة الدين بفائدة فقط = 5,000,000 × 6% = 300,000. ولا يُسدد أصل، فيبقى الرصيد 5,000,000."
          },
          "terms": [
            "dscr"
          ]
        },
        {
          "id": "uw-i-q16",
          "type": "calc",
          "q": {
            "en": "NOI is 800,000 and the loan is 10,000,000. What is the debt yield, in percent?",
            "ar": "NOI قدره 800,000 والقرض 10,000,000. ما عائد الدين بالنسبة المئوية؟"
          },
          "answer": 8,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "Debt yield = NOI ÷ loan = 800,000 ÷ 10,000,000 = 8%.",
            "ar": "عائد الدين = NOI ÷ القرض = 800,000 ÷ 10,000,000 = 8%."
          },
          "terms": [
            "debt-yield"
          ]
        },
        {
          "id": "uw-i-q17",
          "type": "mc",
          "q": {
            "en": "Which loan metric does NOT depend on the interest rate or the appraiser’s cap rate?",
            "ar": "أي مقياس للقرض لا يعتمد على سعر الفائدة أو معدل الرسملة لدى المثمّن؟"
          },
          "options": {
            "en": [
              "DSCR",
              "LTV",
              "Debt yield",
              "Loan constant"
            ],
            "ar": [
              "نسبة تغطية خدمة الدين (DSCR)",
              "نسبة القرض إلى القيمة (LTV)",
              "عائد الدين",
              "ثابت القرض"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Debt yield uses only NOI and loan amount. DSCR and loan constant depend on the rate; LTV depends on appraised value.",
            "ar": "يستخدم عائد الدين NOI ومبلغ القرض فقط. أما DSCR وثابت القرض فيعتمدان على الفائدة، وLTV يعتمد على القيمة المقدّرة."
          },
          "terms": [
            "debt-yield",
            "dscr",
            "ltv"
          ]
        },
        {
          "id": "uw-i-q18",
          "type": "calc",
          "q": {
            "en": "Investors contribute 1,000,000 and receive 1,500,000 in total distributions. What is the equity multiple, in x?",
            "ar": "ساهم المستثمرون بـ 1,000,000 واستلموا إجمالي توزيعات 1,500,000. ما مضاعف حقوق الملكية (x)؟"
          },
          "answer": 1.5,
          "tolerance": 0.01,
          "unit": "x",
          "decimals": 2,
          "explain": {
            "en": "Equity multiple = 1,500,000 ÷ 1,000,000 = 1.5x.",
            "ar": "مضاعف حقوق الملكية = 1,500,000 ÷ 1,000,000 = 1.5 مرة."
          },
          "terms": [
            "equity-multiple"
          ]
        },
        {
          "id": "uw-i-q19",
          "type": "mc",
          "q": {
            "en": "Two deals each return 1.5x. Deal X does it in 2 years, Deal Y in 6 years. Which statement is right?",
            "ar": "تعيد صفقتان كل منهما 1.5 مرة؛ الصفقة X خلال سنتين والصفقة Y خلال 6 سنوات. أي عبارة صحيحة؟"
          },
          "options": {
            "en": [
              "Same multiple, so same IRR",
              "Deal Y has the higher IRR",
              "Deal X has the higher IRR",
              "IRR is undefined for both"
            ],
            "ar": [
              "المضاعف نفسه، إذن IRR نفسه",
              "للصفقة Y معدل IRR أعلى",
              "للصفقة X معدل IRR أعلى",
              "IRR غير معرّف لكليهما"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "The same gain over a shorter time means a higher annual rate. Multiple ignores time; IRR does not.",
            "ar": "المكسب نفسه في وقت أقصر يعني معدلًا سنويًا أعلى. فالمضاعف يتجاهل الوقت، وIRR لا يتجاهله."
          },
          "terms": [
            "irr",
            "equity-multiple"
          ]
        },
        {
          "id": "uw-i-q20",
          "type": "mc",
          "q": {
            "en": "What is the main purpose of a sensitivity table with exit cap on one axis and rent growth on the other?",
            "ar": "ما الغرض الرئيسي من جدول حساسية يضع معدل الخروج على محور ونمو الإيجار على الآخر؟"
          },
          "options": {
            "en": [
              "To predict the exact future IRR",
              "To satisfy accounting rules",
              "To replace due diligence",
              "To see which combinations of assumptions make the deal fail or succeed"
            ],
            "ar": [
              "توقع IRR المستقبلي بدقة",
              "استيفاء القواعد المحاسبية",
              "الاستغناء عن الفحص",
              "رؤية تركيبات الافتراضات التي تُفشل الصفقة أو تُنجحها"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Sensitivity analysis maps outcomes across assumptions to find break points. It does not forecast which outcome will occur.",
            "ar": "يرسم تحليل الحساسية النتائج عبر الافتراضات لإيجاد نقاط الانكسار، ولا يتوقع أي نتيجة ستحدث."
          },
          "terms": [
            "cap-rate",
            "irr"
          ]
        },
        {
          "id": "uw-i-q21",
          "type": "mc",
          "q": {
            "en": "In a bridge-loan deal, what should the underwriter test most carefully?",
            "ar": "في صفقة بقرض جسري، ما الذي يجب أن يختبره المحلل بأكبر عناية؟"
          },
          "options": {
            "en": [
              "Whether stabilised NOI will support a refinance or sale large enough to repay the bridge before maturity",
              "Whether the bridge loan has a 30-year term",
              "Whether the property has any vacancy today",
              "Only the year-one cash-on-cash"
            ],
            "ar": [
              "هل سيدعم NOI المستقر إعادة تمويل أو بيعًا يكفي لسداد الجسري قبل الاستحقاق",
              "هل مدة القرض الجسري 30 عامًا",
              "هل في العقار أي شغور اليوم",
              "العائد على النقد في السنة الأولى فقط"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Bridge loans are short. The plan only works if the exit (refinance or sale) is achievable on time and at the assumed terms.",
            "ar": "القروض الجسرية قصيرة، والخطة لا تنجح إلا إذا أمكن الخروج (إعادة تمويل أو بيع) في الوقت وبالشروط المفترضة."
          },
          "terms": [
            "bridge"
          ]
        },
        {
          "id": "uw-i-q22",
          "type": "mc",
          "q": {
            "en": "What is a balloon payment?",
            "ar": "ما الدفعة النهائية الكبيرة (البالون)؟"
          },
          "options": {
            "en": [
              "A monthly interest charge",
              "A fee paid to the broker",
              "A large remaining balance due at maturity because the loan is not fully amortised over its term",
              "A refund of reserves"
            ],
            "ar": [
              "رسوم فائدة شهرية",
              "رسوم تُدفع للوسيط",
              "رصيد متبقٍ كبير يُستحق عند الاستحقاق لأن القرض لم يُطفأ بالكامل خلال مدته",
              "استرداد للاحتياطيات"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Many commercial loans amortise on a longer schedule than their term, or are interest-only, so a balloon is due at maturity and must be refinanced or repaid.",
            "ar": "تُطفأ قروض تجارية كثيرة على جدول أطول من مدتها أو تكون بفائدة فقط، فتُستحق دفعة كبيرة عند الاستحقاق يجب إعادة تمويلها أو سدادها."
          },
          "terms": []
        }
      ]
    },
    "advanced": {
      "cards": [
        {
          "id": "uw-a-c01",
          "title": {
            "en": "Going-in cap and exit cap",
            "ar": "معدل الرسملة عند الدخول والخروج"
          },
          "body": {
            "en": "The going-in cap rate is NOI in the first year, or sometimes in-place NOI, divided by the purchase price. The exit cap, or terminal cap, is the rate used to convert expected NOI in the year of sale into a residual value: sale price ≈ NOI_exit ÷ exit cap, before selling costs. An investor who underwrites an exit cap lower than the going-in cap is assuming that buyers will pay more for each unit of NOI later, which may or may not happen. A higher exit cap is a more conservative exit. Cap rates are not a promise of IRR. They are a snapshot of income versus price at two different dates, and they ignore the path of cash in between.",
            "ar": "معدل الرسملة عند الدخول هو صافي الدخل التشغيلي في السنة الأولى، أو أحيانًا الدخل القائم، مقسومًا على سعر الشراء. أما معدل الخروج (أو النهائي) فهو المعدل المستخدم لتحويل NOI المتوقع في سنة البيع إلى قيمة متبقية: سعر البيع ≈ NOI عند الخروج ÷ معدل الخروج، قبل تكاليف البيع. والمستثمر الذي يفترض معدل خروج أدنى من معدل الدخول يفترض أن المشترين سيدفعون أكثر لكل وحدة من NOI لاحقًا، وقد يحدث ذلك أو لا يحدث. ومعدل خروج أعلى أكثر تحفظًا. ومعدلات الرسملة ليست وعدًا بـ IRR، بل لقطة للدخل مقابل السعر في تاريخين، وتتجاهل مسار النقد بينهما."
          },
          "takeaway": {
            "en": "Going-in cap prices the entry; exit cap prices the residual. They need not be equal.",
            "ar": "معدل الدخول يسعّر الشراء، ومعدل الخروج يسعّر القيمة المتبقية، وقد لا يتساويان."
          },
          "source": {
            "title": "Investopedia: Capitalization Rate",
            "url": "https://www.investopedia.com/terms/c/capitalizationrate.asp"
          },
          "terms": [
            "cap-rate",
            "noi"
          ]
        },
        {
          "id": "uw-a-c02",
          "title": {
            "en": "Yield on cost versus going-in cap",
            "ar": "العائد على التكلفة مقابل معدل الرسملة عند الدخول"
          },
          "body": {
            "en": "Yield on cost is stabilised NOI divided by total project cost, including purchase price, capital expenditure, fees and usually interest during a renovation or development. Going-in cap uses current or first-year NOI and the purchase price only. On a value-add deal the two can differ a lot: you may buy at a 5% going-in cap and underwrite an 8% yield on cost after spending to raise NOI. The spread is the reward you hope to earn for the work and the risk. It is not locked in. Cost overruns, slower lease-up or a weaker rent market can shrink or erase it. Compare like with like: both figures should use a consistent definition of NOI.",
            "ar": "العائد على التكلفة هو NOI المستقر مقسومًا على إجمالي تكلفة المشروع، بما في ذلك سعر الشراء والنفقات الرأسمالية والرسوم وغالبًا الفائدة أثناء التجديد أو التطوير. أما معدل الرسملة عند الدخول فيستخدم NOI الحالي أو لسنة أولى وسعر الشراء فقط. وفي صفقة قيمة مضافة قد يختلف الرقمان كثيرًا: فقد تشتري بمعدل دخول 5% وتفترض عائدًا على التكلفة 8% بعد الإنفاق لرفع NOI. وهذا الفارق هو المكافأة التي تأملها مقابل العمل والمخاطر، وهو غير مضمون. فتجاوز التكاليف أو بطء التأجير أو ضعف سوق الإيجار قد يقلّصه أو يمحوه. وقارن المثل بالمثل: يجب أن يستخدم الرقمان تعريفًا متسقًا لـ NOI."
          },
          "takeaway": {
            "en": "Yield on cost measures the finished project; going-in cap measures the asset as bought.",
            "ar": "العائد على التكلفة يقيس المشروع بعد اكتماله، ومعدل الدخول يقيس الأصل كما اشتريته."
          },
          "source": {
            "title": "Investopedia: Yield",
            "url": "https://www.investopedia.com/terms/y/yield.asp"
          },
          "terms": [
            "yield-on-cost",
            "cap-rate"
          ]
        },
        {
          "id": "uw-a-c03",
          "title": {
            "en": "Unlevered and levered IRR",
            "ar": "معدل العائد الداخلي بالدين ومن دونه"
          },
          "body": {
            "en": "Unlevered IRR (or project IRR) is calculated from cash flows before debt: purchase price as an outflow, NOI after operating items and capex, and sale proceeds before loan repayment. Levered IRR (equity IRR) uses cash flows after debt: the equity cheque at closing, cash flow after debt service, and leftover proceeds after the loan is repaid. Leverage can raise equity IRR when the unlevered return exceeds the cost of debt, and it can cut it, or turn it negative, when results disappoint. Two deals with the same unlevered IRR can have very different equity IRRs if their loans differ. Always say which IRR you are quoting.",
            "ar": "IRR غير المرفوع (أو IRR المشروع) يُحسب من التدفقات قبل الدين: سعر الشراء تدفقًا خارجًا، وNOI بعد التشغيل والنفقات الرأسمالية، وحصيلة البيع قبل سداد القرض. أما IRR المرفوع (IRR حقوق الملكية) فيستخدم التدفقات بعد الدين: شيك حقوق الملكية عند الإغلاق، والتدفق بعد خدمة الدين، والحصيلة المتبقية بعد سداد القرض. والرافعة قد ترفع IRR حقوق الملكية عندما يتجاوز العائد غير المرفوع تكلفة الدين، وقد تخفضه أو تجعله سالبًا إذا خابت النتائج. وصفقتان بنفس IRR غير المرفوع قد تختلفان جدًا في IRR حقوق الملكية إن اختلفت قروضهما. لذلك بيّن دائمًا أي IRR تقصد."
          },
          "takeaway": {
            "en": "Say whether an IRR is before or after debt. Leverage changes the result.",
            "ar": "بيّن هل IRR قبل الدين أم بعده. فالرافعة تغيّر النتيجة."
          },
          "source": {
            "title": "CFA Institute: Internal Rate of Return",
            "url": "https://www.cfainstitute.org/insights/investor-education/internal-rate-of-return"
          },
          "terms": [
            "irr"
          ]
        },
        {
          "id": "uw-a-c04",
          "title": {
            "en": "Residual value from an exit cap",
            "ar": "القيمة المتبقية من معدل رسملة الخروج"
          },
          "body": {
            "en": "A common way to estimate a future sale price is to capitalise expected NOI in the exit year: residual = NOI_exit ÷ exit cap. Analysts then subtract selling costs and any remaining loan balance to get equity proceeds. The method is simple and transparent, but it is only as good as the two inputs. A 0.5 percentage-point change in the exit cap can move value by 10% or more. NOI in the exit year should be consistent with the rent, vacancy and expense path you assumed along the way. Some models use a Gordon growth formula instead; either way, write the assumption down and test it.",
            "ar": "من الطرق الشائعة لتقدير سعر بيع مستقبلي رسملة NOI المتوقع في سنة الخروج: القيمة المتبقية = NOI عند الخروج ÷ معدل الخروج. ثم يطرح المحللون تكاليف البيع وأي رصيد قرض متبقٍ للوصول إلى حصيلة حقوق الملكية. والطريقة بسيطة وواضحة، لكنها بجودة المدخلين فقط. فتغيّر معدل الخروج بنصف نقطة مئوية قد يحرّك القيمة بنسبة 10% أو أكثر. ويجب أن يتسق NOI في سنة الخروج مع مسار الإيجار والشغور والمصروفات الذي افترضته على الطريق. وبعض النماذج تستخدم صيغة نمو غوردون بدلًا من ذلك؛ وفي الحالين اكتب الافتراض واختبره."
          },
          "takeaway": {
            "en": "Residual value = exit-year NOI ÷ exit cap, then deduct costs and debt.",
            "ar": "القيمة المتبقية = NOI سنة الخروج ÷ معدل الخروج، ثم تُخصم التكاليف والدين."
          },
          "source": {
            "title": "Investopedia: Residual Value",
            "url": "https://www.investopedia.com/terms/r/residualvalue.asp"
          },
          "terms": [
            "cap-rate",
            "noi"
          ]
        },
        {
          "id": "uw-a-c05",
          "title": {
            "en": "Break-even occupancy",
            "ar": "نسبة الإشغال عند نقطة التعادل"
          },
          "body": {
            "en": "Break-even occupancy is the occupancy rate at which effective income just covers operating expenses and debt service (and sometimes a reserve). A common teaching formula is (operating expenses + debt service) ÷ potential gross income. Below that occupancy, cash flow after debt is negative unless other income or reserves fill the gap. It is a stress test, not a target. Definitions vary: some analysts use effective gross income in the denominator, or exclude certain expenses. The useful habit is to state the formula you used and to see how far current occupancy sits above the break-even line.",
            "ar": "إشغال التعادل هو نسبة الإشغال التي يغطي عندها الدخل الفعلي نفقات التشغيل وخدمة الدين (وأحيانًا احتياطيًا). وصيغة تعليمية شائعة هي (نفقات التشغيل + خدمة الدين) ÷ الدخل الإجمالي المحتمل. ودون هذا الإشغال يصبح التدفق بعد الدين سالبًا ما لم يسد الدخل الآخر أو الاحتياطيات الفجوة. وهو اختبار ضغط لا هدف تشغيلي. والتعريفات تختلف: فبعض المحللين يستخدمون الدخل الإجمالي الفعلي في المقام، أو يستبعدون مصروفات معيّنة. والعادة المفيدة أن تذكر الصيغة التي استخدمتها وأن ترى كم يبعد الإشغال الحالي عن خط التعادل."
          },
          "takeaway": {
            "en": "Break-even occupancy shows how much vacancy the loan and costs can absorb.",
            "ar": "إشغال التعادل يبيّن كم من الشغور يتحمله القرض والتكاليف."
          },
          "source": {
            "title": "Investopedia: Break-Even Analysis",
            "url": "https://www.investopedia.com/terms/b/breakevenanalysis.asp"
          },
          "terms": [
            "dscr",
            "opex"
          ]
        },
        {
          "id": "uw-a-c06",
          "title": {
            "en": "Debt yield and the loan constant",
            "ar": "عائد الدين وثابت القرض"
          },
          "body": {
            "en": "Debt yield is NOI divided by the loan amount. Lenders like it because it does not depend on interest rates or amortisation, unlike DSCR or a mortgage constant. A lower debt yield means more loan for each unit of NOI and, all else equal, a tighter deal for the lender. The loan constant (or mortgage constant) is annual debt service divided by the original loan balance: it converts a loan’s rate, term and amortisation into a single percentage of the principal. Cash-on-cash after interest-only debt is often higher in the early years than after an amortising loan of the same size, because principal is not yet being repaid — at the cost of a larger balance later.",
            "ar": "عائد الدين هو NOI مقسومًا على مبلغ القرض. ويفضّله المقرضون لأنه لا يعتمد على أسعار الفائدة أو الإطفاء، بخلاف DSCR أو ثابت الرهن. فانخفاض عائد الدين يعني قرضًا أكبر لكل وحدة من NOI، وصفقة أضيق للمقرض مع بقاء العوامل الأخرى ثابتة. وثابت القرض (أو ثابت الرهن) هو خدمة الدين السنوية مقسومة على أصل القرض الأصلي: وهو يحوّل سعر القرض ومدته وإطفاءه إلى نسبة واحدة من الأصل. والعائد على النقد بعد دين بفائدة فقط غالبًا أعلى في السنوات الأولى منه بعد قرض مُطفأ بنفس الحجم، لأن الأصل لا يُسدَّد بعد — مقابل رصيد أكبر لاحقًا."
          },
          "takeaway": {
            "en": "Debt yield tests loan size against NOI; the constant tests the annual payment.",
            "ar": "عائد الدين يختبر حجم القرض مقابل NOI، والثابت يختبر الدفعة السنوية."
          },
          "source": {
            "title": "Investopedia: Debt Yield",
            "url": "https://www.investopedia.com/terms/d/debtyield.asp"
          },
          "terms": [
            "debt-yield",
            "dscr"
          ]
        },
        {
          "id": "uw-a-c07",
          "title": {
            "en": "What “stabilised” means",
            "ar": "ماذا يعني «مستقر» في التحليل"
          },
          "body": {
            "en": "Stabilised NOI is the income you expect once a business plan has been carried out and occupancy and expenses have settled at a normal, ongoing level. It is an assumption, not a fact. Underwriters should say when they think that happens, and what occupancy, rent and expense ratio they are calling normal. Using today’s in-place NOI for a building that is half empty will understate potential; using a fully leased pro forma for a building that still needs two years of work will overstate the present. A careful model shows both the path (year by year) and the stabilised year, and it does not treat the stabilised year as if it were already in hand.",
            "ar": "NOI المستقر هو الدخل الذي تتوقعه بعد تنفيذ خطة العمل واستقرار الإشغال والمصروفات عند مستوى طبيعي مستمر. وهو افتراض لا حقيقة. وينبغي للمحلل أن يبيّن متى يتوقع حدوث ذلك، وأي إشغال وإيجار ونسبة مصروفات يعدّها طبيعية. واستخدام NOI القائم اليوم لمبنى نصفه شاغر يبخس الإمكان، واستخدام قائمة تقديرية لمبنى مؤجر بالكامل ما زال يحتاج سنتين من العمل يبالغ في الحاضر. والنموذج المتأني يُظهر المسار (سنة بسنة) وسنة الاستقرار معًا، ولا يعامل سنة الاستقرار وكأنها قد تحققت."
          },
          "takeaway": {
            "en": "Stabilised NOI is a future assumption. Show the path that is supposed to get you there.",
            "ar": "NOI المستقر افتراض مستقبلي. فأظهر المسار المفترض للوصول إليه."
          },
          "source": {
            "title": "Investopedia: Pro Forma",
            "url": "https://www.investopedia.com/terms/p/proforma.asp"
          },
          "terms": [
            "proforma",
            "noi"
          ]
        },
        {
          "id": "uw-a-c08",
          "title": {
            "en": "A simple preferred-equity payment",
            "ar": "دفعة حقوق ملكية مفضلة بسيطة"
          },
          "body": {
            "en": "Preferred equity is paid before common equity, often at a stated rate, but it is usually not a mortgage. In a simple current-pay example, a 1,000,000 preferred piece at 10% current pay needs 100,000 a year from cash flow after debt and before common distributions. If cash flow is short, many agreements accrue the unpaid preferred amount, which then compounds or is paid at sale. That accrued claim reduces what common equity receives at exit. Terms vary widely — current pay versus accrued, hard versus soft pay, and whether the preferred has a profit share. Underwrite the actual waterfalls in the documents, not a generic sketch.",
            "ar": "حقوق الملكية المفضلة تُدفع قبل الملكية العادية، غالبًا بمعدل محدد، لكنها عادة ليست رهنًا. وفي مثال بسيط للدفع الجاري، تحتاج شريحة مفضلة بمبلغ 1,000,000 بمعدل 10% دفعًا جاريًا إلى 100,000 سنويًا من التدفق بعد الدين وقبل توزيعات الملكية العادية. وإذا نقص التدفق، تراكم اتفاقات كثيرة المبلغ غير المدفوع، ثم يتراكم أو يُدفع عند البيع. وهذا المطالب المتراكم يقلّل ما تحصل عليه الملكية العادية عند الخروج. والشروط تختلف كثيرًا — دفع جارٍ أو متراكم، ودفع صارم أو مرن، وهل للمفضل حصة من الربح. فحلّل شلال التوزيع الفعلي في المستندات لا رسمًا عامًا."
          },
          "takeaway": {
            "en": "Preferred payments come out before common equity. Unpaid amounts often accrue to the exit.",
            "ar": "دفعات المفضل تخرج قبل الملكية العادية، وغالبًا ما تتراكم المبالغ غير المدفوعة حتى الخروج."
          },
          "source": {
            "title": "Investopedia: Preferred Equity",
            "url": "https://www.investopedia.com/preferred-equity-in-real-estate-7489628"
          },
          "terms": [
            "pref-equity",
            "waterfall"
          ]
        }
      ],
      "questions": [
        {
          "id": "uw-a-q01",
          "type": "calc",
          "q": {
            "en": "A property’s year-one NOI is 240,000 and the purchase price is 3,000,000. What is the going-in cap rate, in percent?",
            "ar": "NOI لسنة أولى لعقار 240,000 وسعر الشراء 3,000,000. ما معدل الرسملة عند الدخول بالنسبة المئوية؟"
          },
          "answer": 8,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "Going-in cap = NOI ÷ price = 240,000 ÷ 3,000,000 = 0.08 = 8%.",
            "ar": "معدل الدخول = NOI ÷ السعر = 240,000 ÷ 3,000,000 = 0.08 = 8%."
          },
          "terms": [
            "cap-rate",
            "noi"
          ]
        },
        {
          "id": "uw-a-q02",
          "type": "calc",
          "q": {
            "en": "Stabilised NOI is 200,000. Total project cost is 2,500,000. What is the yield on cost, in percent?",
            "ar": "NOI المستقر 200,000 وإجمالي تكلفة المشروع 2,500,000. ما العائد على التكلفة بالنسبة المئوية؟"
          },
          "answer": 8,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "Yield on cost = stabilised NOI ÷ total cost = 200,000 ÷ 2,500,000 = 8%.",
            "ar": "العائد على التكلفة = NOI المستقر ÷ التكلفة الإجمالية = 200,000 ÷ 2,500,000 = 8%."
          },
          "terms": [
            "yield-on-cost"
          ]
        },
        {
          "id": "uw-a-q03",
          "type": "calc",
          "q": {
            "en": "You invest 100 today. In exactly one year you receive 110 and the investment ends. What is the IRR, in percent?",
            "ar": "تستثمر 100 اليوم، وبعد سنة تمامًا تستلم 110 وتنتهي الاستثمار. ما IRR بالنسبة المئوية؟"
          },
          "answer": 10,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "The rate r that satisfies −100 + 110 ÷ (1+r) = 0 is r = 10%. For a one-year hold, IRR equals the simple percentage gain.",
            "ar": "المعدل r الذي يحقق −100 + 110 ÷ (1+r) = 0 هو r = 10%. وفي احتفاظ لسنة واحدة يساوي IRR نسبة الربح البسيطة."
          },
          "terms": [
            "irr"
          ]
        },
        {
          "id": "uw-a-q04",
          "type": "calc",
          "q": {
            "en": "You invest 100 today. You receive 0 after one year and 121 after two years, and nothing else. What is the IRR, in percent?",
            "ar": "تستثمر 100 اليوم، وتستلم 0 بعد سنة و121 بعد سنتين ولا شيء غير ذلك. ما IRR بالنسبة المئوية؟"
          },
          "answer": 10,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "121 = 100 × (1.10)², so the two-year IRR is exactly 10%. Check: 100 × 1.1 = 110, and 110 × 1.1 = 121.",
            "ar": "121 = 100 × (1.10)²، إذن IRR لسنتين يساوي 10% تمامًا. تحقق: 100 × 1.1 = 110، و110 × 1.1 = 121."
          },
          "terms": [
            "irr"
          ]
        },
        {
          "id": "uw-a-q05",
          "type": "calc",
          "q": {
            "en": "Exit-year NOI is 250,000. The exit cap rate is 5%. Ignoring selling costs, what residual sale price does that imply?",
            "ar": "NOI في سنة الخروج 250,000 ومعدل رسملة الخروج 5%. مع تجاهل تكاليف البيع، ما سعر البيع المتبقي الضمني؟"
          },
          "answer": 5000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Residual = NOI_exit ÷ exit cap = 250,000 ÷ 0.05 = 5,000,000.",
            "ar": "القيمة المتبقية = NOI عند الخروج ÷ معدل الخروج = 250,000 ÷ 0.05 = 5,000,000."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "uw-a-q06",
          "type": "calc",
          "q": {
            "en": "NOI is 200,000 and the loan amount is 2,500,000. What is the debt yield, in percent?",
            "ar": "NOI 200,000 ومبلغ القرض 2,500,000. ما عائد الدين بالنسبة المئوية؟"
          },
          "answer": 8,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "Debt yield = NOI ÷ loan = 200,000 ÷ 2,500,000 = 8%.",
            "ar": "عائد الدين = NOI ÷ القرض = 200,000 ÷ 2,500,000 = 8%."
          },
          "terms": [
            "debt-yield",
            "noi"
          ]
        },
        {
          "id": "uw-a-q07",
          "type": "calc",
          "q": {
            "en": "Potential gross income is 1,000,000, operating expenses are 400,000 and annual debt service is 300,000. Using (OpEx + debt service) ÷ PGI, what is break-even occupancy, in percent?",
            "ar": "الدخل الإجمالي المحتمل 1,000,000 ونفقات التشغيل 400,000 وخدمة الدين السنوية 300,000. باستخدام (نفقات التشغيل + خدمة الدين) ÷ الدخل الإجمالي المحتمل، ما إشغال التعادل بالنسبة المئوية؟"
          },
          "answer": 70,
          "tolerance": 0.1,
          "unit": "%",
          "decimals": 0,
          "explain": {
            "en": "Break-even occupancy equals (400,000 + 300,000) ÷ 1,000,000, which is 70 percent of potential gross income.",
            "ar": "إشغال التعادل يساوي (400,000 + 300,000) ÷ 1,000,000، أي 70 في المئة من الدخل الإجمالي المحتمل."
          },
          "terms": [
            "opex",
            "dscr"
          ]
        },
        {
          "id": "uw-a-q08",
          "type": "calc",
          "q": {
            "en": "A 40-unit building sets aside a replacement reserve of 250 per unit per year. What is the annual reserve?",
            "ar": "مبنى من 40 وحدة يجنّب احتياطي استبدال 250 لكل وحدة في السنة. ما الاحتياطي السنوي؟"
          },
          "answer": 10000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Annual reserve = 250 × 40 = 10,000.",
            "ar": "الاحتياطي السنوي = 250 × 40 = 10,000."
          },
          "terms": [
            "replacement-reserve"
          ]
        },
        {
          "id": "uw-a-q09",
          "type": "calc",
          "q": {
            "en": "Purchase price is 1,000,000. Capital improvements of 200,000 are added to basis. Tax depreciation of 50,000 has been taken. What is the adjusted cost basis? (A stylised example; tax rules vary by country.)",
            "ar": "سعر الشراء 1,000,000. أُضيفت تحسينات رأسمالية 200,000 إلى الأساس، ومُنح إهلاك ضريبي 50,000. ما أساس التكلفة المعدّل؟ (مثال مبسّط؛ وتختلف القواعد الضريبية بحسب الدولة.)"
          },
          "answer": 1150000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Adjusted basis = 1,000,000 + 200,000 − 50,000 = 1,150,000.",
            "ar": "الأساس المعدّل = 1,000,000 + 200,000 − 50,000 = 1,150,000."
          },
          "terms": [
            "cost-basis",
            "capex"
          ]
        },
        {
          "id": "uw-a-q10",
          "type": "calc",
          "q": {
            "en": "Limited partners invest 1,000,000. After one year they are owed an 8% preferred return, then remaining profit is split 70% LP / 30% GP. Total cash available to equity at the end of the year (return of capital plus profit) is 1,280,000. How much does the GP receive?",
            "ar": "يستثمر الشركاء المحدودون 1,000,000. وبعد سنة يُستحق لهم عائد مفضل 8%، ثم يُقسَّم الربح المتبقي 70% للشركاء المحدودين و30% للشريك العام. والنقد المتاح لحقوق الملكية في نهاية السنة (إعادة رأس المال زائد الربح) 1,280,000. كم يحصل الشريك العام؟"
          },
          "answer": 60000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Pref = 80,000. Capital returned to LPs = 1,000,000. Remaining profit = 1,280,000 − 1,000,000 − 80,000 = 200,000. GP share = 30% × 200,000 = 60,000. Structures vary; this is a simple pref-then-split with no catch-up.",
            "ar": "المفضل = 80,000. ويُعاد 1,000,000 رأس مال للشركاء المحدودين. والربح المتبقي = 1,280,000 − 1,000,000 − 80,000 = 200,000. حصة الشريك العام = 30% × 200,000 = 60,000. والهياكل تختلف؛ وهذا تقسيم بسيط بعد المفضل من دون لحاق."
          },
          "terms": [
            "waterfall",
            "gp",
            "lp"
          ]
        },
        {
          "id": "uw-a-q11",
          "type": "mc",
          "q": {
            "en": "You buy at a 5% going-in cap and underwrite a 4% exit cap with no change in NOI. What are you assuming about the exit price versus the entry price?",
            "ar": "تشتري بمعدل رسملة دخول 5% وتفترض معدل خروج 4% من دون تغيّر في NOI. ماذا تفترض عن سعر الخروج مقابل سعر الدخول؟"
          },
          "options": {
            "en": [
              "The exit price will be lower",
              "The exit price will be the same",
              "The exit price will be higher, because a lower cap rate means buyers pay more per unit of NOI",
              "Debt service will fall automatically"
            ],
            "ar": [
              "سيكون سعر الخروج أدنى",
              "سيكون سعر الخروج مساويًا",
              "سيكون سعر الخروج أعلى، لأن معدل رسملة أدنى يعني أن المشترين يدفعون أكثر لكل وحدة من NOI",
              "ستنخفض خدمة الدين تلقائيًا"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Value = NOI ÷ cap. If NOI is unchanged, a lower exit cap raises value. That is an assumption, not a fact.",
            "ar": "القيمة = NOI ÷ معدل الرسملة. وإذا لم يتغير NOI فإن معدل خروج أدنى يرفع القيمة. وهذا افتراض لا حقيقة."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "uw-a-q12",
          "type": "mc",
          "q": {
            "en": "Two quotes of “a 15% IRR” are given for the same property, one unlevered and one levered. Which statement is sound?",
            "ar": "يُذكر «IRR بنسبة 15%» مرتين لنفس العقار، أحدهما غير مرفوع والآخر مرفوع. أي عبارة سليمة؟"
          },
          "options": {
            "en": [
              "They must be equal",
              "The levered IRR is always higher",
              "They measure different cash-flow streams and cannot be compared as if they were the same number",
              "Unlevered IRR already deducts debt service"
            ],
            "ar": [
              "يجب أن يتساويا",
              "IRR المرفوع أعلى دائمًا",
              "هما يقيسان سلسلتي تدفقات مختلفتين ولا يُقارنان كأنهما الرقم نفسه",
              "IRR غير المرفوع يخصم خدمة الدين أصلًا"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Unlevered IRR is before debt; levered IRR is after debt. Leverage can raise or lower the equity result.",
            "ar": "IRR غير المرفوع قبل الدين، والمرفوع بعده. والرافعة قد ترفع نتيجة حقوق الملكية أو تخفضها."
          },
          "terms": [
            "irr"
          ]
        },
        {
          "id": "uw-a-q13",
          "type": "mc",
          "q": {
            "en": "Why might year-one cash-on-cash be higher on an interest-only loan than on an amortising loan of the same size and rate?",
            "ar": "لماذا قد يكون العائد على النقد في السنة الأولى أعلى على قرض بفائدة فقط منه على قرض مُطفأ بنفس الحجم والسعر؟"
          },
          "options": {
            "en": [
              "Interest-only loans have no interest",
              "The interest-only payment is smaller because no principal is being repaid yet",
              "Amortising loans never have debt service",
              "Cash-on-cash ignores debt service"
            ],
            "ar": [
              "القروض بفائدة فقط بلا فائدة",
              "دفعة الفائدة فقط أصغر لأنه لا يُسدَّد أصل بعد",
              "القروض المُطفأة لا خدمة دين لها",
              "العائد على النقد يتجاهل خدمة الدين"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Interest-only debt service is just interest. An amortising loan also pays principal, so cash flow after debt is lower early on, and the balance falls.",
            "ar": "خدمة الدين بفائدة فقط هي الفائدة وحدها. والقرض المُطفأ يسدد أصلًا أيضًا، فيقل التدفق بعد الدين مبكرًا وينخفض الرصيد."
          },
          "terms": [
            "cash-on-cash"
          ]
        },
        {
          "id": "uw-a-q14",
          "type": "mc",
          "q": {
            "en": "A 10% current-pay preferred equity of 1,000,000 sits above common equity. Year-one cash after senior debt is 70,000. If unpaid preferred accrues, what happens?",
            "ar": "حقوق ملكية مفضلة بدفع جارٍ 10% ومبلغ 1,000,000 فوق الملكية العادية. والتدفق بعد الدين الأكبر في السنة الأولى 70,000. إذا كان غير المدفوع من المفضل يتراكم، ماذا يحدث؟"
          },
          "options": {
            "en": [
              "The preferred is cancelled",
              "Common equity receives 70,000 first",
              "Preferred receives 70,000 now and 30,000 is typically accrued to be paid later, reducing common’s residual",
              "The senior lender must add 30,000"
            ],
            "ar": [
              "تُلغى الحقوق المفضلة",
              "الملكية العادية تأخذ 70,000 أولًا",
              "المفضل يأخذ 70,000 الآن وغالبًا ما يُرحَّل 30,000 ليُدفع لاحقًا فيقلّل المتبقي للعادية",
              "يجب أن يضيف المقرض الأكبر 30,000"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Current pay is 100,000. Only 70,000 is available, so 30,000 often accrues under the agreement and is paid before common at exit. Documents vary.",
            "ar": "الدفع الجاري 100,000. والمتاح 70,000 فقط، فغالبًا ما يتراكم 30,000 بموجب الاتفاق ويُدفع قبل العادية عند الخروج. والمستندات تختلف."
          },
          "terms": [
            "pref-equity"
          ]
        },
        {
          "id": "uw-a-q15",
          "type": "mc",
          "q": {
            "en": "What is the main reason to show both a year-by-year cash-flow path and a stabilised NOI?",
            "ar": "ما السبب الرئيس لإظهار مسار التدفق سنة بسنة وNOI مستقر معًا؟"
          },
          "options": {
            "en": [
              "Stabilised NOI is already cash in the bank",
              "The path shows when and whether the property can actually reach the stabilised assumption",
              "Lenders forbid pro forma figures",
              "Exit caps cannot be used with a path"
            ],
            "ar": [
              "NOI المستقر نقد في البنك أصلًا",
              "المسار يبيّن متى وهل يمكن أن يبلغ العقار افتراض الاستقرار فعلًا",
              "المقرضون يمنعون الأرقام التقديرية",
              "لا يمكن استخدام معدلات الخروج مع مسار"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Stabilised NOI is an assumption about a future year. The path tests timing, lease-up and cash needs along the way.",
            "ar": "NOI المستقر افتراض عن سنة مقبلة، والمسار يختبر التوقيت والإشغال واحتياج النقد على الطريق."
          },
          "terms": [
            "proforma",
            "noi"
          ]
        },
        {
          "id": "uw-a-q16",
          "type": "calc",
          "q": {
            "en": "Annual debt service is 180,000 on an original loan of 2,000,000. What is the loan constant, in percent?",
            "ar": "خدمة الدين السنوية 180,000 على قرض أصلي 2,000,000. ما ثابت القرض بالنسبة المئوية؟"
          },
          "answer": 9,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "Loan constant = annual debt service ÷ original loan = 180,000 ÷ 2,000,000 = 9%.",
            "ar": "ثابت القرض = خدمة الدين السنوية ÷ القرض الأصلي = 180,000 ÷ 2,000,000 = 9%."
          },
          "terms": [
            "dscr"
          ]
        },
        {
          "id": "uw-a-q17",
          "type": "calc",
          "q": {
            "en": "Pre-tax cash flow after debt is 40,000. Cash equity invested is 500,000. What is the cash-on-cash return, in percent?",
            "ar": "التدفق النقدي قبل الضريبة وبعد الدين 40,000، والنقد المستثمر 500,000. ما العائد على النقد بالنسبة المئوية؟"
          },
          "answer": 8,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "Cash-on-cash return equals 40,000 divided by 500,000, which is 8 percent in this teaching example.",
            "ar": "العائد على النقد يساوي 40,000 مقسومة على 500,000، أي 8 في المئة في هذا المثال التعليمي."
          },
          "terms": [
            "cash-on-cash"
          ]
        },
        {
          "id": "uw-a-q18",
          "type": "mc",
          "q": {
            "en": "A 0.5 percentage-point increase in the exit cap, with exit NOI unchanged, generally does what to residual value?",
            "ar": "زيادة معدل رسملة الخروج بنصف نقطة مئوية، مع بقاء NOI عند الخروج دون تغيير، ماذا تفعل عادة بالقيمة المتبقية؟"
          },
          "options": {
            "en": [
              "Raises residual value",
              "Leaves residual value unchanged",
              "Lowers residual value, because value = NOI ÷ cap",
              "Affects only debt yield"
            ],
            "ar": [
              "ترفع القيمة المتبقية",
              "تترك القيمة المتبقية دون تغيير",
              "تخفض القيمة المتبقية، لأن القيمة = NOI ÷ معدل الرسملة",
              "تؤثر في عائد الدين فقط"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Dividing the same NOI by a larger cap rate produces a smaller value. Exit-cap risk is a main residual-value risk.",
            "ar": "قسمة نفس NOI على معدل رسملة أكبر تعطي قيمة أصغر. ومخاطر معدل الخروج من أبرز مخاطر القيمة المتبقية."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "uw-a-q19",
          "type": "mc",
          "q": {
            "en": "Debt yield differs from DSCR because debt yield:",
            "ar": "يختلف عائد الدين عن DSCR لأن عائد الدين:"
          },
          "options": {
            "en": [
              "Divides NOI by annual debt service",
              "Divides NOI by the loan amount and so does not depend on the interest rate or amortisation schedule",
              "Ignores NOI",
              "Equals the cap rate at all times"
            ],
            "ar": [
              "يقسم NOI على خدمة الدين السنوية",
              "يقسم NOI على مبلغ القرض ولذلك لا يعتمد على سعر الفائدة أو جدول الإطفاء",
              "يتجاهل NOI",
              "يساوي معدل الرسملة دائمًا"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "DSCR = NOI ÷ debt service, so it moves with rate and amortisation. Debt yield = NOI ÷ loan.",
            "ar": "DSCR = NOI ÷ خدمة الدين، فيتحرك مع السعر والإطفاء. أما عائد الدين = NOI ÷ القرض."
          },
          "terms": [
            "debt-yield",
            "dscr"
          ]
        },
        {
          "id": "uw-a-q20",
          "type": "calc",
          "q": {
            "en": "A 50-unit building is bought for 4,000,000. What is the price per door?",
            "ar": "يُشترى مبنى من 50 وحدة مقابل 4,000,000. ما السعر لكل وحدة؟"
          },
          "answer": 80000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Price per door = 4,000,000 ÷ 50 = 80,000.",
            "ar": "السعر لكل وحدة = 4,000,000 ÷ 50 = 80,000."
          },
          "terms": [
            "price-per-door"
          ]
        }
      ]
    },
    "expert": {
      "cards": [
        {
          "id": "uw-e-c01",
          "title": {
            "en": "When equity multiple and IRR disagree",
            "ar": "عندما يختلف مضاعف حقوق الملكية عن IRR"
          },
          "body": {
            "en": "Equity multiple (total distributions ÷ equity invested) ignores when the cash arrived. IRR is a time-weighted rate. A deal that returns 2.0x in three years has a higher IRR than a deal that returns 2.0x in eight years, even though the multiple is the same. A deal that pays a large dividend in year one and a modest residual later can show a high IRR and a modest multiple. Neither measure is “wrong”. Used together they answer two questions: how much cash came back, and how fast. A short, high-IRR recapitalisation is not automatically better than a longer hold with a larger multiple; it depends on what you do with the money next, which no single deal statistic can tell you.",
            "ar": "مضاعف حقوق الملكية (إجمالي التوزيعات ÷ رأس المال المستثمر) يتجاهل توقيت وصول النقد. أما IRR فمعدل مرجّح بالزمن. فالصفقة التي تعيد 2.0x في ثلاث سنوات لها IRR أعلى من صفقة تعيد 2.0x في ثماني سنوات، رغم تساوي المضاعف. وصفقة تدفع توزيعًا كبيرًا في السنة الأولى ومتبقيًا متواضعًا لاحقًا قد تُظهر IRR مرتفعًا ومضاعفًا متواضعًا. وليس أحد المقياسين «خطأ». ومعًا يجيبان عن سؤالين: كم عاد من النقد، وبأي سرعة. وإعادة الرسملة القصيرة ذات IRR المرتفع ليست أفضل تلقائيًا من احتفاظ أطول بمضاعف أكبر؛ فذلك يتوقف على ما تفعله بالمال بعد ذلك، وهو ما لا يخبرك به رقم صفقة واحد."
          },
          "takeaway": {
            "en": "IRR rewards speed; the equity multiple rewards total cash. Read both.",
            "ar": "IRR يكافئ السرعة، والمضاعف يكافئ إجمالي النقد. فاقرأ الاثنين."
          },
          "source": {
            "title": "CFA Institute: Internal Rate of Return",
            "url": "https://www.cfainstitute.org/insights/investor-education/internal-rate-of-return"
          },
          "terms": [
            "irr",
            "equity-multiple"
          ]
        },
        {
          "id": "uw-e-c02",
          "title": {
            "en": "Pref, catch-up and promote",
            "ar": "المفضل واللحاق وحصة الأداء"
          },
          "body": {
            "en": "A fuller waterfall often has three steps after capital is returned. First, limited partners receive a preferred return, sometimes accrued. Second, a catch-up may pay the GP a concentrated share until the GP has reached an agreed split of profits to date (for example, 20%). Third, remaining profits are split, such as 80/20. A “100% catch-up” means the GP receives all of the next cash until catch-up is complete. Not every deal has a catch-up, and the order of return of capital versus pref can differ. Worked examples only match the deal you are reading if the steps are the same. Always start from the agreement, not from a textbook diagram.",
            "ar": "غالبًا ما يضم شلال توزيع أكثر اكتمالًا ثلاث خطوات بعد إعادة رأس المال. أولًا يحصل الشركاء المحدودون على عائد مفضل، وقد يُراكم. ثانيًا قد تُدفع للشريك العام حصة مركّزة في اللحاق حتى يبلغ نسبة متفقًا عليها من الأرباح حتى ذلك الحين (مثل 20%). ثالثًا تُقسَّم الأرباح المتبقية، مثل 80/20. و«اللحاق بنسبة 100%» يعني أن الشريك العام يأخذ كل النقد التالي حتى يكتمل اللحاق. وليست كل صفقة فيها لحاق، وقد يختلف ترتيب إعادة رأس المال عن المفضل. والأمثلة المحلولة لا تطابق صفقتك إلا إذا تطابقت الخطوات. فابدأ دائمًا من الاتفاق لا من رسم كتاب مدرسي."
          },
          "takeaway": {
            "en": "Pref, catch-up and promote are optional steps. Copy the real order from the contract.",
            "ar": "المفضل واللحاق وحصة الأداء خطوات اختيارية. فانسخ الترتيب الحقيقي من العقد."
          },
          "source": {
            "title": "Investopedia: Distribution Waterfall",
            "url": "https://www.investopedia.com/terms/d/distribution-waterfall.asp"
          },
          "terms": [
            "waterfall",
            "catch-up",
            "promote"
          ]
        },
        {
          "id": "uw-e-c03",
          "title": {
            "en": "Refinance proceeds versus a sale",
            "ar": "حصيلة إعادة التمويل مقابل البيع"
          },
          "body": {
            "en": "A refinance can return cash to equity without selling the property, if a new loan is larger than the old balance after costs. That cash is not profit by itself; it is often a return of capital or a leveraged withdrawal against a higher value, and it increases the remaining loan. In an IRR model, a refinance is a mid-hold inflow and a larger debt balance at exit. A sale clears the loan and ends the hold. Both can look attractive in a spreadsheet. The risks differ: refinance success depends on lenders, rates and a supportable new DSCR or LTV at that future date, which you do not control today.",
            "ar": "يمكن أن تعيد إعادة التمويل نقدًا إلى حقوق الملكية من دون بيع العقار، إذا كان القرض الجديد أكبر من الرصيد القديم بعد التكاليف. وهذا النقد ليس ربحًا بذاته؛ فغالبًا هو إعادة لرأس المال أو سحب برافعة مقابل قيمة أعلى، وهو يزيد القرض المتبقي. وفي نموذج IRR تُعد إعادة التمويل تدفقًا داخلًا في منتصف فترة الاحتفاظ ورصيد دين أكبر عند الخروج. أما البيع فيسدد القرض وينهي الاحتفاظ. وقد يبدو كلاهما جذابًا في الجدول. لكن المخاطر تختلف: فنجاح إعادة التمويل يتوقف على المقرضين وأسعار الفائدة وعلى DSCR أو LTV قابل للتحمل في ذلك التاريخ المقبل، وهو ما لا تتحكم به اليوم."
          },
          "takeaway": {
            "en": "Refinance cash is usually borrowed residual, not a completed sale. Model the extra debt.",
            "ar": "نقد إعادة التمويل عادة متبقٍ مقترض لا بيع مكتمل. فضع الدين الإضافي في النموذج."
          },
          "source": {
            "title": "Investopedia: Refinancing",
            "url": "https://www.investopedia.com/terms/r/refinancing.asp"
          },
          "terms": [
            "ltv",
            "dscr"
          ]
        },
        {
          "id": "uw-e-c04",
          "title": {
            "en": "Earlier cash lifts IRR",
            "ar": "النقد الأسبق يرفع IRR"
          },
          "body": {
            "en": "Because IRR is a discount rate, a dollar received sooner raises IRR more than the same dollar received later. That is why interest-only periods, early refinancing or front-loaded preferred distributions can improve a reported equity IRR even when the lifetime equity multiple barely changes. It is also why a delayed lease-up or a late sale hurts IRR more than a delayed modest expense. This is a feature of the maths, not a reason to chase early cash at any cost. Pulling cash forward can add risk (a tighter covenant, a larger loan, a thinner reserve). When two plans have similar multiples, compare their timing and their residual risk, not just the headline IRR.",
            "ar": "لأن IRR معدل خصم، فإن دولارًا يُستلم أبكر يرفع IRR أكثر من الدولار نفسه لاحقًا. ولهذا قد تحسّن فترات الفائدة فقط أو إعادة التمويل المبكرة أو توزيعات المفضل الأمامية IRR حقوق الملكية المعلن حتى إن لم يتغير مضاعف العمر تقريبًا. ولهذا أيضًا يضر تأجيل التأجير أو تأخر البيع IRR أكثر من تأخر مصروف متواضع. وهذه خاصية في الحساب، لا سببًا لملاحقة النقد المبكر بأي ثمن. فتقديم النقد قد يزيد المخاطر (ميثاق أضيق، أو قرض أكبر، أو احتياطي أرق). وعندما تتشابه الخطط في المضاعف، قارن التوقيت ومخاطر المتبقي، لا IRR العنوان وحده."
          },
          "takeaway": {
            "en": "IRR is sensitive to timing. Early cash helps the rate; it may also add risk.",
            "ar": "IRR حسّاس للتوقيت. فالنقد المبكر يساعد المعدل، وقد يزيد المخاطر أيضًا."
          },
          "source": {
            "title": "Investopedia: Internal Rate of Return (IRR)",
            "url": "https://www.investopedia.com/terms/i/irr.asp"
          },
          "terms": [
            "irr",
            "equity-multiple"
          ]
        },
        {
          "id": "uw-e-c05",
          "title": {
            "en": "Cap rate and IRR when growth is zero",
            "ar": "معدل الرسملة وIRR عندما يكون النمو صفرًا"
          },
          "body": {
            "en": "In a simplified world with no growth, no extra capex, no leverage and a sale at the same cap rate you bought at, the unlevered IRR over a long hold is close to the going-in cap rate (after any small timing effects). The income yield is the whole return, because the exit price equals the entry price if NOI and the cap rate are unchanged. Real deals violate these assumptions: rents grow or fall, cap rates move, capital is spent, and debt is used. The teaching point is modest: do not expect a 5% cap-rate purchase to produce a 12% unlevered IRR without growth, cheaper exits or some other source of gain. If a model shows that, find which assumption is doing the work.",
            "ar": "في عالم مبسّط بلا نمو ولا نفقات رأسمالية إضافية ولا رافعة، وبيع بنفس معدل الرسملة الذي اشتريت به، يقترب IRR غير المرفوع على احتفاظ طويل من معدل الرسملة عند الدخول (بعد أي أثر توقيت صغير). فعائد الدخل هو العائد كله، لأن سعر الخروج يساوي سعر الدخول إذا لم يتغير NOI ومعدل الرسملة. والصفقات الحقيقية تخالف هذه الافتراضات: فالإيجارات تنمو أو تهبط، ومعدلات الرسملة تتحرك، ويُنفق رأس المال، ويُستخدم الدين. والدروس متواضعة: لا تتوقع أن ينتج شراء بمعدل 5% IRRًا غير مرفوع 12% من دون نمو أو خروج أرخص أو مصدر ربح آخر. وإذا أظهر النموذج ذلك، فابحث أي افتراض يقوم بالعمل."
          },
          "takeaway": {
            "en": "With no growth, no capex and a flat cap rate, unlevered IRR approximates the cap rate.",
            "ar": "من دون نمو ولا نفقات رأسمالية وبمعدل رسملة ثابت، يقترب IRR غير المرفوع من معدل الرسملة."
          },
          "source": {
            "title": "Investopedia: Capitalization Rate",
            "url": "https://www.investopedia.com/terms/c/capitalizationrate.asp"
          },
          "terms": [
            "cap-rate",
            "irr"
          ]
        },
        {
          "id": "uw-e-c06",
          "title": {
            "en": "Three lender tests on one loan",
            "ar": "ثلاثة اختبارات للمقرض على قرض واحد"
          },
          "body": {
            "en": "The same loan can be judged by LTV, DSCR and debt yield at once, and they can disagree. LTV looks at loan versus value (or price). DSCR looks at NOI versus the actual annual payment, so it moves when rates or amortisation change. Debt yield looks at NOI versus loan size and ignores the payment structure. A floating-rate loan might show a comfortable LTV and debt yield, yet a tight DSCR if rates rise. A long interest-only period can dress up DSCR relative to an amortising loan of the same size. Underwriters look at all three because each hides a different weakness. Passing one test is not the same as passing the others.",
            "ar": "يمكن الحكم على القرض نفسه بـ LTV وDSCR وعائد الدين معًا، وقد تختلف النتائج. فـ LTV ينظر إلى القرض مقابل القيمة (أو السعر). وDSCR ينظر إلى NOI مقابل الدفعة السنوية الفعلية، فيتحرك عندما تتغير الأسعار أو الإطفاء. وعائد الدين ينظر إلى NOI مقابل حجم القرض ويتجاهل هيكل الدفع. وقد يُظهر قرض بسعر عائم LTV وعائد دين مريحين، ومع ذلك DSCR ضيقًا إذا ارتفعت الأسعار. وقد تجمّل فترة طويلة بفائدة فقط مؤشر DSCR مقارنة بقرض مُطفأ بنفس الحجم. وينظر المحللون إلى الثلاثة لأن كلًا منها يخفي ضعفًا مختلفًا. واجتياز اختبار واحد ليس اجتيازًا للبقية."
          },
          "takeaway": {
            "en": "LTV, DSCR and debt yield answer different questions about the same loan.",
            "ar": "LTV وDSCR وعائد الدين تجيب عن أسئلة مختلفة عن القرض نفسه."
          },
          "source": {
            "title": "Investopedia: Debt-Service Coverage Ratio (DSCR)",
            "url": "https://www.investopedia.com/terms/d/dscr.asp"
          },
          "terms": [
            "ltv",
            "dscr",
            "debt-yield"
          ]
        },
        {
          "id": "uw-e-c07",
          "title": {
            "en": "Mutual consistency of growth, cap rate and terminal value",
            "ar": "الاتساق المتبادل بين النمو ومعدل الرسملة والقيمة النهائية"
          },
          "body": {
            "en": "A model should not quietly assume rapid rent growth, falling expenses, a tight exit cap and no capital expenditure all at once unless you can explain why they belong together. High growth with a very low exit cap often double-counts optimism: the growth already raises exit NOI, and the low cap raises the multiple on that NOI. Likewise, a high exit cap can be a way to express risk, but then a very aggressive growth path in the same model needs a reason. Good underwriting is less about any one heroic number and more about a set of assumptions that could actually occur together. Write them in one place and shock them together, not one at a time only.",
            "ar": "ينبغي ألا يفترض النموذج بهدوء نمو إيجار سريعًا وانخفاضًا في المصروفات ومعدل خروج ضيقًا وغياب النفقات الرأسمالية دفعة واحدة، إلا إن استطعت تفسير اجتماعها. فالنمو المرتفع مع معدل خروج منخفض جدًا غالبًا ما يحتسب التفاؤل مرتين: فالنمو يرفع NOI عند الخروج، والمعدل المنخفض يرفع مضاعف ذلك NOI. وبالمثل قد يكون معدل الخروج المرتفع وسيلة للتعبير عن المخاطر، لكن مسار نمو عدوانيًا جدًا في النموذج نفسه يحتاج سببًا. والتحليل الجيد أقل اعتمادًا على رقم بطولي واحد وأكثر اعتمادًا على مجموعة افتراضات يمكن أن تحدث معًا فعلًا. فاكتبها في موضع واحد واختبرها معًا، لا واحدًا تلو الآخر فقط."
          },
          "takeaway": {
            "en": "Do not stack optimistic growth and an optimistic exit cap without a joint reason.",
            "ar": "لا تكدّس نموًا متفائلًا ومعدل خروج متفائلًا من دون سبب مشترك."
          },
          "source": {
            "title": "Investopedia: Discounted Cash Flow (DCF)",
            "url": "https://www.investopedia.com/terms/d/dcf.asp"
          },
          "terms": [
            "cap-rate",
            "dcf"
          ]
        },
        {
          "id": "uw-e-c08",
          "title": {
            "en": "Rounding, units and honest precision",
            "ar": "التقريب والوحدات والدقة الصادقة"
          },
          "body": {
            "en": "Underwriting often looks more precise than the evidence. A cap rate shown to two decimal places, or an IRR to the tenth of a percent, can hide that rent, vacancy and the exit cap were themselves rough estimates. Honest practice is to match the displayed precision to the quality of the inputs, to keep units consistent (annual versus monthly, percent versus decimal, whole property versus per unit), and to show a range or a sensitivity rather than a single false-precise result. When you check a number, restated units are a common source of error: monthly rent treated as annual, or a percent entered as 8 instead of 0.08 in a spreadsheet formula.",
            "ar": "غالبًا ما يبدو التحليل أدق من الأدلة. فمعدل رسملة بخانتين عشريتين، أو IRR إلى عُشر في المئة، قد يخفي أن الإيجار والشغور ومعدل الخروج كانت تقديرات تقريبية. والممارسة الصادقة أن تناسب الدقة المعروضة جودة المدخلات، وأن تبقى الوحدات متسقة (سنوي مقابل شهري، ونسبة مقابل كسر عشري، والعقار كله مقابل الوحدة)، وأن تُظهر نطاقًا أو حساسية لا نتيجة واحدة زائفة الدقة. وعندما تراجع رقمًا، فالوحدات المعاد بيانها مصدر خطأ شائع: إيجار شهري يُعامل سنويًا، أو نسبة أُدخلت 8 بدل 0.08 في صيغة جدول."
          },
          "takeaway": {
            "en": "Do not let two-decimal outputs hide rough inputs. Watch units and show a range.",
            "ar": "لا تدع مخرجات بخانتين تخفي مدخلات تقريبية. وراقب الوحدات وأظهر نطاقًا."
          },
          "source": {
            "title": "Investopedia: Sensitivity Analysis",
            "url": "https://www.investopedia.com/terms/s/sensitivityanalysis.asp"
          },
          "terms": []
        }
      ],
      "questions": [
        {
          "id": "uw-e-q01",
          "type": "calc",
          "q": {
            "en": "An investment of 1,000,000 is returned as a single 2,000,000 payment after exactly five years (no interim cash). The equity multiple is 2.0x. Which is the IRR, in percent, given that 1.15^5 ≈ 2.011 and 1.10^5 ≈ 1.611?",
            "ar": "يُعاد استثمار 1,000,000 دفعة واحدة 2,000,000 بعد خمس سنوات تمامًا (بلا نقد وسيط). ومضاعف حقوق الملكية 2.0x. ما IRR بالنسبة المئوية، علمًا أن 1.15^5 ≈ 2.011 و1.10^5 ≈ 1.611؟"
          },
          "answer": 15,
          "tolerance": 0.3,
          "unit": "%",
          "decimals": 0,
          "explain": {
            "en": "IRR satisfies (1+r)^5 ≈ 2. 1.15^5 is about 2.01, so r is about 15%. 10% would produce only about 1.61x.",
            "ar": "IRR يحقق (1+r)^5 ≈ 2. و1.15^5 نحو 2.01، إذن r نحو 15%. أما 10% فتنتج نحو 1.61x فقط."
          },
          "terms": [
            "irr",
            "equity-multiple"
          ]
        },
        {
          "id": "uw-e-q02",
          "type": "calc",
          "q": {
            "en": "LPs are owed a 100,000 preferred return. The GP then has a 100% catch-up until the GP has received 20% of profits to date (pref + catch-up). After the pref is paid, how much catch-up cash does the GP need to reach a 20% share of those profits?",
            "ar": "يُستحق للشركاء المحدودين عائد مفضل 100,000. ثم للشريك العام لحاق 100% حتى يحصل على 20% من الأرباح حتى ذلك الحين (المفضل + اللحاق). بعد دفع المفضل، كم نقد لحاق يحتاجه الشريك العام ليبلغ حصة 20% من تلك الأرباح؟"
          },
          "answer": 25000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Let C be catch-up. Total profit after catch-up = 100,000 + C. GP should have 0.20 × (100,000 + C) = C. Then 20,000 + 0.20C = C, so 20,000 = 0.80C, and C = 25,000. After that, further profit is split 80/20.",
            "ar": "ليكن C مبلغ اللحاق. إجمالي الربح بعد اللحاق = 100,000 + C. وينبغي أن يكون للشريك العام 0.20 × (100,000 + C) = C. إذن 20,000 + 0.20C = C، و20,000 = 0.80C، وC = 25,000. وبعد ذلك يُقسَّم الربح الإضافي 80/20."
          },
          "terms": [
            "catch-up",
            "waterfall",
            "gp"
          ]
        },
        {
          "id": "uw-e-q03",
          "type": "calc",
          "q": {
            "en": "A property worth 10,000,000 has a 5,000,000 loan. A refinance, after 1% costs on the new loan, raises a new 7,000,000 loan and pays off the old 5,000,000. How much cash is left for equity?",
            "ar": "عقار قيمته 10,000,000 عليه قرض 5,000,000. وتعيد إعادة التمويل — بعد تكاليف 1% على القرض الجديد — قرضًا جديدًا 7,000,000 وتسدد القديم 5,000,000. كم نقدًا يتبقى لحقوق الملكية؟"
          },
          "answer": 1930000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Costs = 1% × 7,000,000 = 70,000. Cash to equity = 7,000,000 − 5,000,000 − 70,000 = 1,930,000. Remaining debt is now 7,000,000.",
            "ar": "التكاليف = 1% × 7,000,000 = 70,000. والنقد لحقوق الملكية = 7,000,000 − 5,000,000 − 70,000 = 1,930,000. والدين المتبقي أصبح 7,000,000."
          },
          "terms": [
            "ltv"
          ]
        },
        {
          "id": "uw-e-q04",
          "type": "calc",
          "q": {
            "en": "NOI is 1,200,000. The loan is 15,000,000. Annual debt service is 900,000. Value is 20,000,000. What is DSCR (as a ratio, not a percent)?",
            "ar": "NOI 1,200,000 والقرض 15,000,000 وخدمة الدين السنوية 900,000 والقيمة 20,000,000. ما DSCR (كنسبة لا كنسبة مئوية)؟"
          },
          "answer": 1.333,
          "tolerance": 0.02,
          "unit": "x",
          "decimals": 2,
          "explain": {
            "en": "DSCR = 1,200,000 ÷ 900,000 = 1.333… (about 1.33x). For comparison, LTV = 15,000,000 ÷ 20,000,000 = 75%, and debt yield = 1,200,000 ÷ 15,000,000 = 8%.",
            "ar": "DSCR = 1,200,000 ÷ 900,000 = 1.333… (نحو 1.33x). وللمقارنة، LTV = 15,000,000 ÷ 20,000,000 = 75%، وعائد الدين = 1,200,000 ÷ 15,000,000 = 8%."
          },
          "terms": [
            "dscr"
          ]
        },
        {
          "id": "uw-e-q05",
          "type": "calc",
          "q": {
            "en": "Using the same figures (NOI 1,200,000, loan 15,000,000, value 20,000,000), what is the LTV, in percent?",
            "ar": "باستخدام الأرقام نفسها (NOI 1,200,000، قرض 15,000,000، قيمة 20,000,000)، ما LTV بالنسبة المئوية؟"
          },
          "answer": 75,
          "tolerance": 0.1,
          "unit": "%",
          "decimals": 0,
          "explain": {
            "en": "LTV equals 15,000,000 divided by 20,000,000, which is 75 percent of the stated value.",
            "ar": "نسبة القرض إلى القيمة تساوي 15,000,000 مقسومة على 20,000,000، أي 75 في المئة من القيمة المذكورة."
          },
          "terms": [
            "ltv"
          ]
        },
        {
          "id": "uw-e-q06",
          "type": "calc",
          "q": {
            "en": "Using the same figures (NOI 1,200,000, loan 15,000,000), what is the debt yield, in percent?",
            "ar": "باستخدام الأرقام نفسها (NOI 1,200,000، قرض 15,000,000)، ما عائد الدين بالنسبة المئوية؟"
          },
          "answer": 8,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 1,
          "explain": {
            "en": "Debt yield = 1,200,000 ÷ 15,000,000 = 8%.",
            "ar": "عائد الدين = 1,200,000 ÷ 15,000,000 = 8%."
          },
          "terms": [
            "debt-yield"
          ]
        },
        {
          "id": "uw-e-q07",
          "type": "calc",
          "q": {
            "en": "Plan A returns 80 at the end of year 1 and 80 at the end of year 2 on 100 invested today. Plan B returns 0 at the end of year 1 and 166 at the end of year 2. Which plan has the higher IRR? Enter 1 for A or 2 for B. (A: cash multiples arrive earlier.)",
            "ar": "الخطة أ تعيد 80 في نهاية السنة 1 و80 في نهاية السنة 2 على 100 مستثمرة اليوم. والخطة ب تعيد 0 في نهاية السنة 1 و166 في نهاية السنة 2. أي خطة لها IRR أعلى؟ أدخل 1 لـ أ أو 2 لـ ب. (أ: المضاعفات النقدية تصل أبكر.)"
          },
          "answer": 1,
          "tolerance": 0,
          "unit": "",
          "decimals": 0,
          "explain": {
            "en": "Plan A: approximate check — year-1 80 already recovers most of the 100, so the IRR is high (about 38%). Plan B: 166/100 over two years is 1.66x; (1.29)^2 ≈ 1.66, so about 29%. Same idea: earlier cash lifts IRR. (Exact A: solve −100 + 80/(1+r) + 80/(1+r)^2 = 0.)",
            "ar": "الخطة أ: فحص تقريبي — 80 في السنة الأولى تسترد معظم المئة، فـ IRR مرتفع (نحو 38%). والخطة ب: 166/100 على سنتين = 1.66x؛ و(1.29)^2 ≈ 1.66، أي نحو 29%. والفكرة نفسها: النقد الأسبق يرفع IRR."
          },
          "terms": [
            "irr"
          ]
        },
        {
          "id": "uw-e-q08",
          "type": "mc",
          "q": {
            "en": "Two plans both return a 2.0x equity multiple. Plan 1 does it in three years; Plan 2 in eight years. Which statement is correct?",
            "ar": "خطتان كلاهما يعيد مضاعف حقوق ملكية 2.0x. الأولى في ثلاث سنوات والثانية في ثماني سنوات. أي عبارة صحيحة؟"
          },
          "options": {
            "en": [
              "Plan 1 has the higher IRR, all else equal, because the same multiple arrived sooner",
              "The IRRs must be equal because the multiples are equal",
              "Plan 2 has the higher IRR",
              "Equity multiple already includes timing"
            ],
            "ar": [
              "الخطة 1 لها IRR أعلى مع بقاء العوامل الأخرى ثابتة، لأن المضاعف نفسه وصل أبكر",
              "يجب أن يتساوى IRR لأن المضاعفين متساويان",
              "الخطة 2 لها IRR أعلى",
              "مضاعف حقوق الملكية يتضمّن التوقيت أصلًا"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "The multiple ignores timing. The same 2.0x earned faster is a higher IRR.",
            "ar": "المضاعف يتجاهل التوقيت. ونفس 2.0x إذا اكتُسب أسرع يعني IRR أعلى."
          },
          "terms": [
            "irr",
            "equity-multiple"
          ]
        },
        {
          "id": "uw-e-q09",
          "type": "mc",
          "q": {
            "en": "In a 100% catch-up after an LP preferred return, the GP receives the next cash until:",
            "ar": "في لحاق 100% بعد عائد مفضل للشركاء المحدودين، يحصل الشريك العام على النقد التالي حتى:"
          },
          "options": {
            "en": [
              "The loan is repaid",
              "The GP has caught up to the agreed profit share on profits to date",
              "LPs have received twice their pref",
              "The asset is sold, only"
            ],
            "ar": [
              "يُسدَّد القرض",
              "يلحق الشريك العام بحصة الربح المتفق عليها من الأرباح حتى ذلك الحين",
              "يحصل الشركاء المحدودون على ضعف المفضل",
              "يُباع الأصل فقط"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "A 100% catch-up concentrates cash with the GP until the agreed split (for example 20% of profits so far) is reached. Then the ordinary split applies.",
            "ar": "لحاق 100% يركّز النقد لدى الشريك العام حتى بلوغ التقسيم المتفق عليه (مثل 20% من الأرباح حتى ذلك الحين)، ثم يُطبَّق التقسيم العادي."
          },
          "terms": [
            "catch-up",
            "promote"
          ]
        },
        {
          "id": "uw-e-q10",
          "type": "mc",
          "q": {
            "en": "A model buys at a 5% cap and sells at a 5% cap with unchanged NOI, no capex and no debt. The unlevered IRR should be closest to:",
            "ar": "نموذج يشتري بمعدل رسملة 5% ويبيع بمعدل 5% مع NOI دون تغيير، وبلا نفقات رأسمالية وبلا دين. ينبغي أن يكون IRR غير المرفوع الأقرب إلى:"
          },
          "options": {
            "en": [
              "0%",
              "10%",
              "5%",
              "25%"
            ],
            "ar": [
              "0%",
              "10%",
              "5%",
              "25%"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "With flat NOI and a flat cap rate, the exit price equals the entry price, so the unlevered return is essentially the income yield — about 5%.",
            "ar": "مع ثبات NOI ومعدل الرسملة، يساوي سعر الخروج سعر الدخول، فالعائد غير المرفوع هو في جوهره عائد الدخل — نحو 5%."
          },
          "terms": [
            "cap-rate",
            "irr"
          ]
        },
        {
          "id": "uw-e-q11",
          "type": "mc",
          "q": {
            "en": "A model assumes strong rent growth and also a much tighter (lower) exit cap than the going-in cap. What should you worry about?",
            "ar": "يفترض نموذج نمو إيجار قويًا وكذلك معدل خروج أضيق (أدنى) بكثير من معدل الدخول. ما الذي ينبغي أن يقلقك؟"
          },
          "options": {
            "en": [
              "Nothing; the two assumptions always belong together",
              "Rent growth makes residual value zero",
              "Exit caps cannot be lower than going-in caps by law",
              "Optimism may be counted twice: growth already lifts exit NOI, and a lower cap lifts the multiple on that NOI"
            ],
            "ar": [
              "لا شيء؛ الافتراضان يجتمعان دائمًا",
              "نمو الإيجار يجعل القيمة المتبقية صفرًا",
              "لا يجوز قانونًا أن يكون معدل الخروج أدنى من معدل الدخول",
              "قد يُحتسب التفاؤل مرتين: فالنمو يرفع NOI عند الخروج، والمعدل الأدنى يرفع مضاعف ذلك NOI"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "The combination can be justified, but only with a reason. Otherwise the residual is being stretched by two optimistic levers at once.",
            "ar": "قد يُبرَّر الجمع بسبب، وإلا فإن القيمة المتبقية تُمدَّد برافعتين متفائلتين معًا."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "uw-e-q12",
          "type": "mc",
          "q": {
            "en": "A floating-rate loan has a solid LTV and debt yield today, but DSCR looks tight if rates rise 2 points. What is the lesson?",
            "ar": "لقرض بسعر عائم LTV وعائد دين متينان اليوم، لكن DSCR يبدو ضيقًا إذا ارتفعت الأسعار نقطتين. ما الدرس؟"
          },
          "options": {
            "en": [
              "The three tests can disagree; DSCR is the one that moves with the payment when rates change",
              "LTV already captures rate risk",
              "Debt yield will always fail first",
              "You should ignore DSCR on floating-rate loans"
            ],
            "ar": [
              "الاختبارات الثلاثة قد تختلف؛ وDSCR هو الذي يتحرك مع الدفعة عند تغير الأسعار",
              "LTV يلتقط مخاطر السعر أصلًا",
              "عائد الدين يفشل أولًا دائمًا",
              "ينبغي تجاهل DSCR في القروض العائمة"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Debt yield and LTV do not use the payment. DSCR does, so rate shocks show up there first on a floating loan.",
            "ar": "عائد الدين وLTV لا يستخدمان الدفعة، أما DSCR فيستخدمها، فتظهر صدمات السعر هناك أولًا في القرض العائم."
          },
          "terms": [
            "dscr",
            "debt-yield",
            "ltv"
          ]
        },
        {
          "id": "uw-e-q13",
          "type": "mc",
          "q": {
            "en": "Refinance cash of 1,930,000 is paid to equity mid-hold. In an IRR model this should be treated as:",
            "ar": "يُدفع نقد إعادة تمويل 1,930,000 إلى حقوق الملكية في منتصف فترة الاحتفاظ. في نموذج IRR ينبغي أن يُعامل على أنه:"
          },
          "options": {
            "en": [
              "An operating expense",
              "A mid-hold inflow to equity, with a larger loan remaining at exit",
              "A sale of the property",
              "An increase in NOI"
            ],
            "ar": [
              "نفقة تشغيل",
              "تدفق داخل إلى حقوق الملكية في منتصف الاحتفاظ، مع بقاء قرض أكبر عند الخروج",
              "بيع للعقار",
              "زيادة في NOI"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "The cash is an equity inflow now, but the extra debt is still owed and will reduce sale proceeds later.",
            "ar": "النقد تدفق داخل لحقوق الملكية الآن، لكن الدين الإضافي ما زال مستحقًا وسيخفض حصيلة البيع لاحقًا."
          },
          "terms": [
            "irr",
            "ltv"
          ]
        },
        {
          "id": "uw-e-q14",
          "type": "mc",
          "q": {
            "en": "A spreadsheet formula uses a cap rate of “8” where it should use 0.08. What happens to implied value if value = NOI ÷ cap?",
            "ar": "تستخدم صيغة في جدول معدل رسملة «8» حيث كان ينبغي استخدام 0.08. ماذا يحدث للقيمة الضمنية إذا كانت القيمة = NOI ÷ معدل الرسملة؟"
          },
          "options": {
            "en": [
              "Value is 100 times too high",
              "Value is unchanged",
              "Value is 100 times too low",
              "Value becomes negative"
            ],
            "ar": [
              "القيمة أعلى مئة مرة",
              "القيمة لا تتغير",
              "القيمة أدنى مئة مرة",
              "القيمة تصبح سالبة"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Dividing by 8 instead of 0.08 understates value by a factor of 100. Unit errors of this kind are common.",
            "ar": "القسمة على 8 بدل 0.08 تبخس القيمة بمقدار 100 مرة. وأخطاء الوحدات من هذا النوع شائعة."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "uw-e-q15",
          "type": "calc",
          "q": {
            "en": "NOI is unchanged at 500,000. The going-in cap (and purchase price implied) is 5%, so price is 10,000,000. If you instead sell at a 5.5% exit cap, what is the residual (ignore costs)?",
            "ar": "NOI ثابت عند 500,000. ومعدل الدخول (والسعر الضمني) 5%، فالسعر 10,000,000. وإذا بعت بدلًا من ذلك بمعدل خروج 5.5%، ما القيمة المتبقية (تجاهل التكاليف)؟"
          },
          "answer": 9090909,
          "tolerance": 500,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Residual = 500,000 ÷ 0.055 = 9,090,909 (about 9.09 million), roughly 9% below the 10,000,000 entry.",
            "ar": "المتبقية = 500,000 ÷ 0.055 = 9,090,909 (نحو 9.09 ملايين)، أي أقل بنحو 9% من سعر الدخول 10,000,000."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "uw-e-q16",
          "type": "mc",
          "q": {
            "en": "Why is a mid-hold interest-only period able to raise a reported equity IRR even if the lifetime equity multiple is almost unchanged?",
            "ar": "لماذا قد ترفع فترة فائدة فقط في منتصف الاحتفاظ IRR حقوق الملكية المعلن حتى إن بقي مضاعف العمر شبه دون تغيير؟"
          },
          "options": {
            "en": [
              "Interest-only increases total cash received over the life of the deal by a large amount in every case",
              "Lenders forgive principal",
              "The multiple already includes timing",
              "More cash arrives earlier, and IRR gives earlier cash more weight"
            ],
            "ar": [
              "الفائدة فقط تزيد إجمالي النقد المستلم على عمر الصفقة زيادة كبيرة في كل حالة",
              "المقرضون يسقطون الأصل",
              "المضاعف يتضمّن التوقيت أصلًا",
              "يصل نقد أكثر في وقت أبكر، وIRR يعطي النقد الأسبق وزنًا أكبر"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "IO reduces debt service early, pulling cash forward. IRR rises; the lifetime sum of cash may change little once principal is paid later or at exit.",
            "ar": "الفائدة فقط تخفض خدمة الدين مبكرًا فتجذب النقد إلى الأمام. فيرتفع IRR؛ وقد لا يتغير مجموع نقد العمر كثيرًا حين يُسدَّد الأصل لاحقًا أو عند الخروج."
          },
          "terms": [
            "irr",
            "cash-on-cash"
          ]
        },
        {
          "id": "uw-e-q17",
          "type": "calc",
          "q": {
            "en": "Equity of 2,000,000 receives lifetime distributions of 5,000,000. What is the equity multiple, as a times figure (for example 2.5 for 2.5x)?",
            "ar": "حقوق ملكية 2,000,000 تتلقى توزيعات على العمر 5,000,000. ما مضاعف حقوق الملكية كرقم مرات (مثل 2.5 لـ 2.5x)؟"
          },
          "answer": 2.5,
          "tolerance": 0.01,
          "unit": "x",
          "decimals": 2,
          "explain": {
            "en": "Equity multiple = 5,000,000 ÷ 2,000,000 = 2.5x. This figure alone does not tell you the IRR.",
            "ar": "مضاعف حقوق الملكية = 5,000,000 ÷ 2,000,000 = 2.5x. وهذا الرقم وحده لا يخبرك بـ IRR."
          },
          "terms": [
            "equity-multiple"
          ]
        },
        {
          "id": "uw-e-q18",
          "type": "mc",
          "q": {
            "en": "Passing an LTV test on a loan means:",
            "ar": "اجتياز اختبار LTV على قرض يعني:"
          },
          "options": {
            "en": [
              "The loan is a stated share of value or price; payment coverage is a separate test",
              "DSCR and debt yield have also been passed",
              "Interest rates cannot rise",
              "The property cannot fall in value"
            ],
            "ar": [
              "أن القرض حصة محددة من القيمة أو السعر؛ أما تغطية الدفع فاختبار منفصل",
              "أن DSCR وعائد الدين قد اجتُيزا أيضًا",
              "أن أسعار الفائدة لا يمكن أن ترتفع",
              "أن العقار لا يمكن أن تنخفض قيمته"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "LTV is a stock test (loan versus value). DSCR and debt yield are income or loan-size tests. They can all fail independently.",
            "ar": "LTV اختبار رصيد (القرض مقابل القيمة). أما DSCR وعائد الدين فاختبارا دخل أو حجم قرض، ويمكن أن يفشل كل منها على حدة."
          },
          "terms": [
            "ltv",
            "dscr"
          ]
        },
        {
          "id": "uw-e-q19",
          "type": "mc",
          "q": {
            "en": "A 15% unlevered IRR in a model that also assumes no income growth, a flat cap rate, no capex and no other gain should make you:",
            "ar": "IRR غير مرفوع 15% في نموذج يفترض أيضًا عدم نمو الدخل ومعدل رسملة ثابتًا وغياب النفقات الرأسمالية وأي ربح آخر ينبغي أن يجعلك:"
          },
          "options": {
            "en": [
              "Accept the 15% as the cap rate",
              "Look for a hidden assumption or an arithmetic error, because those premises usually produce an IRR near the cap rate",
              "Raise the exit cap",
              "Ignore unlevered IRR"
            ],
            "ar": [
              "تقبل 15% على أنه معدل الرسملة",
              "تبحث عن افتراض خفي أو خطأ حسابي، لأن هذه المقدمات تنتج عادة IRRًا قريبًا من معدل الرسملة",
              "ترفع معدل الخروج",
              "تتجاهل IRR غير المرفوع"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Under those premises the unlevered return should approximate the income yield (the cap rate). A large gap needs an explanation.",
            "ar": "تحت هذه المقدمات ينبغي أن يقارب العائد غير المرفوع عائد الدخل (معدل الرسملة). والفجوة الكبيرة تحتاج تفسيرًا."
          },
          "terms": [
            "irr",
            "cap-rate"
          ]
        },
        {
          "id": "uw-e-q20",
          "type": "calc",
          "q": {
            "en": "LPs invested 1,000,000. Pref of 80,000 is paid, then a 25,000 GP catch-up, then remaining 200,000 of profit is split 80% LP / 20% GP. How much total profit (pref already paid to LPs, plus catch-up, plus split) does the GP receive?",
            "ar": "استثمر الشركاء المحدودون 1,000,000. دُفع مفضل 80,000، ثم لحاق للشريك العام 25,000، ثم قُسِّم الربح المتبقي 200,000 بنسبة 80% للشركاء المحدودين و20% للشريك العام. كم إجمالي ربح الشريك العام (اللحاق زائد حصته من التقسيم؛ والمفضل مدفوع للشركاء المحدودين)؟"
          },
          "answer": 65000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "GP receives the 25,000 catch-up plus 20% × 200,000 = 40,000, totalling 65,000. LPs received 80,000 pref + 160,000 split = 240,000 of profit. After catch-up, 65,000 / (80,000+25,000+200,000) = 65/305, but the 20% test applied to pref+catch-up; later profits then follow the 80/20 split.",
            "ar": "يحصل الشريك العام على 25,000 لحاقًا زائد 20% × 200,000 = 40,000، أي 65,000 إجمالًا."
          },
          "terms": [
            "waterfall",
            "catch-up",
            "gp"
          ]
        }
      ]
    }
  }
});
