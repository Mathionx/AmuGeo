// 2014 Geography Exam Data and Logic
document.addEventListener('DOMContentLoaded', function() {
    // ============ 2014 DATA ============
    
    // 2014 True/False Questions
    const tfQuestions2014 = [
        {
            id: 1,
            text: "Unlike fertility and mortality, migration is non-biological demographic dynamic.",
            answer: true,
            explanation: "TRUE. Fertility and mortality are biological processes (birth, death). Migration is spatial/geographical movement, not biological."
        },
        {
            id: 2,
            text: "Weather and climate are similar in terms of their elements but different in terms of the time span.",
            answer: true,
            explanation: "TRUE. Both involve same elements (temp, precip, wind, etc.). Weather: short-term atmospheric conditions. Climate: long-term (30+ years) average weather patterns."
        },
        {
            id: 3,
            text: "Altitude and temperature have an inverse relation throughout atmosphere.",
            answer: false,
            explanation: "FALSE. Generally true in troposphere (temp ↓ with altitude). But in stratosphere, temperature increases with altitude due to ozone absorption. So NOT true throughout entire atmosphere."
        },
        {
            id: 4,
            text: "Ethiopian lakes are much more suitable for transportation than rivers.",
            answer: false,
            explanation: "FALSE. Ethiopian lakes (Tana, Abaya, Chamo, etc.) have limited transport due to: small size, irregular shores, seasonal fluctuations. Rivers face rapids, waterfalls, seasonal flows - but historically more used for transport than lakes."
        },
        {
            id: 5,
            text: "Compared to the developed countries, developing countries have high life expectancy.",
            answer: false,
            explanation: "FALSE. Developing countries have LOWER life expectancy. Ethiopia: ~67 years. Developed countries: Japan ~84, USA ~79, UK ~81."
        }
    ];

    // 2014 Matching Questions
    const matchingQuestions2014 = {
        columnA: [
            { id: 1, text: "Vernal equinox" },
            { id: 2, text: "Autumn equinox" },
            { id: 3, text: "Solstice" },
            { id: 4, text: "Summer Solstice" },
            { id: 5, text: "Winter solstice" },
            { id: 6, text: "Equinox" }
        ],
        columnB: [
            { id: 'A', text: "June 21st" },
            { id: 'B', text: "December 23rd" },
            { id: 'C', text: "September 23rd" },
            { id: 'D', text: "March 21st" },
            { id: 'E', text: "Unequal length of days and nights" },
            { id: 'F', text: "Equal length of days and nights" }
        ],
        answers: {
            1: 'D', // Vernal equinox → March 21st
            2: 'C', // Autumn equinox → September 23rd
            3: 'E', // Solstice → Unequal length of days and nights
            4: 'A', // Summer Solstice → June 21st
            5: 'B', // Winter solstice → December 23rd
            6: 'F'  // Equinox → Equal length of days and nights
        },
        explanations: {
            1: "Vernal (Spring) Equinox: March 20/21, Sun crosses equator northward, equal day/night globally.",
            2: "Autumn Equinox: September 22/23, Sun crosses equator southward, equal day/night globally.",
            3: "Solstice: Either summer (longest day) or winter (shortest day), with maximum/minimum solar altitude.",
            4: "Summer Solstice: June 20/21 (NH), longest day, Sun directly over Tropic of Cancer.",
            5: "Winter Solstice: December 21/22 (NH), shortest day, Sun directly over Tropic of Capricorn.",
            6: "Equinox: Twice yearly when Sun directly over equator, equal day/night (12 hours each)."
        }
    };

    // 2014 Multiple Choice Questions
    const mcQuestions2014 = [
        {
            id: 1,
            text: "From the following statements one is not the characteristics of adult population?",
            options: [
                "A. It consists of populations those are exist in between 15 to 65 years",
                "B. Biologically it is the most reproductive and economically the most productive.",
                "C. It carries the burden of young age and old-age group.",
                "D. Developing countries have relatively high proportion of old than adult population."
            ],
            answer: "D",
            explanation: "D is FALSE. Developing countries have HIGH proportion of YOUNG population, not old. Developed countries have higher proportion of elderly."
        },
        {
            id: 2,
            text: "All of the following are demographic characteristics of Ethiopia except:",
            options: [
                "A. High fertility rate",
                "B. Early at marriage",
                "C. Stagnant population growth",
                "D. Negative perception on contraceptive methods"
            ],
            answer: "C",
            explanation: "C is FALSE. Ethiopia has RAPID population growth (~2.6% annually), not stagnant. A, B, D are true demographic characteristics."
        },
        {
            id: 3,
            text: "One of the following is not the characteristics of population census",
            options: [
                "A. Universality",
                "B. Periodicity",
                "C. Costly",
                "D. None"
            ],
            answer: "D",
            explanation: "D is correct. 'None' means all are characteristics. Census characteristics: Universal (covers all), Periodic (regular intervals), Individual enumeration, Simultaneity, Defined territory, Confidentiality, AND it is Costly."
        },
        {
            id: 4,
            text: "Which region has highest total fertility rate in Ethiopia?",
            options: [
                "A. Somali region",
                "B. Dire Dawa",
                "C. Addis Abeba",
                "D. Amhara region"
            ],
            answer: "A",
            explanation: "A is correct. Somali region has highest TFR (~6-7 children/woman). Addis Ababa has lowest (~1.8), Dire Dawa moderate, Amhara ~4.3."
        },
        {
            id: 5,
            text: "____ is methods of population censuses that counts persons according to their place of residence in the country.",
            options: [
                "A. De jure",
                "B. Vital registration",
                "C. Sample survey",
                "D. De facto"
            ],
            answer: "A",
            explanation: "A is correct. De jure: counts people at usual/permanent residence. De facto: counts people where they are found on census day. Vital registration records births/deaths, sample survey is partial count."
        },
        {
            id: 6,
            text: "One of the following is correct about ITCZ (inter-tropical convergence zone)",
            options: [
                "A. It is formed relatively around high-pressure belt",
                "B. It is formed too close to sub-tropics region",
                "C. It has static position in between equator and tropics of cancer",
                "D. Its effect is high on rainfall distribution than temperature distribution"
            ],
            answer: "D",
            explanation: "D is correct. ITCZ primarily affects rainfall patterns (convectional rain), less on temperature. A: ITCZ is LOW pressure. B: Moves with sun, not fixed near subtropics. C: NOT static, moves seasonally."
        },
        {
            id: 7,
            text: "One of the following is incorrect about weather:",
            options: [
                "A. Weather impacts are more prevail in the troposphere",
                "B. Weather includes always all the condition of the atmosphere such temperature, precipitation, wind, humidity and cloud",
                "C. Sometimes it may involve only one condition of the atmosphere",
                "D. Weather is what you get in the daily bases rather what you expect over time"
            ],
            answer: "B",
            explanation: "B is FALSE. Weather does NOT always include ALL conditions. Can describe single element: 'windy weather', 'rainy weather'. Weather can be described with one or multiple elements."
        },
        {
            id: 8,
            text: "From the following statement one is correct about 'Dry adiabatic laps rate'",
            options: [
                "A. For every 1000 meters of change in elevation, the rate of heating or cooling is about 5°C",
                "B. The temperature changes occur in the process of adding and withdrawals of air mass a result the air expansion and contraction.",
                "C. The rate of adiabatic cooling or warming remains constant as long as there is no addition and withdrawals of heat.",
                "D. Horizontal displacements of air are the major cause of dry adiabatic temperature changes."
            ],
            answer: "C",
            explanation: "C is correct. Dry adiabatic lapse rate: constant 9.8°C/1000m for unsaturated air. A: Wrong value (should be ~10°C). B: Temperature changes from pressure changes, not mass addition. D: VERTICAL displacement causes adiabatic changes."
        },
        {
            id: 9,
            text: "Which wind is responsible for the occurrence of rainfall in Ethiopia during the Autumn and Spring season?",
            options: [
                "A. North Easterlies",
                "B. Guinea monsoon",
                "C. Equatorial Easterlies",
                "D. All"
            ],
            answer: "C",
            explanation: "C is correct. Equatorial Easterlies (from Indian Ocean) bring Belg (spring) and some autumn rains. North Easterlies are dry winds from Arabia. Guinea monsoon affects West Africa, not Ethiopia."
        },
        {
            id: 10,
            text: "Which drainage systems of Ethiopia has no uniform flow direction?",
            options: [
                "A. The western drainage system",
                "B. The Rift Valle drainage systems",
                "C. The south-eastern drainage systems",
                "D. All"
            ],
            answer: "B",
            explanation: "B is correct. Rift Valley lakes/rivers flow in various directions (north-south, some internal drainage). Western systems flow consistently west to Nile. Southeastern systems flow southeast to Indian Ocean."
        },
        {
            id: 11,
            text: "Identify the correct statement among the following alternatives.",
            options: [
                "A. The upper part of the atmosphere contains light density particles compared to the lower part of the atmosphere.",
                "B. The lower part of the atmosphere is thinner and cleaner than the upper part of the atmosphere.",
                "C. The upper part of the atmosphere is warmer than the lower part of the atmosphere.",
                "D. The lower part of the atmosphere is drier than the upper part of the atmosphere."
            ],
            answer: "A",
            explanation: "A is correct. Air density decreases with altitude - upper atmosphere has fewer, lighter particles. B: Lower atmosphere is denser, not thinner. C: Upper atmosphere is colder (except stratosphere). D: Lower atmosphere has more moisture."
        },
        {
            id: 12,
            text: "Identify the wrong match among the traditional name and equivalent English term used to describe Agro-ecological zone of Ethiopia.",
            options: [
                "A. Dega ⇒ Warm Temperate",
                "B. Wurch ⇒ Cool",
                "C. Woyna Dega ⇒ Temperate",
                "D. Kola ⇒ Warm Temperate"
            ],
            answer: "D",
            explanation: "D is FALSE. Kola = Warm to Hot Lowlands (1500-1800m), NOT Warm Temperate. A: Dega = Cool Temperate (2300-3200m) B: Wurch = Cold/High Mountain (>3200m) C: Woyna Dega = Temperate/Mid-altitude (1800-2300m)"
        },
        {
            id: 13,
            text: "Which one of the following rivers is different in terms of its terminus?",
            options: [
                "A. Abay",
                "B. Baro Akobo",
                "C. Tekeze",
                "D. Genale Dawa"
            ],
            answer: "D",
            explanation: "D is correct. Genale Dawa flows to Indian Ocean via Juba River (Somalia). Abay (Blue Nile), Baro Akobo (Sobat), Tekeze (Atbara) all flow to Nile River → Mediterranean Sea."
        },
        {
            id: 14,
            text: "Among the following measurements of population distribution, it doesn't show the spatial variation of population density.",
            options: [
                "A. Crude density",
                "B. Physiological density",
                "C. Rural density",
                "D. Agricultural density"
            ],
            answer: "A",
            explanation: "A is correct. Crude density (total pop/total area) doesn't show spatial variation within country. Physiological (pop/arable land), Rural (pop/rural area), Agricultural (farmers/arable land) all show specific spatial patterns."
        },
        {
            id: 15,
            text: "The Age-Sex Structure of the Ethiopian Population reflects all of the following features except?",
            options: [
                "A. Low proportion of working population",
                "B. High proportion of inactive population",
                "C. Insignificant gender imbalance",
                "D. High longevity"
            ],
            answer: "D",
            explanation: "D is FALSE. Ethiopia has relatively LOW life expectancy (~67 years), not high longevity. A, B, C are true: broad-based pyramid means high dependency ratio, more young/old, gender balance."
        },
        {
            id: 16,
            text: "It implies the arrangement of population over space;",
            options: [
                "A. Population dynamics",
                "B. Population density",
                "C. Population distribution",
                "D. population pyramid"
            ],
            answer: "C",
            explanation: "C is correct. Population distribution: spatial arrangement/pattern of people. Density is numerical measure (people/area). Dynamics is change over time. Pyramid shows age-sex structure."
        },
        {
            id: 17,
            text: "Identify the unique (odd) from the rest;",
            options: [
                "A. Linear",
                "B. Clustered",
                "C. Dispersed",
                "D. Urban"
            ],
            answer: "D",
            explanation: "D is correct. Urban is a SETTLEMENT TYPE. Linear, Clustered, Dispersed are PATTERNS of population distribution within settlements/rural areas."
        },
        {
            id: 18,
            text: "The position of the sun is annually twice overhead at anyplace because of ___",
            options: [
                "A. Rotation of the earth",
                "B. Elliptical path of the earth's orbit",
                "C. Parallelism of inclined axis of the earth",
                "D. All of the above"
            ],
            answer: "C",
            explanation: "C is correct. Parallelism of Earth's axis (constant 23.5° tilt) causes sun's apparent migration between Tropics. Rotation causes day/night. Elliptical orbit affects distance, not overhead position."
        },
        {
            id: 19,
            text: "Which part of Ethiopia receive its main rain during winter season?",
            options: [
                "A. Southwestern highlands",
                "B. South eastern highlands",
                "C. Central highland",
                "D. The Afar lowlands"
            ],
            answer: "D",
            explanation: "D is correct. Afar lowlands receive winter (December-February) rains from Red Sea convergence. Most of Ethiopia gets summer (Kiremt) or spring (Belg) rains."
        },
        {
            id: 20,
            text: "It is six months long day in the northern polar region and six months long night in the southern polar region because __",
            options: [
                "A. Earth is revolving around the sun",
                "B. Earth is inclined towards its orbital plane",
                "C. Earth is rotating",
                "D. None of these"
            ],
            answer: "B",
            explanation: "B is correct. Earth's axial tilt (23.5°) toward orbital plane causes polar day/night. When North Pole tilted toward sun → 6 months day there, 6 months night at South Pole."
        },
        {
            id: 21,
            text: "Which statement is incorrect about drainage system?",
            options: [
                "A. It is branched network of stream channels together with the adjacent land slopes they drain.",
                "B. It is made up of a principal river and its tributaries including the rivers that flow into it.",
                "C. It is branched network of stream channels irrespective of the adjacent land slopes they drain.",
                "D. None"
            ],
            answer: "C",
            explanation: "C is FALSE. Drainage system INCLUDES the adjacent land slopes/watershed that contributes water. A is correct definition. B describes river system components."
        },
        {
            id: 22,
            text: "All of the following is true about general patterns of major river basins in Ethiopia.",
            options: [
                "A. The outward sloping of the Western and South eastern plateaus resulted in an inland drainage system",
                "B. The structural formation of the Rift Valley with its inwards sloping escarpments resulting in an inland drainage system.",
                "C. Faults and joints that structurally formed do not influence part of the courses of many rivers in Ethiopia.",
                "D. The inward sloping of the Western and South eastern plateaus resulted in an inland drainage system."
            ],
            answer: "B",
            explanation: "B is correct. Rift Valley has internal drainage (lakes Awasa, Abaya, etc.). A/D: Outward sloping creates EXTERNAL drainage (to Nile, Indian Ocean). C: Faults DO influence river courses (Blue Nile gorge, Awash)."
        },
        {
            id: 23,
            text: "___ and ___ rivers drain from the wettest highlands in the south and south-western Ethiopia.",
            options: [
                "A. Baro-Akobo, Ghibe / Omo",
                "B. Genale, wabishebelle",
                "C. Tekeze, Abay",
                "D. Baro-Akobo, Genale"
            ],
            answer: "A",
            explanation: "A is correct. Baro-Akobo and Ghibe/Omo drain from wettest southwestern highlands (>2000mm rainfall). These rivers have highest discharge. Tekeze/Abay from northern highlands, Genale/Wabi from southeastern."
        },
        {
            id: 24,
            text: "From the South-eastern Drainage Systems of Ethiopia, which river has fewer tributaries but carries more water and reaches the Indian Ocean?",
            options: [
                "A. Ghibe/omo",
                "B. Genale",
                "C. Awash",
                "D. Wabishebelle"
            ],
            answer: "B",
            explanation: "B is correct. Genale (Juba) has fewer tributaries but carries more water from Bale highlands. Wabi Shebelle has many tributaries but loses water in Somalia desert. Awash ends in Afar depression."
        },
        {
            id: 25,
            text: "Latitudinal location of Ethiopia and the Horn has resulted in all of the following except?",
            options: [
                "A. High average temperatures",
                "B. High daily ranges of temperature",
                "C. Significant variation in length of day and night between summer and winter.",
                "D. Small annual range of temperature"
            ],
            answer: "C",
            explanation: "C is FALSE. Near equator (3°N-15°N), day/night length varies little (~1 hour). Tropical location means: A: High temps, B: Large diurnal range (clear skies), D: Small annual range (consistent sun angle)."
        }
    ];

    // 2014 Short Answer Questions
    const shortAnswerQuestions2014 = [
        {
            id: 1,
            question: "What criteria are used to define Urban in the context of Ethiopia? (2pt)",
            answer: "<strong>Ethiopian urban definition criteria:</strong><br>1. <strong>Administrative status</strong>: Capital cities of regions/zones/woredas<br>2. <strong>Population size</strong>: ≥2,000 inhabitants<br>3. <strong>Economic activity</strong>: Majority engaged in non-agricultural occupations<br>4. <strong>Infrastructure</strong>: Presence of urban facilities (electricity, water supply, schools, health centers)<br>5. <strong>Municipal services</strong>: Having local government administration"
        },
        {
            id: 2,
            question: "Describe the major water resource potentials of Ethiopia. (2pt)",
            answer: "<strong>Ethiopia's water resource potentials:</strong><br>1. <strong>Surface water</strong>: 12 major river basins, 122 billion m³ annual runoff (Blue Nile contributes ~60%)<br>2. <strong>Groundwater</strong>: Estimated 2.6-6.5 billion m³ potential, mostly in rift valley and sedimentary basins<br>3. <strong>Lakes</strong>: ~70 lakes with 74 billion m³ volume (Tana, Abaya, Chamo, etc.)<br>4. <strong>Hydropower potential</strong>: 45,000 MW (2nd in Africa), only ~10% developed<br>5. <strong>Irrigation potential</strong>: 5.3 million hectares, only ~15% developed<br>6. <strong>Rainfall</strong>: Average 848 mm/year, varies from 2000mm (west) to 200mm (east)"
        }
    ];

    // 2014 Workout Problems
    const workoutProblems2014 = [
        {
            id: 1,
            question: `A hypothetical country "X" has a total population of about 100 million in the year 2022. 49% of these population are males and 25% of the population are live found to be urban settlers. Furthermore, the total area of the country "X" is found to be 800,000 km², of which 50% is arable land and from this total arable land 30% is cultivated.`,
            subparts: [
                {
                    title: "A. Physiological Density (PD) (2pt)",
                    solution: `<strong>Physiological Density = Total Population / Total Arable Land</strong><br>
                    1. Total Population = 100,000,000<br>
                    2. Total Arable Land = 50% of total area = 0.50 × 800,000 km² = 400,000 km²<br>
                    3. PD = 100,000,000 / 400,000 = <strong>250 persons/km² of arable land</strong><br>
                    <em>Interpretation: 250 people depend on each km² of arable land.</em>`
                },
                {
                    title: "B. Agricultural Density (AD) (2pt)",
                    solution: `<strong>Agricultural Density = Total Agricultural Population / Total Cultivated Land</strong><br>
                    1. Agricultural Population = Rural Population = 100% - 25% urban = 75%<br>
                    Agricultural Population = 0.75 × 100,000,000 = 75,000,000<br>
                    2. Cultivated Land = 30% of arable land = 0.30 × 400,000 km² = 120,000 km²<br>
                    3. AD = 75,000,000 / 120,000 = <strong>625 agricultural persons/km² of cultivated land</strong><br>
                    <em>Interpretation: 625 rural people depend on each km² of cultivated land.</em>`
                },
                {
                    title: "C. Sex Ratio (SR) (1pt)",
                    solution: `<strong>Sex Ratio = (Number of Males / Number of Females) × 100</strong><br>
                    1. Males = 49% of 100 million = 49,000,000<br>
                    2. Females = 100% - 49% = 51% = 51,000,000<br>
                    3. SR = (49,000,000 / 51,000,000) × 100 = <strong>96.08</strong><br>
                    <em>Interpretation: 96 males per 100 females. Slightly more females than males.</em>`
                }
            ]
        },
        {
            id: 2,
            question: `A country "X" has the following demographic data provided in the table below.<br><br>
            <table class="table table-bordered">
                <tr><th>Age group</th><th>Total Numbers of births</th><th>Total Numbers of females</th></tr>
                <tr><td>15-19</td><td>10,000</td><td>1,000,000</td></tr>
                <tr><td>20-24</td><td>20,000</td><td>2,000,000</td></tr>
                <tr><td>25-29</td><td>30,000</td><td>3,000,000</td></tr>
                <tr><td>30-34</td><td>10,000</td><td>1,000,000</td></tr>
                <tr><td>35-39</td><td>5,000</td><td>500,000</td></tr>
                <tr><td>40-44</td><td>2,000</td><td>200,000</td></tr>
                <tr><td>45-49</td><td>1,000</td><td>100,000</td></tr>
            </table>`,
            subparts: [
                {
                    title: "A. General Fertility Rate (GFR) (2pt)",
                    solution: `<strong>GFR = (Total births / Total females aged 15-49) × 1000</strong><br>
                    1. Total births = 10,000 + 20,000 + 30,000 + 10,000 + 5,000 + 2,000 + 1,000 = <strong>78,000</strong><br>
                    2. Total females 15-49 = 1,000,000 + 2,000,000 + 3,000,000 + 1,000,000 + 500,000 + 200,000 + 100,000 = <strong>7,800,000</strong><br>
                    3. GFR = (78,000 / 7,800,000) × 1000 = <strong>10 births per 1000 women aged 15-49</strong><br>
                    <em>Interpretation: 1% of women aged 15-49 give birth annually.</em>`
                },
                {
                    title: "B. Total Fertility Rate (TFR) (3pt)",
                    solution: `<strong>TFR = 5 × Σ Age-Specific Fertility Rates (ASFR)</strong><br>
                    <strong>Step 1: Calculate ASFR for each age group:</strong><br>
                    ASFR = (Births in age group / Females in age group) × 1000<br><br>
                    15-19: (10,000 / 1,000,000) × 1000 = 10<br>
                    20-24: (20,000 / 2,000,000) × 1000 = 10<br>
                    25-29: (30,000 / 3,000,000) × 1000 = 10<br>
                    30-34: (10,000 / 1,000,000) × 1000 = 10<br>
                    35-39: (5,000 / 500,000) × 1000 = 10<br>
                    40-44: (2,000 / 200,000) × 1000 = 10<br>
                    45-49: (1,000 / 100,000) × 1000 = 10<br><br>
                    <strong>Step 2: Sum ASFRs:</strong><br>
                    ΣASFR = 10 + 10 + 10 + 10 + 10 + 10 + 10 = 70<br><br>
                    <strong>Step 3: Calculate TFR:</strong><br>
                    TFR = 5 × (ΣASFR / 1000) = 5 × (70 / 1000) = 5 × 0.07 = <strong>0.35 children per woman</strong><br>
                    <em>Note: This unusually low TFR suggests data might be annual births rather than lifetime, or there's an error in the data provided.</em>`
                }
            ]
        }
    ];

    // ============ STATE VARIABLES ============
    let tfScore = 0;
    let mcScore = 0;
    let matchScore = 0;
    let totalAnswered = 0;
    const answeredTF = new Set();
    const answeredMC = new Set();
    const answeredMatch = new Set();
    let matchSelections = {};

    // ============ INITIALIZATION ============
    function initializePage() {
        renderTFQuestions();
        renderMatching();
        renderMCQuestions();
        renderShortAnswers();
        renderWorkoutProblems();
        updateStats();
    }

    // ============ RENDER FUNCTIONS ============

    // Render True/False Questions
    function renderTFQuestions() {
        const container = document.getElementById('tf-questions-container');
        container.innerHTML = '';
        
        tfQuestions2014.forEach(q => {
            const card = document.createElement('div');
            card.className = 'question-card';
            card.id = `tf-${q.id}`;
            
            card.innerHTML = `
                <div class="question-text">${q.id}. ${q.text}</div>
                <div class="tf-buttons">
                    <button class="tf-btn" onclick="checkTFAnswer2014(${q.id}, true)">True</button>
                    <button class="tf-btn" onclick="checkTFAnswer2014(${q.id}, false)">False</button>
                </div>
                <div class="explanation-box" id="tf-explanation-${q.id}">
                    <div class="explanation-title"><i class="fas fa-lightbulb"></i> Explanation</div>
                    <p><strong>Answer: ${q.answer ? 'True' : 'False'}</strong>. ${q.explanation}</p>
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    // Render Matching Section
    function renderMatching() {
        const container = document.getElementById('match-container');
        
        let columnAHTML = '<h3>Column A</h3>';
        matchingQuestions2014.columnA.forEach(item => {
            columnAHTML += `
                <div class="matching-item" id="match-item-${item.id}">
                    <div class="matching-number">${item.id}</div>
                    <div class="matching-text">${item.text}</div>
                    <select class="form-select matching-dropdown" id="match-select-${item.id}" onchange="checkMatchingAnswer2014(${item.id})">
                        <option value="">Select match</option>
                        ${matchingQuestions2014.columnB.map(opt => 
                            `<option value="${opt.id}">${opt.id}. ${opt.text}</option>`
                        ).join('')}
                    </select>
                </div>
            `;
        });
        
        let columnBHTML = '<h3>Column B</h3>';
        matchingQuestions2014.columnB.forEach(item => {
            columnBHTML += `
                <div class="matching-item">
                    <div class="matching-number">${item.id}</div>
                    <div class="matching-text">${item.text}</div>
                </div>
            `;
        });
        
        container.innerHTML = `
            <div class="matching-instructions">
                <p><strong>Instructions:</strong> Match each astronomical term in Column A with the correct description/date from Column B.</p>
                <button class="btn btn-primary" onclick="checkAllMatching2014()">
                    <i class="fas fa-check"></i> Check All Answers
                </button>
                <button class="btn btn-secondary" onclick="resetMatching2014()">
                    <i class="fas fa-redo"></i> Reset
                </button>
            </div>
            <div class="matching-columns">
                <div class="matching-column">${columnAHTML}</div>
                <div class="matching-column">${columnBHTML}</div>
            </div>
            <div class="matching-feedback" id="match-feedback"></div>
        `;
    }

    // Render Multiple Choice Questions
    function renderMCQuestions() {
        const container = document.getElementById('mc-questions-container');
        container.innerHTML = '';
        
        mcQuestions2014.forEach(q => {
            const card = document.createElement('div');
            card.className = 'question-card';
            card.id = `mc-${q.id}`;
            
            let optionsHTML = '';
            q.options.forEach((opt, index) => {
                const letter = String.fromCharCode(65 + index);
                optionsHTML += `
                    <button class="option-btn" onclick="checkMCAnswer2014(${q.id}, '${letter}')">
                        ${opt}
                    </button>
                `;
            });
            
            card.innerHTML = `
                <div class="question-text">${q.id}. ${q.text}</div>
                <div class="mc-options">
                    ${optionsHTML}
                </div>
                <div class="explanation-box" id="mc-explanation-${q.id}">
                    <div class="explanation-title"><i class="fas fa-lightbulb"></i> Explanation</div>
                    <p>${q.explanation}</p>
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    // Render Short Answers
    function renderShortAnswers() {
        const container = document.getElementById('short-answers-container');
        container.innerHTML = '';
        
        shortAnswerQuestions2014.forEach(q => {
            const card = document.createElement('div');
            card.className = 'short-answer-card';
            
            card.innerHTML = `
                <div class="short-question">${q.id}. ${q.question}</div>
                <button class="reveal-btn" onclick="revealShortAnswer2014(${q.id})">
                    <i class="fas fa-eye"></i> Show Model Answer
                </button>
                <div class="short-solution" id="short-answer-${q.id}">
                    ${q.answer}
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    // Render Workout Problems
    function renderWorkoutProblems() {
        const container = document.getElementById('workout-container');
        container.innerHTML = '';
        
        workoutProblems2014.forEach((problem, index) => {
            const card = document.createElement('div');
            card.className = 'workout-card';
            
            let subpartsHTML = '';
            problem.subparts.forEach((subpart, subIndex) => {
                subpartsHTML += `
                    <div class="mb-4">
                        <h5>${subpart.title}</h5>
                        <button class="workout-btn" onclick="revealWorkoutSolution2014(${index}, ${subIndex})">
                            <i class="fas fa-calculator"></i> Show Solution
                        </button>
                        <div class="workout-solution" id="workout-solution-${index}-${subIndex}">
                            ${subpart.solution}
                        </div>
                    </div>
                `;
            });
            
            card.innerHTML = `
                <div class="workout-question">Problem ${problem.id}. ${problem.question}</div>
                <div class="formula-box">
                    <div class="explanation-title"><i class="fas fa-calculator"></i> Relevant Formulas</div>
                    <p class="formula">Physiological Density = Total Population ÷ Total Arable Land</p>
                    <p class="formula">Agricultural Density = Agricultural Population ÷ Cultivated Land Area</p>
                    <p class="formula">Sex Ratio = (Males ÷ Females) × 100</p>
                    <p class="formula">General Fertility Rate (GFR) = (Total Births ÷ Women 15-49) × 1000</p>
                    <p class="formula">Total Fertility Rate (TFR) = 5 × Σ Age-Specific Fertility Rates</p>
                </div>
                ${subpartsHTML}
            `;
            
            container.appendChild(card);
        });
    }

    // ============ ANSWER CHECKING FUNCTIONS ============

    // Check True/False Answer
    window.checkTFAnswer2014 = function(id, userAnswer) {
        const question = tfQuestions2014.find(q => q.id === id);
        const card = document.getElementById(`tf-${id}`);
        const buttons = card.querySelectorAll('.tf-btn');
        const explanation = document.getElementById(`tf-explanation-${id}`);
        
        // Remove ALL previous styling
        buttons.forEach(btn => {
            btn.classList.remove('selected-true', 'selected-false', 'correct-answer', 'incorrect-answer');
        });
        
        const isCorrect = (userAnswer === question.answer);
        
        // Mark user's selection
        if (userAnswer) { // User clicked True
            buttons[0].classList.add(isCorrect ? 'correct-answer' : 'incorrect-answer');
            buttons[0].classList.add('selected-true');
        } else { // User clicked False
            buttons[1].classList.add(isCorrect ? 'correct-answer' : 'incorrect-answer');
            buttons[1].classList.add('selected-false');
        }
        
        // Always mark the correct answer
        if (question.answer) { // Correct is True
            buttons[0].classList.add('correct-answer');
        } else { // Correct is False
            buttons[1].classList.add('correct-answer');
        }
        
        // Update statistics if first time answering
        if (!answeredTF.has(id)) {
            totalAnswered++;
            if (isCorrect) tfScore++;
            answeredTF.add(id);
            updateStats();
        }
        
        // Show explanation
        explanation.classList.add('show');
    };

    // Check Matching Answer
    window.checkMatchingAnswer2014 = function(id) {
        const select = document.getElementById(`match-select-${id}`);
        const selectedValue = select.value;
        const item = document.getElementById(`match-item-${id}`);
        
        // Store selection
        matchSelections[id] = selectedValue;
        
        // Reset styling
        item.style.backgroundColor = '';
        item.style.borderColor = '';
        
        if (selectedValue) {
            if (selectedValue === matchingQuestions2014.answers[id]) {
                item.style.backgroundColor = 'rgba(46, 204, 113, 0.1)';
                item.style.borderColor = '#2ecc71';
            } else {
                item.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
                item.style.borderColor = '#e74c3c';
            }
        }
    };

    // Check All Matching Answers
    window.checkAllMatching2014 = function() {
        let correctCount = 0;
        const feedback = document.getElementById('match-feedback');
        
        Object.keys(matchingQuestions2014.answers).forEach(id => {
            const select = document.getElementById(`match-select-${id}`);
            const item = document.getElementById(`match-item-${id}`);
            
            if (select.value === matchingQuestions2014.answers[id]) {
                correctCount++;
                item.style.backgroundColor = 'rgba(46, 204, 113, 0.15)';
                item.style.borderColor = '#2ecc71';
            } else if (select.value) {
                item.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
                item.style.borderColor = '#e74c3c';
            } else {
                item.style.backgroundColor = 'rgba(243, 156, 18, 0.1)';
                item.style.borderColor = '#f39c12';
            }
        });
        
        // Update match score if not already counted
        if (!answeredMatch.has('all')) {
            matchScore = correctCount;
            answeredMatch.add('all');
            updateStats();
        }
        
        // Show feedback
        const percentage = Math.round((correctCount / 6) * 100);
        feedback.innerHTML = `
            <h4>Matching Results</h4>
            <p>You got ${correctCount} out of 6 correct (${percentage}%)</p>
            ${correctCount < 6 ? '<p><button class="btn btn-sm btn-outline-primary" onclick="showMatchingExplanations2014()">Show Explanations</button></p>' : ''}
        `;
    };

    // Show Matching Explanations
    window.showMatchingExplanations2014 = function() {
        const feedback = document.getElementById('match-feedback');
        let explanationsHTML = '<h5>Explanations:</h5>';
        
        Object.keys(matchingQuestions2014.answers).forEach(id => {
            explanationsHTML += `
                <p><strong>${id}. ${matchingQuestions2014.columnA.find(item => item.id == id).text}</strong><br>
                Correct answer: ${matchingQuestions2014.answers[id]} (${matchingQuestions2014.columnB.find(item => item.id === matchingQuestions2014.answers[id]).text})<br>
                ${matchingQuestions2014.explanations[id]}</p>
            `;
        });
        
        feedback.innerHTML += explanationsHTML;
    };

    // Reset Matching
    window.resetMatching2014 = function() {
        Object.keys(matchingQuestions2014.answers).forEach(id => {
            const select = document.getElementById(`match-select-${id}`);
            const item = document.getElementById(`match-item-${id}`);
            select.value = '';
            item.style.backgroundColor = '';
            item.style.borderColor = '';
        });
        
        matchSelections = {};
        matchScore = 0;
        answeredMatch.delete('all');
        document.getElementById('match-feedback').innerHTML = '';
        updateStats();
    };

    // Check Multiple Choice Answer
    window.checkMCAnswer2014 = function(id, userAnswer) {
        const question = mcQuestions2014.find(q => q.id === id);
        const card = document.getElementById(`mc-${id}`);
        const buttons = card.querySelectorAll('.option-btn');
        const explanation = document.getElementById(`mc-explanation-${id}`);
        
        // Remove previous styling
        buttons.forEach(btn => {
            btn.classList.remove('selected', 'correct', 'incorrect');
        });
        
        // Mark selected button
        const selectedIndex = userAnswer.charCodeAt(0) - 65;
        buttons[selectedIndex].classList.add('selected');
        
        // Check correctness
        const isCorrect = (userAnswer === question.answer);
        
        if (isCorrect) {
            buttons[selectedIndex].classList.add('correct');
        } else {
            buttons[selectedIndex].classList.add('incorrect');
            // Highlight correct answer
            const correctIndex = question.answer.charCodeAt(0) - 65;
            buttons[correctIndex].classList.add('correct');
        }
        
        // Update statistics if first time answering
        if (!answeredMC.has(id)) {
            totalAnswered++;
            if (isCorrect) mcScore++;
            answeredMC.add(id);
            updateStats();
        }
        
        // Show explanation
        explanation.classList.add('show');
    };

    // Reveal Short Answer
    window.revealShortAnswer2014 = function(id) {
        const solution = document.getElementById(`short-answer-${id}`);
        const button = solution.previousElementSibling;
        
        if (solution.classList.contains('show')) {
            solution.classList.remove('show');
            button.innerHTML = '<i class="fas fa-eye"></i> Show Model Answer';
        } else {
            solution.classList.add('show');
            button.innerHTML = '<i class="fas fa-eye-slash"></i> Hide Answer';
        }
    };

    // Reveal Workout Solution
    window.revealWorkoutSolution2014 = function(problemIndex, subpartIndex) {
        const solution = document.getElementById(`workout-solution-${problemIndex}-${subpartIndex}`);
        const button = solution.previousElementSibling;
        
        if (solution.classList.contains('show')) {
            solution.classList.remove('show');
            button.innerHTML = '<i class="fas fa-calculator"></i> Show Solution';
        } else {
            solution.classList.add('show');
            button.innerHTML = '<i class="fas fa-calculator"></i> Hide Solution';
        }
    };

    // Update Statistics
    function updateStats() {
        document.getElementById('tf-score-2014').textContent = tfScore;
        document.getElementById('mc-score-2014').textContent = mcScore;
        document.getElementById('match-score-2014').textContent = matchScore;
        
        const totalCorrect = tfScore + mcScore + matchScore;
        const maxPossible = tfQuestions2014.length + mcQuestions2014.length + 
                          Object.keys(matchingQuestions2014.answers).length;
        const percentage = maxPossible > 0 ? Math.round((totalCorrect / maxPossible) * 100) : 0;
        document.getElementById('total-score-2014').textContent = `${percentage}%`;
    }

    // Initialize the page
    initializePage();
});