function generate(url, id, numb,) {
    fetch(url)
    .then(function(response){
        return response.text();
    })
    .then(function(data){
        let rows = data.split("\n");
        let list =document.getElementById(id);
        list.innerHTML = "";
        let Average=rows[0].split(",")[11];
        for (let i = 0; i < numb; i++) {
            let cells = rows[i].split(",");
            console.log(cells[0],cells[1],cells[2],cells[3],cells[4],cells[5],cells[6]);
            let dfc;
                if(cells[6]==='master'){
                    dfc='Master'
                }
                else if(cells[6]==='expert'){
                    dfc='Expert'
                }
                else{
                    dfc='Lunatic'
                }
            let clear;
                if(cells[3]==='AB'){
                    clear='AllBreak'
                }
                else if(cells[3]==='FC'){
                    clear='FullCombo'
                }
                else{
                    clear='none'
                }  
            let bell;
                if(cells[4]==='FB'){
                    bell='Fullbell'
                }
                else{
                    bell='no'
                }
            list.innerHTML +=`
            <div class='song-card'>
                <div class='song-info'>
                    <div class='song-details'>
                        <h2 id=number>#${i+1}</h2>
                        <h1 id=dif>${cells[2]}</h1>
                        <h3 id=allow>▼</h3>                        
                        <h3 id=rate>${cells[5]}</h3>
                        <div class='mark'>
                        <h3 id=${clear}>${cells[3]}</h3>
                        <h3 id=${bell}>${cells[4]}</h3>
                        </div>
                    </div> 
                    <div class='song-jacket'>
                        <img class=${dfc} src="画像/オンゲキジャケ/${cells[0]}.webp" alt="ジャケット" onerror="this.src='画像/オンゲキジャケ/NoImage.webp'"> 
                        <h3 id=score>${cells[1]}</h3>
                    </div>
                </div>
                <hr>
                <h2 id=song-name>${cells[0]}</h2>
            </div>`;
        }
    }
)};
let B = document.getElementById("best");
let N = document.getElementById("new");
let A = document.getElementById("all");
let b = document.getElementById("best-songs");
let n = document.getElementById("new-songs");
let a = document.getElementById("all-songs");
let BS = document.getElementById("BEST-SONGS");
let NS = document.getElementById("NEW-SONGS");
let bletter = document.getElementById("Bletter");
let nletter = document.getElementById("Nletter");
let target;
let filename;
B.addEventListener("click", function() {
    let url="https://docs.google.com/spreadsheets/d/1T9r9c3Q2Rlies8tMrluHP3fDuPPzX3j14i8H-1PMa2Q/export?format=csv&gid=0";
    generate(url, "best-songs", 50);
    BS.style.display = "grid";
    NS.style.display = "none";
    bletter.style.display = "block";
    nletter.style.display = "none";
    target= BS;
    filename="べスト枠.png";
});
N.addEventListener("click", function() {
    let url="https://docs.google.com/spreadsheets/d/1T9r9c3Q2Rlies8tMrluHP3fDuPPzX3j14i8H-1PMa2Q/export?format=csv&gid=799471834";
    generate(url, "new-songs", 10);
    BS.style.display = "none";
    NS.style.display = "grid";
    bletter.style.display = "none";
    nletter.style.display = "block";
    target= NS;
    filename="新曲枠.png";
});
A.addEventListener("click", function() {
    let url=["https://docs.google.com/spreadsheets/d/1T9r9c3Q2Rlies8tMrluHP3fDuPPzX3j14i8H-1PMa2Q/export?format=csv&gid=0","https://docs.google.com/spreadsheets/d/1T9r9c3Q2Rlies8tMrluHP3fDuPPzX3j14i8H-1PMa2Q/export?format=csv&gid=799471834"];
    generate(url[0], "best-songs", 50);
    generate(url[1], "new-songs", 10);
    BS.style.display = "grid";
    NS.style.display = "grid";
    a.style.display = "flex";
    bletter.style.display = "block";
    nletter.style.display = "block";
    target= a;
    filename="ベ枠＋新曲.png";
});
let savebutton = document.getElementById("save-img");
savebutton.addEventListener("click", function() {
    let newwindow = window.open("", "_blank");
    console.log("幅：" + target.offsetWidth);
    console.log("高さ：" + target.offsetHeight);

    html2canvas(target,{
        scale:1,
        onclone: function(clonedDoc) {
            let clonedTarget = clonedDoc.getElementById(target.id);
            console.log("複製後の幅：" + clonedTarget.offsetWidth);
            console.log("複製後の高さ：" + clonedTarget.offsetHeight);
        }
        }).then(function(canvas){
            console.log("画像の幅：" + canvas.width);
            console.log("画像の高さ：" + canvas.height);
            canvas.toBlob(function(blob) {
            let imageURL = URL.createObjectURL(blob);
            newwindow.location.href = imageURL;
            });
        });
});
