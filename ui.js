// 문제 번호 생성
function createNumberList(){

    let html="";

    quizData.forEach((q,index)=>{

        let fav = 
        isFavorite(q.id)
        ? "favorite"
        : "";



        // ★ 추가: 저장된 메모가 있으면 memo 클래스 추가
        let memoVal = localStorage.getItem("memo_" + q.id);
        let memoClass = (memoVal && memoVal.trim() !== "") ? "has-memo" : "";

        html += `

       <div class="number-btn ${fav} ${memoClass}"

        id="num-${index}"

        onclick="moveQuestion(${index})">

        ${q.number || index+1}

        </div>

        `;

    });

    document.getElementById("numberList").innerHTML =
    html;

}







// 문제 번호 색상 업데이트
function updateNumber(){

    quizData.forEach((q,index)=>{

        let box =
        document.getElementById(
            "num-"+index
        );

        if(!box) return;

        box.classList.remove(
            "active",
            "correct",
            "wrong",
            "favorite",
             "special",
            "has-memo" // ★ 추가: 기존 클래스 초기화 시 has-memo도 포함
        );

        if(index===current){

            box.classList.add(
                "active"
            );

        }

        if(answerResult[index]===true){

            box.classList.add(
                "correct"
            );

        }

        if(answerResult[index]===false){

            box.classList.add(
                "wrong"
            );

        }

        if(isFavorite(q.id)){

            box.classList.add(
                "favorite"
            );

        }



        // ★ 추가: 현재 메모가 존재하면 has-memo 클래스 유지
        let memoVal = localStorage.getItem("memo_" + q.id);
        if(memoVal && memoVal.trim() !== ""){
            box.classList.add("has-memo");
        }

    });

}







// 진행률 표시

function updateProgress(){


    let total =
    quizData.length;



    let now =
    current+1;



    document.getElementById(
        "progressText"
    ).innerHTML =


    `문제 ${now} / ${total}`;



    let percent =
    (now/total)*100;



    document.getElementById(
        "progressBar"
    ).style.width =
    percent+"%";



}








// 정답/오답 개수 표시

function updateStatus(){


    let correct=0;

    let wrong=0;



    answerResult.forEach(result=>{


        if(result===true){

            correct++;

        }


        if(result===false){

            wrong++;

        }


    });



    document.getElementById(
        "scoreStatus"
    ).innerHTML =


    `정답 : ${correct} | 오답 : ${wrong}`;



}








// 보기 색상 처리

function showAnswerResult(){



    let choices =
    document.querySelectorAll(
        ".choice"
    );



    let q =
    quizData[current];



    choices.forEach((choice,index)=>{


        choice.classList.remove(
            "correct-answer",
            "wrong-answer"
        );



        if(index===q.a){


            choice.classList.add(
                "correct-answer"
            );


        }



        if(
            userAnswer[current]===index
            &&
            index!==q.a
        ){


            choice.classList.add(
                "wrong-answer"
            );


        }



    });


}








// 결과 출력

function showResult(score,total){


    let rate =
    Math.round(
        score/total*100
    );



    document.getElementById(
        "result"
    ).innerHTML =



    `

    <h2>시험 종료</h2>


    <p>

    점수 :
    ${score} / ${total}

    </p>


    <p>

    정답률 :
    ${rate}%

    </p>


    <button onclick="retryWrong()">

    🔴 오답 다시 풀기

    </button>


    `;



}








// 시험 기록 표시

function showHistory(){


    let history =
    getHistory();



    let html =
    "<h3>시험 기록</h3>";



    history.forEach(item=>{


        html += `


        <p>

        ${item.date}

        |

        ${item.score}/${item.total}

        |

        ${item.rate}%

        </p>


        `;


    });



    document.getElementById(
        "history"
    ).innerHTML =
    html;


}








// 검색

function searchQuestion(){

    let keyword =
    document.getElementById("searchInput").value.trim();


    if(keyword===""){

        startMode("all");

        return;

    }


    quizData =
    quiz.filter(q =>

        q.q.includes(keyword) ||

        q.c.some(choice =>
            choice.includes(keyword)
        ) ||

        q.explain.includes(keyword)

    );


    if(quizData.length===0){

        showToast("검색 결과가 없습니다.");

        return;

    }


    current=0;

    createNumberList();

    showQuestion();

}