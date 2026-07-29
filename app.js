let quizData = [...quiz];

let current = 0;

let userAnswer = [];

let answerResult = [];

let mode = "all";

let remainTime = 60 * 60;

let timer;





window.onload = function(){


    startMode("all");


    startTimer();


    document.addEventListener(
        "keydown",
        keyboardControl
    );


};







// 모드 시작

function startMode(type){


    mode = type;



    if(type==="all"){


        quizData=[...quiz];


    }



    if(type==="random"){


        quizData=[...quiz];


        quizData.sort(
            ()=>Math.random()-0.5
        );


    }



    if(type==="wrong"){


    let wrong =
    getWrong();


    quizData =
    quiz.filter(
        q=>wrong.includes(q.id)
    );


}



    if(type==="favorite"){


        let fav =
        getFavorites();



        quizData =
        quiz.filter(
            q=>fav.includes(q.id)
        );


    }


if(type==="checked"){

    let checked =
    getspecial();

    quizData =
    quiz.filter(
        q=>checked.includes(q.id)
    );

}

    if(quizData.length===0){


        alert(
            "문제가 없습니다."
        );


        return;

    }



    current=0;

    userAnswer=[];

    answerResult=[];



    createNumberList();


    showQuestion();


}








// 문제 표시

function showQuestion(){



    let q =
    quizData[current];



    document.getElementById(
        "number"
    ).innerHTML =


`문제 ${q.number || current+1} / ${quizData.length}`




    document.getElementById(
        "question"
    ).innerHTML =
    q.q;




    let html="";




    q.c.forEach((choice,index)=>{


        let selected="";


        if(
            userAnswer[current]===index
        ){

            selected="selected";

        }




        html += `


        <div class="choice ${selected}"


        onclick="selectAnswer(${index})">


        ${index+1}. ${choice}


        </div>


        `;


    });




    document.getElementById(
        "choices"
    ).innerHTML =
    html;




  let feedback = document.getElementById("feedback");

if(feedback){

    feedback.innerHTML="";

}


// 해당 문제 기록 표시
let history = getAnswerHistory();

let record = history[q.id] || {
    correct:0,
    wrong:0
};


let wrongCount =
document.getElementById("wrongCount");


if(wrongCount){

    wrongCount.innerHTML =
    `
    📊 이 문제 기록  
    정답 ${record.correct}회 / 오답 ${record.wrong}회
    `;

}


updateNumber();

updateProgress();

updateStatus();

loadMemo();

}






// 보기 선택

function selectAnswer(index){


    if(
        answerResult[current]!==undefined
    ){

        return;

    }



    userAnswer[current]=index;



    showQuestion();


}








// 정답 확인

function checkAnswer(){



    let answer =
    userAnswer[current];



    if(answer===undefined){


        alert(
            "답을 선택하세요."
        );


        return;


    }



    let q =
    quizData[current];



    if(answer===q.a){



        answerResult[current]=true;

saveAnswerHistory(q.id,true);



        document.getElementById(
            "feedback"
        ).innerHTML =



        `

        <h3 class="correct-text">

        🟢 정답입니다!

        </h3>


    <p>

${q.explain.replace(/([.!?])\s+/g, "$1\n")}

</p>


        `;



    }

   
else{


    answerResult[current]=false;

    saveAnswerHistory(q.id,false);

    addWrong(q.id);


    document.getElementById(
        "feedback"
    ).innerHTML =


    `
    <h3 class="wrong-text">

    🔴 오답입니다.

    </h3>


    <p>

    정답 :
    ${q.c[q.a]}

    </p>


    <p>

    ${q.explain}

    </p>

    `;


}




    showAnswerResult();


    updateNumber();

    updateStatus();



}








// 즐겨찾기 저장

function addFavorite(){

    let q = quizData[current];


    let favorites = getFavorites();


    if(favorites.includes(q.id)){

        showToast("이미 즐겨찾기에 있습니다.");

        return;

    }


    toggleFavorite(q.id);


    createNumberList();


    showToast("⭐ 즐겨찾기에 저장되었습니다.");

}




// 즐겨찾기 해제

function removeFavorite(){

    let q = quizData[current];


    let favorites = getFavorites();


    if(!favorites.includes(q.id)){

        showToast("⭐ 즐겨찾기에 없습니다.");

        return;

    }


    toggleFavorite(q.id);


    createNumberList();


    showToast("⭐ 즐겨찾기가 해제되었습니다.");

}






// 다음 문제

function nextQuestion(){



    if(current < quizData.length-1){


        current++;


        showQuestion();


    }


}







// 이전 문제

function prevQuestion(){



    if(current>0){


        current--;


        showQuestion();


    }


}



// 문제 번호 클릭 이동

function moveQuestion(index){

    current = index;

    showQuestion();

}




// 제출

function submitTest(){



    clearInterval(timer);



    let score=0;



    quizData.forEach(
        (q,index)=>{


            if(
                userAnswer[index]===q.a
            ){

                score++;

            }


        }
    );



    saveHistory(
        score,
        quizData.length
    );



    showResult(
        score,
        quizData.length
    );


    showHistory();


}








// 오답 다시 풀기

function retryWrong(){


    startMode("wrong");


}








// 키보드

function keyboardControl(e){

    // 검색창이나 메모 입력 중에는 단축키 사용 안 함
  if (
    e.target.tagName === "INPUT" ||
    e.target.tagName === "TEXTAREA"
){
    return;
}

    // 1~4 보기 선택
    if(e.key >= "1" && e.key <= "4"){
        selectAnswer(Number(e.key)-1);
    }

    switch(e.code){

        case "Space":
    e.preventDefault();
    checkAnswer();
    break;


case "KeyA":
    e.preventDefault();
    nextQuestion();
    break;


case "KeyS":
    e.preventDefault();
    addFavorite();
    break;


case "KeyD":
    e.preventDefault();
    removeFavorite();
    break;


case "KeyT":
    e.preventDefault();
    submitTest();
    break;

        case "ArrowRight":
            e.preventDefault();
            nextQuestion();
            break;

        case "ArrowLeft":
            e.preventDefault();
            prevQuestion();
            break;

 
    }

}




// 타이머

function startTimer(){



    timer =
    setInterval(()=>{


        remainTime--;



        let min =
        Math.floor(
            remainTime/60
        );



        let sec =
        remainTime%60;



        document.getElementById(
            "timer"
        ).innerHTML =


        `남은 시간 : ${min}:${sec<10?"0":""}${sec}`;




        if(remainTime<=0){


            clearInterval(timer);


            submitTest();


        }



    },1000);



}

function toggleNumberList(){

    const list = document.getElementById("numberList");

    const btn = document.getElementById("toggleNumberBtn");


    list.classList.toggle("hide");


    if(list.classList.contains("hide")){

        btn.innerHTML = "◀ 문제번호 열기";

        btn.classList.add("move");

    }
    else{

        btn.innerHTML = "▶ 문제번호 닫기";

        btn.classList.remove("move");

    }

}

function showToast(message){

    let toast =
    document.getElementById("toast");


    toast.innerHTML = message;


    toast.classList.add("show");


    setTimeout(()=>{

        toast.classList.remove("show");

    },1500);

}

// 검색창 엔터 검색

document.getElementById("searchInput").addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        searchQuestion();

    }

});

document.getElementById("searchInput").addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        searchQuiz();

    }

});

// 문제별 정답/오답 기록 저장

function saveAnswerHistory(id, correct){


    let data =
    JSON.parse(
        localStorage.getItem("answerHistory")
    ) || {};



    if(!data[id]){


        data[id]={

            correct:0,

            wrong:0

        };


    }



    if(correct){


        data[id].correct++;


    }
    else{


        data[id].wrong++;


    }



    localStorage.setItem(

        "answerHistory",

        JSON.stringify(data)

    );


}


// =========================
// 문제별 풀이 기록
// =========================


function getAnswerHistory(){

    let data =
    localStorage.getItem("answerHistory");


    return data ? JSON.parse(data) : {};

}





function saveAnswerHistory(id, correct){


    let data =
    getAnswerHistory();



    if(!data[id]){


        data[id]={

            correct:0,

            wrong:0

        };


    }



    if(correct){

        data[id].correct++;

    }
    else{

        data[id].wrong++;

    }



    localStorage.setItem(

        "answerHistory",

        JSON.stringify(data)

    );


}






// 기록 보기

function showAnswerHistory(){


    let data =
    getAnswerHistory();



    let html = `

    <h2>
    📊 문제별 풀이 기록
    </h2>

    `;



    quiz.forEach(q=>{


        let record =
        data[q.id] || {

            correct:0,

            wrong:0

        };



        let total =
        record.correct + record.wrong;



        let rate = 0;


        if(total>0){

            rate =
            Math.round(
                record.correct / total * 100
            );

        }




        html += `

        <div class="history-item">


        문제 ${q.number || q.id}


        <br>


        정답 : ${record.correct}회


        /


        오답 : ${record.wrong}회


        <br>


        정답률 : ${rate}%


        </div>


        `;


    });



let box = document.getElementById("answerHistoryBox");

if(box){
    box.innerHTML = html;
}


}







// =========================
// 많이 틀린 문제 TOP 10
// =========================


function showWrongRanking(){


    let data =
    getAnswerHistory();



    let list=[];



    quiz.forEach(q=>{


        let record =
        data[q.id];



        if(record && record.wrong>0){


            list.push({


                number:
                q.number || q.id,


                wrong:
                record.wrong


            });


        }


    });





    list.sort(

        (a,b)=>
        b.wrong-a.wrong

    );



    let html = `

    <h2>
    🔥 많이 틀린 문제 TOP 10
    </h2>

    `;



    list.slice(0,100)
    .forEach((item,index)=>{


        html += `


        <p>

        ${index+1}위

        문제 ${item.number}

        -

        오답 ${item.wrong}회


        </p>


        `;


    });



    if(list.length===0){


        html +=

        "<p>기록이 없습니다.</p>";

    }




    document.getElementById(
        "answerHistoryBox"
    ).innerHTML = html;


}
const memoBox = document.getElementById("memo");
// =========================
// 문제별 메모 저장
// =========================



function saveMemo(){
    if(!memoBox) return;
    let q = quizData[current];
    
    const memoValue = memoBox.value;

    localStorage.setItem(
        "memo_" + q.id,
        memoValue
    );

    // ★ 추가된 부분: 메모 내용이 있으면 버튼에 아이콘 표시, 없으면 제거
    let numberButtons = document.querySelectorAll('.number-btn');
    if (numberButtons[current]) {
        if (memoValue.trim() !== "") {
            numberButtons[current].classList.add("has-memo");
        } else {
            numberButtons[current].classList.remove("has-memo");
        }
    }
}



function loadMemo(){

    if(!memoBox) return;

    let q = quizData[current];

    memoBox.value =
        localStorage.getItem("memo_" + q.id) || "";

}



if(memoBox){

    memoBox.addEventListener(
        "input",
        saveMemo
    );

}

function showExplain(){

    let q = quizData[current];


    document.getElementById(
        "feedback"
    ).innerHTML =

    `
    <h3>
    📖 해설
    </h3>

    <p>
    ${q.explain}
    </p>
    `;


}

// 체크 문제 저장
function togglespecial(id){

    let special= getspecial();

    if(special.includes(id)){

        special = special.filter(
            x => x !== id
        );

        showToast("✅ 체크 해제");

    }
    else{

        special.push(id);

        showToast("✅ 체크 완료");

    }


    localStorage.setItem(
        "special",
        JSON.stringify(special)
    );


    createNumberList();

}


// 체크 목록 불러오기
function getspecial(){

    return JSON.parse(
        localStorage.getItem("special")
    ) || [];

}