const PASSWORD = "APL2026";

let adminMode = false;
let editingIndex = null;

let players = JSON.parse(
    localStorage.getItem("aplPlayers")
) || [

{
    name:"Lefae",
    position:"Mediocampista",
    team:"Detroit Lions",
    teamLogo:
    "img/teams/dtlions.png",
    nationality:"Bolivia",
    flag:
    "img/flags/bo.webp",
    photo:
    "img/players/lefae_franchesca.jpg",
    value:230000000
},

{
    name:"Cipher",
    position:"Mediocampista",
    team:"Kansas City Chiefs",
    teamLogo:
    "img/teams/chiefs.png",
    nationality:"Paraguaya",
    flag:
    "img/flags/py.webp",
    photo:
    "img/players/cipher_young.jpg",
    value:195000000
},

{
    name:"Avery",
    position:"Mediocampista",
    team:"Club Aurich",
    teamLogo:
    "img/teams/aurich.png",
    nationality:"Perú",
    flag:
    "img/flags/pe.webp",
    photo:
    "img/players/avery.jpg",
    value:150000000
},

{
    name:"Xamnasch",
    position:"Delantero",
    team:"FC Seattle",
    teamLogo:
    "img/teams/fcseattle.png",
    nationality:"Bolivia",
    flag:
    "img/flags/bo.webp",
    photo:
    "img/players/nasch.jpg",
    value:125000000
},

{
    name:"Xaro",
    position:"Mediocampista",
    team:"Club Aurich",
    teamLogo:
    "img/teams/aurich.png",
    nationality:"Guatemala",
    flag:
    "img/flags/gt.webp",
    photo:
    "img/players/xaro.jpg",
    value:115000000
},

{
    name:"Kainexis",
    position:"Mediocampista",
    team:"Kansas City Chiefs",
    teamLogo:
    "img/teams/chiefs.png",
    nationality:"Chile",
    flag:
    "img/flags/cl.webp",
    photo:
    "img/players/default.jpg",
    value:95000000
},

{
    name:"FedeFKA",
    position:"Mediocampista",
    team:"Bolivar",
    teamLogo:
    "img/teams/bolivar.png",
    nationality:"Uruguay",
    flag:
    "img/flags/uy.webp",
    photo:
    "img/players/default.jpg",
    value:50000000
},

{
    name:"Quagli",
    position:"Mediocampista",
    team:"The Strongest",
    teamLogo:
    "img/teams/strongest.png",
    nationality:"Paraguay",
    flag:
    "img/flags/py.webp",
    photo:
    "img/players/default.jpg",
    value:55000000
},

{
    name:"Riednich",
    position:"Mediocampista",
    team:"FC Seattle",
    teamLogo:
    "img/teams/fcseattle.png",
    nationality:"Bolivia",
    flag:
    "img/flags/bo.webp",
    photo:
    "img/players/riednich.png",
    value:80000000
},

{
    name:"Neo",
    position:"Delantero",
    team:"Borussia Dortmund",
    teamLogo:
    "img/teams/dortmund.png",
    nationality:"Chile",
    flag:
    "img/flags/cl.webp",
    photo:
    "img/players/default.jpg",
    value:105000000
},

{
    name:"Chrollo",
    position:"Defensa",
    team:"Steelers",
    teamLogo:
    "img/teams/steelers.svg",
    nationality:"Perú",
    flag:
    "img/flags/pe.webp",
    photo:
    "img/players/default.jpg",
    value:60000000
},

{
    name:"Lycoran - Emanuel",
    position:"Defensa",
    team:"FC Seattle",
    teamLogo:
    "img/teams/fcseattle.png",
    nationality:"Bolivia",
    flag:
    "img/flags/bo.webp",
    photo:
    "img/players/lycoran.jpg",
    value:25000000
},

{
    name:"Eichr",
    position:"Defensa",
    team:"Kansas City Chiefs",
    teamLogo:
    "img/teams/chiefs.png",
    nationality:"Colombia",
    flag:
    "img/flags/co.webp",
    photo:
    "img/players/default.jpg",
    value:45000000
},

{
    name:"Shinea",
    position:"Mediocampista",
    team:"Borussia Dortmund",
    teamLogo:
    "img/teams/dortmund.png",
    nationality:"Chile",
    flag:
    "img/flags/cl.webp",
    photo:
    "img/players/shinea.jpg",
    value:210000000
},

{
    name:"Zars",
    position:"Mediocampista",
    team:"FC Seattle",
    teamLogo:
    "img/teams/fcseattle.png",
    nationality:"Perú",
    flag:
    "img/flags/pe.webp",
    photo:
    "img/players/Zars.jpg",
    value:40000000
},

{
    name:"Zayof",
    position:"Delantero",
    team:"FC Seattle",
    teamLogo:
    "img/teams/fcseattle.png",
    nationality:"Perú",
    flag:
    "img/flags/pe.webp",
    photo:
    "img/players/zayof.jpg",
    value:30000000
},

{
    name:"Syltaris",
    position:"Mediocampista",
    team:"The Strongest",
    teamLogo:
    "img/teams/strongest.png",
    nationality:"Chile",
    flag:
    "img/flags/cl.webp",
    photo:
    "img/players/default.jpg",
    value:110000000
},

{
    name:"Neave",
    position:"Portero",
    team:"Club Aurich",
    teamLogo:
    "img/teams/aurich.png",
    nationality:"Bolivia",
    flag:
    "img/flags/bo.webp",
    photo:
    "img/players/default.jpg",
    value:40000000
},

{
    name:"Hades",
    position:"Defensa",
    team:"Arsenal",
    teamLogo:
    "img/teams/arsenal.png",
    nationality:"Argentina",
    flag:
    "img/flags/ar.webp",
    photo:
    "img/players/hades.jpg",
    value:95000000
},

{
    name:"Charl",
    position:"Mediocampista",
    team:"Arsenal",
    teamLogo:
    "img/teams/arsenal.png",
    nationality:"Argentina",
    flag:
    "img/flags/ar.webp",
    photo:
    "img/players/default.jpg",
    value:45000000
},

{
    name:"Warcf",
    position:"Defensa",
    team:"Arsenal",
    teamLogo:
    "img/teams/arsenal.png",
    nationality:"Argentina",
    flag:
    "img/flags/ar.webp",
    photo:
    "img/players/default.jpg",
    value:35000000
},

{
    name:"Rice",
    position:"Mediocampista",
    team:"Arsenal",
    teamLogo:
    "img/teams/arsenal.png",
    nationality:"Argentina",
    flag:
    "img/flags/ar.webp",
    photo:
    "img/players/default.jpg",
    value:25000000
},

{
    name:"Faded",
    position:"Defensa",
    team:"Bolivar",
    teamLogo:
    "img/teams/bolivar.png",
    nationality:"Chile",
    flag:
    "img/flags/cl.webp",
    photo:
    "img/players/default.jpg",
    value:20000000
},

];

const rankingBody =
document.getElementById("rankingBody");

const modal =
document.getElementById("playerModal");

const addPlayerBtn =
document.getElementById("addPlayerBtn");

const adminBtn =
document.getElementById("adminBtn");

const closeModal =
document.getElementById("closeModal");

const savePlayerBtn =
document.getElementById("savePlayer");

const searchInput =
document.getElementById("searchInput");

function saveData(){

    localStorage.setItem(
        "aplPlayers",
        JSON.stringify(players)
    );

}

function formatValue(value){

    return "€ " +
    Number(value)
    .toLocaleString();

}

function createPodiumCard(
    player,
    medal
){

    return `
    
    <div class="rank-medal">
        ${medal}
    </div>

    <img
    class="podium-player"
    src="${player.photo}">

    <div class="player-name">
        ${player.name}
    </div>

    <div class="player-team">
        ${player.team}
    </div>

    <div class="player-value">
        ${formatValue(player.value)}
    </div>

    `;

}

function renderPodium(){

    const sorted =
    [...players]
    .sort(
        (a,b)=>
        b.value-a.value
    );

    const first =
    document.getElementById(
        "firstPlace"
    );

    const second =
    document.getElementById(
        "secondPlace"
    );

    const third =
    document.getElementById(
        "thirdPlace"
    );

    first.innerHTML = "";
    second.innerHTML = "";
    third.innerHTML = "";

    if(sorted[0]){

        first.innerHTML =
        createPodiumCard(
            sorted[0],
            "🥇"
        );

    }

    if(sorted[1]){

        second.innerHTML =
        createPodiumCard(
            sorted[1],
            "🥈"
        );

    }

    if(sorted[2]){

        third.innerHTML =
        createPodiumCard(
            sorted[2],
            "🥉"
        );

    }

}

function renderTable(
    data = players
){

    rankingBody.innerHTML = "";

    const sorted =
    [...data]
    .sort(
        (a,b)=>
        b.value-a.value
    );

    sorted.forEach(
    (player,index)=>{

        const realIndex =
        players.indexOf(player);

        rankingBody.innerHTML +=

        `
        <tr>

        <td>
        ${index+1}
        </td>

        <td>

        <div class="player-cell">

        <img
        src="${player.photo}">

        <span>
        ${player.name}
        </span>

        </div>

        </td>

        <td>
        ${player.position}
        </td>

        <td>

        <div class="team-cell">

        <img
        src="${player.teamLogo}">

        <span>
        ${player.team}
        </span>

        </div>

        </td>

        <td>

        <div class="nation-cell">

        <img
        src="${player.flag}">

        <span>
        ${player.nationality}
        </span>

        </div>

        </td>

        <td class="value">

        ${formatValue(
            player.value
        )}

        </td>

        <td>

        ${
        adminMode ?

        `
        <button
        class="edit-btn"
        onclick="editPlayer(${realIndex})">
        Editar
        </button>

        <button
        class="delete-btn"
        onclick="deletePlayer(${realIndex})">
        Eliminar
        </button>
        `

        :

        "-"
        }

        </td>

        </tr>
        `;

    });

}

function openModal(
    index = null
){

    editingIndex = index;

    modal.style.display =
    "flex";

    if(index !== null){

        const p =
        players[index];

        playerName.value =
        p.name;

        playerPosition.value =
        p.position;

        playerTeam.value =
        p.team;

        playerTeamLogo.value =
        p.teamLogo;

        playerNationality.value =
        p.nationality;

        playerFlag.value =
        p.flag;

        playerPhoto.value =
        p.photo;

        playerValue.value =
        p.value;

    }else{

        document
        .querySelectorAll(
        ".modal-content input"
        )
        .forEach(
        input=>
        input.value=""
        );

    }

}

function editPlayer(
    index
){

    openModal(index);

}

function deletePlayer(
    index
){

    if(
    confirm(
    "¿Eliminar jugador?"
    )
    ){

        players.splice(
            index,
            1
        );

        saveData();

        renderTable();
        renderPodium();

    }

}

savePlayerBtn
.addEventListener(
"click",
()=>{

    const player = {

        name:
        playerName.value,

        position:
        playerPosition.value,

        team:
        playerTeam.value,

        teamLogo:
        playerTeamLogo.value,

        nationality:
        playerNationality.value,

        flag:
        playerFlag.value,

        photo:
        playerPhoto.value,

        value:
        Number(
        playerValue.value
        )

    };

    if(
    editingIndex !== null
    ){

        players[
        editingIndex
        ] = player;

    }else{

        players.push(
        player
        );

    }

    saveData();

    modal.style.display =
    "none";

    renderTable();
    renderPodium();

});

adminBtn
.addEventListener(
"click",
()=>{

    const pass =
    prompt(
    "Contraseña Admin:"
    );

    if(
    pass === PASSWORD
    ){

        adminMode = true;

        addPlayerBtn
        .style.display =
        "block";

        renderTable();

        alert(
        "Panel activado"
        );

    }else{

        alert(
        "Contraseña incorrecta"
        );

    }

});

addPlayerBtn
.addEventListener(
"click",
()=>{

    openModal();

});

closeModal
.addEventListener(
"click",
()=>{

    modal.style.display =
    "none";

});

searchInput
.addEventListener(
"input",
e=>{

    const text =
    e.target.value
    .toLowerCase();

    const filtered =
    players.filter(
    player =>

    player.name
    .toLowerCase()
    .includes(text)

    ||

    player.team
    .toLowerCase()
    .includes(text)

    ||

    player.nationality
    .toLowerCase()
    .includes(text)

    );

    renderTable(
        filtered
    );

});

window.onclick =
function(event){

    if(
    event.target === modal
    ){

        modal.style.display =
        "none";

    }

};

renderTable();
renderPodium();