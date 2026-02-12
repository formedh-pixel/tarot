
document.addEventListener('DOMContentLoaded', () => {
    const questionSection = document.getElementById('question-section');
    const readingSection = document.getElementById('reading-section');
    const askBtn = document.getElementById('ask-btn');
    const userQuestionInput = document.getElementById('user-question-input');

    const cardContainer = document.querySelector('.card-container');
    const modal = document.getElementById('interpretation-modal');
    const summaryModal = document.getElementById('summary-modal');

    const closeModal = document.querySelector('.close-button');
    const closeSummaryModal = document.getElementById('close-summary-button');
    const oneCardBtn = document.getElementById('one-card-btn');
    const threeCardBtn = document.getElementById('three-card-btn');
    const resetBtn = document.getElementById('reset-btn');
    const shareBtn = document.getElementById('share-btn');

    let currentLayout = 3;
    let cardsFlipped = 0;
    let currentCardData = {};
    let userQuestion = '';
    let threeCardData = [];

    const tarotDeck = [
        { name: '광대', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar00.jpg', interpretation: { upright: '새로운 시작, 순수함, 모험, 무한한 가능성. 결과에 대한 두려움 없이 마음이 이끄는 대로 첫발을 내딛으세요.', reversed: '무모함, 어리석은 결정, 위험을 간과함. 계획 없이 행동하거나, 책임을 회피하고 있을 수 있습니다.' } },
        { name: '마법사', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar01.jpg', interpretation: { upright: '의지력, 창조력, 재능, 능력 발휘. 당신은 원하는 것을 현실로 만들 모든 것을 갖추고 있습니다. 지금 행동하세요.', reversed: '기만, 속임수, 재능의 오용, 잠재력을 썩힘. 능력을 부정적인 방향으로 사용하거나, 자신감이 부족하여 시도조차 못하고 있습니다.' } },
        { name: '여사제', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar02.jpg', interpretation: { upright: '직관, 비밀, 내면의 지혜, 무의식. 지금은 논리보다 당신의 내면의 목소리에 귀 기울여야 할 때입니다.', reversed: '숨겨진 진실의 외면, 잘못된 직관, 비밀의 폭로. 중요한 것을 놓치고 있거나, 불편한 진실을 일부러 무시하고 있습니다.' } },
        { name: '여제', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar03.jpg', interpretation: { upright: '풍요, 창조성, 모성애, 관능적인 즐거움. 당신의 삶에 풍요와 결실이 찾아오고, 창의적인 프로젝트나 관계에서 좋은 결과를 기대할 수 있습니다.', reversed: '창의력 고갈, 의존성, 관계의 문제, 소유욕. 창의적인 슬럼프를 겪거나, 누군가에게 지나치게 의존하고 있을 수 있습니다.' } },
        { name: '황제', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar04.jpg', interpretation: { upright: '권위, 구조, 안정, 리더십. 혼란스러운 상황에 질서를 부여하고, 장기적인 계획을 세워 꾸준히 실행해 나가야 할 때입니다.', reversed: '권위의 남용, 독재, 통제력 상실, 미성숙함. 지나치게 권위적이거나, 반대로 상황을 통제하지 못하고 혼란에 빠져있을 수 있습니다.' } },
        { name: '교황', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar05.jpg', interpretation: { upright: '전통, 교육, 신념, 사회적 규범. 기존의 지혜를 배우고, 신뢰할 수 있는 멘토나 조직으로부터 지침을 구해야 할 시기입니다.', reversed: '전통에 대한 반항, 맹신, 잘못된 조언, 사회적 압박. 낡은 규칙에 얽매여 있거나, 혹은 무조건적으로 반항하고 있을 수 있습니다.' } },
        { name: '연인', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar06.jpg', interpretation: { upright: '사랑, 조화, 관계, 중요한 선택. 당신의 마음과 신념이 일치하는 길을 선택해야 하는 중요한 결정의 순간입니다.', reversed: '관계의 불화, 잘못된 선택, 갈등, 이별. 관계에 문제가 생기거나, 당신의 가치관에 어긋나는 선택을 할 위험이 있습니다.' } },
        { name: '전차', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar07.jpg', interpretation: { upright: '의지력, 승리, 자신감, 돌진. 강력한 의지력으로 장애물을 극복하고 목표를 향해 나아가면 반드시 성공할 수 있습니다.', reversed: '통제력 상실, 방향성 잃음, 좌절, 성급한 행동. 목표를 향한 방향을 잃고, 힘을 제대로 통제하지 못해 실패할 수 있습니다.' } },
        { name: '힘', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar08.jpg', interpretation: { upright: '내면의 용기, 인내, 부드러운 통제력, 연민. 진정한 힘은 물리적인 것이 아닌, 내면의 용기와 인내심에서 나옵니다.', reversed: '자신감 부족, 두려움, 약점, 자기 통제 실패. 자신의 능력을 의심하고, 두려움에 굴복하여 상황을 통제하지 못하고 있습니다.' } },
        { name: '은둔자', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar09.jpg', interpretation: { upright: '자기 성찰, 내면의 지혜 탐구, 고독. 세상의 소음에서 벗어나 혼자만의 시간을 가지며 답을 내면에서 찾아야 할 때입니다.', reversed: '고립, 외로움, 지혜의 거부. 성찰이 지나쳐 고립되거나, 다른 사람의 조언을 무시하고 혼자만의 생각에 갇혀있을 수 있습니다.' } },
        { name: '운명의 수레바퀴', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar10.jpg', interpretation: { upright: '운명적 전환점, 행운, 변화, 인생의 순환. 당신의 통제를 벗어난 거대한 흐름이 시작되었으며, 곧 중요한 변화가 찾아올 것입니다.', reversed: '불운, 예상치 못한 불행, 변화에 대한 저항. 운이 좋지 않거나, 피할 수 없는 변화에 저항하다가 더 큰 어려움을 겪을 수 있습니다.' } },
        { name: '정의', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar11.jpg', interpretation: { upright: '공정, 균형, 진실, 원인과 결과. 당신의 행동에 대한 공정한 결과가 나타나고, 진실을 마주해야 할 시기입니다.', reversed: '불공정, 편견, 거짓, 책임 회피. 불공정한 대우를 받거나, 자신의 행동에 대한 책임을 지지 않으려 할 수 있습니다.' } },
        { name: '매달린 남자', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar12.jpg', interpretation: { upright: '희생, 인내, 새로운 관점, 기다림. 지금은 행동하기보다, 상황을 다른 각도에서 바라보고 새로운 깨달음을 기다려야 할 때입니다.', reversed: '헛된 희생, 시간 낭비, 우유부단함. 의미 없는 희생을 하고 있거나, 결정을 내리지 못하고 시간을 보내고 있을 수 있습니다.' } },
        { name: '죽음', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar13.jpg', interpretation: { upright: '끝, 변화, 새로운 시작, 놓아줌. 낡은 것을 끝내고 새로운 시작을 맞이해야 하는 필연적인 변화의 시기입니다.', reversed: '변화에 대한 저항, 정체, 과거에 대한 미련. 끝내야 할 것을 놓지 못하고, 변화를 두려워하여 앞으로 나아가지 못하고 있습니다.' } },
        { name: '절제', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar14.jpg', interpretation: { upright: '균형, 조화, 인내, 융합. 극단적인 것을 피하고, 여러 요소를 조화롭게 융합하여 최적의 해결책을 찾아야 합니다.', reversed: '불균형, 과잉, 갈등, 조급함. 균형을 잃고 한쪽으로 치우치거나, 조급하게 행동하여 일을 망칠 수 있습니다.' } },
        { name: '악마', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar15.jpg', interpretation: { upright: '집착, 중독, 물질주의, 스스로 만든 구속. 당신을 묶고 있는 것은 외부의 힘이 아닌, 당신 자신의 집착이나 부정적인 습관입니다.', reversed: '구속에서의 해방, 중독 극복, 자유를 향한 의지. 자신을 묶고 있던 사슬을 끊고, 부정적인 영향에서 벗어나기 시작했음을 의미합니다.' } },
        { name: '탑', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar16.jpg', interpretation: { upright: '급작스러운 파괴, 충격적인 변화, 진실의 폭로. 거짓된 기반 위에 세워진 것들이 무너지는 피할 수 없는 변화를 의미합니다.', reversed: '재앙의 회피, 변화에 대한 두려움, 점진적인 붕괴. 큰 재앙은 피했지만, 근본적인 문제를 해결하지 않아 위기가 계속될 수 있습니다.' } },
        { name: '별', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar17.jpg', interpretation: { upright: '희망, 영감, 치유, 긍정적인 미래. 어려운 시기가 지나고, 희망의 빛이 보이기 시작합니다. 긍정적인 마음으로 미래를 계획하세요.', reversed: '절망, 실망, 믿음의 상실, 비관주의. 희망을 잃고, 자신의 미래에 대해 비관적으로 생각하고 있는 상태입니다.' } },
        { name: '달', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar18.jpg', interpretation: { upright: '불안, 환상, 직관, 숨겨진 진실. 현실이 명확하게 보이지 않고, 불안과 두려움이 커지는 시기입니다. 직관을 믿고 나아가세요.', reversed: '혼란의 해소, 진실의 발견, 두려움 극복. 안개가 걷히고, 그동안 당신을 불안하게 했던 것들의 실체가 드러나기 시작합니다.' } },
        { name: '태양', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar19.jpg', interpretation: { upright: '성공, 기쁨, 활력, 긍정. 모든 의심과 혼란이 사라지고, 진실이 밝게 빛나는 성공과 행복의 순간입니다.', reversed: '일시적인 실패, 자신감 부족, 비관적인 전망. 성공이 지연되거나, 목표에 대한 열정이 일시적으로 식었을 수 있습니다.' } },
        { name: '심판', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar20.jpg', interpretation: { upright: '부활, 각성, 중요한 결정, 용서. 과거를 평가하고, 새로운 삶의 장으로 나아가는 중요한 전환점입니다.', reversed: '잘못된 판단, 과거에 대한 후회, 기회를 놓침. 중요한 결정을 회피하거나, 과거의 실수에 얽매여 앞으로 나아가지 못하고 있습니다.' } },
        { name: '세계', img: 'https://www.sacred-texts.com/tarot/pkt/img/ar21.jpg', interpretation: { upright: '완성, 통합, 성취, 완벽한 조화. 하나의 여정이 성공적으로 마무리되고, 노력의 결실을 맺는 만족스러운 순간입니다.', reversed: '미완성, 정체, 목표 달성 실패. 무언가 빠진 듯한 느낌을 받거나, 프로젝트가 마무리되지 못하고 정체되어 있을 수 있습니다.' } },
        { name: '완드 에이스', img: 'https://www.sacred-texts.com/tarot/pkt/img/waac.jpg', interpretation: { upright: '새로운 열정, 창의력, 영감, 시작. 새로운 프로젝트나 모험을 시작하고 싶은 강한 충동을 느끼고, 망설이지 말고 행동해야 할 때입니다.', reversed: '열정의 부족, 창의력 고갈, 계획의 지연. 시작할 동기를 찾지 못하거나, 아이디어가 막혀 계획이 지연되고 있습니다.' } },
        { name: '완드 2', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa02.jpg', interpretation: { upright: '미래 계획, 결단, 잠재력 탐색. 현재에 안주할지, 더 큰 세상으로 나아갈지 선택의 기로에 서 있습니다. 장기적인 비전을 가져야 합니다.', reversed: '계획의 부재, 우유부단함, 좁은 시야. 미래에 대한 두려움 때문에 결정을 내리지 못하거나, 너무 안전한 길만 선택하려 합니다.' } },
        { name: '완드 3', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa03.jpg', interpretation: { upright: '첫 결실, 확장, 미래에 대한 기대. 당신의 계획이 순조롭게 진행되고 있으며, 더 넓은 세상으로 확장될 가능성을 보여줍니다.', reversed: '계획의 차질, 예상치 못한 장애물, 실망. 기대했던 결과가 나오지 않거나, 계획에 예상치 못한 문제가 발생할 수 있습니다.' } },
        { name: '완드 4', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa04.jpg', interpretation: { upright: '안정, 축하, 조화, 행복한 가정. 중요한 목표를 달성한 후의 기쁨과 평화를 상징하며, 축하할 일이 생길 것을 암시합니다.', reversed: '불안정, 불화, 약속의 깨짐. 가정이나 공동체 내의 조화가 깨지거나, 축하해야 할 일이 지연될 수 있습니다.' } },
        { name: '완드 5', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa05.jpg', interpretation: { upright: '경쟁, 갈등, 사소한 다툼. 주변 사람들과의 의견 충돌이나 경쟁적인 상황은 성장을 위한 건강한 자극이 될 수 있습니다.', reversed: '심각한 갈등, 분쟁, 내부의 적. 경쟁이 지나쳐 심각한 싸움으로 번지거나, 갈등을 피하려고만 하여 문제가 해결되지 않습니다.' } },
        { name: '완드 6', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa06.jpg', interpretation: { upright: '성공, 승리, 대중의 인정. 당신의 노력이 마침내 결실을 맺어 주변 사람들로부터 칭찬과 인정을 받게 될 것입니다.', reversed: '실패, 오만함, 인정받지 못함. 성공에 취해 오만하게 행동하다가 사람들을 잃거나, 노력이 제대로 인정받지 못해 실망할 수 있습니다.' } },
        { name: '완드 7', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa07.jpg', interpretation: { upright: '도전, 방어, 신념을 지킴. 당신은 유리한 위치에 있지만, 당신의 신념과 위치를 지키기 위해 많은 도전자들과 맞서 싸워야 합니다.', reversed: '압도당함, 포기, 자신감 상실. 너무 많은 도전에 압도당하여, 자신의 입장을 지키는 것을 포기하고 싶어질 수 있습니다.' } },
        { name: '완드 8', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa08.jpg', interpretation: { upright: '빠른 진행, 급한 소식, 변화의 흐름. 모든 일들이 신속하게 진행되고, 기다리던 소식이 도착하거나 갑작스러운 여행을 떠날 수 있습니다.', reversed: '지연, 방해, 엇갈리는 소식. 일이 계획대로 진행되지 않고 지연되거나, 잘못된 정보로 인해 혼란을 겪을 수 있습니다.' } },
        { name: '완드 9', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa09.jpg', interpretation: { upright: '인내, 경계, 마지막 저항. 마지막 전투를 앞두고 지쳐있지만, 포기하지 않는 강한 의지를 보여줍니다. 끝까지 경계를 늦추지 마세요.', reversed: '지쳐 쓰러짐, 피해망상, 방어벽. 계속되는 싸움에 지쳐 포기하거나, 다른 사람을 믿지 못하고 지나치게 방어적으로 행동할 수 있습니다.' } },
        { name: '완드 10', img: 'https://www.sacred-texts.com/tarot/pkt/img/wa10.jpg', interpretation: { upright: '과도한 책임감, 부담, 스트레스. 너무 많은 짐을 혼자 짊어지고 그 무게에 짓눌려 있습니다. 짐을 내려놓거나 나눠야 합니다.', reversed: '부담을 내려놓음, 책임 회피, 붕괴 직전. 마침내 무거운 짐을 내려놓게 되거나, 반대로 모든 것을 포기하고 책임을 회피할 수 있습니다.' } },
        { name: '완드 페이지', img: 'https://www.sacred-texts.com/tarot/pkt/img/wapa.jpg', interpretation: { upright: '새로운 아이디어, 열정의 시작, 탐험, 좋은 소식. 새로운 가능성을 탐험하고 싶은 강한 호기심과 열정을 느낍니다.', reversed: '미성숙함, 방향성 상실, 나쁜 소식, 실망스러운 결과. 열정만 앞서고 계획이 부족하여, 실망스러운 결과를 얻거나 나쁜 소식을 들을 수 있습니다.' } },
        { name: '완드 나이트', img: 'https://www.sacred-texts.com/tarot/pkt/img/wakn.jpg', interpretation: { upright: '행동력, 모험, 새로운 시작, 빠른 변화. 열정을 가지고 새로운 모험을 향해 돌진합니다. 이사, 여행 등 갑작스러운 변화를 암시합니다.', reversed: '충동성, 무모함, 지연, 좌절. 계획 없이 충동적으로 행동하여 에너지를 낭비하거나, 예상치 못한 장애물로 인해 좌절할 수 있습니다.' } },
        { name: '완드 퀸', img: 'https://www.sacred-texts.com/tarot/pkt/img/waqu.jpg', interpretation: { upright: '자신감, 열정, 사교성, 독립심. 밝고 활기찬 에너지로 주변을 비추며, 사람들을 끌어당기는 매력이 있습니다.', reversed: '질투, 복수심, 불안정, 이기심. 자신감이 부족하여 다른 사람을 질투하거나, 자신의 이익만을 위해 행동할 수 있습니다.' } },
        { name: '완드 킹', img: 'https://www.sacred-texts.com/tarot/pkt/img/waki.jpg', interpretation: { upright: '카리스마, 리더십, 비전, 열정. 타고난 리더로서, 다른 사람들에게 영감을 주고 목표를 향해 나아가도록 이끕니다.', reversed: '독재, 성급함, 오만함, 비현실적인 기대. 자신의 권력을 남용하거나, 성급한 결정으로 실패를 자초할 수 있습니다.' } },
        { name: '컵 에이스', img: 'https://www.sacred-texts.com/tarot/pkt/img/cuac.jpg', interpretation: { upright: '새로운 감정, 사랑의 시작, 창의력, 공감. 마음이 열리고 새로운 관계나 감정이 시작됩니다. 사랑과 기쁨을 받아들이세요.', reversed: '감정의 억압, 상처받은 마음, 사랑의 부재. 감정을 표현하는 것을 두려워하거나, 과거의 상처 때문에 마음을 열지 못하고 있습니다.' } },
        { name: '컵 2', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu02.jpg', interpretation: { upright: '결합, 파트너십, 사랑의 교감, 조화. 두 사람 사이에 강한 유대감과 조화로운 관계가 형성되는 시기입니다.', reversed: '불화, 이별, 깨진 신뢰. 관계에 균열이 생기거나, 오해와 불신으로 인해 파트너십이 깨질 위험이 있습니다.' } },
        { name: '컵 3', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu03.jpg', interpretation: { upright: '축하, 우정, 즐거운 모임, 풍요. 친구들과 함께 기쁨을 나누고 축하할 일이 생깁니다. 긍정적인 관계 속에서 행복을 느끼세요.', reversed: '과도한 쾌락, 고립, 깨진 우정. 즐거움에만 빠져 책임을 소홀히 하거나, 친구들과의 관계에 문제가 생겨 고립될 수 있습니다.' } },
        { name: '컵 4', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu04.jpg', interpretation: { upright: '권태, 무관심, 새로운 기회를 놓침. 현재에 만족하지 못하면서도, 새롭게 주어지는 기회에는 눈을 돌리지 않고 있습니다. 마음의 문을 여세요.', reversed: '새로운 기회 포착, 권태기 극복, 행동의 시작. 마침내 정체 상태에서 벗어나, 새로운 기회를 잡고 행동을 시작하게 됩니다.' } },
        { name: '컵 5', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu05.jpg', interpretation: { upright: '상실, 슬픔, 후회, 과거에 대한 미련. 잃어버린 것에만 집중하느라, 아직 남아있는 긍정적인 가능성을 보지 못하고 있습니다.', reversed: '슬픔의 극복, 용서, 새로운 희망. 과거의 상실감을 받아들이고, 긍정적인 측면을 바라보며 앞으로 나아가기 시작합니다.' } },
        { name: '컵 6', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu06.jpg', interpretation: { upright: '과거의 추억, 순수함, 그리움, 재회. 과거의 행복했던 기억에 잠기거나, 오랜 친구를 다시 만날 수 있습니다.', reversed: '과거에 얽매임, 현실 도피, 미성숙함. 과거에서 벗어나지 못하고, 현재를 살아가는 것을 힘들어하고 있을 수 있습니다.' } },
        { name: '컵 7', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu07.jpg', interpretation: { upright: '환상, 상상, 비현실적인 기대, 선택의 어려움. 너무 많은 가능성을 꿈꾸느라, 현실적인 행동으로 이어지지 못하고 있습니다.', reversed: '환상에서 깨어남, 현실 직시, 결단. 여러 선택지 중 하나를 선택하고, 현실적인 계획을 세워 행동을 시작하게 됩니다.' } },
        { name: '컵 8', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu08.jpg', interpretation: { upright: '새로운 길을 떠남, 미련 버리기, 영적 탐구. 현재에 만족하지 못하고, 더 나은 것을 찾아 정든 것을 뒤로하고 떠나는 여정입니다.', reversed: '떠나지 못함, 두려움, 현실 안주. 변화를 두려워하여, 만족스럽지 않은 현재 상황에 계속 머물러 있으려고 합니다.' } },
        { name: '컵 9', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu09.jpg', interpretation: { upright: '소원 성취, 만족, 감정적 풍요, 행복. 당신이 바라던 것이 이루어지고, 큰 기쁨과 만족감을 느끼게 될 것입니다.', reversed: '불만족, 탐욕, 실망, 채워지지 않는 욕심. 원하는 것을 얻었음에도 만족하지 못하고, 더 많은 것을 욕심낼 수 있습니다.' } },
        { name: '컵 10', img: 'https://www.sacred-texts.com/tarot/pkt/img/cu10.jpg', interpretation: { upright: '가정의 행복, 완전한 조화, 정서적 완성. 가족, 사랑하는 사람들과 함께 평화롭고 행복한 시간을 보내는 완벽한 순간입니다.', reversed: '가정의 불화, 깨어진 관계, 불행. 가족 간의 조화가 깨지거나, 기대했던 행복이 실현되지 않아 실망할 수 있습니다.' } },
        { name: '컵 페이지', img: 'https://www.sacred-texts.com/tarot/pkt/img/cupa.jpg', interpretation: { upright: '창의적 영감, 호기심, 감정의 시작, 직관적 메시지. 새로운 아이디어나 감정을 탐색하기 시작한 순수한 영혼. 즐거운 소식을 가져다줄 수 있습니다.', reversed: '미성숙함, 감정적 불안, 창의력 고갈, 나쁜 소식. 감정적으로 미숙하게 행동하거나, 창의적인 슬럼프에 빠질 수 있습니다.' } },
        { name: '컵 나이트', img: 'https://www.sacred-texts.com/tarot/pkt/img/cukn.jpg', interpretation: { upright: '낭만, 이상주의, 새로운 제안, 매력. 마음이 이끄는 대로 행동하는 매력적인 몽상가. 새로운 사랑이나 창의적인 제안을 가지고 다가옵니다.', reversed: '허영,기만, 비현실적인 약속, 실망. 말만 번지르르하고 행동이 따르지 않거나, 비현실적인 제안으로 당신을 실망시킬 수 있습니다.' } },
        { name: '컵 퀸', img: 'https://www.sacred-texts.com/tarot/pkt/img/cuqu.jpg', interpretation: { upright: '감수성, 직관, 따뜻한 마음, 공감 능력. 다른 사람의 감정에 깊이 공감하고, 풍부한 내면세계를 가진 예술적이고 창의적인 인물입니다.', reversed: '과도한 감정, 의존성, 현실 도피, 상처받기 쉬움. 감정에 쉽게 휘둘리거나, 다른 사람에게 지나치게 의존하여 상처받기 쉽습니다.' } },
        { name: '컵 킹', img: 'https://www.sacred-texts.com/tarot/pkt/img/cuki.jpg', interpretation: { upright: '감정적 성숙, 자제력, 연민, 현명한 조언. 자신의 감정을 통제할 줄 아는 현명한 리더. 감정적인 문제에 대해 침착하고 현명한 조언을 해줍니다.', reversed: '감정 기복, 감정적 착취, 변덕, 냉담함. 자신의 감정을 통제하지 못하고 변덕을 부리거나, 다른 사람의 감정을 이용할 수 있습니다.' } },
        { name: '소드 에이스', img: 'https://www.sacred-texts.com/tarot/pkt/img/swac.jpg', interpretation: { upright: '새로운 아이디어, 진실, 명확한 사고, 돌파구. 혼란을 가르고 진실을 꿰뚫는 강력한 지성의 힘. 중요한 결정을 내리기에 완벽한 시기입니다.', reversed: '혼란스러운 생각, 잘못된 결정, 파괴적인 힘. 생각이 명확하지 않아 잘못된 결정을 내리거나, 지식을 파괴적인 방향으로 사용할 수 있습니다.' } },
        { name: '소드 2', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw02.jpg', interpretation: { upright: '어려운 결정, 교착 상태, 진실 외면. 두 가지 선택지 사이에서 갈등하며, 눈을 가린 채 진실을 외면하고 있을 수 있습니다.', reversed: '결단, 진실 직시, 교착 상태의 끝. 마침내 어려운 결정을 내리고, 외면했던 진실을 마주하며 교착 상태에서 벗어납니다.' } },
        { name: '소드 3', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw03.jpg', interpretation: { upright: '가슴 아픈 진실, 슬픔, 상처, 이별. 고통스러운 사실을 마주하고 깊은 슬픔을 느끼게 될 것을 암시합니다. 이 고통은 성장의 과정일 수 있습니다.', reversed: '상처의 회복, 고통의 완화, 용서. 아픈 상처가 서서히 회복되기 시작하고, 과거의 고통을 용서하고 놓아주게 됩니다.' } },
        { name: '소드 4', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw04.jpg', interpretation: { upright: '휴식, 회복, 명상, 재충전. 격렬한 싸움이나 스트레스 뒤에 찾아오는 평온한 휴식의 시간. 다음 단계를 준비해야 합니다.', reversed: '정체, 소진, 회복의 필요성. 휴식이 부족하여 완전히 지쳐버리거나, 고립되어 재충전의 기회를 갖지 못하고 있습니다.' } },
        { name: '소드 5', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw05.jpg', interpretation: { upright: '갈등에서의 패배, 이기적인 승리, 굴욕감. 이겨도 상처뿐인 싸움을 의미하며, 자신의 이익만을 위해 다른 사람을 희생시킨 결과를 보여줍니다.', reversed: '화해, 갈등의 끝, 용서. 파괴적인 갈등이 끝나고, 서로를 용서하고 화해할 기회가 찾아올 수 있습니다.' } },
        { name: '소드 6', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw06.jpg', interpretation: { upright: '과도기, 슬픔을 뒤로하고 이동, 더 나은 미래. 고통스러운 과거에서 벗어나, 평화로운 미래를 향해 나아가는 긍정적인 변화의 과정입니다.', reversed: '정체, 과거에 발목 잡힘, 원치 않는 변화. 과거의 슬픔에서 벗어나지 못하거나, 원하지 않는 변화를 강요받고 있을 수 있습니다.' } },
        { name: '소드 7', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw07.jpg', interpretation: { upright: '속임수, 배신, 혼자만의 계획, 전략. 다른 사람을 속이거나, 정직하지 못한 방법으로 무언가를 얻으려 하고 있습니다. 발각될 위험이 있습니다.', reversed: '진실의 폭로, 조언을 구함, 정직한 길. 비밀스러운 계획이 탄로 나거나, 혼자 해결하려던 것을 포기하고 다른 사람의 조언을 구하게 됩니다.' } },
        { name: '소드 8', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw08.jpg', interpretation: { upright: '스스로 만든 감옥, 무력감, 제한된 사고, 고립. 자신의 두려움과 부정적인 생각 때문에 앞으로 나아가지 못하고 있습니다.', reversed: '해방, 자유, 스스로의 힘을 깨달음. 자신을 묶고 있던 제약이 환상이었음을 깨닫고, 스스로의 힘으로 상황을 벗어납니다.' } },
        { name: '소드 9', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw09.jpg', interpretation: { upright: '악몽, 불안, 깊은 걱정, 죄책감. 밤에 잠 못 이루게 하는 걱정과 두려움에 시달리고 있습니다. 문제의 근원을 파악해야 합니다.', reversed: '두려움의 실체와 마주함, 희망, 최악은 지났음. 최악의 상황이 현실이 아니었음을 깨닫거나, 고통이 끝나고 희망이 보이기 시작합니다.' } },
        { name: '소드 10', img: 'https://www.sacred-texts.com/tarot/pkt/img/sw10.jpg', interpretation: { upright: '완전한 실패, 끝, 배신, 최악의 상황. 더 이상 나빠질 수 없는 바닥을 쳤지만, 이제는 올라갈 일만 남았다는 희망의 메시지이기도 합니다.', reversed: '기적적인 회복, 위기 극복, 과거의 상처. 최악의 상황에서 기적적으로 벗어나지만, 상처는 남을 수 있습니다. 점진적인 회복을 의미합니다.' } },
        { name: '소드 페이지', img: 'https://www.sacred-texts.com/tarot/pkt/img/swpa.jpg', interpretation: { upright: '호기심, 새로운 아이디어, 진실 탐구, 정보. 새로운 것을 배우고 싶어 하고, 끊임없이 질문하며 주변을 관찰합니다. 새로운 소식을 가져다줄 수 있습니다.', reversed: '험담, 거짓 정보, 약속 불이행, 방어적 태도. 확인되지 않은 정보를 퍼뜨리거나, 다른 사람의 말을 엿듣고 나쁜 의도로 사용할 수 있습니다.' } },
        { name: '소드 나이트', img: 'https://www.sacred-texts.com/tarot/pkt/img/swkn.jpg', interpretation: { upright: '저돌적, 야망, 빠른 행동, 단호함. 목표를 향해 매우 빠르고 단호하게 돌진합니다. 과감한 행동이 필요할 때임을 암시합니다.', reversed: '무모함, 성급함, 공격성, 예측 불가능한 위기. 앞뒤 가리지 않고 무모하게 행동하여 일을 망치거나, 갑작스러운 위기를 맞을 수 있습니다.' } },
        { name: '소드 퀸', img: 'https://www.sacred-texts.com/tarot/pkt/img/swqu.jpg', interpretation: { upright: '독립, 지성, 날카로운 통찰력, 정직함. 과거의 상처를 통해 얻은 지혜로 진실을 꿰뚫어 봅니다. 감정적인 요소를 배제하고 상황을 명확하게 판단해야 합니다.', reversed: '비통함, 고독, 차가운 마음, 편협함. 과거의 상처에 갇혀, 세상을 부정적으로 보거나 다른 사람에게 마음을 닫아버릴 수 있습니다.' } },
        { name: '소드 킹', img: 'https://www.sacred-texts.com/tarot/pkt/img/swki.jpg', interpretation: { upright: '지성, 권위, 진실, 공정한 판단. 명확하고 논리적인 사고로 공정한 판단을 내리는 전문가. 이성적인 판단이 필요한 시기입니다.', reversed: '권위의 남용, 냉혹함, 독재적, 비판적. 지식을 이용해 다른 사람을 통제하려 하거나, 지나치게 비판적이고 냉혹하게 행동할 수 있습니다.' } },
        { name: '펜타클 에이스', img: 'https://www.sacred-texts.com/tarot/pkt/img/peac.jpg', interpretation: { upright: '새로운 기회, 풍요, 현실적인 시작, 번영. 당신의 노력이 현실적인 보상으로 이어질 새로운 기회. 투자, 사업을 시작하기 좋은 시기입니다.', reversed: '기회를 놓침, 잘못된 투자, 재정적 손실. 좋은 기회를 알아보지 못하고 놓치거나, 성급한 투자로 인해 손실을 볼 수 있습니다.' } },
        { name: '펜타클 2', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe02.jpg', interpretation: { upright: '균형, 적응력, 우선순위 조절, 변화. 여러 가지 일을 능숙하게 처리하거나, 변화하는 상황에 유연하게 대처하고 있음을 보여줍니다.', reversed: '불균형, 재정적 어려움, 잘못된 결정. 너무 많은 일을 한 번에 하려다 균형을 잃거나, 재정적으로 무리한 결정을 내릴 수 있습니다.' } },
        { name: '펜타클 3', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe03.jpg', interpretation: { upright: '협업, 팀워크, 숙련된 기술, 장인정신. 다른 사람들과의 협력을 통해 훌륭한 결과를 만들어내고, 당신의 기술이 인정받습니다.', reversed: '협업의 부재, 평범한 결과물, 재능 낭비. 팀워크가 부족하여 좋은 결과를 내지 못하거나, 자신의 재능을 제대로 활용하지 못합니다.' } },
        { name: '펜타클 4', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe04.jpg', interpretation: { upright: '소유욕, 안정 추구, 변화에 대한 두려움, 절약. 재산을 지키려는 마음이 강하고, 안정적인 상태를 유지하고 싶어 합니다.', reversed: '탐욕, 인색함, 고립, 변화의 수용. 가진 것을 나누지 않고 혼자만 독차지하려 하거나, 마침내 변화를 받아들이고 소유욕을 버리게 됩니다.' } },
        { name: '펜타클 5', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe05.jpg', interpretation: { upright: '경제적 어려움, 고난, 소외감, 건강 문제. 재정적인 어려움이나 건강 문제로 힘든 시기를 겪고 있습니다. 도움을 청해야 합니다.', reversed: '어려움의 끝, 회복, 새로운 희망. 힘든 시기가 끝나고, 재정적 또는 건강 문제가 점차 회복되기 시작합니다.' } },
        { name: '펜타클 6', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe06.jpg', interpretation: { upright: '관대함, 나눔, 공정한 분배, 자선. 도움을 주거나 받는 입장에서, 부의 공정한 순환을 경험하게 됩니다.', reversed: '불공정한 분배, 이기심, 빚, 계산적인 도움. 도움을 주는 척하며 자신의 이익을 챙기거나, 갚지 못할 빚을 지게 될 수 있습니다.' } },
        { name: '펜타클 7', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe07.jpg', interpretation: { upright: '인내, 결과에 대한 평가, 기다림, 장기적인 안목. 노력의 결실을 눈앞에 두고, 잠시 멈춰서서 지금까지의 과정을 평가하고 계획을 세워야 합니다.', reversed: '초조함, 성급한 행동, 나쁜 투자, 노력의 부족. 인내심을 잃고 성급하게 행동하여 결실을 망치거나, 노력이 부족하여 좋은 결과를 얻지 못합니다.' } },
        { name: '펜타클 8', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe08.jpg', interpretation: { upright: '장인정신, 꾸준한 노력, 기술 연마, 집중. 자신의 일에 완전히 몰두하여 기술을 갈고닦는 장인의 모습을 보여줍니다.', reversed: '나태함, 반복적인 실수, 낮은 품질, 동기 부족. 일에 집중하지 못하고 실수를 반복하거나, 매너리즘에 빠져 발전이 없을 수 있습니다.' } },
        { name: '펜타클 9', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe09.jpg', interpretation: { upright: '자수성가, 풍요, 독립, 자신만의 시간을 즐김. 자신의 노력으로 이룬 풍요로운 결실을 혼자서 만끽하는 만족스러운 상태입니다.', reversed: '외로움, 과소비, 공허함, 의존성. 물질적으로는 풍요롭지만, 정서적으로는 외롭고 공허함을 느낄 수 있습니다.' } },
        { name: '펜타클 10', img: 'https://www.sacred-texts.com/tarot/pkt/img/pe10.jpg', interpretation: { upright: '부유한 가문, 안정된 유산, 지속적인 풍요, 가족의 번영. 여러 세대에 걸쳐 이어진 부와 안정을 상징하며, 가족과 함께하는 행복을 의미합니다.', reversed: '가문의 불화, 재정적 불안, 유산 다툼. 가족 간의 재산 문제로 다툼이 생기거나, 갑작스러운 재정적 손실을 겪을 수 있습니다.' } },
        { name: '펜타클 페이지', img: 'https://www.sacred-texts.com/tarot/pkt/img/pepa.jpg', interpretation: { upright: '새로운 학습 기회, 실용적인 계획, 야망의 시작. 새로운 기술을 배우거나, 현실적인 목표를 세우고 탐구하기 시작한 학생의 모습입니다.', reversed: '학업 부진, 계획성 부족, 나쁜 소식, 미성숙함. 배우려는 의지가 부족하거나, 비현실적인 계획으로 인해 실패를 경험할 수 있습니다.' } },
        { name: '펜타클 나이트', img: 'https://www.sacred-texts.com/tarot/pkt/img/pekn.jpg', interpretation: { upright: '신중함, 책임감, 꾸준한 노력, 신뢰. 목표를 향해 가장 느리지만 가장 믿음직하게, 꾸준히 그리고 끈기 있게 나아갑니다.', reversed: '나태함, 정체, 고집, 변화를 싫어함. 너무 신중해서 행동하지 못하거나, 변화를 거부하고 현실에 안주하려 할 수 있습니다.' } },
        { name: '펜타클 퀸', img: 'https://www.sacred-texts.com/tarot/pkt/img/pequ.jpg', interpretation: { upright: '풍요, 모성애, 현실적인 안락함, 따뜻함. 가정을 돌보고, 실용적인 방법으로 주변 사람들을 풍요롭게 만드는 따뜻한 인물입니다.', reversed: '과보호, 물질에 대한 집착, 질투, 현실 감각 부족. 지나친 과보호로 주변 사람을 힘들게 하거나, 물질적인 것에 너무 집착할 수 있습니다.' } },
        { name: '펜타클 킹', img: 'https://www.sacred-texts.com/tarot/pkt/img/peki.jpg', interpretation: { upright: '사업적 성공, 부, 현실적인 지혜, 안정감. 자신의 노력으로 부와 명성을 쌓은 성공한 사업가. 현실적이고 실용적인 접근 방식이 성공을 가져옵니다.', reversed: '탐욕, 물질주의, 완고함, 부패. 돈과 권력을 남용하거나, 지나치게 완고하고 보수적으로 행동하여 기회를 놓칠 수 있습니다.' } }
    ];

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function generatePersonalizedInterpretation(question, card, isReversed) {
        const direction = isReversed ? '역방향' : '정방향';
        const interpretation = isReversed ? card.interpretation.reversed : card.interpretation.upright;
        return `"${question}" 질문에 대하여...

**${card.name} (${direction})** 카드가 당신 앞에 나타났습니다.

${interpretation}`;
    }

    function createCard(cardData, label = '', isReversed) {
        const cardWrapper = document.createElement('div');
        cardWrapper.className = 'card-wrapper';

        const cardLabel = document.createElement('div');
        cardLabel.className = 'card-label';
        cardLabel.textContent = label;

        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.cardName = cardData.name;
        card.dataset.isReversed = String(isReversed);

        const cardFront = document.createElement('div');
        cardFront.className = 'card-front';

        if (isReversed) {
            cardFront.classList.add('reversed');
        }
        
        const directionText = isReversed ? '역방향' : '정방향';

        cardFront.innerHTML = `
            <img src="${cardData.img}" alt="${cardData.name}">
            <div class="card-text-content">
                <p class="card-name">${cardData.name}</p>
                <p class="card-direction">${directionText}</p>
            </div>
        `;

        card.innerHTML = `<div class="card-back"></div>`;
        card.appendChild(cardFront);

        card.addEventListener('click', () => onCardClick(card));
        cardWrapper.appendChild(cardLabel);
        cardWrapper.appendChild(card);
        return cardWrapper;
    }

    function onCardClick(cardElement) {
        const cardName = cardElement.dataset.cardName;
        const cardData = tarotDeck.find(c => c.name === cardName);
        const isReversed = cardElement.dataset.isReversed === 'true';

        if (!cardElement.classList.contains('flipped')) {
            if (currentLayout === 3) {
                threeCardData.push({ ...cardData, isReversed });
            }
            cardElement.classList.add('flipped');
            cardsFlipped++;
            showInterpretation(cardData, cardElement, true, isReversed);
        }
    }

    function setupCards() {
        cardContainer.innerHTML = '';
        cardsFlipped = 0;
        threeCardData = [];
        resetBtn.classList.add('hidden');
        const shuffledDeck = shuffle([...tarotDeck]);
        const labels = ['과거', '현재', '미래'];

        for (let i = 0; i < currentLayout; i++) {
            const cardData = shuffledDeck[i];
            const isReversed = Math.random() < 0.5;
            const label = currentLayout === 3 ? labels[i] : '';
            const cardElement = createCard(cardData, label, isReversed);
            cardContainer.appendChild(cardElement);
        }
    }

    function showInterpretation(cardData, cardElement, isFirstFlip, isReversed) {
        currentCardData = { ...cardData, isReversed };

        const direction = isReversed ? '(역방향)' : '(정방향)';
        const interpretation = isReversed ? cardData.interpretation.reversed : cardData.interpretation.upright;
        const modalCardImage = document.getElementById('modal-card-image');

        document.getElementById('modal-user-question').textContent = `"${userQuestion}"`;
        document.getElementById('modal-card-name').textContent = `${cardData.name} ${direction}`;
        modalCardImage.src = cardData.img;
        modalCardImage.style.transform = isReversed ? 'rotate(180deg)' : 'none';
        document.getElementById('modal-card-interpretation').innerHTML = generatePersonalizedInterpretation(userQuestion, cardData, isReversed).replace(/\n/g, '<br>');
        
        const delay = isFirstFlip ? 600 : 0;

        setTimeout(() => {
            modal.style.display = 'block';
        }, delay);

        if (isFirstFlip && cardsFlipped === currentLayout) {
            setTimeout(() => {
                if (currentLayout === 3) {
                    showSummary();
                } else {
                    resetBtn.classList.remove('hidden');
                }
            }, 1000);
        }
    }
    function getInterpretation(card, isReversed) {
        return isReversed ? card.interpretation.reversed : card.interpretation.upright;
    }
    
    function showSummary() {
        const summaryText = document.getElementById('summary-text');
    
        const pastCard = threeCardData[0];
        const presentCard = threeCardData[1];
        const futureCard = threeCardData[2];
    
        const pastInterpretation = getInterpretation(pastCard, pastCard.isReversed);
        const presentInterpretation = getInterpretation(presentCard, presentCard.isReversed);
        const futureInterpretation = getInterpretation(futureCard, futureCard.isReversed);
    
        let summary = `**당신의 질문: "${userQuestion}"**\n\n`;
        summary += `**과거의 당신:** ${pastCard.name} 카드는 당신의 과거 상황이 어떠했는지를 보여줍니다. ${pastInterpretation}\n\n`;
        summary += `**현재의 당신:** ${presentCard.name} 카드는 당신이 현재 직면한 상황과 핵심을 보여줍니다. ${presentInterpretation}\n\n`;
        summary += `**미래의 당신:** ${futureCard.name} 카드는 이 상황이 어떤 결과로 이어질 수 있는지를 보여줍니다. ${futureInterpretation}\n\n`;
        summary += "**총평:**\n";
        summary += generateFinalInterpretation(pastCard, presentCard, futureCard) + "\n";
    
        summaryText.innerHTML = summary.replace(/\n/g, '<br>');
        summaryModal.style.display = 'block';
    }
    
    function generateFinalInterpretation(past, present, future) {
        const interpretations = {
            positive: "긍정적인 흐름을 타고 있습니다. 과거의 경험을 발판 삼아 현재의 기회를 잘 활용한다면, 미래에는 더욱 밝은 결과를 기대할 수 있습니다.",
            negative: "어려운 상황에 처해있지만, 희망을 잃지 마세요. 과거의 어려움을 교훈 삼아 현재의 문제에 신중하게 접근한다면, 미래에는 상황이 개선될 가능성이 있습니다.",
            mixed: "과거의 경험이 현재에 영향을 미치고 있으며, 미래는 당신의 선택에 따라 달라질 것입니다. 긍정적인 마음으로 현재에 집중하고, 현명한 결정을 내리는 것이 중요합니다.",
        };
    
        let score = 0;
        if (!past.isReversed) score++;
        if (!present.isReversed) score++;
        if (!future.isReversed) score++;
    
        if (score >= 2) {
            return interpretations.positive;
        } else if (score <= 1) {
            return interpretations.negative;
        } else {
            return interpretations.mixed;
        }
    }

    async function shareReading() {
        const personalizedText = generatePersonalizedInterpretation(userQuestion, currentCardData, currentCardData.isReversed).replace(/<br>/g, '\n');
        const direction = currentCardData.isReversed ? '(역방향)' : '(정방향)';

        const shareData = {
            title: '나의 타로 리딩',
            text: `나의 질문: "${userQuestion}"

내가 뽑은 카드: ${currentCardData.name} ${direction}!

${personalizedText}`,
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
        summaryModal.style.display = 'none';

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
    closeSummaryModal.addEventListener('click', () => {
        summaryModal.style.display = 'none';
        resetBtn.classList.remove('hidden');
    });
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
        if (event.target === summaryModal) {
            summaryModal.style.display = 'none';
            resetBtn.classList.remove('hidden');
        }
    });
});
