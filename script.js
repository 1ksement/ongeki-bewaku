const DATA_URL = "https://reiwa.f5.si/ongeki_record.json";
let music;
async function loadSongs() {
    const response = await fetch(DATA_URL);
    const songs = await response.json();
    console.log(songs);
    music=songs;
}
async function main(){
    await loadSongs();
        B.addEventListener("click", function() {
    let url="https://docs.google.com/spreadsheets/d/e/2PACX-1vR-xFBh8uLNXI3zvSoGnPP0hw1jU4PlliD3O6kcBDn4eD2uOsyIJuiuOOtiKSEPe1qkSikQWh9BJeNN/pub?output=csv&gid=0";
    generate(url, "best-songs", 51);
    BS.style.display = "grid";
    NS.style.display = "none";
    bletter.style.display = "block";
    nletter.style.display = "none";
    target= BS;
    filename="べスト枠.png";
});
N.addEventListener("click", function() {
    let url="https://docs.google.com/spreadsheets/d/e/2PACX-1vR-xFBh8uLNXI3zvSoGnPP0hw1jU4PlliD3O6kcBDn4eD2uOsyIJuiuOOtiKSEPe1qkSikQWh9BJeNN/pub?output=csv&gid=1127184802";
    generate(url, "new-songs", 11);
    BS.style.display = "none";
    NS.style.display = "grid";
    bletter.style.display = "none";
    nletter.style.display = "block";
    target= NS;
    filename="新曲枠.png";
});
A.addEventListener("click", function() {
    let url=["https://docs.google.com/spreadsheets/d/e/2PACX-1vR-xFBh8uLNXI3zvSoGnPP0hw1jU4PlliD3O6kcBDn4eD2uOsyIJuiuOOtiKSEPe1qkSikQWh9BJeNN/pub?output=csv&gid=0","https://docs.google.com/spreadsheets/d/e/2PACX-1vR-xFBh8uLNXI3zvSoGnPP0hw1jU4PlliD3O6kcBDn4eD2uOsyIJuiuOOtiKSEPe1qkSikQWh9BJeNN/pub?output=csv&gid=1127184802"];
    generate(url[0], "best-songs", 51);
    generate(url[1], "new-songs", 11);
    BS.style.display = "grid";
    NS.style.display = "grid";
    a.style.display = "flex";
    bletter.style.display = "block";
    nletter.style.display = "block";
    target= a;
    filename="ベ枠＋新曲.png";
});
}
main();
const IMAGE_URL_BASE = "https://reiwa.f5.si/jackets/ongeki/";
function getJacket(song) {
return IMAGE_URL_BASE + song.img + ".webp";
}
function generate(url, id, numb) {
    fetch(url)
    .then(function(response){
        return response.text();
    })
    .then(function(data){
        let rows = Papa.parse(data).data;
        let list =document.getElementById(id);
        list.innerHTML = "";
        for (let i = 1; i < numb; i++) {
            let cells = rows[i];
            let cut=cells[2];
            cut=cut.replaceAll(",","");
            console.log(cells[0],cut,cells[5],cells[3],cells[4],cells[6],cells[1]);
            const song = music.find(function(item) {
            return item.title === cells[0];
            });
            console.log(cells[0], song);
            let CLEAR=cells[3];
            let dfc;
                if(cells[1]==='MASTER'){
                    dfc='Master'
                }
                else if(cells[1]==='EXPERT'){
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
                    CLEAR='##';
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
                        <h2 id=number>#${i}</h2>
                        <h1 id=dif>${cells[5]}</h1>
                        <h3 id=allow>▼</h3>                        
                        <h3 id=rate>${cells[6]}</h3>
                        <div class='mark'>
                        <h3 id=${clear}>${CLEAR}</h3>
                        <h3 id=${bell}>${cells[4]}</h3>
                        </div>
                    </div> 
                    <div class='song-jacket'>
                        <img class=${dfc} src=${getJacket(song)} alt="ジャケット" onerror="this.src='NoImage.webp'"> 
                        <h3 id=score>${cut}</h3>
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

let savebutton = document.getElementById("save-img");
savebutton.addEventListener("click", function() {
    let newwindow = window.open("", "_blank");
    html2canvas(target).then(function(canvas){
            canvas.toBlob(function(blob) {
            let imageURL = URL.createObjectURL(blob);
            newwindow.location.href = imageURL;
            });
        });
});
