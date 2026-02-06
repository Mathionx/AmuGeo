// 2012 Geography Exam Data and Logic
document.addEventListener('DOMContentLoaded', function() {
    // ============ 2012 DATA ============
    
    // 2012 True/False Questions
    const tfQuestions2012 = [
        {
            id: 1,
            text: "Vital registration is the total process of collecting and publishing socioeconomic & demographic population data.",
            answer: false,
            explanation: "FALSE. Vital registration specifically records vital events: births, deaths, marriages, divorces. Socioeconomic and demographic data collection is broader (census, surveys)."
        },
        {
            id: 2,
            text: "Indian Ocean is the major source of summer rainfall in Ethiopia.",
            answer: false,
            explanation: "FALSE. The Indian Ocean provides moisture for the Belg (spring) rains. Summer (Kiremt) rains come from the Atlantic/Congo basin via the southwest monsoon."
        },
        {
            id: 3,
            text: "When we move from peripheral to central part of Ethiopia, temperature generally decreases.",
            answer: true,
            explanation: "TRUE. Central Ethiopia has higher elevations (Ethiopian Highlands), causing temperature decrease with altitude (lapse rate ~6.5°C per 1000m)."
        },
        {
            id: 4,
            text: "Sloppy terrain is the major problem related to the use of Ethiopian rivers for the Hydro Electric power generation.",
            answer: false,
            explanation: "FALSE. Steep terrain is actually ADVANTAGEOUS for hydropower (creates natural head/fall). Major problems are: sedimentation, seasonal flow variation, environmental concerns, not sloppy terrain."
        },
        {
            id: 5,
            text: "Cushitic has the largest number of speakers and the widest spatial coverage in Ethiopia.",
            answer: true,
            explanation: "TRUE. Cushitic languages (Oromo, Somali, Afar, Sidama) have ~34 million speakers and cover largest geographical area in Ethiopia."
        }
    ];

    // 2012 Matching Questions
    const matchingQuestions2012 = {
        columnA: [
            { id: 6, text: "Soil found in Highland regions" },
            { id: 7, text: "Soil found in Rift valley escarpment" },
            { id: 8, text: "Desert soil with low organic content" },
            { id: 9, text: "Soil associated with river and lake regions" },
            { id: 10, text: "Clay rich soil" }
        ],
        columnB: [
            { id: 'A', text: "Fluvisols" },
            { id: 'B', text: "Vertisols" },
            { id: 'C', text: "Xerosols" },
            { id: 'D', text: "Lithosols" },
            { id: 'E', text: "Nitosols" },
            { id: 'F', text: "Alisols" }
        ],
        answers: {
            6: 'E', // Highland regions → Nitosols
            7: 'D', // Rift valley escarpment → Lithosols
            8: 'C', // Desert soil → Xerosols
            9: 'A', // River/lake regions → Fluvisols
            10: 'B'  // Clay rich soil → Vertisols
        },
        explanations: {
            6: "Nitosols: Deep, well-drained, red clay soils found in Ethiopian highlands, suitable for agriculture.",
            7: "Lithosols: Shallow, rocky soils on steep slopes (escarpments), limited agricultural value.",
            8: "Xerosols: Desert soils with very low organic matter, found in arid regions like Afar.",
            9: "Fluvisols: Young alluvial soils deposited by rivers, fertile but may flood.",
            10: "Vertisols: Clay-rich 'black cotton soils', swell when wet, crack when dry, challenging for agriculture."
        }
    };

    // 2012 Multiple Choice Questions
    const mcQuestions2012 = [
        {
            id: 11,
            text: "Shape of a given country is said to be not compact when",
            options: [
                "A. Area and Area Prime ratio (A/A') is smaller",
                "B. Area-Boundary ratio is close to one",
                "C. Boundary-circumstance ratio is close to one",
                "D. Area-Circumstance ratio is high"
            ],
            answer: "A",
            explanation: "A is correct. Compactness measures how circular a shape is. Low A/A' ratio indicates elongation or fragmentation (not compact). Compact shapes have ratio close to 1."
        },
        {
            id: 12,
            text: "It is Autumn and Spring rainfall region?",
            options: [
                "A. Arsi",
                "B. Gojjam",
                "C. Wellega",
                "D. Wollo"
            ],
            answer: "D",
            explanation: "D is correct. Wollo (northeastern Ethiopia) receives Belg (spring) rains and some autumn rains. Most other regions get either Kiremt (summer) or Belg rains."
        },
        {
            id: 13,
            text: "In Ethiopia south easterly wind is:",
            options: [
                "A. Originate from Atlantic Ocean",
                "B. Continental wind",
                "C. Responsible for autumn and spring rainfall",
                "D. Bearings summer rainfall"
            ],
            answer: "C",
            explanation: "C is correct. Southeasterly winds (from Indian Ocean) bring Belg (spring) and some autumn rains to eastern/southeastern Ethiopia."
        },
        {
            id: 14,
            text: "It is the day when the point of verticality of sun's rays crosses the equator northwards?",
            options: [
                "A. Autumn equinox",
                "B. Summer solstice",
                "C. Spring equinox",
                "D. Winter solstice"
            ],
            answer: "C",
            explanation: "C is correct. Spring (Vernal) Equinox (~March 21): Sun crosses equator moving north. Autumn equinox is southward crossing."
        },
        {
            id: 15,
            text: "Of the following which one is not true about Weyna Dega ecological zone?",
            options: [
                "A. It has moderate temperature and rainfall",
                "B. It is zone of two growing seasons",
                "C. It includes most of the agricultural land",
                "D. Transitional zone b/n Dega and wirch"
            ],
            answer: "D",
            explanation: "D is FALSE. Weyna Dega is transitional between Dega (cool) and Kolla (hot), NOT between Dega and Wirch (which doesn't exist). Wirch might refer to Wurch (cold highlands)."
        },
        // Questions 16-26 are missing from exam paper
        {
            id: 27,
            text: "Which one is not among soil forming factors?",
            options: [
                "A. Time",
                "B. Topography",
                "C. Water",
                "D. Parent materials"
            ],
            answer: "C",
            explanation: "C is correct. Soil forming factors (Jenny's CLORPT): Climate, Organisms, Relief (topography), Parent material, Time. Water is PART of climate, not separate factor."
        },
        {
            id: 28,
            text: "A fertility measure which considers total number of live births per women of reproductive age is?",
            options: [
                "A. Crude Birth Rate",
                "B. General Fertility Rate",
                "C. Total Fertility Rate",
                "D. Infant Mortality Rate"
            ],
            answer: "C",
            explanation: "C is correct. Total Fertility Rate (TFR): average number of children a woman would have in her lifetime. CBR is per 1000 population, GFR is per 1000 women 15-49."
        },
        {
            id: 29,
            text: "Ethiopia has _____ types of population pyramid?",
            options: [
                "A. Uniform",
                "B. Regressive",
                "C. Progressive",
                "D. Stationary"
            ],
            answer: "C",
            explanation: "C is correct. Ethiopia has progressive/expansive pyramid (wide base, narrow top) indicating high birth rates, high death rates, young population."
        },
        {
            id: 30,
            text: "Identify the odd one regarding language family?",
            options: [
                "A. Kembatigna",
                "B. Gamogna",
                "C. Hadiyigna",
                "D. Agawigna"
            ],
            answer: "D",
            explanation: "D is correct. Agawigna is Cushitic language. Kembatigna, Gamogna, Hadiyigna are Omotic languages. So Agawigna is the odd one (different language family)."
        },
        {
            id: 31,
            text: "Which regions of Ethiopia possess the highest and lowest mortality rate respectively?",
            options: [
                "A. Gambela & Addis Ababa",
                "B. SNNP & Addis Ababa",
                "C. Oromia & Amhara",
                "D. Benishangul & Addis Ababa"
            ],
            answer: "A",
            explanation: "A is correct. Gambela has highest mortality (poor healthcare access, malaria). Addis Ababa has lowest (best healthcare facilities, urban advantages)."
        },
        {
            id: 32,
            text: "Which one of the following is not the effect of migration?",
            options: [
                "A. Migration could increase the rate of urbanization.",
                "B. Migration can create and strengthening of a sense of nationhood.",
                "C. Migration can make rigid society to new ideas.",
                "D. Migration could be used as means of achieving economic efficiency."
            ],
            answer: "C",
            explanation: "C is FALSE. Migration typically makes societies MORE flexible/open to new ideas (cultural exchange), not more rigid. A, B, D are true effects."
        },
        {
            id: 33,
            text: "It is a measure of population density aim to relate total population to total Arable land of a country?",
            options: [
                "A. Crude density",
                "B. Agricultural density",
                "C. Nutritional density",
                "D. B & C"
            ],
            answer: "D",
            explanation: "D is correct. Both Agricultural density (pop/arable land) and Nutritional density (calorie requirements/arable land) relate population to arable land."
        },
        {
            id: 34,
            text: "Which of the following economic sector of Ethiopia contribute the largest share to the GDP?",
            options: [
                "A. Industry",
                "B. Forestry",
                "C. Mining",
                "D. Agriculture"
            ],
            answer: "D",
            explanation: "D is correct. Agriculture contributes ~34% to Ethiopia's GDP, largest sector. Industry ~28%, Services ~38% (but agriculture is single largest sector)."
        },
        {
            id: 35,
            text: "Ethiopia shares the shortest boundary line with?",
            options: [
                "A. Kenya",
                "B. Djibouti",
                "C. Sudan",
                "D. South Sudan"
            ],
            answer: "B",
            explanation: "B is correct. Ethiopia-Djibouti border: ~349 km (shortest). Sudan: ~723 km, South Sudan: ~883 km, Kenya: ~861 km. Somalia border is longest (~1600 km)."
        },
        {
            id: 36,
            text: "Which one of the following is the youngest Ethiopian Rock?",
            options: [
                "A. Trappean Lava",
                "B. Adgrat sandstone",
                "C. Basement complex",
                "D. Hintalo limestone"
            ],
            answer: "A",
            explanation: "A is correct. Trappean Lava (Tertiary-Quaternary, 30-0 million years) is youngest. Basement complex (Precambrian, oldest), Adgrat sandstone (Mesozoic), Hintalo limestone (Mesozoic)."
        },
        {
            id: 37,
            text: "It is not characteristics of Ethiopian Agriculture?",
            options: [
                "A. Resistance to disasters",
                "B. Dependence on rainfall",
                "C. Low use of agricultural input",
                "D. Subsistence orientation"
            ],
            answer: "A",
            explanation: "A is FALSE. Ethiopian agriculture is NOT resistant to disasters (drought, flood, pests). It's vulnerable. B, C, D are true characteristics."
        },
        {
            id: 38,
            text: "It is serving as water divide among Awash, Abay and Gibe Rivers?",
            options: [
                "A. Arsi Highlands",
                "B. Jemjem Plateau",
                "C. Southwestern high lands",
                "D. Shewan Plateau"
            ],
            answer: "D",
            explanation: "D is correct. Shewan Plateau (central highlands) serves as watershed dividing Awash (east), Abay/Nile (north), Gibe/Omo (southwest)."
        },
        {
            id: 39,
            text: "In spite of its length __ river fails to reach Ocean or sea",
            options: [
                "A. Tekeze",
                "B. Wabeshebele",
                "C. Genale",
                "D. Baro"
            ],
            answer: "B",
            explanation: "B is correct. Wabi Shebelle (longest in Ethiopia, ~1300 km) disappears in Somalia desert before reaching Indian Ocean. Others reach sea: Tekeze→Nile→Mediterranean, Genale→Juba→Indian Ocean, Baro→Nile."
        },
        {
            id: 40,
            text: "Which one of the following is not part of Secondary city clusters?",
            options: [
                "A. Nekemte Urban Cluster",
                "B. South Rift Valley Urban Cluster",
                "C. Dessie-Kombolcha Urban Cluster",
                "D. Jimma Urban Cluster"
            ],
            answer: "B",
            explanation: "B is correct. South Rift Valley is NOT a recognized secondary city cluster. Others are: Nekemte (west), Dessie-Kombolcha (north), Jimma (southwest)."
        }
    ];

    // 2012 Fill in the Blank Questions
    const fillQuestions2012 = [
        {
            id: 41,
            question: "_______ is a place that is inhabited by people more or less on permanent bases.",
            answer: "Settlement",
            explanation: "Answer: <strong>Settlement</strong>. A settlement is any place where people live permanently or semi-permanently, ranging from hamlets to cities."
        },
        {
            id: 42,
            question: "_______ is a topographic region from which a river and its tributary collect both the surface and the subsurface flow.",
            answer: "Drainage basin",
            explanation: "Answer: <strong>Drainage basin</strong> (or watershed/catchment). The area where all precipitation flows to a single river system through surface runoff and groundwater."
        },
        {
            id: 43,
            question: "_______ national park is predominantly established to protect bird.",
            answer: "Abijatta-Shalla",
            explanation: "Answer: <strong>Abijatta-Shalla</strong> National Park. Located in Oromia, known for its lakes that attract numerous bird species, especially flamingos."
        },
        {
            id: 44,
            question: "_______ is the average rate at which temperature changes per unit altitudinal change.",
            answer: "Lapse rate",
            explanation: "Answer: <strong>Lapse rate</strong>. Typically 6.5°C per 1000m in troposphere. Environmental lapse rate varies, normal lapse rate is standard decrease with altitude."
        }
    ];

    // 2012 Short Answer Questions
    const shortAnswerQuestions2012 = [
        {
            id: 45,
            question: "List down four characteristics of Census. (2pt)",
            answer: "1. <strong>Universality</strong>: Includes entire population within defined territory<br>2. <strong>Simultaneity</strong>: Data collected for specific reference period/time<br>3. <strong>Individual enumeration</strong>: Each person/household counted separately<br>4. <strong>Periodicity</strong>: Conducted at regular intervals (usually every 10 years)<br>Additional: 5. <strong>Defined territory</strong>: Clear geographical boundaries 6. <strong>Confidentiality</strong>: Individual data kept private"
        },
        {
            id: 46,
            question: "List down at least three climatic conditions Ethiopia experiences as the result of its latitudinal location. (2pt)",
            answer: "1. <strong>Tropical location</strong>: Between 3°N-15°N gives generally warm temperatures year-round<br>2. <strong>Seasonal rainfall patterns</strong>: ITCZ movement creates distinct dry/wet seasons<br>3. <strong>High solar radiation</strong>: Near equator means high insolation, minimal seasonal temperature variation<br>4. <strong>Pressure belt influence</strong>: Located between subtropical high and equatorial low pressure belts<br>5. <strong>Trade wind effects</strong>: Influenced by NE and SE trade winds"
        },
        {
            id: 47,
            question: "Discuss the difference between climate change mitigation and adaptation strategies. (2pt)",
            answer: "<strong>Mitigation</strong>: Reducing/ preventing GHG emissions to limit climate change<br>- Examples: Renewable energy, afforestation, energy efficiency<br>- Addresses causes of climate change<br><br><strong>Adaptation</strong>: Adjusting to actual/expected climate impacts<br>- Examples: Drought-resistant crops, early warning systems, water conservation<br>- Addresses effects of climate change<br><br>Mitigation = preventing problem, Adaptation = living with problem"
        }
    ];

    // ============ STATE VARIABLES ============
    let tfScore = 0;
    let mcScore = 0;
    let matchScore = 0;
    let fillScore = 0;
    let totalAnswered = 0;
    const answeredTF = new Set();
    const answeredMC = new Set();
    const answeredMatch = new Set();
    const answeredFill = new Set();
    let matchSelections = {};

    // ============ INITIALIZATION ============
    function initializePage() {
        renderTFQuestions();
        renderMatching();
        renderMCQuestions();
        renderFillQuestions();
        renderShortAnswers();
        updateStats();
    }

    // ============ RENDER FUNCTIONS ============

    // Render True/False Questions
    function renderTFQuestions() {
        const container = document.getElementById('tf-questions-container');
        container.innerHTML = '';
        
        tfQuestions2012.forEach(q => {
            const card = document.createElement('div');
            card.className = 'question-card';
            card.id = `tf-${q.id}`;
            
            card.innerHTML = `
                <div class="question-text">${q.id}. ${q.text}</div>
                <div class="tf-buttons">
                    <button class="tf-btn" onclick="checkTFAnswer2012(${q.id}, true)">True</button>
                    <button class="tf-btn" onclick="checkTFAnswer2012(${q.id}, false)">False</button>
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
        matchingQuestions2012.columnA.forEach(item => {
            columnAHTML += `
                <div class="matching-item" id="match-item-${item.id}">
                    <div class="matching-number">${item.id}</div>
                    <div class="matching-text">${item.text}</div>
                    <select class="form-select matching-dropdown" id="match-select-${item.id}" onchange="checkMatchingAnswer2012(${item.id})">
                        <option value="">Select match</option>
                        ${matchingQuestions2012.columnB.map(opt => 
                            `<option value="${opt.id}">${opt.id}. ${opt.text}</option>`
                        ).join('')}
                    </select>
                </div>
            `;
        });
        
        let columnBHTML = '<h3>Column B</h3>';
        matchingQuestions2012.columnB.forEach(item => {
            columnBHTML += `
                <div class="matching-item">
                    <div class="matching-number">${item.id}</div>
                    <div class="matching-text">${item.text}</div>
                </div>
            `;
        });
        
        container.innerHTML = `
            <div class="matching-instructions">
                <p><strong>Instructions:</strong> Match each soil description in Column A with the correct soil type from Column B.</p>
                <button class="btn btn-primary" onclick="checkAllMatching2012()">
                    <i class="fas fa-check"></i> Check All Answers
                </button>
                <button class="btn btn-secondary" onclick="resetMatching2012()">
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
        
        mcQuestions2012.forEach(q => {
            const card = document.createElement('div');
            card.className = 'question-card';
            card.id = `mc-${q.id}`;
            
            let optionsHTML = '';
            q.options.forEach((opt, index) => {
                const letter = String.fromCharCode(65 + index);
                optionsHTML += `
                    <button class="option-btn" onclick="checkMCAnswer2012(${q.id}, '${letter}')">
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

    // Render Fill in the Blank Questions
    function renderFillQuestions() {
        const container = document.getElementById('fill-questions-container');
        container.innerHTML = '';
        
        fillQuestions2012.forEach(q => {
            const card = document.createElement('div');
            card.className = 'fill-blank-card';
            card.id = `fill-${q.id}`;
            
            card.innerHTML = `
                <div class="fill-question">${q.id}. ${q.question}</div>
                <input type="text" class="fill-input" id="fill-input-${q.id}" placeholder="Type your answer here...">
                <button class="check-fill-btn" onclick="checkFillAnswer2012(${q.id})">
                    <i class="fas fa-check"></i> Check Answer
                </button>
                <div class="fill-feedback" id="fill-feedback-${q.id}">
                    <div class="explanation-title"><i class="fas fa-lightbulb"></i> Answer & Explanation</div>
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
        
        shortAnswerQuestions2012.forEach(q => {
            const card = document.createElement('div');
            card.className = 'short-answer-card';
            
            card.innerHTML = `
                <div class="short-question">${q.id}. ${q.question}</div>
                <button class="reveal-btn" onclick="revealShortAnswer2012(${q.id})">
                    <i class="fas fa-eye"></i> Show Model Answer
                </button>
                <div class="short-solution" id="short-answer-${q.id}">
                    ${q.answer}
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    // ============ ANSWER CHECKING FUNCTIONS ============

    // Check True/False Answer
    window.checkTFAnswer2012 = function(id, userAnswer) {
        const question = tfQuestions2012.find(q => q.id === id);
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
    window.checkMatchingAnswer2012 = function(id) {
        const select = document.getElementById(`match-select-${id}`);
        const selectedValue = select.value;
        const item = document.getElementById(`match-item-${id}`);
        
        // Store selection
        matchSelections[id] = selectedValue;
        
        // Reset styling
        item.style.backgroundColor = '';
        item.style.borderColor = '';
        
        if (selectedValue) {
            if (selectedValue === matchingQuestions2012.answers[id]) {
                item.style.backgroundColor = 'rgba(46, 204, 113, 0.1)';
                item.style.borderColor = '#2ecc71';
            } else {
                item.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
                item.style.borderColor = '#e74c3c';
            }
        }
    };

    // Check All Matching Answers
    window.checkAllMatching2012 = function() {
        let correctCount = 0;
        const feedback = document.getElementById('match-feedback');
        
        Object.keys(matchingQuestions2012.answers).forEach(id => {
            const select = document.getElementById(`match-select-${id}`);
            const item = document.getElementById(`match-item-${id}`);
            
            if (select.value === matchingQuestions2012.answers[id]) {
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
        const percentage = Math.round((correctCount / 5) * 100);
        feedback.innerHTML = `
            <h4>Matching Results</h4>
            <p>You got ${correctCount} out of 5 correct (${percentage}%)</p>
            ${correctCount < 5 ? '<p><button class="btn btn-sm btn-outline-primary" onclick="showMatchingExplanations2012()">Show Explanations</button></p>' : ''}
        `;
    };

    // Show Matching Explanations
    window.showMatchingExplanations2012 = function() {
        const feedback = document.getElementById('match-feedback');
        let explanationsHTML = '<h5>Explanations:</h5>';
        
        Object.keys(matchingQuestions2012.answers).forEach(id => {
            explanationsHTML += `
                <p><strong>${id}. ${matchingQuestions2012.columnA.find(item => item.id == id).text}</strong><br>
                Correct answer: ${matchingQuestions2012.answers[id]} (${matchingQuestions2012.columnB.find(item => item.id === matchingQuestions2012.answers[id]).text})<br>
                ${matchingQuestions2012.explanations[id]}</p>
            `;
        });
        
        feedback.innerHTML += explanationsHTML;
    };

    // Reset Matching
    window.resetMatching2012 = function() {
        Object.keys(matchingQuestions2012.answers).forEach(id => {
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
    window.checkMCAnswer2012 = function(id, userAnswer) {
        const question = mcQuestions2012.find(q => q.id === id);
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

    // Check Fill in the Blank Answer
    window.checkFillAnswer2012 = function(id) {
        const question = fillQuestions2012.find(q => q.id === id);
        const input = document.getElementById(`fill-input-${id}`);
        const feedback = document.getElementById(`fill-feedback-${id}`);
        const userAnswer = input.value.trim().toLowerCase();
        const correctAnswer = question.answer.toLowerCase();
        
        // Check if answer is correct (allow some flexibility)
        const isCorrect = userAnswer === correctAnswer || 
                         userAnswer.includes(correctAnswer) || 
                         correctAnswer.includes(userAnswer);
        
        // Update score if first time
        if (!answeredFill.has(id)) {
            totalAnswered++;
            if (isCorrect) fillScore++;
            answeredFill.add(id);
            updateStats();
        }
        
        // Show feedback
        feedback.classList.add('show');
        input.disabled = true;
        
        // Highlight input based on correctness
        if (isCorrect) {
            input.style.borderColor = '#2ecc71';
            input.style.backgroundColor = 'rgba(46, 204, 113, 0.1)';
        } else {
            input.style.borderColor = '#e74c3c';
            input.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
        }
    };

    // Reveal Short Answer
    window.revealShortAnswer2012 = function(id) {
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

    // Update Statistics
    function updateStats() {
        document.getElementById('tf-score-2012').textContent = tfScore;
        document.getElementById('mc-score-2012').textContent = mcScore;
        document.getElementById('match-score-2012').textContent = matchScore;
        
        const totalCorrect = tfScore + mcScore + matchScore + fillScore;
        const maxPossible = tfQuestions2012.length + mcQuestions2012.length + 
                          Object.keys(matchingQuestions2012.answers).length + 
                          fillQuestions2012.length;
        const percentage = maxPossible > 0 ? Math.round((totalCorrect / maxPossible) * 100) : 0;
        document.getElementById('total-score-2012').textContent = `${percentage}%`;
    }

    // Initialize the page
    initializePage();
});