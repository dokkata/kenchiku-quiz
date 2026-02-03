// 問題データベース（初級3問、中級4問、上級3問）
const questionDatabase = {
    beginner: [
        {
            question: "建築基準法が制定されたのは何年ですか？",
            options: ["1945年", "1950年", "1960年", "1970年"],
            correct: 1,
            explanation: "建築基準法は1950年（昭和25年）に制定されました。戦後の建築物の安全確保を目的としています。"
        },
        {
            question: "建築物の敷地は、原則として幅何メートル以上の道路に2メートル以上接していなければなりませんか？",
            options: ["2メートル", "3メートル", "4メートル", "6メートル"],
            correct: 2,
            explanation: "接道義務により、原則として幅4メートル以上の道路に2メートル以上接する必要があります。"
        },
        {
            question: "「建ぺい率」とは何を制限するものですか？",
            options: ["建物の高さ", "敷地に対する建築面積の割合", "建物の階数", "建物の色"],
            correct: 1,
            explanation: "建ぺい率は、敷地面積に対する建築面積の割合を制限し、空地を確保するための規定です。"
        },
        {
            question: "建築基準法の規定は、大きく「単体規定」と何に分けられますか？",
            options: ["防火規定", "集団規定", "構造規定", "設備規定"],
            correct: 1,
            explanation: "建築基準法は「単体規定」（個別の安全性）と「集団規定」（市街地環境）に分けられます。"
        },
        {
            question: "用途地域は全部で何種類ありますか？",
            options: ["10種類", "11種類", "12種類", "13種類"],
            correct: 3,
            explanation: "用途地域は13種類（住居系8、商業系2、工業系3）に分類されています。"
        }
    ],
    intermediate: [
        {
            question: "建ぺい率80%の地域で、防火地域内に耐火建築物を建てる場合の建ぺい率はどうなりますか？",
            options: ["80%のまま", "90%になる", "100%（制限なし）になる", "70%になる"],
            correct: 2,
            explanation: "建ぺい率80%の地域で、防火地域内の耐火建築物は建ぺい率の制限がなくなり、100%まで建築可能です。"
        },
        {
            question: "「容積率」の計算式として正しいものはどれですか？",
            options: [
                "建築面積 ÷ 敷地面積 × 100",
                "延べ床面積 ÷ 敷地面積 × 100",
                "敷地面積 ÷ 建築面積 × 100",
                "建物高さ ÷ 敷地面積 × 100"
            ],
            correct: 1,
            explanation: "容積率 = (延べ床面積 ÷ 敷地面積) × 100 で計算します。建物の立体的な規模を制限する指標です。"
        },
        {
            question: "建築基準法で定義される「主要構造部」に含まれないものはどれですか？",
            options: ["壁", "柱", "階段", "間仕切り壁"],
            correct: 3,
            explanation: "主要構造部は壁、柱、床、梁、屋根、階段を指します。間仕切り壁、間柱などは含まれません。"
        },
        {
            question: "特定行政庁が指定する角地の場合、建ぺい率は何%加算されますか？",
            options: ["5%", "10%", "15%", "20%"],
            correct: 1,
            explanation: "特定行政庁が指定する角地では、建ぺい率が10%加算されます。防火地域の耐火建築物と合わせて最大20%加算可能です。"
        },
        {
            question: "準防火地域内で耐火建築物または準耐火建築物を建てる場合、建ぺい率は何%加算されますか？",
            options: ["5%", "10%", "15%", "加算されない"],
            correct: 1,
            explanation: "2019年の法改正により、準防火地域内の耐火建築物・準耐火建築物も建ぺい率が10%緩和されるようになりました。"
        },
        {
            question: "隣地高さ制限において、住居系地域で高さ何メートルを超える部分から制限が適用されますか？",
            options: ["10メートル", "15メートル", "20メートル", "31メートル"],
            correct: 2,
            explanation: "住居系地域では高さ20メートル、その他の地域では31メートルを超える部分から隣地高さ制限が適用されます。"
        }
    ],
    advanced: [
        {
            question: "前面道路の幅員が12メートル未満の場合、容積率の算定で用いる前面道路幅員に乗じる係数（住居系地域）はいくつですか？",
            options: ["4/10", "6/10", "8/10", "10/10"],
            correct: 0,
            explanation: "住居系地域では前面道路幅員 × 4/10、その他の地域では × 6/10 が容積率の上限となります（指定容積率と比較して小さい方）。"
        },
        {
            question: "建築確認が不要な建築物（新築）はどれですか？（防火地域・準防火地域外）",
            options: [
                "木造2階建て、延べ面積150㎡の住宅",
                "鉄骨造平屋建て、延べ面積180㎡の倉庫",
                "木造平屋建て、延べ面積90㎡の物置",
                "すべて建築確認が必要"
            ],
            correct: 2,
            explanation: "防火地域・準防火地域外では、木造で2階以下、延べ面積500㎡以下、高さ13m以下、軒高9m以下かつ特殊建築物でない場合、新築でも確認不要となる場合があります（都市計画区域外等の条件による）。ただし、多くの地域では確認が必要です。"
        },
        {
            question: "北側斜線制限が適用される用途地域の組み合わせとして正しいものはどれですか？",
            options: [
                "第一種低層住居専用地域、第二種低層住居専用地域のみ",
                "第一種・第二種低層住居専用地域、第一種・第二種中高層住居専用地域",
                "すべての住居系地域",
                "工業地域を除くすべての用途地域"
            ],
            correct: 1,
            explanation: "北側斜線制限は、第一種・第二種低層住居専用地域、第一種・第二種中高層住居専用地域に適用されます。"
        },
        {
            question: "日影規制（日影による中高層の建築物の制限）の測定面の高さは、第一種・第二種低層住居専用地域では地盤面から何メートルですか？",
            options: ["1.5メートル", "4メートル", "6.5メートル", "10メートル"],
            correct: 0,
            explanation: "第一種・第二種低層住居専用地域では地盤面から1.5メートル、その他の地域では4メートルまたは6.5メートルの高さで日影を測定します。"
        },
        {
            question: "耐火建築物としなければならない特殊建築物の床面積の基準（法27条）として正しいものはどれですか？（階数によらず）",
            options: [
                "劇場：客席部分200㎡以上",
                "病院：2階の床面積300㎡以上",
                "共同住宅：3階以上の階の床面積200㎡以上",
                "すべて正しい"
            ],
            correct: 3,
            explanation: "法27条により、一定規模以上の特殊建築物は耐火建築物等としなければなりません。用途と規模により基準が異なります。"
        }
    ]
};

// アプリの状態管理
let currentQuestionIndex = 0;
let dailyQuestions = [];
let userAnswers = [];
let stats = {
    totalAnswered: 0,
    correctCount: 0,
    incorrectQuestions: []
};

// ローカルストレージからデータを読み込み
function loadData() {
    const savedStats = localStorage.getItem('quizStats');
    if (savedStats) {
        stats = JSON.parse(savedStats);
    }
    updateStatsDisplay();
}

// データを保存
function saveData() {
    localStorage.setItem('quizStats', JSON.stringify(stats));
    localStorage.setItem('lastUpdate', getCurrentDateKey());
    localStorage.setItem('dailyQuestions', JSON.stringify(dailyQuestions));
    localStorage.setItem('userAnswers', JSON.stringify(userAnswers));
}

// 日付キーを取得（YYYY-MM-DD形式）
function getCurrentDateKey() {
    const now = new Date();
    return now.toISOString().split('T')[0];
}

// 現在の更新時間帯を取得（06:00または17:00）
function getCurrentUpdateTime() {
    const now = new Date();
    const hour = now.getHours();
    
    if (hour >= 17 || hour < 6) {
        return '17:00';
    } else {
        return '06:00';
    }
}

// 次の更新時刻を計算
function getNextUpdateTime() {
    const now = new Date();
    const hour = now.getHours();
    
    if (hour >= 17) {
        // 翌日の6時
        const next = new Date(now);
        next.setDate(next.getDate() + 1);
        next.setHours(6, 0, 0, 0);
        return next;
    } else if (hour >= 6) {
        // 今日の17時
        const next = new Date(now);
        next.setHours(17, 0, 0, 0);
        return next;
    } else {
        // 今日の6時
        const next = new Date(now);
        next.setHours(6, 0, 0, 0);
        return next;
    }
}

// 問題を生成（復習問題を優先）
function generateDailyQuestions() {
    const today = getCurrentDateKey();
    const lastUpdate = localStorage.getItem('lastUpdate');
    const savedQuestions = localStorage.getItem('dailyQuestions');
    
    // 同じ更新時間帯なら保存された問題を使用
    if (lastUpdate === today && savedQuestions) {
        dailyQuestions = JSON.parse(savedQuestions);
        const savedAnswers = localStorage.getItem('userAnswers');
        if (savedAnswers) {
            userAnswers = JSON.parse(savedAnswers);
        }
        return;
    }
    
    // 新しい問題セットを生成
    dailyQuestions = [];
    userAnswers = [];
    
    // 5日前の間違えた問題を取得
    const reviewQuestions = getReviewQuestions();
    
    // 復習問題を追加
    dailyQuestions = dailyQuestions.concat(reviewQuestions);
    
    // 残りの問題を難易度別に追加
    const remainingCount = 10 - dailyQuestions.length;
    
    if (remainingCount > 0) {
        // 初級3問、中級4問、上級3問の比率で調整
        const beginnerCount = Math.min(3, remainingCount);
        const intermediateCount = Math.min(4, remainingCount - beginnerCount);
        const advancedCount = remainingCount - beginnerCount - intermediateCount;
        
        dailyQuestions = dailyQuestions.concat(
            selectRandomQuestions(questionDatabase.beginner, beginnerCount, 'beginner')
        );
        dailyQuestions = dailyQuestions.concat(
            selectRandomQuestions(questionDatabase.intermediate, intermediateCount, 'intermediate')
        );
        dailyQuestions = dailyQuestions.concat(
            selectRandomQuestions(questionDatabase.advanced, advancedCount, 'advanced')
        );
    }
    
    // 問題をシャッフル
    shuffleArray(dailyQuestions);
    
    saveData();
}

// 復習問題を取得（5日前に間違えた問題）
function getReviewQuestions() {
    const today = new Date();
    const fiveDaysAgo = new Date(today);
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
    const targetDate = fiveDaysAgo.toISOString().split('T')[0];
    
    const reviewQuestions = stats.incorrectQuestions.filter(q => 
        q.date === targetDate
    );
    
    return reviewQuestions.map(q => q.question);
}

// ランダムに問題を選択
function selectRandomQuestions(questions, count, difficulty) {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count).map(q => ({
        ...q,
        difficulty: difficulty
    }));
}

// 配列をシャッフル
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// 問題を表示
function displayQuestion() {
    const question = dailyQuestions[currentQuestionIndex];
    const container = document.getElementById('question-container');
    
    // 復習問題の通知
    const reviewNotice = document.getElementById('review-notice');
    const isReview = isReviewQuestion(question);
    if (isReview) {
        reviewNotice.innerHTML = '<div class="review-notice">📚 この問題は5日前に間違えた復習問題です</div>';
    } else {
        reviewNotice.innerHTML = '';
    }
    
    const difficultyClass = `difficulty-${question.difficulty}`;
    const difficultyLabel = {
        'beginner': '初級',
        'intermediate': '中級',
        'advanced': '上級'
    }[question.difficulty];
    
    const answered = userAnswers[currentQuestionIndex] !== undefined;
    
    container.innerHTML = `
        <div class="question-card">
            <span class="difficulty-badge ${difficultyClass}">${difficultyLabel}</span>
            <div class="question-number">問題 ${currentQuestionIndex + 1} / ${dailyQuestions.length}</div>
            <div class="question-text">${question.question}</div>
            <div class="options">
                ${question.options.map((option, index) => {
                    let classes = 'option';
                    if (answered) {
                        classes += ' disabled';
                        if (index === question.correct) {
                            classes += ' correct';
                        } else if (index === userAnswers[currentQuestionIndex]) {
                            classes += ' incorrect';
                        }
                    }
                    return `<div class="${classes}" onclick="selectOption(${index})">${option}</div>`;
                }).join('')}
            </div>
            ${answered ? `
                <div class="feedback ${userAnswers[currentQuestionIndex] === question.correct ? 'correct' : 'incorrect'} show">
                    <strong>${userAnswers[currentQuestionIndex] === question.correct ? '✓ 正解！' : '✗ 不正解'}</strong><br>
                    ${question.explanation}
                </div>
            ` : ''}
        </div>
    `;
    
    updateNavButtons();
    updateProgress();
}

// 復習問題かチェック
function isReviewQuestion(question) {
    const today = new Date();
    const fiveDaysAgo = new Date(today);
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
    const targetDate = fiveDaysAgo.toISOString().split('T')[0];
    
    return stats.incorrectQuestions.some(q => 
        q.date === targetDate && q.question.question === question.question
    );
}

// 選択肢を選択
function selectOption(index) {
    if (userAnswers[currentQuestionIndex] !== undefined) return;
    
    const question = dailyQuestions[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = index;
    
    // 統計を更新
    stats.totalAnswered++;
    if (index === question.correct) {
        stats.correctCount++;
    } else {
        // 間違えた問題を記録
        stats.incorrectQuestions.push({
            date: getCurrentDateKey(),
            question: question
        });
    }
    
    saveData();
    updateStatsDisplay();
    displayQuestion();
}

// 次の問題へ
function nextQuestion() {
    if (currentQuestionIndex < dailyQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        showResults();
    }
}

// 前の問題へ
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

// ナビゲーションボタンを更新
function updateNavButtons() {
    document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
    const nextBtn = document.getElementById('next-btn');
    if (currentQuestionIndex === dailyQuestions.length - 1) {
        nextBtn.textContent = '結果を見る';
    } else {
        nextBtn.textContent = '次へ →';
    }
}

// 進捗バーを更新
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / dailyQuestions.length) * 100;
    document.getElementById('header-progress').style.width = progress + '%';
}

// 統計表示を更新
function updateStatsDisplay() {
    document.getElementById('total-answered').textContent = stats.totalAnswered;
    document.getElementById('correct-count').textContent = stats.correctCount;
    const accuracy = stats.totalAnswered > 0 
        ? Math.round((stats.correctCount / stats.totalAnswered) * 100)
        : 0;
    document.getElementById('accuracy-rate').textContent = accuracy + '%';
}

// 結果を表示
function showResults() {
    const todayCorrect = userAnswers.filter((ans, idx) => 
        ans === dailyQuestions[idx].correct
    ).length;
    
    document.getElementById('quiz-content').style.display = 'none';
    document.getElementById('result-screen').classList.add('show');
    
    document.getElementById('final-score').textContent = `${todayCorrect} / ${dailyQuestions.length}`;
    
    const percentage = Math.round((todayCorrect / dailyQuestions.length) * 100);
    let message = '';
    
    if (percentage === 100) {
        message = '🎉 完璧です！全問正解おめでとうございます！';
    } else if (percentage >= 80) {
        message = '👏 素晴らしい！よく理解されています！';
    } else if (percentage >= 60) {
        message = '👍 良い結果です！復習を続けましょう！';
    } else {
        message = '📚 もう一度復習して理解を深めましょう！';
    }
    
    const nextUpdate = getNextUpdateTime();
    const hours = Math.floor((nextUpdate - new Date()) / (1000 * 60 * 60));
    message += `<br><br>次回の更新まで約${hours}時間です。`;
    
    document.getElementById('result-message').innerHTML = message;
}

// 更新情報を表示
function updateHeaderInfo() {
    const now = new Date();
    const nextUpdate = getNextUpdateTime();
    const diff = nextUpdate - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    const updateTime = getCurrentUpdateTime();
    document.getElementById('update-info').textContent = 
        `${updateTime}更新 | 次回更新まであと${hours}時間${minutes}分`;
}

// アプリ初期化
function initApp() {
    loadData();
    generateDailyQuestions();
    displayQuestion();
    updateHeaderInfo();
    
    // 1分ごとに更新情報を更新
    setInterval(updateHeaderInfo, 60000);
    
    // 自動更新チェック（1分ごと）
    setInterval(() => {
        const today = getCurrentDateKey();
        const lastUpdate = localStorage.getItem('lastUpdate');
        if (lastUpdate !== today) {
            // 新しい日になった場合、リロード
            location.reload();
        }
    }, 60000);
}

// アプリ起動
window.addEventListener('load', initApp);
