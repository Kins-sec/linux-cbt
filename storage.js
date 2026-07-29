// 즐겨찾기 저장

function getFavorites(){

    let data = localStorage.getItem("favorites");

    return data ? JSON.parse(data) : [];

}



function saveFavorites(data){

    localStorage.setItem(
        "favorites",
        JSON.stringify(data)
    );

}




// 즐겨찾기 추가/삭제

function toggleFavorite(id){


    let favorites = getFavorites();



    if(favorites.includes(id)){


        favorites =
        favorites.filter(
            item => item !== id
        );


    }
    else{


        favorites.push(id);


    }



    saveFavorites(favorites);


}




// 즐겨찾기 확인

function isFavorite(id){

    let favorites=getFavorites();


    return favorites.includes(id);

}




// 오답 저장

function getWrong(){

    let data =
    localStorage.getItem("wrong");


    return data ? JSON.parse(data) : [];

}




function saveWrong(data){

    localStorage.setItem(
        "wrong",
        JSON.stringify(data)
    );

}




// 오답 추가

function addWrong(id){


    let wrong=getWrong();



    if(!wrong.includes(id)){


        wrong.push(id);


    }



    saveWrong(wrong);


}





// 오답 삭제

function clearWrong(){


    localStorage.removeItem("wrong");


}








// 시험 기록

function getHistory(){


    let data =
    localStorage.getItem("history");


    return data ? JSON.parse(data) : [];


}




function saveHistory(score,total){


    let history=getHistory();



    let record={


        date:
        new Date()
        .toLocaleString(),


        score:score,


        total:total,


        rate:
        Math.round(
            score/total*100
        )


    };



    history.unshift(record);



    localStorage.setItem(

        "history",

        JSON.stringify(history)

    );


}






// 전체 데이터 초기화

function clearAllData(){


    localStorage.clear();


    alert(
        "저장 데이터가 삭제되었습니다."
    );


    location.reload();

//체크 문제
}

function getspecial(){
    return JSON.parse(localStorage.getItem("specialQuiz")) || [];
}


function togglespecial(id){

    let special = getspecial();

    if(special.includes(id)){
        special = special.filter(v => v !== id);
    }
    else{
        special.push(id);
    }

    localStorage.setItem(
        "specialQuiz",
        JSON.stringify(special)
    );

    createNumberList();
updateNumber();
}

function getChecked(){

    return getspecial();

}