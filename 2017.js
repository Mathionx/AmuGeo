// 2017 Geography Exam Data and Logic
document.addEventListener('DOMContentLoaded', function() {
    // ============ 2017 DATA ============
    
    // 2017 True/False Questions
    const tfQuestions2017 = [
        {
            id: 1,
            text: "Ethiopia's tropical temperature conditions have full spatial coverage.",
            answer: false,
            explanation: "FALSE. Tropical conditions (warm year-round) dominate lowlands (<1500m). Highland areas (>2300m) have temperate/cool conditions (Dega, Wurch). Ethiopia has diverse climate due to altitude variations."
        },
        {
            id: 2,
            text: "Dry adiabatic cooling is caused by the withdrawal of heat from outside source.",
            answer: false,
            explanation: "FALSE. Dry adiabatic cooling occurs WITHOUT heat exchange with surroundings. Air cools as it expands when rising (lower pressure). Heat is NOT withdrawn; temperature drops due to work done in expansion."
        },
        {
            id: 3,
            text: "In Rift Valley Drainage system, there is no single general flow direction.",
            answer: true,
            explanation: "TRUE. Rift Valley rivers flow in various directions: Awash flows NE, Omo flows S, smaller streams flow into closed lakes. No uniform direction like western systems (all west)."
        },
        {
            id: 4,
            text: "Southeastern physiographic division is dominated by lowlands than highlands.",
            answer: true,
            explanation: "TRUE. Southeastern division includes extensive lowlands: Ogaden plains, Borena lowlands, Wabi Shebelle and Genale plains. Highlands limited to Bale and Arsi mountains on western edge."
        },
        {
            id: 5,
            text: "Ethiopia has high groundwater potential compared to the surface water potential.",
            answer: false,
            explanation: "FALSE. Surface water potential much higher: 122 billion m³ annually. Groundwater: 2.6-6.5 billion m³. Surface water is 20-50 times greater than groundwater potential."
        },
        {
            id: 6,
            text: "The impact of climate change is greater in low income countries.",
            answer: true,
            explanation: "TRUE. Low-income countries (like Ethiopia) more vulnerable due to: dependence on rain-fed agriculture, low adaptive capacity, poor infrastructure, limited resources for mitigation/adaptation."
        },
        {
            id: 7,
            text: "Both duration and amount of rainfall increases as one move from southwest to north and eastwards.",
            answer: false,
            explanation: "FALSE. Rainfall DECREASES from SW to NE. SW Ethiopia: >2000mm, long rainy season. NE Ethiopia: <500mm, short rainy season. Arid conditions increase northeastwards."
        },
        {
            id: 8,
            text: "The Wabishebelle river is one of the inland drainage systems in Ethiopia.",
            answer: false,
            explanation: "FALSE. Wabi Shebelle is EXORHIC (flows toward Indian Ocean), though disappears in Somalia desert. Inland drainage: Awash (ends in Lake Abe), Rift Valley lakes (closed basins)."
        },
        {
            id: 9,
            text: "The Northern part of the Rift Valley sub-basin is characterized by a number of lakes and small streams.",
            answer: true,
            explanation: "TRUE. Northern Rift Valley (Main Ethiopian Rift) has chain of lakes: Ziway, Langano, Abijatta, Shalla, Awasa, etc. Fed by small streams from escarpments."
        },
        {
            id: 10,
            text: "In autumn the ITCZ shifts towards the equator and Southern Hemisphere.",
            answer: true,
            explanation: "TRUE. Autumn (September-November): ITCZ moves southward toward equator/SH. Causes retreat of Kiremt rains, onset of some autumn (Tseday) rains in southeastern Ethiopia."
        }
    ];

    // 2017 Matching Questions
    const matchingQuestions2017 = {
        columnA: [
            { id: 1, text: "Abay" },
            { id: 2, text: "Wabishebelle" },
            { id: 3, text: "Genale Dawa" },
            { id: 4, text: "Awash" },
            { id: 5, text: "Tekeze" }
        ],
        columnB: [
            { id: 'A', text: "Akaki, Kesem, Borkena, Mile" },
            { id: 'B', text: "Goang, Angereb" },
            { id: 'C', text: "Dabus, Dedessa, Fincha, Guder" },
            { id: 'D', text: "Ramis Erer, Daketa Fafan" },
            { id: 'E', text: "Weyb, Welmel" }
        ],
        answers: {
            1: 'C', // Abay → Dabus, Dedessa, Fincha, Guder (tributaries)
            2: 'D', // Wabishebelle → Ramis Erer, Daketa Fafan (tributaries)
            3: 'E', // Genale Dawa → Weyb, Welmel (tributaries)
            4: 'A', // Awash → Akaki, Kesem, Borkena, Mile (tributaries)
            5: 'B'  // Tekeze → Goang, Angereb (tributaries)
        },
        explanations: {
            1: "Abay (Blue Nile) major tributaries: Dabus (from west), Dedessa, Fincha, Guder. Forms largest river basin in Ethiopia.",
            2: "Wabi Shebelle tributaries: Ramis (from Bale), Erer, Daketa, Fafan. Flows southeast toward Indian Ocean.",
            3: "Genale Dawa tributaries: Weyb, Welmel, Dawa Parma. Joins Juba River in Somalia to reach Indian Ocean.",
            4: "Awash tributaries: Akaki (from Addis), Kesem, Borkena, Mile. Ends in Lake Abe (Afar depression).",
            5: "Tekeze tributaries: Goang, Angereb, Sullo, Geba. Flows to Sudan as Atbara River → Nile."
        }
    };

    // 2017 Multiple Choice Questions
    const mcQuestions2017 = [
        {
            id: 1,
            text: "Which one of the following western physiographic sub-divisions covers the largest area?",
            options: [
                "A. The Tigray Plateau",
                "B. North Central Massifs",
                "C. The Central highlands",
                "D. The Southwestern Highlands"
            ],
            answer: "C",
            explanation: "C is correct. Central Highlands (Shewa, Wollo, Gojjam, Gonder) cover largest area of western physiographic division. Tigray plateau smaller, North Central Massifs (Simien) limited, SW Highlands extensive but smaller than central."
        },
        {
            id: 2,
            text: "What is the main reason that Ethiopian rivers have extreme seasonal fluctuations?",
            options: [
                "A. Lack of tributaries",
                "B. High levels of pollution",
                "C. Variability in rainfall patterns",
                "D. High groundwater discharge"
            ],
            answer: "C",
            explanation: "C is correct. Ethiopia's rainfall highly seasonal: heavy Kiremt (Jun-Sep), light Belg (Mar-May), dry season (Oct-Feb). Rivers swell in rainy season, shrink in dry season. Groundwater moderates, not causes fluctuations."
        },
        {
            id: 3,
            text: "The majority of Ethiopian lakes are located in:",
            options: [
                "A. The Western Highlands",
                "B. The Shewa Plateau",
                "C. The South-eastern Lowlands",
                "D. The Rift Valley system"
            ],
            answer: "D",
            explanation: "D is correct. Rift Valley contains ~70% of Ethiopia's lakes: Ziway, Langano, Abijatta, Shalla, Awasa, Abaya, Chamo, etc. Western highlands have Lake Tana only. SE lowlands have few seasonal lakes."
        },
        {
            id: 4,
            text: "Which Ethiopian River basin covers the largest catchment area?",
            options: [
                "A. Wabishebelle",
                "B. Awash",
                "C. Genale Dawa",
                "D. Abay"
            ],
            answer: "D",
            explanation: "D is correct. Abay (Blue Nile) basin: 199,812 km² (Ethiopian part). Awash: 112,700 km², Wabi Shebelle: 202,220 km² (includes Somalia), Genale Dawa: 171,050 km². Abay has largest area within Ethiopia."
        },
        {
            id: 5,
            text: "Which lake has the highest potential of fish production?",
            options: [
                "A. Lake Ziway",
                "B. Lake Abaya",
                "C. Lake Chamo",
                "D. Lake Beseka"
            ],
            answer: "C",
            explanation: "C is correct. Lake Chamo has highest fish production potential due to: large size (551 km²), depth, good water quality, diverse fish species. Abaya large but turbid, Ziway smaller, Beseka small & saline."
        },
        {
            id: 6,
            text: "One of the following is not the result of Latitudinal location of Ethiopia:",
            options: [
                "A. High average temperatures",
                "B. High annual ranges of temperature",
                "C. High daily ranges of temperature",
                "D. No significant variation in length of day and night between summer and winter"
            ],
            answer: "B",
            explanation: "B is FALSE. Ethiopia has SMALL annual temperature range (3-5°C) due to equatorial location. Large DIURNAL range (10-15°C) due to clear skies. Near equator → minimal day-length variation, generally warm."
        },
        {
            id: 7,
            text: "Which part of Ethiopia experiences the lowest mean temperature?",
            options: [
                "A. Bale Mountains",
                "B. Ogaden",
                "C. Lowlands of north-western",
                "D. Baro Lowlands"
            ],
            answer: "A",
            explanation: "A is correct. Bale Mountains (>4000m) have lowest temperatures: mean annual <10°C, frequent frost. Ogaden and lowlands are hot (>25°C). Simien Mountains also cold but Bale higher/larger."
        },
        {
            id: 8,
            text: "Which one of the following statements is correct about the conditions on March 21st?",
            options: [
                "A. The sun is vertically overhead at the Tropic of Cancer",
                "B. The sun is vertically overhead at the Tropic of Capricorn",
                "C. The Arctic Circle has 24 hours of darkness",
                "D. The equator has 12 hours day and 12 hours night"
            ],
            answer: "D",
            explanation: "D is correct. March 21: Vernal Equinox. Sun overhead at equator. Equal day/night (12h) globally. A: Sun at Cancer on June 21. B: Sun at Capricorn Dec 21. C: Arctic has 12h day/night, not 24h darkness."
        },
        {
            id: 9,
            text: "The Southeastern lowlands of Ethiopia receive rainfall during which seasons?",
            options: [
                "A. Summer and Winter",
                "B. Autumn and Summer",
                "C. Autumn and spring",
                "D. Summer and spring"
            ],
            answer: "C",
            explanation: "C is correct. SE lowlands (Ogaden, Borena) receive: 1. Belg (spring) rains (Mar-May), 2. Some autumn (Sep-Nov) rains. Little summer (Kiremt) rain due to rain shadow."
        },
        {
            id: 10,
            text: "Which one of the following is true about the summer season in Ethiopia?",
            options: [
                "A. Majority of Ethiopian regions receive rainfall",
                "B. Indian Ocean provide the main rain to the highlands",
                "C. ITCZ shifts towards the equator",
                "D. ITCZ shifts towards southern hemisphere"
            ],
            answer: "A",
            explanation: "A is correct. Summer (Kiremt, Jun-Sep): 70-80% of Ethiopia receives rain. B: Atlantic/Congo provides rain, not Indian Ocean. C/D: ITCZ shifts NORTH in summer, not south/equator."
        },
        {
            id: 11,
            text: "Which river basin is different from others in terms of flow direction?",
            options: [
                "A. Abay",
                "B. Baro-Akobo",
                "C. Tekeze",
                "D. Ghibe"
            ],
            answer: "D",
            explanation: "D is correct. Ghibe (Omo) flows SOUTH to Lake Turkana. Others flow WEST: Abay→Nile, Baro→Nile, Tekeze→Nile. All western drainage except Ghibe which is Rift Valley drainage."
        },
        {
            id: 12,
            text: "Which one of the following is not true about trends of climate in Ethiopia?",
            options: [
                "A. Rainfall variability increases",
                "B. Slight increment in temperature",
                "C. Patterns of rainfall becomes unpredictable",
                "D. Rainfall predictability increases"
            ],
            answer: "D",
            explanation: "D is FALSE. Rainfall predictability DECREASES with climate change. A, B, C true: more variable rainfall, warming trend (0.3°C/decade), unpredictable patterns leading to droughts/floods."
        },
        {
            id: 13,
            text: "Which agro-ecological zone lays between 1500-2,300 meters above sea level.",
            options: [
                "A. Bereha",
                "B. Dega",
                "C. Woina dega",
                "D. Kolla"
            ],
            answer: "C",
            explanation: "C is correct. Woina Dega: 1800-2300m (sometimes 1500-2300m). Bereha: <1500m, Kolla: 1500-1800m, Dega: 2300-3200m, Wurch: >3200m."
        },
        {
            id: 14,
            text: "Which one is not true about the Southeastern lowlands?",
            options: [
                "A. These lowlands are highly used but support very small population",
                "B. They are divided into Wabishebelle plain and the Ghenale plain.",
                "C. Include the plains of Ogaden, Elkere, and Borena.",
                "D. They are the most extensive lowlands in Ethiopia."
            ],
            answer: "A",
            explanation: "A is FALSE. SE lowlands are SPARSELY populated and UNDERUTILIZED due to aridity, insecurity, poor infrastructure. B, C, D true: include Wabi Shebelle/Genale plains, Ogaden/Borena, most extensive lowland area."
        },
        {
            id: 15,
            text: "Which of the following is not among a major threat of Ethiopian lakes?",
            options: [
                "A. Invasive species",
                "B. Optimal fishing",
                "C. Sedimentation",
                "D. Pollution"
            ],
            answer: "B",
            explanation: "B is correct. 'Optimal fishing' is NOT a threat - it's sustainable practice. Threats: Water hyacinth (invasive), siltation from erosion, pollution from agriculture/industry. Overfishing is threat, not optimal fishing."
        },
        {
            id: 16,
            text: "In which season the Afar lowlands and Red sea coastal areas of Ethiopia receive rainfall?",
            options: [
                "A. Spring",
                "B. Autumn",
                "C. Winter",
                "D. Summer"
            ],
            answer: "C",
            explanation: "C is correct. Afar/Red Sea coast receive winter (Dec-Feb) rains from Red Sea convergence. Different from rest of Ethiopia which gets summer/spring rains."
        },
        {
            id: 17,
            text: "Which one of the following features doesn't characterize Ethiopian 'lowlands?'",
            options: [
                "A. Spread of tropical disease",
                "B. Low amount of precipitation",
                "C. High rate of evaporation",
                "D. Low potential for irrigation based farming"
            ],
            answer: "D",
            explanation: "D is FALSE. Lowlands have HIGH irrigation potential (flat terrain, rivers). Challenges: A: malaria, trypanosomiasis; B: <500mm rainfall; C: high evaporation (>2000mm). But irrigation potential exists (Awash, Wabi Shebelle)."
        },
        {
            id: 18,
            text: "The suitability of Ethiopian Rivers for navigation is hampered by all of the following factors, except;",
            options: [
                "A. Trans-boundary",
                "B. Rapid and waterfall",
                "C. Slope",
                "D. Fluctuation of the volume of the river"
            ],
            answer: "A",
            explanation: "A is correct. 'Trans-boundary' is NOT a physical hamper to navigation (though political issue). Physical barriers: rapids/waterfalls (Blue Nile falls), steep gradients, seasonal flow variations."
        },
        {
            id: 19,
            text: "In Ethiopian, which river systems have large irrigation potential compared to other?",
            options: [
                "A. Ghenale and Wabishebelle",
                "B. Baro-Akobo and Genale Dawa",
                "C. Awash and Ghenale",
                "D. Baro-Akobo and Ghibe"
            ],
            answer: "D",
            explanation: "D is correct. Baro-Akobo and Ghibe (Omo) have largest irrigation potential: Baro-Akobo (500,000+ ha), Omo (150,000+ ha). Awash already developed, Genale/Wabi Shebelle limited by topography/flow."
        },
        {
            id: 20,
            text: "Identify the correct sequences of the following phenomena.",
            options: [
                "A. Deforestation → Greenhouse gas emissions → Global warming → Ice melting → Sea level rise",
                "B. Greenhouse gas emissions → Deforestation → Ice melting → Sea level rise → Global warming",
                "C. Sea level rise → Ice melt → Global warming → Greenhouse gas emissions → Deforestation",
                "D. Global warming → Sea level rise → Ice melting → Deforestation → Greenhouse gas emissions"
            ],
            answer: "A",
            explanation: "A is correct. Logical chain: Deforestation (reduces CO2 absorption) → Increased GHG emissions → Enhanced greenhouse effect → Global warming → Polar ice melt → Sea level rise."
        },
        {
            id: 21,
            text: "Which one of the following is wrong?",
            options: [
                "A. Equatorial area is a zone with maximum insolation",
                "B. Angle of the sun decrease with increasing distance from the equator",
                "C. The intensity of insolation increase with increasing distance from the equator",
                "D. Direct relationship exist between angle of the sun and the intensity of insolation"
            ],
            answer: "C",
            explanation: "C is FALSE. Insolation intensity DECREASES with distance from equator (lower sun angle, longer atmospheric path). A: Equator gets most direct sun. B: Sun angle decreases poleward. D: Higher angle = more intense insolation."
        },
        {
            id: 22,
            text: "Which one of the following is associated with vertical displacement of unsaturated air?",
            options: [
                "A. Norman Lapse Rate",
                "B. Wet Adiabatic Lapse Rate",
                "C. Dry Adiabatic Lapse Rate",
                "D. Environmental Lapse Rate"
            ],
            answer: "C",
            explanation: "C is correct. Dry adiabatic lapse rate (9.8°C/1000m) applies to unsaturated air rising/descending. Wet adiabatic applies to saturated air. Environmental lapse rate is actual atmospheric temperature profile."
        },
        {
            id: 23,
            text: "Which agro-ecological zone consists the longest growth period?",
            options: [
                "A. Dega",
                "B. Woina Dega",
                "C. Wurch",
                "D. Kolla"
            ],
            answer: "B",
            explanation: "B is correct. Woina Dega has longest growing period (>180 days) due to: reliable rainfall (Belg + Kiremt), moderate temperatures. Dega shorter (cold), Kolla short (dry), Wurch very short (cold)."
        },
        {
            id: 24,
            text: "The lowest and highest temperature has been recorded in ______ and ______ seasons respectively.",
            options: [
                "A. Winter and Spring",
                "B. Winter and Summer",
                "C. Autumn and Spring",
                "D. Summer and Spring"
            ],
            answer: "B",
            explanation: "B is correct. Winter (Dec-Feb): lowest temperatures (frost in highlands). Summer (Jun-Aug): highest temperatures (lowlands especially). Spring moderate, autumn similar to spring."
        },
        {
            id: 25,
            text: "Identify the wrong association between rainfall season and the type of winds responsible for the rainfall:",
            options: [
                "A. Summer Rainfall → Equatorial Westerlies",
                "B. Autumn Rainfall → South easterlies",
                "C. Winter Rainfall → Northeasterly winds",
                "D. Spring Rainfall → Guinea Monsoons"
            ],
            answer: "D",
            explanation: "D is FALSE. Spring (Belg) rainfall comes from Indian Ocean/Southeast winds, NOT Guinea monsoons (affect West Africa). A: Summer from SW monsoons (equatorial westerlies). B: Autumn from SE winds. C: Winter from NE trades."
        }
    ];

    // 2017 Discussion Questions
    const discussionQuestions2017 = [
        {
            id: 1,
            question: "Climate change is one of the biggest challenges facing all countries. Ethiopia is among the most vulnerable countries to the impacts of climate change (drought and flood) as Ethiopia's rural livelihood systems are highly sensitive to climate and low adaptive capacity to climate change. Projection also shows that climate change may reduce Ethiopia's GDP up to 10% by 2045 (USAID, 2016). Discuss the possible measures that should be taken to minimize the adverse impact of climate changes by providing specific examples (5pt).",
            answer: `<strong>Measures to minimize climate change impacts in Ethiopia:</strong><br><br>
            <strong>1. Adaptation Strategies:</strong><br>
            • <em>Climate-smart agriculture</em>: Drought-resistant crops (tef varieties), conservation agriculture, agroforestry<br>
            • <em>Water management</em>: Small-scale irrigation, rainwater harvesting, watershed management<br>
            • <em>Early warning systems</em>: Weather forecasting, drought/flood alerts for farmers<br>
            • <em>Diversified livelihoods</em>: Off-farm income, livestock insurance, ecotourism<br><br>
            <strong>2. Mitigation Measures:</strong><br>
            • <em>Renewable energy</em>: Expand hydropower (GERD), solar, wind energy<br>
            • <em>Afforestation/reforestation</em>: Green Legacy Initiative (planting billions of trees)<br>
            • <em>Sustainable land use</em>: Soil conservation, reduced deforestation, sustainable grazing<br><br>
            <strong>3. Institutional & Policy Measures:</strong><br>
            • <em>Climate-resilient development planning</em>: Integrate climate into all sector plans<br>
            • <em>Capacity building</em>: Train farmers, extension workers on climate adaptation<br>
            • <em>International cooperation</em>: Access climate finance (Green Climate Fund)<br><br>
            <strong>4. Specific Examples:</strong><br>
            • <em>Productive Safety Net Program (PSNP)</em>: Cash/food for work in climate-vulnerable areas<br>
            • <em>Climate-Resilient Green Economy (CRGE) strategy</em>: National roadmap since 2011<br>
            • <em>Watershed management in Tigray</em>: Stone terraces, check dams reducing erosion`
        },
        {
            id: 2,
            question: "Briefly discuss the impacts of relief on agricultural practices in Ethiopia (3pt).",
            answer: `<strong>Impacts of relief (topography) on Ethiopian agriculture:</strong><br><br>
            <strong>1. Altitude determines agro-ecological zones:</strong><br>
            • <em>Lowlands (<1500m)</em>: Hot, arid → pastoralism, irrigation agriculture (cotton, sugarcane)<br>
            • <em>Woina Dega (1800-2300m)</em>: Temperate → rain-fed cereals (tef, wheat, maize), coffee<br>
            • <em>Dega (2300-3200m)</em>: Cool → barley, wheat, potatoes, sheep farming<br>
            • <em>Wurch (>3200m)</em>: Cold → limited agriculture, alpine grazing<br><br>
            <strong>2. Slope affects land use:</strong><br>
            • <em>Steep slopes</em>: Terrace farming, soil conservation required, risk of erosion<br>
            • <em>Gentle slopes/plains</em: Mechanized farming possible, irrigation development<br>
            • <em>Valley bottoms</em>: Waterlogging, fertile alluvial soils, potential for rice<br><br>
            <strong>3. Aspect influences microclimate:</strong><br>
            • <em>Windward slopes</em>: Higher rainfall, more productive<br>
            • <em>Leeward slopes</em>: Rain shadow, drier, pastoralism<br>
            • <em>North-facing slopes</em>: Warmer, longer growing season in highlands<br><br>
            <strong>4. Constraints & opportunities:</strong><br>
            • <em>Constraints</em>: Soil erosion, landslides, limited mechanization on steep slopes<br>
            • <em>Opportunities</em>: Vertical zonation allows crop diversification, tourism potential`
        },
        {
            id: 3,
            question: "Even though Ethiopia has large potential of water resources, these resources are under-utilized. Discuss the underlying causes (2pt).",
            answer: `<strong>Causes of underutilization of Ethiopia's water resources:</strong><br><br>
            <strong>1. Financial & Technical Constraints:</strong><br>
            • <em>High investment costs</em>: Large dams, irrigation schemes require billions of dollars<br>
            • <em>Limited technical capacity</em>: Shortage of engineers, hydrologists, maintenance skills<br>
            • <em>Poor infrastructure</em>: Lack of storage facilities, distribution networks<br><br>
            <strong>2. Geographical & Physical Factors:</strong><br>
            • <em>Seasonal variability</em>: 70% of runoff occurs in 3-4 months, storage needed<br>
            • <em>Spatial mismatch</em>: Water abundance in west, demand in east/central highlands<br>
            • <em>Sedimentation</em>: High erosion rates reduce reservoir capacity<br><br>
            <strong>3. Institutional & Policy Issues:</strong><br>
            • <em>Weak water governance</em>: Multiple agencies, coordination challenges<br>
            • <em>Land tenure issues</em>: Small fragmented plots hinder large irrigation projects<br>
            • <em>Limited farmer participation</em>: Top-down planning, lack of local ownership<br><br>
            <strong>4. Social & Environmental Concerns:</strong><br>
            • <em>Resettlement challenges</em>: Large dams displace communities<br>
            • <em>Environmental impacts</em>: Ecosystem changes, downstream effects (transboundary issues)<br>
            • <em>Equity issues</em>: Benefits not reaching poor smallholders<br><br>
            <strong>5. External Factors:</strong><br>
            • <em>Transboundary conflicts</em>: Nile Basin negotiations, regional politics<br>
            • <em>Climate change</em>: Uncertainty in water availability, increased variability`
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
        renderDiscussionQuestions();
        updateStats();
    }

    // ============ RENDER FUNCTIONS ============

    // Render True/False Questions
    function renderTFQuestions() {
        const container = document.getElementById('tf-questions-container');
        container.innerHTML = '';
        
        tfQuestions2017.forEach(q => {
            const card = document.createElement('div');
            card.className = 'question-card';
            card.id = `tf-${q.id}`;
            
            card.innerHTML = `
                <div class="question-text">${q.id}. ${q.text}</div>
                <div class="tf-buttons">
                    <button class="tf-btn" onclick="checkTFAnswer2017(${q.id}, true)">True</button>
                    <button class="tf-btn" onclick="checkTFAnswer2017(${q.id}, false)">False</button>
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
        
        let columnAHTML = '<h3>Column A (Rivers)</h3>';
        matchingQuestions2017.columnA.forEach(item => {
            columnAHTML += `
                <div class="matching-item" id="match-item-${item.id}">
                    <div class="matching-number">${item.id}</div>
                    <div class="matching-text">${item.text}</div>
                    <select class="form-select matching-dropdown" id="match-select-${item.id}" onchange="checkMatchingAnswer2017(${item.id})">
                        <option value="">Select match</option>
                        ${matchingQuestions2017.columnB.map(opt => 
                            `<option value="${opt.id}">${opt.id}. ${opt.text}</option>`
                        ).join('')}
                    </select>
                </div>
            `;
        });
        
        let columnBHTML = '<h3>Column B (Major Tributaries)</h3>';
        matchingQuestions2017.columnB.forEach(item => {
            columnBHTML += `
                <div class="matching-item">
                    <div class="matching-number">${item.id}</div>
                    <div class="matching-text">${item.text}</div>
                </div>
            `;
        });
        
        container.innerHTML = `
            <div class="matching-instructions">
                <p><strong>Instructions:</strong> Match each major river in Column A with its corresponding major tributaries in Column B.</p>
                <button class="btn btn-primary" onclick="checkAllMatching2017()">
                    <i class="fas fa-check"></i> Check All Answers
                </button>
                <button class="btn btn-secondary" onclick="resetMatching2017()">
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
        
        mcQuestions2017.forEach(q => {
            const card = document.createElement('div');
            card.className = 'question-card';
            card.id = `mc-${q.id}`;
            
            let optionsHTML = '';
            q.options.forEach((opt, index) => {
                const letter = String.fromCharCode(65 + index);
                optionsHTML += `
                    <button class="option-btn" onclick="checkMCAnswer2017(${q.id}, '${letter}')">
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

    // Render Discussion Questions
    function renderDiscussionQuestions() {
        const container = document.getElementById('discussion-container');
        container.innerHTML = '';
        
        discussionQuestions2017.forEach(q => {
            const card = document.createElement('div');
            card.className = 'discussion-card';
            
            // Extract key points from answer for preview
            const previewText = q.answer.split('<strong>').slice(1, 3).map(part => 
                part.split('</strong>')[0]
            ).join(', ');
            
            card.innerHTML = `
                <div class="discussion-question"><strong>Question ${q.id}:</strong> ${q.question}</div>
                <div class="discussion-points">
                    <strong>Key points to include:</strong>
                    <ul>
                        ${previewText.split('•').filter(p => p.trim()).map(point => 
                            `<li>${point.trim()}</li>`
                        ).join('')}
                    </ul>
                </div>
                <button class="reveal-discussion-btn" onclick="revealDiscussionAnswer2017(${q.id})">
                    <i class="fas fa-comment"></i> Show Model Answer
                </button>
                <div class="discussion-solution" id="discussion-answer-${q.id}">
                    ${q.answer}
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    // ============ ANSWER CHECKING FUNCTIONS ============

    // Check True/False Answer
    window.checkTFAnswer2017 = function(id, userAnswer) {
        const question = tfQuestions2017.find(q => q.id === id);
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
    window.checkMatchingAnswer2017 = function(id) {
        const select = document.getElementById(`match-select-${id}`);
        const selectedValue = select.value;
        const item = document.getElementById(`match-item-${id}`);
        
        // Store selection
        matchSelections[id] = selectedValue;
        
        // Reset styling
        item.style.backgroundColor = '';
        item.style.borderColor = '';
        
        if (selectedValue) {
            if (selectedValue === matchingQuestions2017.answers[id]) {
                item.style.backgroundColor = 'rgba(39, 174, 96, 0.1)';
                item.style.borderColor = '#27ae60';
            } else {
                item.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
                item.style.borderColor = '#e74c3c';
            }
        }
    };

    // Check All Matching Answers
    window.checkAllMatching2017 = function() {
        let correctCount = 0;
        const feedback = document.getElementById('match-feedback');
        
        Object.keys(matchingQuestions2017.answers).forEach(id => {
            const select = document.getElementById(`match-select-${id}`);
            const item = document.getElementById(`match-item-${id}`);
            
            if (select.value === matchingQuestions2017.answers[id]) {
                correctCount++;
                item.style.backgroundColor = 'rgba(39, 174, 96, 0.15)';
                item.style.borderColor = '#27ae60';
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
        const percentage = Math.round((correctCount / 5) * 100);
        feedback.innerHTML = `
            <h4>Matching Results</h4>
            <p>You got ${correctCount} out of 5 correct (${percentage}%)</p>
            ${correctCount < 5 ? '<p><button class="btn btn-sm btn-outline-primary" onclick="showMatchingExplanations2017()">Show Explanations</button></p>' : ''}
        `;
    };

    // Show Matching Explanations
    window.showMatchingExplanations2017 = function() {
        const feedback = document.getElementById('match-feedback');
        let explanationsHTML = '<h5>Explanations:</h5>';
        
        Object.keys(matchingQuestions2017.answers).forEach(id => {
            explanationsHTML += `
                <p><strong>${id}. ${matchingQuestions2017.columnA.find(item => item.id == id).text}</strong><br>
                Correct answer: ${matchingQuestions2017.answers[id]} (${matchingQuestions2017.columnB.find(item => item.id === matchingQuestions2017.answers[id]).text})<br>
                ${matchingQuestions2017.explanations[id]}</p>
            `;
        });
        
        feedback.innerHTML += explanationsHTML;
    };

    // Reset Matching
    window.resetMatching2017 = function() {
        Object.keys(matchingQuestions2017.answers).forEach(id => {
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
    window.checkMCAnswer2017 = function(id, userAnswer) {
        const question = mcQuestions2017.find(q => q.id === id);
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

    // Reveal Discussion Answer
    window.revealDiscussionAnswer2017 = function(id) {
        const solution = document.getElementById(`discussion-answer-${id}`);
        const button = solution.previousElementSibling;
        
        if (solution.classList.contains('show')) {
            solution.classList.remove('show');
            button.innerHTML = '<i class="fas fa-comment"></i> Show Model Answer';
        } else {
            solution.classList.add('show');
            button.innerHTML = '<i class="fas fa-comment-slash"></i> Hide Answer';
        }
    };

    // Update Statistics
    function updateStats() {
        document.getElementById('tf-score-2017').textContent = tfScore;
        document.getElementById('mc-score-2017').textContent = mcScore;
        document.getElementById('match-score-2017').textContent = matchScore;
        
        const totalCorrect = tfScore + mcScore + matchScore;
        const maxPossible = tfQuestions2017.length + mcQuestions2017.length + 
                          Object.keys(matchingQuestions2017.answers).length;
        const percentage = maxPossible > 0 ? Math.round((totalCorrect / maxPossible) * 100) : 0;
        document.getElementById('total-score-2017').textContent = `${percentage}%`;
    }

    // Initialize the page
    initializePage();
});