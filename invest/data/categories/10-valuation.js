// Valuation & Due Diligence. Standards, diligence reports and land-title systems differ by country; examples are labelled where jurisdiction-specific.
(self.USUL_CATEGORIES = self.USUL_CATEGORIES || []).push({
  "id": "valuation",
  "order": 10,
  "emoji": "🔍",
  "title": {
    "en": "Valuation & Due Diligence",
    "ar": "التقييم والعناية الواجبة"
  },
  "blurb": {
    "en": "How property value is estimated, and how buyers check that the facts behind the number are true.",
    "ar": "كيف تُقدَّر قيمة العقار، وكيف يتحقق المشتري من صحة الحقائق التي يقوم عليها الرقم."
  },
  "levels": {
    "beginner": {
      "cards": [
        {
          "id": "val-b-c01",
          "title": {
            "en": "Price, value and market value",
            "ar": "السعر والقيمة والقيمة السوقية"
          },
          "body": {
            "en": "Price is what someone actually pays. Value is an estimate of what an asset is worth. Market value, as used by valuation standards, is broadly the estimated amount for which a property would change hands on the valuation date between a willing buyer and a willing seller, after proper marketing, with both acting knowledgeably and without compulsion. A valuation is therefore an opinion at a point in time, built on evidence and assumptions. Two careful valuers can reach different numbers, and a valuation can differ from the price a specific buyer agrees to pay.",
            "ar": "السعر هو ما يدفعه شخص فعلًا. والقيمة تقدير لما يستحقه الأصل. أما القيمة السوقية، كما تستخدمها معايير التقييم، فهي بشكل عام المبلغ المقدَّر الذي ينتقل به العقار في تاريخ التقييم بين مشترٍ راغب وبائع راغب، بعد تسويق مناسب، وكلاهما يتصرف بمعرفة ودون إكراه. فالتقييم إذن رأي في لحظة زمنية مبني على أدلة وافتراضات. وقد يصل مقيّمان حريصان إلى رقمين مختلفين، وقد يختلف التقييم عن السعر الذي يقبله مشترٍ معيّن."
          },
          "takeaway": {
            "en": "A valuation is an evidence-based opinion at a date, not a fact.",
            "ar": "التقييم رأي مبني على أدلة في تاريخ محدد، وليس حقيقة ثابتة."
          },
          "source": {
            "title": "IVSC — International Valuation Standards Council",
            "url": "https://www.ivsc.org/"
          }
        },
        {
          "id": "val-b-c02",
          "title": {
            "en": "The three approaches to value",
            "ar": "المناهج الثلاثة للتقييم"
          },
          "body": {
            "en": "Valuers commonly use three approaches. The income approach values a property from the income it can produce, using a cap rate or a discounted cash flow. The sales comparison (market) approach looks at what similar properties recently sold for and adjusts for differences. The cost approach estimates what it would cost to buy the land and build an equivalent building today, minus depreciation. Each approach looks at the same asset from a different angle. Valuers often use more than one and then reconcile the results into a single opinion.",
            "ar": "يستخدم المقيّمون عادة ثلاثة مناهج. منهج الدخل يقيّم العقار من الدخل الذي يمكن أن يولّده، باستخدام معدل الرسملة أو التدفقات النقدية المخصومة. ومنهج المقارنة بالمبيعات (منهج السوق) ينظر إلى أسعار بيع عقارات مشابهة مؤخرًا ويعدّل للفروقات. ومنهج التكلفة يقدّر تكلفة شراء الأرض وبناء مبنى مماثل اليوم، مطروحًا منها الإهلاك. وكل منهج ينظر إلى الأصل نفسه من زاوية مختلفة. وكثيرًا ما يستخدم المقيّمون أكثر من منهج ثم يوفّقون بين النتائج في رأي واحد."
          },
          "takeaway": {
            "en": "Income, sales comparison and cost: three lenses on one asset.",
            "ar": "الدخل والمقارنة والتكلفة: ثلاث عدسات على أصل واحد."
          },
          "source": {
            "title": "Investopedia — Appraisal",
            "url": "https://www.investopedia.com/terms/a/appraisal.asp"
          }
        },
        {
          "id": "val-b-c03",
          "title": {
            "en": "NOI and the cap rate",
            "ar": "صافي الدخل التشغيلي ومعدل الرسملة"
          },
          "body": {
            "en": "Net operating income (NOI) is a property’s income from operations minus operating expenses, before debt payments, income taxes and usually capital expenditure. The capitalisation (cap) rate links NOI to value: value = NOI ÷ cap rate. If a building earns $500,000 of NOI and similar buildings trade at a 5% cap rate, a simple estimate is $10,000,000. A lower cap rate means a higher value for the same income. Cap rates come from market evidence, so they move with interest rates, risk appetite and the specific property’s quality and location.",
            "ar": "صافي الدخل التشغيلي (NOI) هو دخل العقار من التشغيل مطروحًا منه مصاريف التشغيل، قبل أقساط الدين وضرائب الدخل، وعادة قبل النفقات الرأسمالية. ومعدل الرسملة (Cap rate) يربط NOI بالقيمة: القيمة = NOI ÷ معدل الرسملة. فإذا حقق مبنى NOI قدره 500,000 دولار وكانت المباني المشابهة تُتداول بمعدل رسملة 5%، فالتقدير البسيط 10,000,000 دولار. وانخفاض معدل الرسملة يعني قيمة أعلى للدخل نفسه. وتأتي معدلات الرسملة من أدلة السوق، فتتحرك مع أسعار الفائدة وشهية المخاطرة وجودة العقار وموقعه."
          },
          "takeaway": {
            "en": "Value = NOI ÷ cap rate; lower cap, higher value.",
            "ar": "القيمة = NOI ÷ معدل الرسملة؛ معدل أقل يعني قيمة أعلى."
          },
          "source": {
            "title": "Investopedia — Capitalization Rate",
            "url": "https://www.investopedia.com/terms/c/capitalizationrate.asp"
          },
          "terms": [
            "noi",
            "cap-rate"
          ]
        },
        {
          "id": "val-b-c04",
          "title": {
            "en": "Sales comparison approach",
            "ar": "منهج المقارنة بالمبيعات"
          },
          "body": {
            "en": "The sales comparison approach asks: what have similar properties sold for recently? The valuer selects comparable sales, then adjusts each one for differences from the subject property, such as location, size, age, condition, lease terms and the date of sale. Results are often expressed per unit or per square metre. This approach works best when there are many recent, genuinely similar transactions, as with apartments or small offices in active markets. When sales are rare or properties are unusual, the adjustments become large and the result less reliable.",
            "ar": "يسأل منهج المقارنة بالمبيعات: بكم بيعت عقارات مشابهة مؤخرًا؟ يختار المقيّم صفقات مماثلة، ثم يعدّل كل منها للفروقات عن العقار محل التقييم، مثل الموقع والمساحة والعمر والحالة وشروط الإيجار وتاريخ البيع. وكثيرًا ما تُعرض النتائج لكل وحدة أو لكل متر مربع. ويعمل هذا المنهج بأفضل صورة عند توفر صفقات حديثة كثيرة ومشابهة فعلًا، كما في الشقق أو المكاتب الصغيرة في الأسواق النشطة. وعندما تندر المبيعات أو يكون العقار غير مألوف، تكبر التعديلات وتقل موثوقية النتيجة."
          },
          "takeaway": {
            "en": "Comparables work best when sales are many, recent and truly similar.",
            "ar": "المقارنات أفضل حين تكون الصفقات كثيرة وحديثة ومشابهة فعلًا."
          },
          "source": {
            "title": "Investopedia — Sales Comparison Approach",
            "url": "https://www.investopedia.com/terms/s/sales-comparison-approach.asp"
          },
          "terms": [
            "price-per-door"
          ]
        },
        {
          "id": "val-b-c05",
          "title": {
            "en": "Cost approach",
            "ar": "منهج التكلفة"
          },
          "body": {
            "en": "The cost approach estimates value as land value plus the current cost to build an equivalent building, minus depreciation for physical wear, outdated design and external factors. It rests on the idea that a buyer would not pay more for an existing building than the cost of creating a similar one, allowing for time and risk. It is most useful for new buildings, special-purpose properties with few sales (such as schools or some public buildings), and for insurance purposes. For older income properties, estimating depreciation becomes subjective, so the cost approach usually carries less weight.",
            "ar": "يقدّر منهج التكلفة القيمة بأنها قيمة الأرض مضافًا إليها التكلفة الحالية لبناء مبنى مماثل، مطروحًا منها الإهلاك الناتج عن التآكل المادي وتقادم التصميم والعوامل الخارجية. ويقوم على فكرة أن المشتري لن يدفع لمبنى قائم أكثر من تكلفة إنشاء مبنى مشابه، مع مراعاة الوقت والمخاطرة. وهو الأكثر فائدة للمباني الجديدة، والعقارات ذات الأغراض الخاصة قليلة الصفقات (مثل المدارس أو بعض المباني العامة)، ولأغراض التأمين. أما في العقارات المدرّة للدخل القديمة، فيصبح تقدير الإهلاك ذاتيًا، فيأخذ منهج التكلفة عادة وزنًا أقل."
          },
          "takeaway": {
            "en": "Cost approach = land + replacement cost − depreciation.",
            "ar": "منهج التكلفة = الأرض + تكلفة الإحلال − الإهلاك."
          },
          "source": {
            "title": "Investopedia — Cost Approach",
            "url": "https://www.investopedia.com/terms/c/costapproach.asp"
          },
          "terms": [
            "depreciation"
          ]
        },
        {
          "id": "val-b-c06",
          "title": {
            "en": "What due diligence is",
            "ar": "ما هي العناية الواجبة"
          },
          "body": {
            "en": "Due diligence is the investigation a buyer carries out before committing, to confirm that the property is what the seller says and that there are no hidden problems. It usually has several streams: financial (income, expenses, leases), physical (building condition), environmental, legal (title, permits, zoning, contracts) and tax and insurance. Findings may lead to a lower price, seller repairs, special reserves, or walking away if the contract allows. Diligence reduces uncertainty but cannot remove it; a clean report is evidence, not a guarantee.",
            "ar": "العناية الواجبة هي الفحص الذي يجريه المشتري قبل الالتزام، للتأكد من أن العقار كما يصفه البائع ولا توجد مشكلات خفية. وتضم عادة عدة مسارات: مالي (الدخل والمصاريف وعقود الإيجار)، ومادي (حالة المبنى)، وبيئي، وقانوني (الملكية والتراخيص وتصنيف الأرض والعقود)، وضريبي وتأميني. وقد تؤدي النتائج إلى خفض السعر، أو إصلاحات يتحملها البائع، أو احتياطيات خاصة، أو الانسحاب إن سمح العقد. والعناية الواجبة تقلل عدم اليقين ولا تلغيه؛ فالتقرير السليم دليل وليس ضمانًا."
          },
          "takeaway": {
            "en": "Diligence checks the facts behind the price; it reduces, not removes, risk.",
            "ar": "العناية الواجبة تفحص الحقائق خلف السعر؛ تقلل المخاطر ولا تلغيها."
          },
          "source": {
            "title": "Investopedia — Due Diligence",
            "url": "https://www.investopedia.com/terms/d/duediligence.asp"
          }
        },
        {
          "id": "val-b-c07",
          "title": {
            "en": "Independent appraisal vs broker opinion",
            "ar": "التقييم المستقل مقابل رأي الوسيط"
          },
          "body": {
            "en": "An independent appraisal or valuation is prepared by a qualified valuer who should have no stake in the deal, following recognised standards and a defined scope. Lenders, auditors and regulators often require one. A broker opinion of value is an estimate from a sales agent, usually to win a listing or guide pricing. It can be well informed about current buyer demand, but the broker is typically paid on a successful sale, so it is not an independent valuation. Both have uses; they answer different questions and carry different responsibilities.",
            "ar": "يُعدّ التقييم المستقل مقيّمٌ مؤهل لا ينبغي أن تكون له مصلحة في الصفقة، وفق معايير معترف بها ونطاق عمل محدد. وكثيرًا ما يشترطه المقرضون والمدققون والجهات التنظيمية. أما رأي الوسيط في القيمة فهو تقدير من وكيل مبيعات، غالبًا لكسب تفويض البيع أو توجيه التسعير. وقد يكون مطّلعًا جيدًا على طلب المشترين الحالي، لكن الوسيط يتقاضى أجره عادة عند إتمام البيع، فلا يُعد تقييمًا مستقلًا. ولكل منهما استخداماته؛ فهما يجيبان عن أسئلة مختلفة ويحملان مسؤوليات مختلفة."
          },
          "takeaway": {
            "en": "Appraisals aim for independence; broker opinions reflect a sales view.",
            "ar": "التقييم المستقل يسعى للحياد، ورأي الوسيط يعكس منظور البيع."
          },
          "source": {
            "title": "Investopedia — Appraisal",
            "url": "https://www.investopedia.com/terms/a/appraisal.asp"
          }
        },
        {
          "id": "val-b-c08",
          "title": {
            "en": "PCA and Phase I: two different reports",
            "ar": "تقرير PCA والتقييم البيئي المرحلة الأولى: تقريران مختلفان"
          },
          "body": {
            "en": "A property condition assessment (PCA) is an engineering review of the building itself: roof, structure, mechanical systems, lifts, façade and similar items, with estimated near-term repairs and longer-term replacement costs. A Phase I environmental site assessment (ESA) is a different report. It looks for evidence of contamination risk, such as past industrial use, fuel tanks or nearby polluting sites, mainly through records review, interviews and a site visit. A building can pass one and fail the other. The names and formats here are common in the US; other countries use similar but differently named reports.",
            "ar": "تقرير تقييم حالة العقار (PCA) مراجعة هندسية للمبنى نفسه: السقف والهيكل والأنظمة الميكانيكية والمصاعد والواجهات ونحوها، مع تقدير الإصلاحات القريبة وتكاليف الاستبدال على المدى الأطول. أما التقييم البيئي للموقع - المرحلة الأولى (Phase I ESA) فتقرير مختلف، يبحث عن مؤشرات مخاطر التلوث، مثل الاستخدام الصناعي السابق أو خزانات الوقود أو مواقع ملوِّثة قريبة، أساسًا عبر مراجعة السجلات والمقابلات وزيارة الموقع. وقد ينجح المبنى في أحدهما ويخفق في الآخر. والأسماء والصيغ هنا شائعة في الولايات المتحدة، وتستخدم دول أخرى تقارير مشابهة بأسماء مختلفة."
          },
          "takeaway": {
            "en": "PCA checks the building; Phase I checks contamination risk.",
            "ar": "PCA يفحص المبنى، والمرحلة الأولى تفحص مخاطر التلوث."
          },
          "source": {
            "title": "US EPA — All Appropriate Inquiries",
            "url": "https://www.epa.gov/brownfields/brownfields-all-appropriate-inquiries"
          },
          "terms": [
            "pca",
            "phase1"
          ]
        }
      ],
      "questions": [
        {
          "id": "val-b-q01",
          "type": "mc",
          "q": {
            "en": "What is the difference between price and value?",
            "ar": "ما الفرق بين السعر والقيمة؟"
          },
          "options": {
            "en": [
              "They always mean the same thing",
              "Price is what is paid; value is an estimate of worth",
              "Value is set by law; price is set by banks",
              "Price is an opinion; value is a fact"
            ],
            "ar": [
              "يعنيان الشيء نفسه دائمًا",
              "السعر هو ما يُدفع، والقيمة تقدير لما يستحقه الأصل",
              "القيمة يحددها القانون والسعر تحدده البنوك",
              "السعر رأي والقيمة حقيقة"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Price is a transaction fact. Value is an estimate, and a buyer may pay more or less than a valuation.",
            "ar": "السعر حقيقة معاملة، والقيمة تقدير، وقد يدفع المشتري أكثر أو أقل من التقييم."
          }
        },
        {
          "id": "val-b-q02",
          "type": "mc",
          "q": {
            "en": "Which is NOT one of the three classic valuation approaches?",
            "ar": "أيٌّ مما يلي ليس من مناهج التقييم الثلاثة التقليدية؟"
          },
          "options": {
            "en": [
              "Income approach",
              "Sales comparison approach",
              "Social media popularity approach",
              "Cost approach"
            ],
            "ar": [
              "منهج الدخل",
              "منهج المقارنة بالمبيعات",
              "منهج الشعبية على وسائل التواصل",
              "منهج التكلفة"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "The three classic approaches are income, sales comparison and cost.",
            "ar": "المناهج الثلاثة التقليدية هي الدخل والمقارنة بالمبيعات والتكلفة."
          }
        },
        {
          "id": "val-b-q03",
          "type": "mc",
          "q": {
            "en": "What does NOI usually exclude?",
            "ar": "ماذا يستبعد صافي الدخل التشغيلي (NOI) عادة؟"
          },
          "options": {
            "en": [
              "Rent",
              "Debt payments and income taxes",
              "Property management costs",
              "Repairs and maintenance"
            ],
            "ar": [
              "الإيجار",
              "أقساط الدين وضرائب الدخل",
              "تكاليف إدارة العقار",
              "الإصلاح والصيانة"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "NOI is before debt service and income taxes. Operating costs like management and repairs are deducted.",
            "ar": "NOI يُحتسب قبل خدمة الدين وضرائب الدخل، أما تكاليف التشغيل كالإدارة والإصلاح فتُخصم."
          },
          "terms": [
            "noi"
          ]
        },
        {
          "id": "val-b-q04",
          "type": "calc",
          "q": {
            "en": "A property has NOI of $500,000. Similar properties trade at a 5% cap rate. What is the simple estimated value, in dollars?",
            "ar": "عقار صافي دخله التشغيلي 500,000 دولار، والعقارات المشابهة تُتداول بمعدل رسملة 5%. كم القيمة التقديرية البسيطة بالدولار؟"
          },
          "answer": 10000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Value = NOI ÷ cap rate = 500,000 ÷ 0.05 = $10,000,000.",
            "ar": "القيمة = NOI ÷ معدل الرسملة = 500,000 ÷ 0.05 = 10,000,000 دولار."
          },
          "terms": [
            "noi",
            "cap-rate"
          ]
        },
        {
          "id": "val-b-q05",
          "type": "mc",
          "q": {
            "en": "If NOI stays the same and the market cap rate falls, what happens to the estimated value?",
            "ar": "إذا بقي NOI كما هو وانخفض معدل الرسملة في السوق، ماذا يحدث للقيمة التقديرية؟"
          },
          "options": {
            "en": [
              "It falls",
              "It stays the same",
              "It becomes zero",
              "It rises"
            ],
            "ar": [
              "تنخفض",
              "تبقى كما هي",
              "تصبح صفرًا",
              "ترتفع"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Value = NOI ÷ cap rate. A smaller divisor gives a larger value.",
            "ar": "القيمة = NOI ÷ معدل الرسملة، والمقسوم عليه الأصغر يعطي قيمة أكبر."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "val-b-q06",
          "type": "mc",
          "q": {
            "en": "When does the sales comparison approach work best?",
            "ar": "متى يعمل منهج المقارنة بالمبيعات بأفضل صورة؟"
          },
          "options": {
            "en": [
              "When there are many recent sales of truly similar properties",
              "When the property is unique and nothing similar has sold",
              "Only for brand-new buildings",
              "Only when interest rates are zero"
            ],
            "ar": [
              "عندما توجد صفقات حديثة كثيرة لعقارات مشابهة فعلًا",
              "عندما يكون العقار فريدًا ولم يُبع شيء مشابه",
              "فقط للمباني الجديدة كليًا",
              "فقط عندما تكون أسعار الفائدة صفرًا"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Plentiful, recent, similar sales make adjustments small and the result more reliable.",
            "ar": "الصفقات الكثيرة الحديثة المشابهة تجعل التعديلات صغيرة والنتيجة أكثر موثوقية."
          }
        },
        {
          "id": "val-b-q07",
          "type": "mc",
          "q": {
            "en": "In the sales comparison approach, why are adjustments made?",
            "ar": "في منهج المقارنة بالمبيعات، لماذا تُجرى التعديلات؟"
          },
          "options": {
            "en": [
              "To make the numbers look higher",
              "To satisfy the seller",
              "To account for differences between each comparable and the subject property",
              "To convert currencies only"
            ],
            "ar": [
              "لجعل الأرقام تبدو أعلى",
              "لإرضاء البائع",
              "لمراعاة الفروقات بين كل عقار مقارن والعقار محل التقييم",
              "لتحويل العملات فقط"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Location, size, age, condition, lease terms and sale date differ, so each comparable is adjusted toward the subject.",
            "ar": "الموقع والمساحة والعمر والحالة وشروط الإيجار وتاريخ البيع تختلف، فيُعدَّل كل مقارن ليقترب من العقار محل التقييم."
          }
        },
        {
          "id": "val-b-q08",
          "type": "mc",
          "q": {
            "en": "The cost approach estimates value as…",
            "ar": "يقدّر منهج التكلفة القيمة بأنها…"
          },
          "options": {
            "en": [
              "NOI divided by the cap rate",
              "The last sale price plus inflation",
              "Average of three broker opinions",
              "Land value plus replacement cost minus depreciation"
            ],
            "ar": [
              "NOI مقسومًا على معدل الرسملة",
              "آخر سعر بيع مضافًا إليه التضخم",
              "متوسط ثلاثة آراء وسطاء",
              "قيمة الأرض مضافًا إليها تكلفة الإحلال مطروحًا منها الإهلاك"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "The cost approach rebuilds the asset on paper: land + current construction cost − depreciation.",
            "ar": "منهج التكلفة يعيد بناء الأصل على الورق: الأرض + تكلفة البناء الحالية − الإهلاك."
          },
          "terms": [
            "depreciation"
          ]
        },
        {
          "id": "val-b-q09",
          "type": "mc",
          "q": {
            "en": "For which property is the cost approach often most relevant?",
            "ar": "لأي عقار يكون منهج التكلفة غالبًا الأكثر ملاءمة؟"
          },
          "options": {
            "en": [
              "A 40-year-old apartment block with many comparable sales",
              "A new special-purpose building with few sales, such as a school",
              "A stock listed on an exchange",
              "A bank deposit"
            ],
            "ar": [
              "مجمّع شقق عمره 40 عامًا مع صفقات مقارنة كثيرة",
              "مبنى جديد ذو غرض خاص مع صفقات قليلة، مثل مدرسة",
              "سهم مدرج في البورصة",
              "وديعة بنكية"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "New or special-purpose buildings with few sales suit the cost approach; depreciation is easier to estimate when the building is new.",
            "ar": "المباني الجديدة أو ذات الأغراض الخاصة قليلة الصفقات تناسب منهج التكلفة، والإهلاك أسهل تقديرًا عندما يكون المبنى جديدًا."
          }
        },
        {
          "id": "val-b-q10",
          "type": "mc",
          "q": {
            "en": "What is the main purpose of due diligence?",
            "ar": "ما الهدف الرئيسي من العناية الواجبة؟"
          },
          "options": {
            "en": [
              "To confirm the facts and find hidden problems before committing",
              "To guarantee the investment will profit",
              "To set the property tax rate",
              "To choose the paint colours"
            ],
            "ar": [
              "التحقق من الحقائق واكتشاف المشكلات الخفية قبل الالتزام",
              "ضمان ربح الاستثمار",
              "تحديد نسبة ضريبة العقار",
              "اختيار ألوان الطلاء"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Diligence verifies the seller’s claims and uncovers risks. It does not guarantee returns.",
            "ar": "العناية الواجبة تتحقق من ادعاءات البائع وتكشف المخاطر، ولا تضمن العوائد."
          }
        },
        {
          "id": "val-b-q11",
          "type": "mc",
          "q": {
            "en": "Why is a broker opinion of value not the same as an independent appraisal?",
            "ar": "لماذا لا يُعد رأي الوسيط في القيمة مثل التقييم المستقل؟"
          },
          "options": {
            "en": [
              "Brokers are never knowledgeable",
              "Broker opinions are illegal",
              "The broker usually has a financial interest in the sale",
              "Appraisals ignore market evidence"
            ],
            "ar": [
              "الوسطاء ليسوا مطّلعين أبدًا",
              "آراء الوسطاء غير قانونية",
              "للوسيط عادة مصلحة مالية في البيع",
              "التقييمات تتجاهل أدلة السوق"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Brokers can be well informed, but they are typically paid on a sale, so their opinion is not independent.",
            "ar": "قد يكون الوسطاء مطّلعين جيدًا، لكنهم يتقاضون أجرهم عادة عند البيع، فلا يكون رأيهم مستقلًا."
          }
        },
        {
          "id": "val-b-q12",
          "type": "mc",
          "q": {
            "en": "What does a property condition assessment (PCA) mainly review?",
            "ar": "ماذا يراجع تقرير تقييم حالة العقار (PCA) أساسًا؟"
          },
          "options": {
            "en": [
              "Soil contamination",
              "Tenants’ credit scores",
              "The building’s physical systems and repair needs",
              "The seller’s tax returns"
            ],
            "ar": [
              "تلوث التربة",
              "التصنيف الائتماني للمستأجرين",
              "أنظمة المبنى المادية واحتياجات الإصلاح",
              "الإقرارات الضريبية للبائع"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "A PCA is an engineering review of roof, structure, systems and similar items. Contamination is the subject of an environmental assessment.",
            "ar": "PCA مراجعة هندسية للسقف والهيكل والأنظمة ونحوها. أما التلوث فموضوع التقييم البيئي."
          },
          "terms": [
            "pca"
          ]
        },
        {
          "id": "val-b-q13",
          "type": "mc",
          "q": {
            "en": "What does a Phase I environmental site assessment look for?",
            "ar": "عمّ يبحث التقييم البيئي للموقع - المرحلة الأولى؟"
          },
          "options": {
            "en": [
              "Evidence of possible contamination from current or past uses",
              "Cracks in the paint",
              "Rent arrears",
              "Lift maintenance contracts"
            ],
            "ar": [
              "مؤشرات تلوث محتمل من الاستخدامات الحالية أو السابقة",
              "تشققات في الطلاء",
              "متأخرات الإيجار",
              "عقود صيانة المصاعد"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "A Phase I reviews records, interviews and site conditions for contamination risk. It is separate from the building-condition PCA.",
            "ar": "المرحلة الأولى تراجع السجلات والمقابلات وحالة الموقع بحثًا عن مخاطر التلوث، وهي منفصلة عن تقرير PCA لحالة المبنى."
          },
          "terms": [
            "phase1"
          ]
        },
        {
          "id": "val-b-q14",
          "type": "mc",
          "q": {
            "en": "A building has a clean PCA. Does that mean the site has no environmental risk?",
            "ar": "مبنى حصل على تقرير PCA سليم. هل يعني ذلك أن الموقع خالٍ من المخاطر البيئية؟"
          },
          "options": {
            "en": [
              "Yes, a PCA covers everything",
              "Yes, if the building is new",
              "Only if the seller says so",
              "No, environmental risk is assessed by a separate report"
            ],
            "ar": [
              "نعم، PCA يغطي كل شيء",
              "نعم، إذا كان المبنى جديدًا",
              "فقط إذا قال البائع ذلك",
              "لا، فالمخاطر البيئية تُقيَّم بتقرير منفصل"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Building condition and contamination are different questions answered by different reports.",
            "ar": "حالة المبنى والتلوث سؤالان مختلفان يجيب عنهما تقريران مختلفان."
          },
          "terms": [
            "pca",
            "phase1"
          ]
        },
        {
          "id": "val-b-q15",
          "type": "mc",
          "q": {
            "en": "Which body publishes International Valuation Standards?",
            "ar": "أي جهة تصدر معايير التقييم الدولية؟"
          },
          "options": {
            "en": [
              "IVSC",
              "IFSB",
              "NAREIT",
              "FHFA"
            ],
            "ar": [
              "IVSC (مجلس معايير التقييم الدولية)",
              "مجلس الخدمات المالية الإسلامية",
              "جمعية صناديق الريت الأمريكية",
              "وكالة تمويل الإسكان الاتحادية الأمريكية"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "The International Valuation Standards Council (IVSC) sets the International Valuation Standards. IFSB is for Islamic finance; NAREIT is a REIT association; FHFA is a US housing regulator.",
            "ar": "مجلس معايير التقييم الدولية (IVSC) يصدر معايير التقييم الدولية. أما IFSB فللتمويل الإسلامي، وNAREIT جمعية صناديق REIT، وFHFA جهة تنظيم إسكان أمريكية."
          }
        },
        {
          "id": "val-b-q16",
          "type": "mc",
          "q": {
            "en": "Two qualified valuers reach slightly different values for the same building. What is the best interpretation?",
            "ar": "وصل مقيّمان مؤهلان إلى قيمتين مختلفتين قليلًا للمبنى نفسه. ما أفضل تفسير؟"
          },
          "options": {
            "en": [
              "One of them must be dishonest",
              "Valuation is an opinion; reasonable judgments can differ",
              "The building has two prices by law",
              "Valuations are random"
            ],
            "ar": [
              "لا بد أن أحدهما غير أمين",
              "التقييم رأي، والأحكام المعقولة قد تختلف",
              "للمبنى سعران بحكم القانون",
              "التقييمات عشوائية"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Valuation relies on judgment about evidence and assumptions, so modest differences are normal.",
            "ar": "التقييم يعتمد على الحكم في الأدلة والافتراضات، فالاختلافات البسيطة طبيعية."
          }
        },
        {
          "id": "val-b-q17",
          "type": "calc",
          "q": {
            "en": "An apartment building with 40 units sells for $6,000,000. What is the price per unit (per door), in dollars?",
            "ar": "بيع مبنى شقق من 40 وحدة بمبلغ 6,000,000 دولار. كم السعر لكل وحدة بالدولار؟"
          },
          "answer": 150000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Price per door = price ÷ units = 6,000,000 ÷ 40 = $150,000.",
            "ar": "السعر لكل وحدة = السعر ÷ عدد الوحدات = 6,000,000 ÷ 40 = 150,000 دولار."
          },
          "terms": [
            "price-per-door"
          ]
        },
        {
          "id": "val-b-q18",
          "type": "mc",
          "q": {
            "en": "Which is a common possible outcome of significant diligence findings?",
            "ar": "أيٌّ مما يلي نتيجة محتملة شائعة لنتائج فحص جوهرية؟"
          },
          "options": {
            "en": [
              "Automatic doubling of the price",
              "A price reduction, seller repairs or a reserve",
              "Cancellation of all property taxes",
              "Guaranteed loan approval"
            ],
            "ar": [
              "مضاعفة السعر تلقائيًا",
              "خفض السعر، أو إصلاحات من البائع، أو احتياطي",
              "إلغاء كل ضرائب العقار",
              "موافقة مضمونة على القرض"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Findings are usually priced in through renegotiation, repairs, reserves or, if allowed, termination.",
            "ar": "تُسعَّر النتائج عادة عبر إعادة التفاوض أو الإصلاحات أو الاحتياطيات، أو الانسحاب إن سُمح."
          }
        }
      ]
    },
    "intermediate": {
      "cards": [
        {
          "id": "val-i-c01",
          "title": {
            "en": "Choosing which approach to weight",
            "ar": "اختيار المنهج الأكثر وزنًا"
          },
          "body": {
            "en": "Valuers weight each approach by how good its evidence is for the property in question. Income-producing assets such as offices, apartments and logistics are usually valued mainly by the income approach, cross-checked against comparable sales. Owner-occupied homes lean on sales comparison. New, special-purpose or rarely traded assets may lean on cost. Land is often valued by comparison or by a residual method that subtracts development costs and profit from the finished value. The reconciliation step explains which approach the valuer trusts most and why, rather than simply averaging the results.",
            "ar": "يعطي المقيّمون كل منهج وزنًا بحسب جودة أدلته للعقار المعني. فالأصول المدرّة للدخل مثل المكاتب والشقق والمستودعات تُقيَّم عادة أساسًا بمنهج الدخل، مع التحقق بالمقارنة بالمبيعات. والمنازل التي يسكنها ملاكها تعتمد على المقارنة. أما الأصول الجديدة أو ذات الأغراض الخاصة أو نادرة التداول فقد تعتمد على التكلفة. وكثيرًا ما تُقيَّم الأرض بالمقارنة أو بالطريقة المتبقية التي تطرح تكاليف التطوير والربح من القيمة النهائية. وخطوة التوفيق تشرح أي منهج يثق به المقيّم أكثر ولماذا، بدل مجرد أخذ المتوسط."
          },
          "takeaway": {
            "en": "Weight the approach with the best evidence; reconcile, don’t just average.",
            "ar": "أعطِ الوزن للمنهج ذي الأدلة الأفضل؛ وفّق ولا تكتفِ بالمتوسط."
          },
          "source": {
            "title": "Investopedia — Income Approach",
            "url": "https://www.investopedia.com/terms/i/income-approach.asp"
          }
        },
        {
          "id": "val-i-c02",
          "title": {
            "en": "Which NOI: trailing or pro forma?",
            "ar": "أي NOI: الفعلي السابق أم التقديري؟"
          },
          "body": {
            "en": "A cap rate is only as good as the NOI it is applied to. Trailing twelve months (T12) NOI uses actual recent results. Pro forma NOI is a projection that may assume higher rents, lower vacancy or cost savings. Sellers often market on pro forma; buyers and lenders usually start from actuals and then adjust for known changes, such as a signed lease or a property tax reassessment after sale. Applying a market cap rate to an optimistic pro forma can overstate value. Always ask which NOI a quoted cap rate is based on.",
            "ar": "معدل الرسملة لا يصلح إلا بقدر صلاحية NOI الذي يُطبَّق عليه. فـ NOI للأشهر الاثني عشر السابقة (T12) يستخدم نتائج فعلية حديثة، أما NOI التقديري (Pro forma) فتوقع قد يفترض إيجارات أعلى أو شغورًا أقل أو وفورات في التكاليف. وكثيرًا ما يسوّق البائعون على أساس التقديري، بينما يبدأ المشترون والمقرضون عادة من الفعلي ثم يعدّلون للتغيرات المعروفة، مثل عقد إيجار موقّع أو إعادة تقدير ضريبة العقار بعد البيع. وتطبيق معدل رسملة سوقي على NOI تقديري متفائل قد يضخّم القيمة. فاسأل دائمًا: على أي NOI بُني معدل الرسملة المذكور؟"
          },
          "takeaway": {
            "en": "Know whether a cap rate is on actual or projected NOI.",
            "ar": "اعرف هل معدل الرسملة مبني على NOI فعلي أم متوقع."
          },
          "source": {
            "title": "Investopedia — Net Operating Income",
            "url": "https://www.investopedia.com/terms/n/noi.asp"
          },
          "terms": [
            "noi",
            "t12",
            "proforma",
            "cap-rate"
          ]
        },
        {
          "id": "val-i-c03",
          "title": {
            "en": "Rent roll audit",
            "ar": "تدقيق كشف الإيجارات"
          },
          "body": {
            "en": "The rent roll lists each unit or tenant with rent, lease dates, deposits and arrears. A rent roll audit tests it against source documents: leases, bank deposits, ledgers and sometimes on-site checks. Auditors look for units shown as leased that are vacant, rents higher than the signed lease, concessions that are not reflected, related-party tenants, and large arrears. Matching rent roll income to actual bank receipts is one of the most useful tests. An inflated rent roll inflates NOI, and therefore value, so this check sits at the core of financial diligence.",
            "ar": "كشف الإيجارات (Rent roll) يسرد كل وحدة أو مستأجر مع الإيجار وتواريخ العقد والتأمينات والمتأخرات. وتدقيقه يعني اختباره مقابل المستندات الأصلية: عقود الإيجار والإيداعات البنكية والدفاتر، وأحيانًا الفحص الميداني. ويبحث المدققون عن وحدات مسجلة كمؤجرة وهي شاغرة، وإيجارات أعلى مما في العقد الموقّع، وخصومات غير مذكورة، ومستأجرين من أطراف ذات علاقة، ومتأخرات كبيرة. ومطابقة دخل الكشف مع المقبوضات البنكية الفعلية من أنفع الاختبارات. فالكشف المضخّم يضخّم NOI ومن ثم القيمة، ولذلك يقع هذا الفحص في صميم العناية الواجبة المالية."
          },
          "takeaway": {
            "en": "Tie the rent roll to leases and bank receipts.",
            "ar": "اربط كشف الإيجارات بالعقود والمقبوضات البنكية."
          },
          "source": {
            "title": "Investopedia — Due Diligence",
            "url": "https://www.investopedia.com/terms/d/duediligence.asp"
          },
          "terms": [
            "noi"
          ]
        },
        {
          "id": "val-i-c04",
          "title": {
            "en": "Lease abstracts",
            "ar": "ملخصات عقود الإيجار"
          },
          "body": {
            "en": "A lease abstract is a short summary of the key terms of each lease: parties, premises, term and expiry, rent and escalations, renewal and break options, who pays which expenses, security deposit, permitted use, assignment rights, and unusual clauses such as exclusives, co-tenancy or rights of first refusal to buy. For a commercial property with many tenants, abstracts turn hundreds of pages into a comparable table. They feed the cash flow model and reveal risks, such as many leases expiring in the same year or a tenant’s right to terminate early.",
            "ar": "ملخص عقد الإيجار (Lease abstract) خلاصة قصيرة للشروط الأساسية لكل عقد: الأطراف، والمساحة المؤجرة، والمدة وتاريخ الانتهاء، والإيجار وزياداته، وخيارات التجديد والإنهاء، ومن يدفع أي مصاريف، والتأمين، والاستخدام المسموح، وحقوق التنازل، والبنود غير المعتادة مثل الحصرية أو شرط بقاء مستأجرين رئيسيين أو حق الأولوية في الشراء. وفي العقار التجاري متعدد المستأجرين، تحوّل الملخصات مئات الصفحات إلى جدول قابل للمقارنة. وهي تغذي نموذج التدفقات النقدية وتكشف المخاطر، مثل انتهاء عقود كثيرة في السنة نفسها أو حق مستأجر في الإنهاء المبكر."
          },
          "takeaway": {
            "en": "Abstracts turn leases into model inputs and reveal hidden rights.",
            "ar": "الملخصات تحول العقود إلى مدخلات للنموذج وتكشف الحقوق الخفية."
          },
          "source": {
            "title": "Investopedia — Lease",
            "url": "https://www.investopedia.com/terms/l/lease.asp"
          }
        },
        {
          "id": "val-i-c05",
          "title": {
            "en": "Tenant estoppel certificates",
            "ar": "شهادات الإقرار من المستأجرين"
          },
          "body": {
            "en": "In some markets, notably the US, buyers and lenders ask tenants to sign estoppel certificates before closing. The tenant confirms key facts: the lease is in force, the current rent, the deposit held, the expiry date, that no rent was prepaid beyond a set period, and whether the landlord is in default. Because the tenant has confirmed these facts, it is generally prevented (estopped) from later claiming otherwise against the buyer. The term and practice are not universal; elsewhere, similar comfort may come from tenant confirmations or legal searches.",
            "ar": "في بعض الأسواق، ولا سيما الولايات المتحدة، يطلب المشترون والمقرضون من المستأجرين توقيع شهادات إقرار (Estoppel certificates) قبل الإغلاق. يؤكد فيها المستأجر حقائق أساسية: أن العقد سارٍ، والإيجار الحالي، والتأمين المحتفظ به، وتاريخ الانتهاء، وعدم دفع إيجار مقدم لأكثر من مدة محددة، وهل المؤجر مخلّ بالتزاماته. ولأن المستأجر أكّد هذه الحقائق، فإنه يُمنع عمومًا من ادعاء خلافها لاحقًا في مواجهة المشتري. والمصطلح والممارسة ليسا عالميين؛ ففي أماكن أخرى قد تأتي طمأنة مماثلة من تأكيدات المستأجرين أو البحوث القانونية."
          },
          "takeaway": {
            "en": "Estoppels lock in what tenants confirm about their leases.",
            "ar": "شهادات الإقرار تثبّت ما يؤكده المستأجرون عن عقودهم."
          },
          "source": {
            "title": "Investopedia — Estoppel",
            "url": "https://www.investopedia.com/terms/e/estoppel.asp"
          }
        },
        {
          "id": "val-i-c06",
          "title": {
            "en": "Title and land-registry review",
            "ar": "مراجعة الملكية والسجل العقاري"
          },
          "body": {
            "en": "Title review confirms that the seller owns what it is selling and lists any rights others have over it: mortgages, liens, easements, leases, restrictions and pending claims. Systems differ by country. Some use a government register in which registered title is largely guaranteed by the state; others rely on recorded deeds with private title insurance, as is common in the US; many Gulf countries use government land departments with official title deeds. Whatever the system, the buyer’s lawyer checks the register or records, resolves discrepancies, and ensures existing charges are released at closing.",
            "ar": "تؤكد مراجعة الملكية أن البائع يملك ما يبيعه، وتسرد أي حقوق للغير عليه: الرهون، والامتيازات، وحقوق الارتفاق، وعقود الإيجار، والقيود، والمطالبات القائمة. وتختلف الأنظمة بين الدول. فبعضها يستخدم سجلًا حكوميًا تضمن فيه الدولة الملكية المسجلة إلى حد كبير، وبعضها يعتمد على تسجيل الصكوك مع تأمين خاص على الملكية، كما هو شائع في الولايات المتحدة، وتستخدم كثير من دول الخليج دوائر أراضٍ حكومية تصدر صكوك ملكية رسمية. وأيًا كان النظام، يفحص محامي المشتري السجل، ويعالج التباينات، ويضمن رفع الرهون القائمة عند الإغلاق."
          },
          "takeaway": {
            "en": "Title systems differ; the goal is always clean ownership at closing.",
            "ar": "أنظمة الملكية تختلف، والهدف دائمًا ملكية خالية عند الإغلاق."
          },
          "source": {
            "title": "HM Land Registry (UK)",
            "url": "https://www.gov.uk/government/organisations/land-registry"
          }
        },
        {
          "id": "val-i-c07",
          "title": {
            "en": "Surveys and boundaries",
            "ar": "المسح وحدود العقار"
          },
          "body": {
            "en": "A survey maps the property’s boundaries, buildings, access points and visible features, and compares them with the legal description. It can reveal encroachments, where a building or fence crosses a boundary, easements such as utility lines or rights of way, flood-zone issues, and differences between the site area in the sales materials and the measured area. Survey standards and who prepares them vary by country; some registers include official plans that reduce the need for separate surveys. Area mistakes matter because price per square metre and permitted building size depend on them.",
            "ar": "يرسم المسح حدود العقار ومبانيه ونقاط الوصول إليه ومعالمه الظاهرة، ويقارنها بالوصف القانوني. ويمكن أن يكشف التعديات، حين يتجاوز مبنى أو سور الحدود، وحقوق الارتفاق مثل خطوط المرافق أو حقوق المرور، ومسائل مناطق الفيضانات، والفروق بين مساحة الموقع في مواد البيع والمساحة المقيسة. وتختلف معايير المسح ومن يعدّه بين الدول، وبعض السجلات تتضمن مخططات رسمية تقلل الحاجة إلى مسح منفصل. وأخطاء المساحة مهمة لأن سعر المتر المربع وحجم البناء المسموح يعتمدان عليها."
          },
          "takeaway": {
            "en": "Surveys catch encroachments, easements and area errors.",
            "ar": "المسح يكشف التعديات وحقوق الارتفاق وأخطاء المساحة."
          },
          "source": {
            "title": "Investopedia — Easement",
            "url": "https://www.investopedia.com/terms/e/easement.asp"
          }
        },
        {
          "id": "val-i-c08",
          "title": {
            "en": "Tax and insurance diligence",
            "ar": "العناية الواجبة الضريبية والتأمينية"
          },
          "body": {
            "en": "Property taxes and insurance are often among the largest operating costs, and both can change after a sale. In some jurisdictions a sale triggers reassessment of property tax at the new price, so the buyer’s tax bill can be higher than the seller’s. Other places have no recurring property tax but may levy fees or transfer charges. Insurance diligence reviews current cover, claims history, rebuild values, and exposure to flood, wind or earthquake, since premiums for exposed assets can rise sharply. Underwriting the seller’s historic costs without these checks can overstate NOI.",
            "ar": "كثيرًا ما تكون ضرائب العقار والتأمين من أكبر تكاليف التشغيل، وقد يتغير كلاهما بعد البيع. ففي بعض الولايات القضائية يؤدي البيع إلى إعادة تقدير ضريبة العقار على أساس السعر الجديد، فتصبح فاتورة المشتري أعلى من فاتورة البائع. وفي أماكن أخرى لا توجد ضريبة عقار دورية، لكن قد تُفرض رسوم أو رسوم نقل ملكية. وتراجع العناية الواجبة التأمينية التغطية الحالية، وسجل المطالبات، وقيم إعادة البناء، والتعرض للفيضانات أو الرياح أو الزلازل، لأن أقساط الأصول المعرضة قد ترتفع بحدة. واعتماد تكاليف البائع التاريخية دون هذه الفحوص قد يضخّم NOI."
          },
          "takeaway": {
            "en": "Re-underwrite taxes and insurance for the new owner, not the old.",
            "ar": "أعد تقدير الضرائب والتأمين للمالك الجديد لا للقديم."
          },
          "source": {
            "title": "Investopedia — Property Tax",
            "url": "https://www.investopedia.com/terms/p/propertytax.asp"
          },
          "terms": [
            "opex",
            "noi"
          ]
        }
      ],
      "questions": [
        {
          "id": "val-i-q01",
          "type": "mc",
          "q": {
            "en": "For a fully leased logistics warehouse, which approach usually carries the most weight?",
            "ar": "لمستودع لوجستي مؤجر بالكامل، أي منهج يأخذ عادة الوزن الأكبر؟"
          },
          "options": {
            "en": [
              "Cost approach only",
              "Income approach, cross-checked with sales",
              "Owner-occupier sales of homes",
              "The seller’s asking price"
            ],
            "ar": [
              "منهج التكلفة فقط",
              "منهج الدخل مع التحقق بالمبيعات",
              "مبيعات منازل لملاك ساكنين",
              "السعر الذي يطلبه البائع"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Income-producing assets are bought for income, so the income approach leads, with comparables as a check.",
            "ar": "الأصول المدرّة للدخل تُشترى من أجل الدخل، فيتقدم منهج الدخل مع المقارنات كأداة تحقق."
          }
        },
        {
          "id": "val-i-q02",
          "type": "mc",
          "q": {
            "en": "What should a good reconciliation section do?",
            "ar": "ماذا ينبغي أن يفعل قسم التوفيق الجيد؟"
          },
          "options": {
            "en": [
              "Average all approaches equally",
              "Pick the highest number",
              "Explain which approach is most reliable for this asset and why",
              "Ignore approaches that disagree"
            ],
            "ar": [
              "أخذ متوسط كل المناهج بالتساوي",
              "اختيار الرقم الأعلى",
              "شرح أي منهج أكثر موثوقية لهذا الأصل ولماذا",
              "تجاهل المناهج المخالفة"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Reconciliation weighs evidence quality and explains the conclusion; it is not mechanical averaging.",
            "ar": "التوفيق يزن جودة الأدلة ويشرح الاستنتاج، وليس متوسطًا آليًا."
          }
        },
        {
          "id": "val-i-q03",
          "type": "mc",
          "q": {
            "en": "A broker quotes a 6% cap rate on “pro forma” NOI. What should a buyer check first?",
            "ar": "يذكر وسيط معدل رسملة 6% على NOI «تقديري». ماذا ينبغي للمشتري أن يتحقق منه أولًا؟"
          },
          "options": {
            "en": [
              "What assumptions drive the pro forma versus actual T12 NOI",
              "Whether 6 is an even number",
              "The broker’s favourite colour",
              "Nothing; pro forma is audited"
            ],
            "ar": [
              "ما الافتراضات التي يقوم عليها التقديري مقارنة بـ NOI الفعلي T12",
              "هل 6 عدد زوجي",
              "اللون المفضل للوسيط",
              "لا شيء؛ التقديري مدقق"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Pro forma may assume higher rents or lower costs. Compare with actuals to see how much is projection.",
            "ar": "التقديري قد يفترض إيجارات أعلى أو تكاليف أقل، فقارنه بالفعلي لترى كم منه توقع."
          },
          "terms": [
            "t12",
            "proforma"
          ]
        },
        {
          "id": "val-i-q04",
          "type": "calc",
          "q": {
            "en": "Actual T12 NOI is $720,000. The market cap rate for similar assets is 6%. What value does this imply, in dollars?",
            "ar": "NOI الفعلي T12 يبلغ 720,000 دولار، ومعدل الرسملة السوقي لأصول مشابهة 6%. ما القيمة الضمنية بالدولار؟"
          },
          "answer": 12000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Indicated value equals 720,000 divided by 0.06, which is 12,000,000 in this cap-rate example.",
            "ar": "القيمة المؤشرة تساوي 720,000 مقسومة على 0.06، أي 12,000,000 في مثال معدل الرسملة هذا."
          },
          "terms": [
            "cap-rate",
            "t12"
          ]
        },
        {
          "id": "val-i-q05",
          "type": "calc",
          "q": {
            "en": "Using the same 6% cap rate, the seller’s pro forma NOI is $780,000 instead of the actual $720,000. By how much does the pro forma raise the implied value, in dollars?",
            "ar": "باستخدام معدل الرسملة نفسه 6%، يبلغ NOI التقديري للبائع 780,000 دولار بدل الفعلي 720,000 دولار. بكم يرفع التقديري القيمة الضمنية بالدولار؟"
          },
          "answer": 1000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Difference in NOI = 60,000. Value difference = 60,000 ÷ 0.06 = $1,000,000.",
            "ar": "فرق NOI = 60,000. فرق القيمة = 60,000 ÷ 0.06 = 1,000,000 دولار."
          },
          "terms": [
            "proforma",
            "cap-rate"
          ]
        },
        {
          "id": "val-i-q06",
          "type": "mc",
          "q": {
            "en": "Which is the most useful single test in a rent roll audit?",
            "ar": "ما أنفع اختبار منفرد في تدقيق كشف الإيجارات؟"
          },
          "options": {
            "en": [
              "Counting the pages",
              "Matching rent roll income to actual bank receipts and leases",
              "Checking the font",
              "Asking the seller to re-sign it"
            ],
            "ar": [
              "عدّ الصفحات",
              "مطابقة دخل الكشف مع المقبوضات البنكية الفعلية والعقود",
              "فحص نوع الخط",
              "الطلب من البائع إعادة توقيعه"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Cash received and signed leases are hard evidence; a mismatch reveals vacancies, concessions or overstated rents.",
            "ar": "النقد المستلم والعقود الموقعة أدلة صلبة، والاختلاف يكشف الشغور أو الخصومات أو الإيجارات المضخّمة."
          },
          "terms": [
            "noi"
          ]
        },
        {
          "id": "val-i-q07",
          "type": "mc",
          "q": {
            "en": "Which finding in a rent roll audit is a red flag?",
            "ar": "أي نتيجة في تدقيق كشف الإيجارات تمثل علامة تحذير؟"
          },
          "options": {
            "en": [
              "Rents match signed leases",
              "Deposits match the bank account",
              "Several “leased” units are vacant on inspection",
              "Lease dates are clearly listed"
            ],
            "ar": [
              "الإيجارات تطابق العقود الموقعة",
              "التأمينات تطابق الحساب البنكي",
              "عدة وحدات «مؤجرة» شاغرة عند المعاينة",
              "تواريخ العقود مذكورة بوضوح"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Units recorded as leased but found vacant mean reported income is overstated.",
            "ar": "الوحدات المسجلة كمؤجرة والموجودة شاغرة تعني أن الدخل المعلن مضخّم."
          }
        },
        {
          "id": "val-i-q08",
          "type": "mc",
          "q": {
            "en": "What is a lease abstract?",
            "ar": "ما هو ملخص عقد الإيجار؟"
          },
          "options": {
            "en": [
              "A summary of each lease’s key terms",
              "An artistic drawing of the building",
              "A tax return",
              "A mortgage application"
            ],
            "ar": [
              "خلاصة الشروط الأساسية لكل عقد",
              "رسم فني للمبنى",
              "إقرار ضريبي",
              "طلب رهن عقاري"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Abstracts summarise term, rent, options, expense responsibilities and special clauses for modelling and risk review.",
            "ar": "الملخصات تلخّص المدة والإيجار والخيارات ومسؤوليات المصاريف والبنود الخاصة للنمذجة ومراجعة المخاطر."
          }
        },
        {
          "id": "val-i-q09",
          "type": "mc",
          "q": {
            "en": "Lease abstracts show 60% of income expiring in the same year. Why does this matter?",
            "ar": "تُظهر ملخصات العقود أن 60% من الدخل تنتهي عقوده في السنة نفسها. لماذا يهم ذلك؟"
          },
          "options": {
            "en": [
              "It guarantees higher rents",
              "It has no effect on value",
              "It removes the need for a PCA",
              "It concentrates leasing and vacancy risk in one period"
            ],
            "ar": [
              "يضمن إيجارات أعلى",
              "لا أثر له على القيمة",
              "يلغي الحاجة إلى PCA",
              "يركّز مخاطر التأجير والشغور في فترة واحدة"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Clustered expiries create rollover risk: re-leasing costs and possible vacancy hit at once.",
            "ar": "تجمّع انتهاء العقود يخلق مخاطر تجديد: تكاليف إعادة التأجير والشغور المحتمل تأتي دفعة واحدة."
          }
        },
        {
          "id": "val-i-q10",
          "type": "mc",
          "q": {
            "en": "What does a tenant confirm in an estoppel certificate?",
            "ar": "ماذا يؤكد المستأجر في شهادة الإقرار؟"
          },
          "options": {
            "en": [
              "The property’s market value",
              "Key lease facts such as rent, deposit, term and any landlord default",
              "The lender’s interest rate",
              "The buyer’s credit score"
            ],
            "ar": [
              "القيمة السوقية للعقار",
              "حقائق العقد الأساسية مثل الإيجار والتأمين والمدة وأي إخلال من المؤجر",
              "سعر فائدة المقرض",
              "التصنيف الائتماني للمشتري"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Estoppels confirm lease facts so the tenant generally cannot later assert different terms against the buyer.",
            "ar": "شهادات الإقرار تؤكد حقائق العقد فلا يستطيع المستأجر عمومًا لاحقًا ادعاء شروط مختلفة في مواجهة المشتري."
          }
        },
        {
          "id": "val-i-q11",
          "type": "mc",
          "q": {
            "en": "Which statement about estoppel certificates is accurate?",
            "ar": "أي عبارة عن شهادات الإقرار دقيقة؟"
          },
          "options": {
            "en": [
              "They are used in some markets, notably the US; practice elsewhere differs",
              "They are required by one global law",
              "They replace the need for leases",
              "They are signed by the property insurer"
            ],
            "ar": [
              "تُستخدم في بعض الأسواق، ولا سيما الولايات المتحدة، والممارسة تختلف في أماكن أخرى",
              "يشترطها قانون عالمي واحد",
              "تُغني عن عقود الإيجار",
              "توقّعها شركة تأمين العقار"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Estoppels are common in some markets but not universal; other jurisdictions get comfort in other ways.",
            "ar": "شهادات الإقرار شائعة في بعض الأسواق وليست عالمية، وتحصل ولايات أخرى على الطمأنة بطرق أخرى."
          }
        },
        {
          "id": "val-i-q12",
          "type": "mc",
          "q": {
            "en": "What does a title review aim to confirm?",
            "ar": "ماذا تهدف مراجعة الملكية إلى تأكيده؟"
          },
          "options": {
            "en": [
              "The building’s energy rating",
              "The tenant mix",
              "That the seller owns the property and what rights or charges others hold over it",
              "The future cap rate"
            ],
            "ar": [
              "تصنيف الطاقة للمبنى",
              "تنوع المستأجرين",
              "أن البائع يملك العقار وما للغير عليه من حقوق أو رهون",
              "معدل الرسملة المستقبلي"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Title review checks ownership and encumbrances such as mortgages, easements and liens.",
            "ar": "مراجعة الملكية تفحص الملكية والأعباء مثل الرهون وحقوق الارتفاق والامتيازات."
          }
        },
        {
          "id": "val-i-q13",
          "type": "mc",
          "q": {
            "en": "Which statement about land-title systems is accurate?",
            "ar": "أي عبارة عن أنظمة الملكية العقارية دقيقة؟"
          },
          "options": {
            "en": [
              "Every country uses US-style title insurance",
              "Title systems are identical worldwide",
              "Land registries do not exist outside Europe",
              "Systems differ: state registers, recorded deeds with title insurance, government land departments"
            ],
            "ar": [
              "كل الدول تستخدم تأمين الملكية على الطريقة الأمريكية",
              "أنظمة الملكية متطابقة عالميًا",
              "لا توجد سجلات عقارية خارج أوروبا",
              "الأنظمة تختلف: سجلات حكومية، وصكوك مسجلة مع تأمين ملكية، ودوائر أراضٍ حكومية"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Approaches vary by country, so diligence must follow the local system.",
            "ar": "الأساليب تختلف بين الدول، فيجب أن تتبع العناية الواجبة النظام المحلي."
          }
        },
        {
          "id": "val-i-q14",
          "type": "mc",
          "q": {
            "en": "A survey shows a neighbour’s garage crosses onto the property. What has it found?",
            "ar": "يُظهر المسح أن مرآب الجار يتجاوز إلى العقار. ماذا اكتشف؟"
          },
          "options": {
            "en": [
              "An encroachment",
              "A cap rate",
              "A lease abstract",
              "An estoppel"
            ],
            "ar": [
              "تعدٍّ",
              "معدل رسملة",
              "ملخص عقد إيجار",
              "شهادة إقرار"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "An encroachment is a structure crossing a boundary. It may need resolution before closing.",
            "ar": "التعدي هو منشأة تتجاوز الحدود، وقد يحتاج حلًا قبل الإغلاق."
          }
        },
        {
          "id": "val-i-q15",
          "type": "calc",
          "q": {
            "en": "Marketing says the site is 5,000 square metres; the survey measures 4,500. At $400 per square metre, how much would a buyer overpay by relying on the marketing figure, in dollars?",
            "ar": "تقول مواد التسويق إن مساحة الموقع 5,000 متر مربع، والمسح يقيس 4,500. بسعر 400 دولار للمتر المربع، كم سيدفع المشتري زيادة إذا اعتمد على رقم التسويق بالدولار؟"
          },
          "answer": 200000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Overstated area = 500 m². Overpayment = 500 × 400 = $200,000.",
            "ar": "المساحة المضخمة = 500 م². الزيادة = 500 × 400 = 200,000 دولار."
          }
        },
        {
          "id": "val-i-q16",
          "type": "mc",
          "q": {
            "en": "Why might a buyer’s property tax be higher than the seller’s historic bill?",
            "ar": "لماذا قد تكون ضريبة عقار المشتري أعلى من فاتورة البائع التاريخية؟"
          },
          "options": {
            "en": [
              "Taxes always fall after a sale",
              "In some jurisdictions a sale triggers reassessment at the new price",
              "Buyers pay double tax by global rule",
              "The lender sets the tax"
            ],
            "ar": [
              "الضرائب تنخفض دائمًا بعد البيع",
              "في بعض الولايات القضائية يؤدي البيع إلى إعادة التقدير بالسعر الجديد",
              "المشترون يدفعون ضريبة مضاعفة بقاعدة عالمية",
              "المقرض يحدد الضريبة"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Where sale-triggered reassessment applies, the buyer’s tax can rise; underwrite the post-sale figure.",
            "ar": "حيث تُطبَّق إعادة التقدير عند البيع، قد ترتفع ضريبة المشتري؛ فقدّر الرقم بعد البيع."
          },
          "terms": [
            "opex"
          ]
        },
        {
          "id": "val-i-q17",
          "type": "mc",
          "q": {
            "en": "A coastal property’s insurance premium could rise sharply at renewal. What should diligence do?",
            "ar": "قد يرتفع قسط تأمين عقار ساحلي بحدة عند التجديد. ماذا ينبغي أن تفعل العناية الواجبة؟"
          },
          "options": {
            "en": [
              "Use the seller’s old premium unchanged",
              "Assume insurance is optional",
              "Ignore it because NOI excludes insurance",
              "Obtain current quotes and stress the cost in NOI"
            ],
            "ar": [
              "استخدام قسط البائع القديم دون تغيير",
              "افتراض أن التأمين اختياري",
              "تجاهله لأن NOI يستبعد التأمين",
              "الحصول على عروض أسعار حالية واختبار التكلفة في NOI"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Insurance is an operating expense in NOI. Exposed assets need current quotes and stress tests.",
            "ar": "التأمين مصروف تشغيلي ضمن NOI، والأصول المعرضة تحتاج عروضًا حالية واختبارات ضغط."
          },
          "terms": [
            "opex",
            "noi"
          ]
        },
        {
          "id": "val-i-q18",
          "type": "mc",
          "q": {
            "en": "Land with development potential is valued by taking the finished value and subtracting build costs and developer profit. What is this method called?",
            "ar": "تُقيَّم أرض ذات إمكانية تطوير بأخذ القيمة النهائية وطرح تكاليف البناء وربح المطور. ما اسم هذه الطريقة؟"
          },
          "options": {
            "en": [
              "Gross rent multiplier",
              "Residual method",
              "Straight-line method",
              "Price per door"
            ],
            "ar": [
              "مضاعف الإيجار الإجمالي",
              "الطريقة المتبقية",
              "طريقة القسط الثابت",
              "السعر لكل وحدة"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "The residual method backs into land value from the completed scheme’s value. It is sensitive to every input.",
            "ar": "الطريقة المتبقية تستنتج قيمة الأرض من قيمة المشروع المكتمل، وهي حساسة لكل مدخل."
          }
        }
      ]
    },
    "advanced": {
      "cards": [
        {
          "id": "val-a-c01",
          "title": {
            "en": "Discounted cash flow (DCF)",
            "ar": "التدفقات النقدية المخصومة (DCF)"
          },
          "body": {
            "en": "A DCF projects a property’s cash flows over a holding period, commonly five to ten years, then adds a sale value at the end and discounts everything back to today at a chosen rate. Unlike a single cap rate, a DCF can model rent steps, lease expiries, downtime, leasing costs and capital expenditure year by year. Its weakness is that every input is an estimate, and small changes in the discount rate, rent growth or exit assumptions can move the result a lot. A DCF is a structured way to show assumptions, not a source of certainty.",
            "ar": "يتوقع نموذج DCF التدفقات النقدية للعقار خلال فترة احتفاظ، غالبًا من خمس إلى عشر سنوات، ثم يضيف قيمة بيع في النهاية ويخصم كل ذلك إلى اليوم بمعدل مختار. وبخلاف معدل الرسملة الواحد، يستطيع DCF نمذجة زيادات الإيجار وانتهاء العقود وفترات الشغور وتكاليف التأجير والنفقات الرأسمالية سنة بسنة. ونقطة ضعفه أن كل مدخل تقدير، وتغيرات صغيرة في معدل الخصم أو نمو الإيجار أو افتراضات الخروج قد تحرّك النتيجة كثيرًا. فالـ DCF طريقة منظمة لإظهار الافتراضات، لا مصدر يقين."
          },
          "takeaway": {
            "en": "DCF models time-varying cash flows but is only as good as its inputs.",
            "ar": "DCF يُنمذج التدفقات المتغيرة زمنيًا، لكنه بجودة مدخلاته فقط."
          },
          "source": {
            "title": "Investopedia — Discounted Cash Flow",
            "url": "https://www.investopedia.com/terms/d/dcf.asp"
          },
          "terms": [
            "dcf"
          ]
        },
        {
          "id": "val-a-c02",
          "title": {
            "en": "Terminal value with an exit cap rate",
            "ar": "القيمة النهائية بمعدل رسملة الخروج"
          },
          "body": {
            "en": "In property DCFs, the sale value at the end of the hold is usually estimated by dividing the following year’s NOI by an exit (terminal) cap rate. Because the terminal value is often the largest single cash flow, the exit cap rate drives much of the result. Many analysts set the exit cap at or above the going-in cap rate to allow for an older building and uncertainty about future markets, though this is a judgment, not a rule. Selling costs are normally deducted. Always test how value changes if the exit cap is 0.25 or 0.5 points higher.",
            "ar": "في نماذج DCF العقارية، تُقدَّر قيمة البيع في نهاية فترة الاحتفاظ عادة بقسمة NOI للسنة التالية على معدل رسملة الخروج (النهائي). ولأن القيمة النهائية غالبًا أكبر تدفق نقدي منفرد، فإن معدل الخروج يحدد جزءًا كبيرًا من النتيجة. ويضع كثير من المحللين معدل الخروج عند معدل الدخول أو أعلى منه لمراعاة تقادم المبنى وعدم اليقين بشأن الأسواق المستقبلية، وهذا حكم تقديري لا قاعدة. وتُخصم تكاليف البيع عادة. واختبر دائمًا كيف تتغير القيمة إذا ارتفع معدل الخروج 0.25 أو 0.5 نقطة."
          },
          "takeaway": {
            "en": "The exit cap often drives the DCF; stress-test it.",
            "ar": "معدل الخروج غالبًا ما يقود DCF؛ فاختبره تحت الضغط."
          },
          "source": {
            "title": "Investopedia — Terminal Value",
            "url": "https://www.investopedia.com/terms/t/terminalvalue.asp"
          },
          "terms": [
            "cap-rate",
            "dcf"
          ]
        },
        {
          "id": "val-a-c03",
          "title": {
            "en": "Gordon growth terminal value, with caveats",
            "ar": "القيمة النهائية بنموذج غوردون للنمو، مع التحفظات"
          },
          "body": {
            "en": "Another way to estimate terminal value is the Gordon growth model: next year’s cash flow ÷ (discount rate − growth rate). It assumes cash flow grows at a constant rate forever and that the discount rate is greater than the growth rate. In real estate this implies an exit cap rate equal to the discount rate minus long-run growth. The model is very sensitive: if the gap between discount and growth rates is small, value explodes. It also ignores the capital expenditure needed to keep a building competitive, so analysts often use it only as a cross-check.",
            "ar": "من طرق تقدير القيمة النهائية أيضًا نموذج غوردون للنمو: التدفق النقدي للسنة التالية ÷ (معدل الخصم − معدل النمو). ويفترض أن التدفق ينمو بمعدل ثابت إلى الأبد وأن معدل الخصم أكبر من معدل النمو. وفي العقار يعني ذلك ضمنيًا أن معدل الخروج يساوي معدل الخصم ناقص النمو طويل الأجل. والنموذج حساس جدًا: فإذا كان الفرق بين المعدلين صغيرًا، تنفجر القيمة. كما يتجاهل النفقات الرأسمالية اللازمة لإبقاء المبنى منافسًا، لذا يستخدمه المحللون غالبًا أداة تحقق فقط."
          },
          "takeaway": {
            "en": "Gordon value = CF ÷ (r − g); tiny gaps give huge values.",
            "ar": "قيمة غوردون = التدفق ÷ (r − g)، والفروق الصغيرة تعطي قيمًا ضخمة."
          },
          "source": {
            "title": "Investopedia — Gordon Growth Model",
            "url": "https://www.investopedia.com/terms/g/gordongrowthmodel.asp"
          },
          "terms": [
            "dcf"
          ]
        },
        {
          "id": "val-a-c04",
          "title": {
            "en": "Choosing a discount rate",
            "ar": "اختيار معدل الخصم"
          },
          "body": {
            "en": "The discount rate in a property DCF represents the return investors require for that asset’s risk. It is often thought of as a risk-free rate plus a risk premium for property type, location, lease security, liquidity and leverage. Valuers infer it from market evidence: investor surveys, the IRRs implied by recent transactions, and the relationship between cap rates and expected growth. An unlevered DCF uses a rate for the property itself; a levered model, with debt cash flows, uses a higher equity rate. Mixing the two is a common modelling error.",
            "ar": "يمثل معدل الخصم في DCF العقاري العائد الذي يطلبه المستثمرون مقابل مخاطر الأصل. ويُنظر إليه غالبًا كمعدل خالٍ من المخاطر مضافًا إليه علاوة مخاطر لنوع العقار وموقعه وأمان عقوده وسيولته ورافعته. ويستنتجه المقيّمون من أدلة السوق: استطلاعات المستثمرين، ومعدلات IRR الضمنية في الصفقات الحديثة، والعلاقة بين معدلات الرسملة والنمو المتوقع. ويستخدم DCF غير المموَّل بالدين معدلًا للعقار نفسه، بينما يستخدم النموذج المموَّل، مع تدفقات الدين، معدلًا أعلى لحقوق الملكية. والخلط بينهما خطأ نمذجة شائع."
          },
          "takeaway": {
            "en": "Match the discount rate to the cash flows: unlevered vs levered.",
            "ar": "طابق معدل الخصم مع التدفقات: غير مموّل أم مموّل بالدين."
          },
          "source": {
            "title": "Investopedia — Discount Rate",
            "url": "https://www.investopedia.com/terms/d/discountrate.asp"
          },
          "terms": [
            "irr",
            "wacc"
          ]
        },
        {
          "id": "val-a-c05",
          "title": {
            "en": "Price per door and per square metre",
            "ar": "السعر لكل وحدة ولكل متر مربع"
          },
          "body": {
            "en": "Unit metrics such as price per apartment (per door), per hotel key, or per square metre make it easy to compare deals quickly. They are useful sense-checks: if a building is priced far above recent sales per square metre, there should be a reason. But they ignore income. Two buildings at the same price per square metre can have very different rents, lease lengths, condition and operating costs. Definitions of area also differ (gross, net lettable, saleable), and mixing them distorts comparisons. Treat unit metrics as a screen, then confirm with income analysis.",
            "ar": "مقاييس الوحدة مثل السعر لكل شقة، أو لكل غرفة فندقية، أو لكل متر مربع تسهّل مقارنة الصفقات بسرعة. وهي أدوات تحقق مفيدة: فإذا كان سعر المبنى أعلى بكثير من المبيعات الحديثة لكل متر مربع، فيجب أن يوجد سبب. لكنها تتجاهل الدخل. فمبنيان بالسعر نفسه للمتر المربع قد يختلفان كثيرًا في الإيجارات ومدد العقود والحالة وتكاليف التشغيل. كما تختلف تعريفات المساحة (الإجمالية، والصافية القابلة للتأجير، والقابلة للبيع)، والخلط بينها يشوّه المقارنات. فاستخدم مقاييس الوحدة للفرز، ثم أكّد بتحليل الدخل."
          },
          "takeaway": {
            "en": "Unit metrics screen deals but ignore income and area definitions.",
            "ar": "مقاييس الوحدة تفرز الصفقات لكنها تتجاهل الدخل وتعريفات المساحة."
          },
          "source": {
            "title": "Investopedia — Sales Comparison Approach",
            "url": "https://www.investopedia.com/terms/s/sales-comparison-approach.asp"
          },
          "terms": [
            "price-per-door"
          ]
        },
        {
          "id": "val-a-c06",
          "title": {
            "en": "Phase I in more depth",
            "ar": "المرحلة الأولى بتعمق أكبر"
          },
          "body": {
            "en": "In the US, Phase I environmental site assessments commonly follow the ASTM E1527 standard, which the EPA recognises for its “all appropriate inquiries” rule. The assessor reviews historical records, regulatory databases, interviews and a site reconnaissance to identify recognised environmental conditions. A Phase I does not normally include soil or groundwater sampling; if concerns are found, a Phase II with sampling may follow. Other countries have their own frameworks and terminology. A Phase I is time-sensitive, so lenders often require one that is recent at closing.",
            "ar": "في الولايات المتحدة، تتبع تقييمات المرحلة الأولى البيئية عادة معيار ASTM E1527، الذي تعترف به وكالة حماية البيئة الأمريكية لقاعدة «كل الاستفسارات المناسبة». ويراجع المقيّم السجلات التاريخية وقواعد البيانات التنظيمية والمقابلات ويعاين الموقع لتحديد الظروف البيئية المعترف بها. ولا تتضمن المرحلة الأولى عادة أخذ عينات من التربة أو المياه الجوفية؛ فإذا وُجدت مخاوف، قد تتبعها مرحلة ثانية تتضمن العينات. ولدول أخرى أطرها ومصطلحاتها الخاصة. والمرحلة الأولى حساسة للوقت، لذا يشترط المقرضون غالبًا أن تكون حديثة عند الإغلاق."
          },
          "takeaway": {
            "en": "Phase I is records-and-site review; sampling is Phase II.",
            "ar": "المرحلة الأولى مراجعة سجلات وموقع، وأخذ العينات في المرحلة الثانية."
          },
          "source": {
            "title": "US EPA — All Appropriate Inquiries",
            "url": "https://www.epa.gov/brownfields/brownfields-all-appropriate-inquiries"
          },
          "terms": [
            "phase1"
          ]
        },
        {
          "id": "val-a-c07",
          "title": {
            "en": "PCA in more depth",
            "ar": "تقرير PCA بتعمق أكبر"
          },
          "body": {
            "en": "A PCA typically separates immediate repairs, needed now for safety, code or deferred maintenance, from a replacement reserve schedule showing expected capital costs over the coming years for roofs, lifts, HVAC, paving and similar items. In the US, ASTM E2018 is a common baseline for the scope. Buyers use the findings to negotiate price, budget CapEx and size reserves; lenders often require upfront repair escrows and ongoing reserves based on it. A PCA is a visual, non-invasive survey, so hidden defects can remain; specialist tests may be added for structure or façades.",
            "ar": "يفصل تقرير PCA عادة بين الإصلاحات الفورية، المطلوبة الآن للسلامة أو الأنظمة أو الصيانة المؤجلة، وجدول احتياطي الاستبدال الذي يبين التكاليف الرأسمالية المتوقعة في السنوات المقبلة للأسقف والمصاعد والتكييف والرصف ونحوها. وفي الولايات المتحدة يُعد معيار ASTM E2018 مرجعًا شائعًا لنطاقه. ويستخدم المشترون النتائج للتفاوض على السعر، وموازنة النفقات الرأسمالية، وتحديد الاحتياطيات، وكثيرًا ما يشترط المقرضون حسابات ضمان للإصلاحات المبدئية واحتياطيات دورية بناءً عليه. وهو فحص بصري غير تدخلي، فقد تبقى عيوب خفية، وقد تُضاف اختبارات متخصصة للهيكل أو الواجهات."
          },
          "takeaway": {
            "en": "PCA = immediate repairs + reserve schedule; it is visual, not invasive.",
            "ar": "PCA = إصلاحات فورية + جدول احتياطي، وهو بصري لا تدخلي."
          },
          "source": {
            "title": "Investopedia — Capital Expenditure",
            "url": "https://www.investopedia.com/terms/c/capitalexpenditure.asp"
          },
          "terms": [
            "pca",
            "capex",
            "replacement-reserve"
          ]
        },
        {
          "id": "val-a-c08",
          "title": {
            "en": "Valuation standards and who sets them",
            "ar": "معايير التقييم ومن يضعها"
          },
          "body": {
            "en": "The International Valuation Standards Council (IVSC) is an independent body that publishes the International Valuation Standards (IVS), covering definitions of value, scope of work, reporting and asset-specific guidance. Many national bodies and regulators adopt or align with IVS. Professional bodies also set rules for members, such as the RICS “Red Book”, which incorporates IVS. In the US, appraisals for many purposes follow USPAP. Standards do not dictate a single number; they require clear bases of value, assumptions, independence and disclosure so users can understand and rely on the work.",
            "ar": "مجلس معايير التقييم الدولية (IVSC) هيئة مستقلة تصدر معايير التقييم الدولية (IVS)، التي تغطي تعريفات القيمة ونطاق العمل والتقارير وإرشادات خاصة بالأصول. وتتبنى كثير من الهيئات الوطنية والجهات التنظيمية هذه المعايير أو تتوافق معها. كما تضع الهيئات المهنية قواعد لأعضائها، مثل «الكتاب الأحمر» للمعهد الملكي للمساحين القانونيين (RICS) الذي يتضمن معايير IVS. وفي الولايات المتحدة تتبع التقييمات لأغراض كثيرة معايير USPAP. والمعايير لا تفرض رقمًا واحدًا، بل تشترط أساس قيمة واضحًا، وافتراضات صريحة، واستقلالية، وإفصاحًا، ليفهم المستخدمون العمل ويعتمدوا عليه."
          },
          "takeaway": {
            "en": "Standards govern process and disclosure, not the final number.",
            "ar": "المعايير تحكم المنهجية والإفصاح، لا الرقم النهائي."
          },
          "source": {
            "title": "IVSC — International Valuation Standards Council",
            "url": "https://www.ivsc.org/"
          }
        }
      ],
      "questions": [
        {
          "id": "val-a-q01",
          "type": "calc",
          "q": {
            "en": "A property has NOI of $650,000. The market cap rate is 6.5%. What is the indicated value, in dollars?",
            "ar": "عقار صافي دخله التشغيلي 650,000 دولار، ومعدل الرسملة السوقي 6.5%. ما القيمة المؤشرة بالدولار؟"
          },
          "answer": 10000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Indicated value equals 650,000 divided by 0.065, which is 10,000,000 in this cap-rate example.",
            "ar": "القيمة المؤشرة تساوي 650,000 مقسومة على 0.065، أي 10,000,000 في مثال معدل الرسملة هذا."
          },
          "terms": [
            "cap-rate",
            "noi"
          ]
        },
        {
          "id": "val-a-q02",
          "type": "calc",
          "q": {
            "en": "A building sold for $8,000,000 with NOI of $480,000. What cap rate did it trade at, in percent?",
            "ar": "بيع مبنى بمبلغ 8,000,000 دولار وصافي دخله التشغيلي 480,000 دولار. بأي معدل رسملة تم البيع بالنسبة المئوية؟"
          },
          "answer": 6,
          "tolerance": 0.01,
          "unit": "%",
          "decimals": 2,
          "explain": {
            "en": "Cap rate = NOI ÷ price = 480,000 ÷ 8,000,000 = 0.06 = 6%.",
            "ar": "معدل الرسملة = NOI ÷ السعر = 480,000 ÷ 8,000,000 = 0.06 = 6%."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "val-a-q03",
          "type": "calc",
          "q": {
            "en": "Effective gross income is $1,200,000 and operating expenses are $480,000. At a 6% cap rate, what is the value, in dollars?",
            "ar": "الدخل الإجمالي الفعلي 1,200,000 دولار ومصاريف التشغيل 480,000 دولار. بمعدل رسملة 6%، كم القيمة بالدولار؟"
          },
          "answer": 12000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "NOI = 1,200,000 − 480,000 = 720,000. Value = 720,000 ÷ 0.06 = $12,000,000.",
            "ar": "NOI = 1,200,000 − 480,000 = 720,000. القيمة = 720,000 ÷ 0.06 = 12,000,000 دولار."
          },
          "terms": [
            "noi",
            "opex"
          ]
        },
        {
          "id": "val-a-q04",
          "type": "calc",
          "q": {
            "en": "An office building of 4,500 square metres sells for $9,000,000. What is the price per square metre, in dollars?",
            "ar": "بيع مبنى مكاتب مساحته 4,500 متر مربع بمبلغ 9,000,000 دولار. كم السعر لكل متر مربع بالدولار؟"
          },
          "answer": 2000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Price per m² = 9,000,000 ÷ 4,500 = $2,000.",
            "ar": "السعر لكل م² = 9,000,000 ÷ 4,500 = 2,000 دولار."
          }
        },
        {
          "id": "val-a-q05",
          "type": "calc",
          "q": {
            "en": "Cost approach: land value $2,000,000; current replacement cost of the building $8,000,000; accrued depreciation $1,500,000. What is the indicated value, in dollars?",
            "ar": "منهج التكلفة: قيمة الأرض 2,000,000 دولار، وتكلفة الإحلال الحالية للمبنى 8,000,000 دولار، والإهلاك المتراكم 1,500,000 دولار. ما القيمة المؤشرة بالدولار؟"
          },
          "answer": 8500000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Value = land + replacement cost − depreciation = 2,000,000 + 8,000,000 − 1,500,000 = $8,500,000.",
            "ar": "القيمة = الأرض + تكلفة الإحلال − الإهلاك = 2,000,000 + 8,000,000 − 1,500,000 = 8,500,000 دولار."
          },
          "terms": [
            "depreciation"
          ]
        },
        {
          "id": "val-a-q06",
          "type": "calc",
          "q": {
            "en": "A 1-year hold: at year end the property pays $110,000 of cash flow and is sold for $990,000. At a 10% discount rate, what is the present value today, in dollars?",
            "ar": "احتفاظ لسنة واحدة: في نهاية السنة يدر العقار 110,000 دولار تدفقًا نقديًا ويُباع بمبلغ 990,000 دولار. بمعدل خصم 10%، كم القيمة الحالية اليوم بالدولار؟"
          },
          "answer": 1000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "PV = (110,000 + 990,000) ÷ 1.10 = 1,100,000 ÷ 1.10 = $1,000,000.",
            "ar": "القيمة الحالية = (110,000 + 990,000) ÷ 1.10 = 1,100,000 ÷ 1.10 = 1,000,000 دولار."
          },
          "terms": [
            "dcf"
          ]
        },
        {
          "id": "val-a-q07",
          "type": "mc",
          "q": {
            "en": "What can a DCF capture that a single cap rate cannot?",
            "ar": "ماذا يستطيع DCF التقاطه ولا يستطيعه معدل الرسملة الواحد؟"
          },
          "options": {
            "en": [
              "Nothing; they are always identical",
              "Year-by-year changes such as lease expiries, downtime and CapEx",
              "The property’s legal owner",
              "Guaranteed future rents"
            ],
            "ar": [
              "لا شيء؛ هما متطابقان دائمًا",
              "التغيرات سنة بسنة مثل انتهاء العقود والشغور والنفقات الرأسمالية",
              "المالك القانوني للعقار",
              "إيجارات مستقبلية مضمونة"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "A DCF models uneven cash flows over time; a direct cap rate applies to one stabilised year.",
            "ar": "DCF يُنمذج التدفقات غير المنتظمة عبر الزمن، أما معدل الرسملة المباشر فيُطبَّق على سنة مستقرة واحدة."
          },
          "terms": [
            "dcf"
          ]
        },
        {
          "id": "val-a-q08",
          "type": "mc",
          "q": {
            "en": "Why do many analysts set the exit cap rate at or above the going-in cap rate?",
            "ar": "لماذا يضع كثير من المحللين معدل الخروج عند معدل الدخول أو أعلى منه؟"
          },
          "options": {
            "en": [
              "It is required by IVSC",
              "To make the deal look better",
              "To allow for an older building and uncertainty about future markets",
              "Because cap rates never change"
            ],
            "ar": [
              "لأن IVSC يشترط ذلك",
              "لجعل الصفقة تبدو أفضل",
              "لمراعاة تقادم المبنى وعدم اليقين بشأن الأسواق المستقبلية",
              "لأن معدلات الرسملة لا تتغير أبدًا"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "It is a conservative judgment, not a rule. A higher exit cap lowers the terminal value.",
            "ar": "هذا حكم متحفظ لا قاعدة، ومعدل خروج أعلى يخفض القيمة النهائية."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "val-a-q09",
          "type": "mc",
          "q": {
            "en": "In the Gordon growth model, what happens if the discount rate is only slightly above the growth rate?",
            "ar": "في نموذج غوردون للنمو، ماذا يحدث إذا كان معدل الخصم أعلى قليلًا فقط من معدل النمو؟"
          },
          "options": {
            "en": [
              "Value becomes extremely large and unstable",
              "Value becomes zero",
              "Value is unaffected",
              "The model switches to the cost approach"
            ],
            "ar": [
              "تصبح القيمة ضخمة جدًا وغير مستقرة",
              "تصبح القيمة صفرًا",
              "لا تتأثر القيمة",
              "يتحول النموذج إلى منهج التكلفة"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Value = CF ÷ (r − g). A tiny denominator produces a very large value.",
            "ar": "القيمة = التدفق ÷ (r − g)، والمقام الصغير جدًا ينتج قيمة كبيرة جدًا."
          },
          "terms": [
            "dcf"
          ]
        },
        {
          "id": "val-a-q10",
          "type": "mc",
          "q": {
            "en": "An analyst discounts levered equity cash flows (after debt service) at an unlevered property discount rate. What is wrong?",
            "ar": "يخصم محلل تدفقات حقوق الملكية المموَّلة بالدين (بعد خدمة الدين) بمعدل خصم العقار غير المموَّل. ما الخطأ؟"
          },
          "options": {
            "en": [
              "Nothing; any rate works",
              "Levered cash flows should be discounted at the lender’s rate",
              "Levered flows must never be discounted",
              "The rate is too low for the extra risk of levered equity"
            ],
            "ar": [
              "لا شيء؛ أي معدل يصلح",
              "تدفقات الملكية المموَّلة تُخصم بمعدل المقرض",
              "التدفقات المموَّلة لا تُخصم أبدًا",
              "المعدل منخفض جدًا بالنسبة للمخاطر الإضافية لحقوق الملكية المموَّلة"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Leverage raises equity risk, so levered flows need a higher equity rate. Match the rate to the cash flows.",
            "ar": "الرافعة ترفع مخاطر حقوق الملكية، فتحتاج التدفقات المموَّلة معدلًا أعلى. طابق المعدل مع التدفقات."
          },
          "terms": [
            "wacc"
          ]
        },
        {
          "id": "val-a-q11",
          "type": "mc",
          "q": {
            "en": "Two buildings sell for the same price per square metre. What is the right conclusion?",
            "ar": "بيع مبنيان بالسعر نفسه للمتر المربع. ما الاستنتاج الصحيح؟"
          },
          "options": {
            "en": [
              "They are equally good investments",
              "They must have identical rents",
              "Their income, leases and condition may still differ greatly",
              "One of the sales was fraudulent"
            ],
            "ar": [
              "هما استثماران متساويان في الجودة",
              "لا بد أن إيجاراتهما متطابقة",
              "قد يختلف دخلهما وعقودهما وحالتهما كثيرًا مع ذلك",
              "إحدى الصفقتين احتيالية"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Unit metrics ignore income and condition; they are screens, not conclusions.",
            "ar": "مقاييس الوحدة تتجاهل الدخل والحالة؛ فهي أدوات فرز لا استنتاجات."
          },
          "terms": [
            "price-per-door"
          ]
        },
        {
          "id": "val-a-q12",
          "type": "mc",
          "q": {
            "en": "One comparable is quoted per gross area and another per net lettable area. What is the risk?",
            "ar": "مقارن مذكور بالمساحة الإجمالية وآخر بالمساحة الصافية القابلة للتأجير. ما الخطر؟"
          },
          "options": {
            "en": [
              "Mixed area definitions distort the per-square-metre comparison",
              "There is no risk",
              "Net area is always larger",
              "Gross area is illegal to use"
            ],
            "ar": [
              "خلط تعريفات المساحة يشوّه المقارنة لكل متر مربع",
              "لا يوجد خطر",
              "المساحة الصافية أكبر دائمًا",
              "استخدام المساحة الإجمالية غير قانوني"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Gross area is usually larger than net lettable area, so mixing them makes prices look inconsistent.",
            "ar": "المساحة الإجمالية أكبر عادة من الصافية، فخلطهما يجعل الأسعار تبدو غير متسقة."
          }
        },
        {
          "id": "val-a-q13",
          "type": "mc",
          "q": {
            "en": "A Phase I identifies a former petrol station next door. What is a common next step?",
            "ar": "كشفت المرحلة الأولى عن محطة وقود سابقة مجاورة. ما الخطوة التالية الشائعة؟"
          },
          "options": {
            "en": [
              "Close immediately; Phase I findings never matter",
              "Commission a Phase II with sampling to test the concern",
              "Order a second PCA",
              "Raise the rent"
            ],
            "ar": [
              "الإغلاق فورًا؛ نتائج المرحلة الأولى لا تهم أبدًا",
              "طلب مرحلة ثانية مع أخذ عينات لاختبار المخاوف",
              "طلب تقرير PCA ثانٍ",
              "رفع الإيجار"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Phase I flags potential issues; Phase II sampling tests whether contamination is actually present.",
            "ar": "المرحلة الأولى تشير إلى مشكلات محتملة، وعينات المرحلة الثانية تختبر وجود التلوث فعلًا."
          },
          "terms": [
            "phase1"
          ]
        },
        {
          "id": "val-a-q14",
          "type": "mc",
          "q": {
            "en": "Which US standard is commonly used for Phase I environmental site assessments?",
            "ar": "أي معيار أمريكي يُستخدم عادة لتقييمات المرحلة الأولى البيئية؟"
          },
          "options": {
            "en": [
              "ASTM E2018",
              "USPAP",
              "ASTM E1527",
              "IVS 105"
            ],
            "ar": [
              "معيار فحص حالة العقار ASTM E2018",
              "معايير التقييم الأمريكية USPAP",
              "معيار الفحص البيئي ASTM E1527",
              "معيار التقييم الدولي 105"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "ASTM E1527 is the common Phase I standard recognised by the EPA; E2018 relates to property condition assessments; USPAP governs US appraisal practice.",
            "ar": "ASTM E1527 هو معيار المرحلة الأولى الشائع الذي تعترف به وكالة حماية البيئة؛ وE2018 يتعلق بتقييمات حالة العقار؛ وUSPAP يحكم ممارسة التقييم الأمريكية."
          },
          "terms": [
            "phase1"
          ]
        },
        {
          "id": "val-a-q15",
          "type": "mc",
          "q": {
            "en": "A PCA lists $300,000 of immediate repairs. How do buyers and lenders typically use this?",
            "ar": "يذكر تقرير PCA إصلاحات فورية بقيمة 300,000 دولار. كيف يستخدم المشترون والمقرضون ذلك عادة؟"
          },
          "options": {
            "en": [
              "Ignore it because PCAs are optional",
              "Add it to NOI",
              "Treat it as the property’s value",
              "Negotiate price and fund a repair escrow or budget"
            ],
            "ar": [
              "تجاهله لأن PCA اختياري",
              "إضافته إلى NOI",
              "اعتباره قيمة العقار",
              "التفاوض على السعر وتمويل حساب ضمان أو موازنة للإصلاح"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Immediate repairs are priced in and often escrowed by lenders. They are capital items, not NOI.",
            "ar": "تُسعَّر الإصلاحات الفورية وغالبًا ما يحتجزها المقرضون في حساب ضمان، وهي بنود رأسمالية لا ضمن NOI."
          },
          "terms": [
            "pca",
            "capex"
          ]
        },
        {
          "id": "val-a-q16",
          "type": "mc",
          "q": {
            "en": "Why can serious defects remain after a clean PCA?",
            "ar": "لماذا قد تبقى عيوب خطيرة بعد تقرير PCA سليم؟"
          },
          "options": {
            "en": [
              "A PCA is a visual, non-invasive survey",
              "PCAs test only paint colour",
              "PCAs are written by tenants",
              "PCAs cover contamination only"
            ],
            "ar": [
              "لأن PCA فحص بصري غير تدخلي",
              "لأن PCA يختبر لون الطلاء فقط",
              "لأن المستأجرين يكتبونه",
              "لأن PCA يغطي التلوث فقط"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Hidden structural or concealed defects may need specialist invasive tests beyond a standard PCA.",
            "ar": "العيوب الإنشائية أو المخفية قد تحتاج اختبارات متخصصة تدخلية تتجاوز PCA المعتاد."
          },
          "terms": [
            "pca"
          ]
        },
        {
          "id": "val-a-q17",
          "type": "mc",
          "q": {
            "en": "What do valuation standards such as IVS mainly require?",
            "ar": "ماذا تشترط معايير التقييم مثل IVS أساسًا؟"
          },
          "options": {
            "en": [
              "A fixed cap rate for every country",
              "Clear basis of value, assumptions, independence and disclosure",
              "That values always rise",
              "That only the cost approach is used"
            ],
            "ar": [
              "معدل رسملة ثابتًا لكل دولة",
              "أساس قيمة واضحًا وافتراضات صريحة واستقلالية وإفصاحًا",
              "أن ترتفع القيم دائمًا",
              "استخدام منهج التكلفة فقط"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Standards govern process and transparency so users can rely on the work; they do not fix the number.",
            "ar": "المعايير تحكم المنهجية والشفافية ليعتمد المستخدمون على العمل، ولا تحدد الرقم."
          }
        },
        {
          "id": "val-a-q18",
          "type": "mc",
          "q": {
            "en": "Which pairing of body and role is accurate?",
            "ar": "أي ربط بين الجهة ودورها دقيق؟"
          },
          "options": {
            "en": [
              "IVSC — sets Islamic finance standards",
              "RICS — sets US federal tax law",
              "USPAP — a UK land registry",
              "IVSC — publishes International Valuation Standards"
            ],
            "ar": [
              "IVSC — يضع معايير التمويل الإسلامي",
              "RICS — يضع قانون الضرائب الفيدرالي الأمريكي",
              "USPAP — سجل عقاري بريطاني",
              "IVSC — يصدر معايير التقييم الدولية"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "IVSC publishes IVS. RICS is a professional body whose Red Book incorporates IVS; USPAP is a US appraisal standard.",
            "ar": "IVSC يصدر معايير IVS. وRICS هيئة مهنية يتضمن كتابها الأحمر معايير IVS، وUSPAP معيار تقييم أمريكي."
          }
        }
      ]
    },
    "expert": {
      "cards": [
        {
          "id": "val-e-c01",
          "title": {
            "en": "NAV of a property portfolio",
            "ar": "صافي قيمة أصول محفظة عقارية"
          },
          "body": {
            "en": "Net asset value (NAV) for a property company or fund is the value of its properties plus other assets such as cash, minus debt and other liabilities. NAV per share or unit divides that by the number outstanding. NAV relies on appraised values, so it inherits their assumptions and timing. Choices matter: whether debt is at book or market value, whether deferred taxes and transaction costs are deducted, and how development assets are treated. Listed property companies often trade at a premium or discount to reported NAV, reflecting the market’s view of those values and of management.",
            "ar": "صافي قيمة الأصول (NAV) لشركة أو صندوق عقاري هو قيمة عقاراته مضافًا إليها أصول أخرى كالنقد، مطروحًا منها الدين والالتزامات الأخرى. وصافي القيمة لكل سهم أو وحدة يقسم ذلك على العدد القائم. ويعتمد NAV على القيم المقدَّرة، فيرث افتراضاتها وتوقيتها. والخيارات مهمة: هل يُحتسب الدين بالقيمة الدفترية أم السوقية، وهل تُخصم الضرائب المؤجلة وتكاليف المعاملات، وكيف تُعامل أصول التطوير. وكثيرًا ما تُتداول الشركات العقارية المدرجة بعلاوة أو خصم عن NAV المعلن، مما يعكس رأي السوق في تلك القيم وفي الإدارة."
          },
          "takeaway": {
            "en": "NAV = assets − liabilities; it inherits every appraisal assumption.",
            "ar": "NAV = الأصول − الالتزامات، ويرث كل افتراضات التقييم."
          },
          "source": {
            "title": "Investopedia — Net Asset Value",
            "url": "https://www.investopedia.com/terms/n/nav.asp"
          },
          "terms": [
            "nav"
          ]
        },
        {
          "id": "val-e-c02",
          "title": {
            "en": "Cap rate sensitivity",
            "ar": "حساسية معدل الرسملة"
          },
          "body": {
            "en": "Because value = NOI ÷ cap rate, small cap rate moves cause large value changes, especially at low cap rates. Moving from 4% to 5% cuts value by 20% for the same NOI; moving from 8% to 9% cuts it by about 11%. Cap rates often move with long-term interest rates and risk appetite, but not one-for-one and not instantly; the spread between cap rates and bond yields widens and narrows over cycles. For leveraged equity the effect is magnified. Sensitivity tables that vary NOI and cap rate together give a more honest view than a single point estimate.",
            "ar": "لأن القيمة = NOI ÷ معدل الرسملة، فإن التحركات الصغيرة في المعدل تسبب تغيرات كبيرة في القيمة، خاصة عند المعدلات المنخفضة. فالانتقال من 4% إلى 5% يخفض القيمة 20% للدخل نفسه، والانتقال من 8% إلى 9% يخفضها نحو 11%. وكثيرًا ما تتحرك معدلات الرسملة مع أسعار الفائدة طويلة الأجل وشهية المخاطرة، لكن ليس بنسبة واحد إلى واحد ولا فورًا؛ فالفارق بين معدلات الرسملة وعوائد السندات يتسع ويضيق عبر الدورات. وبالنسبة لحقوق الملكية المموَّلة بالدين يتضخم الأثر. وجداول الحساسية التي تغيّر NOI ومعدل الرسملة معًا تعطي صورة أصدق من تقدير نقطي واحد."
          },
          "takeaway": {
            "en": "At low cap rates, each point of change moves value a lot.",
            "ar": "عند معدلات الرسملة المنخفضة، كل نقطة تغيير تحرك القيمة كثيرًا."
          },
          "source": {
            "title": "Investopedia — Capitalization Rate",
            "url": "https://www.investopedia.com/terms/c/capitalizationrate.asp"
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "val-e-c03",
          "title": {
            "en": "Highest and best use",
            "ar": "الاستخدام الأعلى والأفضل"
          },
          "body": {
            "en": "Market value assumes the property is put to its highest and best use: the use that is physically possible, legally permitted, financially feasible and that produces the highest value. A low-rise building on land zoned for a tower may be worth more as a development site than as an income property. The valuer tests the existing use against alternatives, considering planning rules, demand and the cost and risk of change. Where an alternative use is not yet permitted, any “hope value” must be treated cautiously and its assumptions disclosed.",
            "ar": "تفترض القيمة السوقية أن العقار مستخدم في استخدامه الأعلى والأفضل: الاستخدام الممكن ماديًا، والمسموح قانونيًا، والمجدي ماليًا، والذي يحقق أعلى قيمة. فمبنى منخفض على أرض مصنّفة لبرج قد تكون قيمته كموقع تطوير أعلى منها كعقار مدر للدخل. ويختبر المقيّم الاستخدام الحالي مقابل البدائل، مع مراعاة أنظمة التخطيط والطلب وتكلفة التغيير ومخاطره. وعندما لا يكون الاستخدام البديل مسموحًا بعد، يجب التعامل مع أي «قيمة أمل» بحذر والإفصاح عن افتراضاتها."
          },
          "takeaway": {
            "en": "Value assumes the best legal, feasible use, not just the current one.",
            "ar": "القيمة تفترض أفضل استخدام قانوني ومجدٍ، لا الاستخدام الحالي فقط."
          },
          "source": {
            "title": "Investopedia — Highest and Best Use",
            "url": "https://www.investopedia.com/terms/h/highestandbestuse.asp"
          }
        },
        {
          "id": "val-e-c04",
          "title": {
            "en": "Thin markets and valuation uncertainty",
            "ar": "الأسواق الضحلة وعدم يقين التقييم"
          },
          "body": {
            "en": "When few transactions happen, for example in a sharp market downturn or for unusual assets, valuers have less evidence and must rely more on judgment. Standards encourage them to disclose material valuation uncertainty rather than hide it. In such periods appraised values may lag actual pricing, and the gap between buyers’ bids and sellers’ asks can be wide. Users of valuations, including fund investors and lenders, should read the uncertainty language and the sensitivity analysis, not just the headline number, and recognise that a reported value is less certain than usual.",
            "ar": "عندما تقل الصفقات، كما في هبوط حاد للسوق أو للأصول غير المألوفة، يملك المقيّمون أدلة أقل ويعتمدون أكثر على الحكم الشخصي. وتشجع المعايير على الإفصاح عن عدم اليقين الجوهري في التقييم بدل إخفائه. وفي مثل هذه الفترات قد تتأخر القيم المقدَّرة عن الأسعار الفعلية، وقد يتسع الفارق بين عروض المشترين وطلبات البائعين. وعلى مستخدمي التقييمات، ومنهم مستثمرو الصناديق والمقرضون، قراءة عبارات عدم اليقين وتحليل الحساسية لا الرقم الرئيسي فقط، وإدراك أن القيمة المعلنة أقل يقينًا من المعتاد."
          },
          "takeaway": {
            "en": "Few trades means more judgment; read the uncertainty disclosures.",
            "ar": "قلة الصفقات تعني حكمًا أكبر؛ فاقرأ إفصاحات عدم اليقين."
          },
          "source": {
            "title": "IVSC — International Valuation Standards Council",
            "url": "https://www.ivsc.org/"
          }
        },
        {
          "id": "val-e-c05",
          "title": {
            "en": "Appraisal lag and smoothing",
            "ar": "تأخر التقييم وتمهيده"
          },
          "body": {
            "en": "Appraisal-based indices and private fund NAVs tend to move more smoothly and later than listed property prices. Reasons include reliance on past transactions as evidence, periodic rather than continuous valuations, and valuers’ reasonable reluctance to over-react to limited data. This is a recognised measurement feature, not necessarily misconduct. It means reported volatility understates economic volatility, and correlations with other assets look lower than they are. Analysts sometimes “unsmooth” return series statistically, or compare with listed REIT pricing, to get a fuller picture of risk.",
            "ar": "تميل المؤشرات القائمة على التقييمات وصافي قيم الصناديق الخاصة إلى التحرك بشكل أنعم ومتأخر مقارنة بأسعار العقارات المدرجة. ومن الأسباب: الاعتماد على صفقات سابقة كأدلة، والتقييم الدوري بدل المستمر، وتحفظ المقيّمين المعقول عن المبالغة في رد الفعل تجاه بيانات محدودة. وهذه سمة قياس معروفة وليست بالضرورة سوء سلوك. لكنها تعني أن التقلب المعلن يقل عن التقلب الاقتصادي الفعلي، وأن الارتباط بالأصول الأخرى يبدو أقل من حقيقته. ويلجأ المحللون أحيانًا إلى «إزالة التمهيد» إحصائيًا من سلاسل العوائد، أو المقارنة بأسعار صناديق REIT المدرجة، لفهم المخاطر بصورة أشمل."
          },
          "takeaway": {
            "en": "Appraisal-based returns look smoother than the underlying risk.",
            "ar": "العوائد القائمة على التقييم تبدو أنعم من المخاطر الحقيقية."
          },
          "source": {
            "title": "Investopedia — Mark to Market",
            "url": "https://www.investopedia.com/terms/m/marktomarket.asp"
          },
          "terms": [
            "nav",
            "reit"
          ]
        },
        {
          "id": "val-e-c06",
          "title": {
            "en": "Turning diligence findings into price",
            "ar": "تحويل نتائج الفحص إلى سعر"
          },
          "body": {
            "en": "Diligence findings are resolved through several tools. A price reduction is simplest and final. A closing credit gives the buyer cash to fix an issue. An escrow or holdback reserves part of the price until a condition is met, such as a tenant renewing or a repair being completed. Specific indemnities and warranties allocate risk for known issues, though they are only as good as the seller’s ability to pay. For uncertain items such as contamination or litigation, buyers may adjust the discount rate or walk away. The right tool depends on certainty, size and timing.",
            "ar": "تُعالَج نتائج الفحص بعدة أدوات. خفض السعر هو الأبسط والنهائي. وخصم الإغلاق يمنح المشتري نقدًا لإصلاح مشكلة. وحساب الضمان أو المبلغ المحتجز يحجز جزءًا من السعر حتى يتحقق شرط، مثل تجديد مستأجر أو إتمام إصلاح. والتعويضات والضمانات المحددة توزع المخاطر للمشكلات المعروفة، مع أنها لا تصلح إلا بقدر قدرة البائع على الدفع. وللبنود غير المؤكدة مثل التلوث أو النزاعات القضائية، قد يعدّل المشترون معدل الخصم أو ينسحبون. والأداة المناسبة تعتمد على درجة اليقين والحجم والتوقيت."
          },
          "takeaway": {
            "en": "Price cut, credit, escrow, indemnity or walk away: match tool to risk.",
            "ar": "خفض السعر أو الخصم أو الضمان أو التعويض أو الانسحاب: طابق الأداة مع المخاطرة."
          },
          "source": {
            "title": "Investopedia — Escrow",
            "url": "https://www.investopedia.com/terms/e/escrow.asp"
          }
        },
        {
          "id": "val-e-c07",
          "title": {
            "en": "Trading-related properties",
            "ar": "العقارات المرتبطة بالتشغيل التجاري"
          },
          "body": {
            "en": "Some properties, such as hotels, serviced apartments, care homes or petrol stations, earn income from running a business on the site rather than from leases. Their value depends heavily on trading performance, management and brand. Valuers analyse the business’s revenue and costs, deduct a reasonable return for the operator, and capitalise or discount the remainder. Some markets call this a profits method. Separating property value from business value, furniture and equipment, and goodwill is difficult, so these valuations carry more uncertainty than for a building let to a single tenant on a long lease.",
            "ar": "بعض العقارات، مثل الفنادق والشقق المخدومة ودور الرعاية ومحطات الوقود، تحقق دخلها من تشغيل نشاط تجاري في الموقع لا من عقود الإيجار. وتعتمد قيمتها كثيرًا على الأداء التشغيلي والإدارة والعلامة التجارية. ويحلل المقيّمون إيرادات النشاط وتكاليفه، ويخصمون عائدًا معقولًا للمشغّل، ثم يرسملون الباقي أو يخصمونه. وتسمي بعض الأسواق هذه طريقة الأرباح. وفصل قيمة العقار عن قيمة النشاط والأثاث والمعدات والشهرة أمر صعب، لذا تحمل هذه التقييمات عدم يقين أكبر مما في مبنى مؤجر لمستأجر واحد بعقد طويل."
          },
          "takeaway": {
            "en": "Trading assets mix property and business value; separating them is hard.",
            "ar": "الأصول التشغيلية تمزج قيمة العقار والنشاط، وفصلهما صعب."
          },
          "source": {
            "title": "Investopedia — Income Approach",
            "url": "https://www.investopedia.com/terms/i/income-approach.asp"
          },
          "terms": [
            "ebitda"
          ]
        },
        {
          "id": "val-e-c08",
          "title": {
            "en": "Adjusting comparables rigorously",
            "ar": "تعديل المقارنات بدقة"
          },
          "body": {
            "en": "Good comparable analysis is transparent. Each comparable’s price is adjusted for transaction terms (financing, motivation), market conditions since the sale date, and property differences such as location, size, age and lease profile. Adjustments may be percentages or amounts and should be supported by evidence such as paired sales. Large total adjustments signal a weak comparable. Valuers also watch for non-arm’s-length deals, portfolio premiums and sales with unusual lease-backs. The goal is a narrow, well-explained range, not a single “perfect” comp. Methods of combining adjustments, additive or multiplicative, should be stated.",
            "ar": "التحليل المقارن الجيد شفاف. فيُعدَّل سعر كل مقارن لشروط الصفقة (التمويل والدوافع)، وظروف السوق منذ تاريخ البيع، والفروق العقارية مثل الموقع والمساحة والعمر وملف العقود. وقد تكون التعديلات نسبًا أو مبالغ، وينبغي دعمها بأدلة مثل الصفقات المزدوجة. والتعديلات الإجمالية الكبيرة تشير إلى مقارن ضعيف. ويراقب المقيّمون أيضًا الصفقات غير المستقلة، وعلاوات المحافظ، والبيوع مع إعادة استئجار غير معتادة. والهدف نطاق ضيق مشروح جيدًا، لا مقارن واحد «مثالي». ويجب ذكر طريقة جمع التعديلات، جمعًا أو ضربًا."
          },
          "takeaway": {
            "en": "Big adjustments mean weak comps; aim for a narrow, explained range.",
            "ar": "التعديلات الكبيرة تعني مقارنات ضعيفة؛ استهدف نطاقًا ضيقًا مشروحًا."
          },
          "source": {
            "title": "Investopedia — Sales Comparison Approach",
            "url": "https://www.investopedia.com/terms/s/sales-comparison-approach.asp"
          }
        }
      ],
      "questions": [
        {
          "id": "val-e-q01",
          "type": "calc",
          "q": {
            "en": "A 2-year DCF: Year 1 cash flow $110,000; Year 2 cash flow $110,000 plus net sale proceeds $1,100,000. Discount rate 10%. What is the present value, in dollars?",
            "ar": "نموذج DCF لسنتين: التدفق في السنة الأولى 110,000 دولار؛ وفي السنة الثانية 110,000 دولار مضافًا إليها صافي عوائد البيع 1,100,000 دولار. معدل الخصم 10%. كم القيمة الحالية بالدولار؟"
          },
          "answer": 1100000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "PV = 110,000 ÷ 1.1 + 1,210,000 ÷ 1.21 = 100,000 + 1,000,000 = $1,100,000.",
            "ar": "القيمة الحالية = 110,000 ÷ 1.1 + 1,210,000 ÷ 1.21 = 100,000 + 1,000,000 = 1,100,000 دولار."
          },
          "terms": [
            "dcf"
          ]
        },
        {
          "id": "val-e-q02",
          "type": "calc",
          "q": {
            "en": "At the end of a 5-year hold, Year 6 NOI is forecast at $540,000 and the exit cap rate is 6%. What is the gross terminal value, in dollars (before selling costs)?",
            "ar": "في نهاية احتفاظ لخمس سنوات، يُتوقع أن يبلغ NOI السنة السادسة 540,000 دولار، ومعدل الخروج 6%. كم القيمة النهائية الإجمالية بالدولار (قبل تكاليف البيع)؟"
          },
          "answer": 9000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Terminal value = next-year NOI ÷ exit cap = 540,000 ÷ 0.06 = $9,000,000.",
            "ar": "القيمة النهائية = NOI السنة التالية ÷ معدل الخروج = 540,000 ÷ 0.06 = 9,000,000 دولار."
          },
          "terms": [
            "cap-rate",
            "dcf"
          ]
        },
        {
          "id": "val-e-q03",
          "type": "calc",
          "q": {
            "en": "Gordon growth: next year’s cash flow is $500,000, the discount rate is 8%, and long-run growth is 3%. What is the terminal value, in dollars?",
            "ar": "نموذج غوردون: التدفق النقدي للسنة التالية 500,000 دولار، ومعدل الخصم 8%، والنمو طويل الأجل 3%. كم القيمة النهائية بالدولار؟"
          },
          "answer": 10000000,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "TV = CF ÷ (r − g) = 500,000 ÷ (0.08 − 0.03) = 500,000 ÷ 0.05 = $10,000,000. This implies a 5% exit cap.",
            "ar": "القيمة النهائية = التدفق ÷ (r − g) = 500,000 ÷ 0.05 = 10,000,000 دولار، وهذا يعني ضمنيًا معدل خروج 5%."
          },
          "terms": [
            "dcf"
          ]
        },
        {
          "id": "val-e-q04",
          "type": "calc",
          "q": {
            "en": "A fund owns three properties valued at $50m, $30m and $20m. It has $45m of debt and $5m of other net liabilities. There are 10 million units. What is NAV per unit, in dollars?",
            "ar": "يملك صندوق ثلاثة عقارات قيمتها 50 مليونًا و30 مليونًا و20 مليون دولار. عليه دين 45 مليون دولار والتزامات صافية أخرى 5 ملايين دولار. عدد الوحدات 10 ملايين. كم NAV لكل وحدة بالدولار؟"
          },
          "answer": 5,
          "tolerance": 0.01,
          "unit": "$",
          "decimals": 2,
          "explain": {
            "en": "NAV = 100m − 45m − 5m = 50m. Per unit = 50,000,000 ÷ 10,000,000 = $5.00.",
            "ar": "NAV = 100 مليون − 45 مليون − 5 ملايين = 50 مليونًا. لكل وحدة = 50,000,000 ÷ 10,000,000 = 5.00 دولار."
          },
          "terms": [
            "nav"
          ]
        },
        {
          "id": "val-e-q05",
          "type": "calc",
          "q": {
            "en": "NOI is $1,000,000. The cap rate rises from 5% to 6%. By what percent does value fall? (Answer as a positive percent, two decimals.)",
            "ar": "NOI يبلغ 1,000,000 دولار. ارتفع معدل الرسملة من 5% إلى 6%. بكم في المئة تنخفض القيمة؟ (أجب بنسبة موجبة بمنزلتين عشريتين.)"
          },
          "answer": 16.67,
          "tolerance": 0.05,
          "unit": "%",
          "decimals": 2,
          "explain": {
            "en": "Value at 5% = 20,000,000; at 6% = 16,666,667. Fall = 3,333,333 ÷ 20,000,000 ≈ 16.67%. Equivalently 1 − 5/6.",
            "ar": "القيمة عند 5% = 20,000,000؛ وعند 6% = 16,666,667. الانخفاض = 3,333,333 ÷ 20,000,000 ≈ 16.67%، أي 1 − 5/6."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "val-e-q06",
          "type": "calc",
          "q": {
            "en": "A comparable sold at $3,000 per square metre. Adjust +10% for the subject’s better location and −5% for its older building, combining adjustments additively (net +5%). What is the adjusted price per square metre, in dollars?",
            "ar": "بيع مقارن بسعر 3,000 دولار للمتر المربع. عدّل +10% لموقع العقار محل التقييم الأفضل و−5% لمبناه الأقدم، مع جمع التعديلات (صافي +5%). كم السعر المعدّل للمتر المربع بالدولار؟"
          },
          "answer": 3150,
          "tolerance": 1,
          "unit": "$",
          "decimals": 0,
          "explain": {
            "en": "Net adjustment = +10% − 5% = +5%. Adjusted = 3,000 × 1.05 = $3,150.",
            "ar": "صافي التعديل = +10% − 5% = +5%. السعر المعدّل = 3,000 × 1.05 = 3,150 دولار."
          }
        },
        {
          "id": "val-e-q07",
          "type": "mc",
          "q": {
            "en": "Why does a 1-point cap rate rise hurt value more at low cap rates than at high ones?",
            "ar": "لماذا يضر ارتفاع معدل الرسملة نقطة واحدة بالقيمة أكثر عند المعدلات المنخفضة منه عند المرتفعة؟"
          },
          "options": {
            "en": [
              "It doesn’t; the effect is always the same",
              "Because the percentage change in the divisor is larger",
              "Because NOI falls automatically",
              "Because lenders require it"
            ],
            "ar": [
              "لا يحدث؛ الأثر نفسه دائمًا",
              "لأن نسبة التغير في المقسوم عليه أكبر",
              "لأن NOI ينخفض تلقائيًا",
              "لأن المقرضين يشترطون ذلك"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "From 4% to 5% is a 25% rise in the divisor (value −20%); from 8% to 9% is 12.5% (value about −11%).",
            "ar": "من 4% إلى 5% ارتفاع 25% في المقسوم عليه (القيمة −20%)، ومن 8% إلى 9% ارتفاع 12.5% (القيمة نحو −11%)."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "val-e-q08",
          "type": "mc",
          "q": {
            "en": "Which statement about cap rates and interest rates is most accurate?",
            "ar": "أي عبارة عن معدلات الرسملة وأسعار الفائدة هي الأدق؟"
          },
          "options": {
            "en": [
              "They always move one-for-one on the same day",
              "They are unrelated",
              "They often move in the same direction over time, but the spread varies across cycles",
              "Cap rates are set by central banks"
            ],
            "ar": [
              "تتحركان دائمًا بنسبة واحد إلى واحد في اليوم نفسه",
              "لا علاقة بينهما",
              "تتحركان غالبًا في الاتجاه نفسه مع الوقت، لكن الفارق يتغير عبر الدورات",
              "البنوك المركزية تحدد معدلات الرسملة"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "There is a tendency, not a fixed rule. Growth expectations and risk appetite change the spread.",
            "ar": "هناك ميل لا قاعدة ثابتة، وتوقعات النمو وشهية المخاطرة تغيّر الفارق."
          },
          "terms": [
            "cap-rate"
          ]
        },
        {
          "id": "val-e-q09",
          "type": "mc",
          "q": {
            "en": "A listed property company trades at a 25% discount to its reported NAV. What is a reasonable interpretation?",
            "ar": "تُتداول شركة عقارية مدرجة بخصم 25% عن NAV المعلن. ما التفسير المعقول؟"
          },
          "options": {
            "en": [
              "The market may doubt appraised values, or discount management, leverage or liquidity",
              "NAV must be fraudulent",
              "The shares are certain to rise 25%",
              "Discounts to NAV are impossible"
            ],
            "ar": [
              "قد يشكك السوق في القيم المقدَّرة، أو يخصم للإدارة أو الرافعة أو السيولة",
              "لا بد أن NAV مزوّر",
              "الأسهم سترتفع حتمًا 25%",
              "الخصم عن NAV مستحيل"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Premiums and discounts reflect views on asset values, costs, governance and leverage. They are not proof of fraud or a guaranteed opportunity.",
            "ar": "العلاوات والخصومات تعكس الآراء حول قيم الأصول والتكاليف والحوكمة والرافعة، وليست دليل احتيال ولا فرصة مضمونة."
          },
          "terms": [
            "nav"
          ]
        },
        {
          "id": "val-e-q10",
          "type": "mc",
          "q": {
            "en": "A low-rise warehouse sits on land now zoned for high-density housing. What should a valuer consider?",
            "ar": "مستودع منخفض يقع على أرض أصبحت مصنفة لإسكان عالي الكثافة. ماذا ينبغي للمقيّم أن يأخذ في الاعتبار؟"
          },
          "options": {
            "en": [
              "Only the current warehouse rent",
              "Only the cost to rebuild the warehouse",
              "The seller’s original purchase price",
              "Highest and best use, including redevelopment value net of costs and risk"
            ],
            "ar": [
              "إيجار المستودع الحالي فقط",
              "تكلفة إعادة بناء المستودع فقط",
              "سعر الشراء الأصلي للبائع",
              "الاستخدام الأعلى والأفضل، بما في ذلك قيمة إعادة التطوير بعد التكاليف والمخاطر"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Market value reflects the highest and best legal, feasible use, which may be redevelopment.",
            "ar": "القيمة السوقية تعكس الاستخدام الأعلى والأفضل القانوني والمجدي، وقد يكون إعادة التطوير."
          }
        },
        {
          "id": "val-e-q11",
          "type": "mc",
          "q": {
            "en": "During a period with very few transactions, what should a good valuation report do?",
            "ar": "خلال فترة قليلة الصفقات جدًا، ماذا ينبغي أن يفعل تقرير التقييم الجيد؟"
          },
          "options": {
            "en": [
              "Hide uncertainty to look confident",
              "Refuse to give any value",
              "Disclose material valuation uncertainty and show sensitivities",
              "Use last year’s value unchanged without comment"
            ],
            "ar": [
              "إخفاء عدم اليقين ليبدو واثقًا",
              "رفض إعطاء أي قيمة",
              "الإفصاح عن عدم اليقين الجوهري وعرض الحساسيات",
              "استخدام قيمة العام الماضي دون تغيير أو تعليق"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "Standards encourage clear disclosure of uncertainty so users understand reliability.",
            "ar": "المعايير تشجع الإفصاح الواضح عن عدم اليقين ليفهم المستخدمون درجة الموثوقية."
          }
        },
        {
          "id": "val-e-q12",
          "type": "mc",
          "q": {
            "en": "Appraisal-based private real estate returns show lower volatility than listed REITs. What is a key reason?",
            "ar": "تُظهر عوائد العقار الخاص القائمة على التقييم تقلبًا أقل من صناديق REIT المدرجة. ما السبب الرئيسي؟"
          },
          "options": {
            "en": [
              "Private property is risk-free",
              "Appraisal smoothing and lag reduce measured volatility",
              "REITs own different planets",
              "Valuers are legally barred from lowering values"
            ],
            "ar": [
              "العقار الخاص خالٍ من المخاطر",
              "تمهيد التقييم وتأخره يقللان التقلب المقيس",
              "صناديق REIT تملك كواكب مختلفة",
              "يُمنع المقيّمون قانونًا من خفض القيم"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Periodic, evidence-lagged appraisals smooth reported returns; economic risk is higher than it appears.",
            "ar": "التقييمات الدورية المتأخرة الأدلة تمهّد العوائد المعلنة، والمخاطر الاقتصادية أعلى مما تبدو."
          },
          "terms": [
            "reit",
            "nav"
          ]
        },
        {
          "id": "val-e-q13",
          "type": "mc",
          "q": {
            "en": "A key tenant’s renewal is uncertain at closing. Which tool best matches this risk?",
            "ar": "تجديد مستأجر رئيسي غير مؤكد عند الإغلاق. أي أداة تناسب هذه المخاطرة أكثر؟"
          },
          "options": {
            "en": [
              "An escrow or holdback released if the tenant renews",
              "Ignore it",
              "Raise the cap rate on all future deals",
              "Order another Phase I"
            ],
            "ar": [
              "حساب ضمان أو مبلغ محتجز يُفرج عنه إذا جدد المستأجر",
              "تجاهلها",
              "رفع معدل الرسملة على كل الصفقات المستقبلية",
              "طلب مرحلة أولى أخرى"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Holdbacks link part of the price to an uncertain future event, sharing risk between buyer and seller.",
            "ar": "المبالغ المحتجزة تربط جزءًا من السعر بحدث مستقبلي غير مؤكد، فتتقاسم المخاطرة بين المشتري والبائع."
          }
        },
        {
          "id": "val-e-q14",
          "type": "mc",
          "q": {
            "en": "Why is a seller indemnity sometimes weak protection?",
            "ar": "لماذا يكون تعويض البائع أحيانًا حماية ضعيفة؟"
          },
          "options": {
            "en": [
              "Indemnities are illegal",
              "Indemnities increase NOI",
              "It is only as good as the seller’s ability to pay, especially if the seller is an SPV that distributes its cash",
              "Indemnities cover only paint"
            ],
            "ar": [
              "التعويضات غير قانونية",
              "التعويضات ترفع NOI",
              "لأنه لا يصلح إلا بقدر قدرة البائع على الدفع، خاصة إذا كان البائع كيانًا خاصًا يوزع نقده",
              "التعويضات تغطي الطلاء فقط"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "A seller SPV may have no assets after closing; escrows or guarantees make indemnities collectable.",
            "ar": "قد لا يملك كيان البائع أصولًا بعد الإغلاق، والضمانات أو حسابات الضمان تجعل التعويض قابلًا للتحصيل."
          },
          "terms": [
            "spv"
          ]
        },
        {
          "id": "val-e-q15",
          "type": "mc",
          "q": {
            "en": "Why is valuing a hotel usually more uncertain than valuing a building let to one tenant on a long lease?",
            "ar": "لماذا يكون تقييم الفندق عادة أقل يقينًا من تقييم مبنى مؤجر لمستأجر واحد بعقد طويل؟"
          },
          "options": {
            "en": [
              "Hotels never sell",
              "Hotels have no income",
              "Hotels are not real estate",
              "Hotel income depends on trading, management and brand, mixing property and business value"
            ],
            "ar": [
              "الفنادق لا تُباع أبدًا",
              "الفنادق بلا دخل",
              "الفنادق ليست عقارًا",
              "دخل الفندق يعتمد على التشغيل والإدارة والعلامة، فيمزج قيمة العقار والنشاط"
            ]
          },
          "answer": 3,
          "explain": {
            "en": "Trading-related properties carry operating risk and require separating business value from property value.",
            "ar": "العقارات التشغيلية تحمل مخاطر تشغيلية وتتطلب فصل قيمة النشاط عن قيمة العقار."
          }
        },
        {
          "id": "val-e-q16",
          "type": "mc",
          "q": {
            "en": "A comparable needs +35% in total adjustments. What does this suggest?",
            "ar": "مقارن يحتاج تعديلات إجمالية +35%. ماذا يشير ذلك؟"
          },
          "options": {
            "en": [
              "It is a weak comparable and should carry less weight",
              "It is the best comparable",
              "Adjustments over 10% are illegal",
              "The subject property is overpriced"
            ],
            "ar": [
              "أنه مقارن ضعيف ويجب أن يأخذ وزنًا أقل",
              "أنه أفضل مقارن",
              "التعديلات فوق 10% غير قانونية",
              "أن العقار محل التقييم مسعّر بأعلى من قيمته"
            ]
          },
          "answer": 0,
          "explain": {
            "en": "Large adjustments mean the comparable is not very similar, so its reliability is lower.",
            "ar": "التعديلات الكبيرة تعني أن المقارن ليس مشابهًا جدًا، فتقل موثوقيته."
          }
        },
        {
          "id": "val-e-q17",
          "type": "mc",
          "q": {
            "en": "Which NAV choice can materially change a reported NAV even with identical property values?",
            "ar": "أي خيار في احتساب NAV قد يغيّر NAV المعلن جوهريًا حتى مع تطابق قيم العقارات؟"
          },
          "options": {
            "en": [
              "The colour of the report",
              "Whether debt is marked to market and whether deferred taxes or transaction costs are deducted",
              "The number of pages in the appraisal",
              "The time of day the report is published"
            ],
            "ar": [
              "لون التقرير",
              "هل يُقيَّم الدين بسعر السوق، وهل تُخصم الضرائب المؤجلة أو تكاليف المعاملات",
              "عدد صفحات التقييم",
              "وقت نشر التقرير في اليوم"
            ]
          },
          "answer": 1,
          "explain": {
            "en": "Debt marks, deferred taxes and transaction costs are real methodology choices that shift NAV.",
            "ar": "تقييم الدين والضرائب المؤجلة وتكاليف المعاملات خيارات منهجية حقيقية تحرّك NAV."
          },
          "terms": [
            "nav"
          ]
        },
        {
          "id": "val-e-q18",
          "type": "mc",
          "q": {
            "en": "An analyst’s DCF and direct cap values differ by 15%. What is the best next step?",
            "ar": "تختلف قيمة DCF عن قيمة الرسملة المباشرة لدى محلل بنسبة 15%. ما أفضل خطوة تالية؟"
          },
          "options": {
            "en": [
              "Delete the lower value",
              "Report the average without comment",
              "Investigate which assumptions drive the gap, such as growth, exit cap or near-term CapEx",
              "Switch to the cost approach only"
            ],
            "ar": [
              "حذف القيمة الأقل",
              "إعلان المتوسط دون تعليق",
              "التحقق من الافتراضات المسببة للفجوة، مثل النمو أو معدل الخروج أو النفقات الرأسمالية القريبة",
              "التحول إلى منهج التكلفة فقط"
            ]
          },
          "answer": 2,
          "explain": {
            "en": "A gap reveals inconsistent assumptions. Reconcile by understanding them, not by averaging blindly.",
            "ar": "الفجوة تكشف افتراضات غير متسقة، فوفّق بفهمها لا بأخذ المتوسط عشوائيًا."
          },
          "terms": [
            "dcf",
            "cap-rate"
          ]
        }
      ]
    }
  }
});
