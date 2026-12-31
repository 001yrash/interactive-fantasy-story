// 이야기 시작
function startStory() {

    document.getElementById("chapter").innerText = "제1장: 운명의 시작";

    document.getElementById("story").innerText =
        "왕국의 운명이 흔들리기 시작했다.\n\n" +
        "왕실에는 알 수 없는 소문이 퍼지고,\n" +
        "국경에서는 적국의 움직임이 포착되었다.\n\n" +
        "당신은 앞으로 여러 선택을 하게 될 것이다.\n\n" +
        "※ 중간 스토리와 선택지는 현재 구상 중입니다.";

    document.getElementById("choices").innerHTML = `
        <h3>엔딩 미리보기</h3>

        <button onclick="showEnding(1)">국가 멸망</button>
        <button onclick="showEnding(2)">태평성대</button>
        <button onclick="showEnding(3)">적국 침략</button>
        <button onclick="showEnding(4)">숨겨진 신분</button>
        <button onclick="showEnding(5)">독살</button>
        <button onclick="showEnding(6)">폭군</button>
    `;
}


// 엔딩 내용
function showEnding(number) {

    let title = "";
    let story = "";

    if (number === 1) {
        title = "엔딩 1: 국가 멸망";

        story =
            "왕국은 끝없는 혼란 속에서 무너졌다.\n\n" +
            "왕실의 권위는 사라졌고, 백성들은 고향을 떠났다.\n\n" +
            "한때 찬란했던 왕국은 이제 역사 속 기록으로만 남게 되었다.";
    }

    else if (number === 2) {
        title = "엔딩 2: 태평성대";

        story =
            "오랜 갈등 끝에 왕국에는 평화가 찾아왔다.\n\n" +
            "백성들은 전쟁의 두려움 없이 살아갈 수 있었고,\n" +
            "왕국은 새로운 번영의 시대를 맞이했다.\n\n" +
            "사람들은 이 시대를 태평성대라 불렀다.";
    }

    else if (number === 3) {
        title = "엔딩 3: 적국 침략";

        story =
            "국경을 넘어 적국의 군대가 진격하기 시작했다.\n\n" +
            "왕국은 예상하지 못한 전쟁에 휘말렸고,\n" +
            "평화롭던 도시는 혼란에 빠졌다.\n\n" +
            "왕국의 운명은 다시 불확실해졌다.";
    }

    else if (number === 4) {
        title = "엔딩 4: 숨겨진 신분";

        story =
            "오랫동안 감춰져 있던 비밀이 밝혀졌다.\n\n" +
            "당신은 평범한 사람이 아니었다.\n\n" +
            "당신의 혈통은 왕국의 역사와 깊이 연결되어 있었다.\n\n" +
            "이제 왕국의 미래는 당신의 손에 달려 있었다.";
    }

    else if (number === 5) {
        title = "엔딩 5: 독살";

        story =
            "왕궁에서 열린 연회가 끝난 뒤,\n" +
            "왕이 갑작스럽게 세상을 떠났다.\n\n" +
            "왕의 죽음에는 누군가의 음모가 숨겨져 있었다.\n\n" +
            "진실이 밝혀지기도 전에 왕국은 권력 다툼에 빠져들었다.";
    }

    else if (number === 6) {
        title = "엔딩 6: 폭군";

        story =
            "새로운 왕이 왕좌에 올랐다.\n\n" +
            "처음에는 모두가 새로운 시대를 기대했다.\n\n" +
            "그러나 왕은 점차 권력에 집착하기 시작했고,\n" +
            "왕국은 두려움과 억압 속에 놓이게 되었다.\n\n" +
            "사람들은 그를 폭군이라 부르게 되었다.";
    }

    document.getElementById("chapter").innerText = title;
    document.getElementById("story").innerText = story;

    document.getElementById("choices").style.display = "none";
    document.getElementById("restart").style.display = "inline-block";
}


// 처음부터 다시 시작
function restartStory() {
    location.reload();
}
