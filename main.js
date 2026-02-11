document.addEventListener('DOMContentLoaded', () => {
    const questionSection = document.getElementById('question-section');
    const readingSection = document.getElementById('reading-section');
    const askBtn = document.getElementById('ask-btn');
    const userQuestionInput = document.getElementById('user-question-input');

    const cardContainer = document.querySelector('.card-container');
    const modal = document.getElementById('interpretation-modal');
    const closeModal = document.querySelector('.close-button');
    const oneCardBtn = document.getElementById('one-card-btn');
    const threeCardBtn = document.getElementById('three-card-btn');
    const resetBtn = document.getElementById('reset-btn');
    const shareBtn = document.getElementById('share-btn');

    let currentLayout = 3;
    let cardsFlipped = 0;
    let currentCardData = {};
    let userQuestion = '';

    const tarotDeck = [
        { name: '광대', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/RWS_Tarot_00_Fool.jpg/398px-RWS_Tarot_00_Fool.jpg', interpretation: '새로운 시작, 미지의 가능성, 그리고 순수한 열정을 상징합니다. 익숙한 길을 벗어나 새로운 모험을 시작할 때 나타나는 카드입니다. 이 카드는 당신에게 결과에 대한 두려움 없이, 마음이 이끄는 대로 첫발을 내딛으라고 조언합니다. 당신의 질문에 대해 이 카드가 나왔다면, 계획에 없던 여정이나 새로운 기회가 곧 찾아올 수 있음을 암시합니다.' },
        { name: '마법사', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/RWS_Tarot_01_Magician.jpg/398px-RWS_Tarot_01_Magician.jpg', interpretation: '당신이 가진 모든 도구와 재능을 활용하여 원하는 것을 현실로 만들 수 있는 힘을 상징합니다. 창의력, 의지력, 그리고 강력한 집중력이 최고조에 달했음을 의미합니다. 이 카드는 당신에게 \'당신은 이미 모든 것을 가지고 있다\'고 말하며, 당신의 아이디어를 실제 행동으로 옮길 때임을 알려줍니다. 당신의 질문과 관련하여, 지금이 바로 당신의 능력을 세상에 보여줄 때입니다.' },
        { name: '여사제', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/RWS_Tarot_02_High_Priestess.jpg/398px-RWS_Tarot_02_High_Priestess.jpg', interpretation: '드러나지 않은 진실, 깊은 직관, 그리고 잠재의식의 세계를 상징합니다. 지금은 논리나 이성보다 당신의 내면의 목소리에 귀 기울여야 할 때임을 암시합니다. 이 카드는 표면 아래 숨겨진 비밀이나 중요한 통찰력이 있음을 알려주며, 명상이나 조용한 성찰을 통해 그 답을 찾을 수 있다고 조언합니다. 당신의 질문에 대한 답은 이미 당신 안에 있을 수 있습니다.' },
        { name: '여제', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/RWS_Tarot_03_Empress.jpg/398px-RWS_Tarot_03_Empress.jpg', interpretation: '풍요, 창조성, 그리고 관능적인 즐거움을 상징합니다. 자연의 아름다움, 예술적 영감, 그리고 편안함과 안정을 누리는 시기임을 나타냅니다. 이 카드는 당신의 삶에 풍요와 결실이 찾아오고 있음을 의미하며, 당신 자신과 주변 사람들을 돌보고 사랑을 나누라고 격려합니다. 당신의 질문과 관련하여, 창의적인 프로젝트나 관계에서 풍성한 결과를 기대할 수 있습니다.' },
        { name: '황제', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/RWS_Tarot_04_Emperor.jpg/398px-RWS_Tarot_04_Emperor.jpg', interpretation: '권위, 구조, 그리고 통제력을 상징합니다. 혼란스러운 상황에 질서를 부여하고, 안정적인 기반을 다져야 할 때 나타나는 카드입니다. 이 카드는 당신에게 리더십을 발휘하고, 장기적인 계획을 세워 꾸준히 실행해 나가라고 조언합니다. 당신의 질문과 관련하여, 목표를 달성하기 위해 더 체계적이고 전략적인 접근이 필요함을 암시합니다.' },
        { name: '교황', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/RWS_Tarot_05_Hierophant.jpg/398px-RWS_Tarot_05_Hierophant.jpg', interpretation: '전통, 교육, 그리고 사회적 규범과의 연결을 상징합니다. 기존의 지혜를 배우고, 신뢰할 수 있는 멘토나 조직으로부터 지침을 구해야 할 시기임을 나타냅니다. 이 카드는 때로는 정해진 길을 따르는 것이 더 큰 지혜로 이어질 수 있음을 알려줍니다. 당신의 질문과 관련하여, 영적인 가르침이나 전통적인 가치관 속에서 해답을 찾을 수 있습니다.' },
        { name: '연인', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/RWS_Tarot_06_Lovers.jpg/398px-RWS_Tarot_06_Lovers.jpg', interpretation: '깊은 사랑, 조화로운 관계, 그리고 중요한 선택의 순간을 상징합니다. 마음이 이끄는 중요한 결정, 특히 관계나 가치관에 대한 선택의 기로에 서 있음을 나타냅니다. 이 카드는 당신의 마음과 신념이 일치하는 길을 선택하라고 조언합니다. 당신의 질문이 관계에 대한 것이라면, 깊은 유대감과 조화를 의미하며, 다른 질문이라면 당신의 핵심 가치에 부합하는 선택을 해야 함을 의미합니다.' },
        { name: '전차', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/RWS_Tarot_07_Chariot.jpg/398px-RWS_Tarot_07_Chariot.jpg', interpretation: '강력한 의지력, 결단력, 그리고 승리를 향한 질주를 상징합니다. 상반되는 힘을 성공적으로 통제하며 목표를 향해 나아가고 있음을 보여줍니다. 이 카드는 당신에게 자신감을 가지고, 장애물을 극복하며 앞으로 나아가라고 강력하게 격려합니다. 당신의 질문과 관련하여, 지금의 추진력을 유지한다면 반드시 성공적인 결과를 얻을 수 있음을 암시합니다.' },
        { name: '힘', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/RWS_Tarot_08_Strength.jpg/398px-RWS_Tarot_08_Strength.jpg', interpretation: '외적인 힘이 아닌 내면의 용기, 인내, 그리고 부드러운 통제력을 상징합니다. 사나운 사자를 부드럽게 다루는 여인의 모습처럼, 이 카드는 진정한 힘이 연민과 자기 통제에서 나옴을 보여줍니다. 당신의 질문과 관련하여, 분노나 충동을 다스리고, 인내심과 이해심으로 상황을 대하라고 조언합니다. 당신은 생각보다 훨씬 강합니다.' },
        { name: '은둔자', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/RWS_Tarot_09_Hermit.jpg/398px-RWS_Tarot_09_Hermit.jpg', interpretation: '깊은 자기 성찰과 내면의 지혜를 찾기 위한 여정을 상징합니다. 세상의 소음에서 벗어나 혼자만의 시간을 가지며 자신의 내면을 탐구해야 할 시기임을 나타냅니다. 이 카드는 당신의 질문에 대한 답이 외부가 아닌 당신의 내면에 있음을 알려주며, 스스로에게 집중할 시간을 가지라고 조언합니다.' },
        { name: '운명의 수레바퀴', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg/398px-RWS_Tarot_10_Wheel_of_Fortune.jpg', interpretation: '인생의 예기치 않은 변화, 운명의 전환점, 그리고 카르마의 법칙을 상징합니다. 당신의 통제를 벗어난 거대한 흐름이 시작되었음을 의미하며, 삶의 오르막과 내리막은 자연스러운 순환의 일부임을 상기시킵니다. 이 카드는 당신의 질문과 관련하여, 곧 중요한 변화가 닥칠 것이며, 이는 당신의 운명을 새로운 방향으로 이끌 것임을 암시합니다. 긍정적인 태도를 유지하세요.' },
        { name: '정의', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/RWS_Tarot_11_Justice.jpg/398px-RWS_Tarot_11_Justice.jpg', interpretation: '공정함, 진실, 그리고 원인과 결과의 법칙을 상징합니다. 당신의 과거 행동에 대한 결과가 명확하게 드러나고, 모든 것이 올바르게 평가받는 시기임을 나타냅니다. 이 카드는 당신에게 정직하고 윤리적인 결정을 내리라고 요구하며, 진실을 마주할 용기가 필요함을 알려줍니다. 당신의 질문과 관련하여, 장기적인 관점에서 가장 공정하고 균형 잡힌 선택을 해야 합니다.' },
        { name: '매달린 남자', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/RWS_Tarot_12_Hanged_Man.jpg/398px-RWS_Tarot_12_Hanged_Man.jpg', interpretation: '새로운 관점을 얻기 위한 자발적인 희생이나 기다림을 상징합니다. 지금은 적극적으로 행동하기보다, 상황을 다른 각도에서 바라보고, 잠시 멈춰야 할 때임을 나타냅니다. 이 카드는 당신이 겪는 정체 상태가 사실은 중요한 깨달음을 얻기 위한 과정임을 알려줍니다. 당신의 질문에 대해, 섣부른 행동을 멈추고 현실을 있는 그대로 받아들이며 새로운 통찰을 기다리세요.' },
        { name: '죽음', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/RWS_Tarot_13_Death.jpg/398px-RWS_Tarot_13_Death.jpg', interpretation: '물리적인 죽음이 아닌, 중요한 끝과 새로운 시작을 상징합니다. 더 이상 당신에게 도움이 되지 않는 낡은 것들이 끝나고, 새로운 변화를 위한 공간이 만들어지고 있음을 의미합니다. 이 카드는 고통스러울지라도 필연적인 변화를 받아들이고, 과거를 놓아주어야 더 나은 미래로 나아갈 수 있다고 말합니다. 당신의 질문과 관련하여, 근본적인 변화가 임박했음을 암시합니다.' },
        { name: '절제', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/RWS_Tarot_14_Temperance.jpg/398px-RWS_Tarot_14_Temperance.jpg', interpretation: '균형, 조화, 그리고 인내를 통해 최적의 해결책을 찾는 과정을 상징합니다. 서로 다른 요소들을 지혜롭게 융합하여 새로운 것을 창조해내는 연금술과도 같습니다. 이 카드는 당신에게 극단적인 행동을 피하고, 차분하고 꾸준하게 중용의 길을 걸으라고 조언합니다. 당신의 질문과 관련하여, 인내심을 가지고 여러 요소를 조화롭게 고려할 때 최상의 결과를 얻을 수 있습니다.' },
        { name: '악마', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/RWS_Tarot_15_Devil.jpg/398px-RWS_Tarot_15_Devil.jpg', interpretation: '물질적인 것에 대한 집착, 중독, 그리고 스스로 만든 제약을 상징합니다. 당신이 어떤 관계, 생각, 또는 습관에 묶여 자유를 잃어버렸다고 느끼는 상태를 나타냅니다. 이 카드는 당신이 묶여있는 사슬은 사실 스스로 끊어낼 수 있는 것임을 폭로하며, 자신의 그림자(어두운 면)를 정면으로 마주하라고 요구합니다. 당신의 질문과 관련하여, 무엇이 당신을 구속하고 있는지 정직하게 살펴보아야 합니다.' },
        { name: '탑', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/RWS_Tarot_16_Tower.jpg/398px-RWS_Tarot_16_Tower.jpg', interpretation: '예상치 못한 충격적인 사건을 통해 기존의 구조나 믿음이 완전히 무너지는 것을 상징합니다. 거짓된 기반 위에 세워진 모든 것들이 파괴되는 갑작스러운 변화를 의미합니다. 비록 고통스럽고 혼란스럽겠지만, 이 파괴는 진실을 드러내고 새로운 시작을 위한 기반을 마련하는 과정입니다. 당신의 질문과 관련하여, 당신이 당연하게 여겼던 것들에 대한 근본적인 변화가 일어날 것임을 암시합니다.' },
        { name: '별', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/RWS_Tarot_17_Star.jpg/398px-RWS_Tarot_17_Star.jpg', interpretation: '희망, 영감, 그리고 치유의 빛을 상징합니다. 어려운 시기가 지난 후 찾아오는 평온함과 긍정적인 전망을 나타냅니다. 이 카드는 당신의 미래에 대한 믿음을 회복하고, 우주가 당신을 보살피고 있음을 신뢰하라고 격려합니다. 당신의 질문과 관련하여, 지금은 꿈을 꾸고, 긍정적인 마음으로 미래를 계획하기에 아주 좋은 시기입니다.' },
        { name: '달', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/RWS_Tarot_18_Moon.jpg/398px-RWS_Tarot_18_Moon.jpg', interpretation: '불안, 환상, 그리고 잠재의식 깊은 곳에 숨겨진 두려움을 상징합니다. 현실이 명확하게 보이지 않고, 상상과 현실 사이에서 길을 잃기 쉬운 상태를 나타냅니다. 이 카드는 당신의 직관에 귀를 기울여 보이지 않는 진실을 탐색하라고 조언하지만, 동시에 감정적인 혼란과 오해를 경계하라고 경고합니다. 당신의 질문과 관련하여, 모든 것이 보이는 그대로가 아닐 수 있습니다.' },
        { name: '태양', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/RWS_Tarot_19_Sun.jpg/398px-RWS_Tarot_19_Sun.jpg', interpretation: '성공, 기쁨, 그리고 순수한 긍정의 에너지를 상징합니다. 모든 의심과 혼란이 사라지고, 진실이 밝게 빛나는 순간을 나타냅니다. 이 카드는 당신의 삶에 엄청난 활력과 자신감이 넘치는 시기가 왔음을 알리며, 당신의 성공을 마음껏 즐기라고 격려합니다. 당신의 질문과 관련하여, 결과는 매우 긍정적일 것이며, 큰 성공과 행복을 경험하게 될 것입니다.' },
        { name: '심판', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/RWS_Tarot_20_Judgement.jpg/398px-RWS_Tarot_20_Judgement.jpg', interpretation: '과거의 자신을 평가하고, 더 높은 차원으로 부활하는 \'각성\'의 순간을 상징합니다. 중요한 내면의 부름을 듣고, 과거의 실수들을 용서하며 새로운 삶의 장으로 나아갈 준비가 되었음을 나타냅니다. 이 카드는 당신의 질문과 관련하여, 중요한 결정을 내려야 할 시기이며, 이 결정이 당신의 인생에 큰 전환점이 될 것임을 암시합니다.' },
        { name: '세계', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/RWS_Tarot_21_World.jpg/398px-RWS_Tarot_21_World.jpg', interpretation: '하나의 거대한 여정의 성공적인 완성과 통합을 상징합니다. 당신이 노력해온 모든 것들이 결실을 맺고, 완전한 성취감을 느끼는 순간을 나타냅니다. 이 카드는 당신이 한 사이클을 성공적으로 마쳤으며, 이제 그 성과를 축하하고 다음 단계로 나아갈 준비가 되었음을 알려줍니다. 당신의 질문과 관련하여, 프로젝트의 성공적인 마무리, 목표 달성, 혹은 완전한 조화와 만족감을 의미합니다.' }
    ];

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function generatePersonalizedInterpretation(question, card) {
        return `"${question}" 질문에 대하여...\n\n**${card.name}** 카드가 당신 앞에 나타났습니다.\n\n${card.interpretation}`;
    }

    function createCard(cardData, label = '') {
        const cardWrapper = document.createElement('div');
        cardWrapper.className = 'card-wrapper';

        const cardLabel = document.createElement('div');
        cardLabel.className = 'card-label';
        cardLabel.textContent = label;

        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.cardName = cardData.name; // Store name for re-fetching data

        card.innerHTML = `
            <div class="card-back"></div>
            <div class="card-front">
                <img src="${cardData.img}" alt="${cardData.name}">
                <p class="card-name">${cardData.name}</p>
            </div>
        `;

        card.addEventListener('click', () => onCardClick(card));
        cardWrapper.appendChild(cardLabel);
        cardWrapper.appendChild(card);
        return cardWrapper;
    }

    function onCardClick(cardElement) {
        const cardName = cardElement.dataset.cardName;
        const cardData = tarotDeck.find(c => c.name === cardName);

        if (cardElement.classList.contains('flipped')) {
            // If card is already flipped, just show the modal again
            showInterpretation(cardData, cardElement, false);
        } else {
            // If it's a new card, flip it and show the modal
            cardElement.classList.add('flipped');
            cardsFlipped++;
            showInterpretation(cardData, cardElement, true);
        }
    }

    function setupCards() {
        cardContainer.innerHTML = '';
        cardsFlipped = 0;
        resetBtn.classList.add('hidden');
        const shuffledDeck = shuffle([...tarotDeck]);
        const labels = ['과거', '현재', '미래'];

        for (let i = 0; i < currentLayout; i++) {
            const cardData = shuffledDeck[i];
            const label = currentLayout === 3 ? labels[i] : '';
            const cardElement = createCard(cardData, label);
            cardContainer.appendChild(cardElement);
        }
    }

    function showInterpretation(cardData, cardElement, isFirstFlip) {
        currentCardData = cardData;

        document.getElementById('modal-user-question').textContent = `"${userQuestion}"`;
        document.getElementById('modal-card-name').textContent = cardData.name;
        document.getElementById('modal-card-image').src = cardData.img;
        document.getElementById('modal-card-interpretation').innerHTML = generatePersonalizedInterpretation(userQuestion, cardData).replace(/\n/g, '<br>');
        
        const delay = isFirstFlip ? 600 : 0;

        setTimeout(() => {
            modal.style.display = 'block';
        }, delay);

        if (isFirstFlip && cardsFlipped === currentLayout) {
            setTimeout(() => {
                resetBtn.classList.remove('hidden');
            }, 1000);
        }
    }

    async function shareReading() {
        const personalizedText = generatePersonalizedInterpretation(userQuestion, currentCardData).replace(/<br>/g, '\n');
        const shareData = {
            title: '나의 타로 리딩',
            text: `나의 질문: "${userQuestion}"\n\n내가 뽑은 카드: ${currentCardData.name}!\n\n${personalizedText}`,
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                navigator.clipboard.writeText(shareData.text).then(() => {
                    alert('리딩 결과가 클립보드에 복사되었습니다!');
                }).catch(() => {
                    alert('리딩 결과를 복사할 수 없습니다. 직접 복사해주세요.');
                });
            }
        } catch (err) {
            console.error('공유 오류:', err);
        }
    }

    function startGame() {
        userQuestion = userQuestionInput.value.trim();
        if (!userQuestion) {
            alert("질문을 입력해주세요.");
            return;
        }
        questionSection.classList.add('hidden');
        readingSection.classList.remove('hidden');
        setupCards();
    }

    function resetGame() {
        questionSection.classList.remove('hidden');
        readingSection.classList.add('hidden');
        cardContainer.innerHTML = '';
        userQuestionInput.value = '';
        resetBtn.classList.add('hidden');
    }

    askBtn.addEventListener('click', startGame);
    userQuestionInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            startGame();
        }
    });

    oneCardBtn.addEventListener('click', () => {
        currentLayout = 1;
        oneCardBtn.classList.add('active');
        threeCardBtn.classList.remove('active');
        setupCards();
    });

    threeCardBtn.addEventListener('click', () => {
        currentLayout = 3;
        threeCardBtn.classList.add('active');
        oneCardBtn.classList.remove('active');
        setupCards();
    });

    resetBtn.addEventListener('click', resetGame);
    shareBtn.addEventListener('click', shareReading);

    closeModal.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});
