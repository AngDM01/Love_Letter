const usersDB = [
  { id: 1, Name: 'Angel', Banner: 'Soñadora', Connected: true, state: 'En partida' },
  { id: 2, Name: 'Juan', Banner: 'Imparable', Connected: true, state: 'En sala' },
  { id: 3, Name: 'Gabriel', Banner: 'Campeón', Connected: false, state: '' },
  { id: 4, Name: 'Josue', Banner: 'Campeón', Connected: true, state: 'Disponible' },
  { id: 5, Name: 'Lucía', Banner: 'Principiante', Connected: false, state: '' },
  { id: 6, Name: 'Michael', Banner: 'Principiante' , Connected: true, state: 'Disponible' },
  { id: 7, Name: 'Fiorela', Banner: 'Honorable', Connected: false, state: '' }
]

const friendsDB = [
  { id: 1, Name: 'Angel', Banner: 'Soñadora', Connected: true, state: 'En partida' },
  { id: 2, Name: 'Juan', Banner: 'Imparable', Connected: true, state: 'En sala' },
  { id: 3, Name: 'Gabriel', Banner: 'Campeón', Connected: false, state: '' },
  { id: 4, Name: 'Josue', Banner: 'Campeón', Connected: true, state: 'Disponible' },
  { id: 5, Name: 'Lucía', Banner: 'Principiante', Connected: false, state: '' }
];

friendsRequestesDB = [
  { id: 6}
]

let friendsLoaded = false;
let hasFriendRequest = false;

function toggleSocialPanel() {
  const panel = document.getElementById("social-panel");
  panel.classList.toggle("open");

  if (panel.classList.contains("open")) {
    if (!friendsLoaded) {
      loadFriendsList();
    }

    if (!hasFriendRequest) {
      loadFriendsRequests();
    }
  }
}

function loadFriendsList() {
  const friendsConnectedList = document.getElementById("conected-friends");
  const friendsDisconnectedList = document.getElementById("disconected-friends");
  friendsConnectedList.innerHTML = `<h4>Conectado</h4>`;
  friendsDisconnectedList.innerHTML = `<h4>Desconectado</h4>`;

  friendsDB.forEach(friend => {
    const statusClass = friend.Connected ? 'online' : 'offline';
    const friendDiv = `
      <div class="flex-space-between sec-color">
        <div class="f-alg-center g-10">
          <div class="profile-container"> 
            <div class="status-dot ${statusClass}"></div>
            <div class="f-alg-center fs-2">&#128100;</div> <!--Poner imagen de perfil-->
          </div>
          <div class="flex-column pad-20-0">
            <strong>${friend.Name}</strong>
            <small class="fs-xs">${friend.Banner}</small>
          </div>
        </div>

        <div class="f-alg-center j-c-c fs-1">
          <div></div>
          ${friend.state}
        </div>

        <div class="f-alg-center g-20">
          <div class="f-alg-center fs-2 curs-pointer" onclick="battleAction(${friend.id})">&#9876;</div>
          <div class="f-alg-center fs-2 curs-pointer" onclick="messageAction(${friend.id})">&#128172;</div>
        </div>
      </div>
    `;

    if (friend.Connected) {
      friendsConnectedList.innerHTML += friendDiv;
    } else {
      friendsDisconnectedList.innerHTML += friendDiv;
    }
  });

  friendsLoaded = true;
}

function battleAction(friendId) {
  const friend = friendsDB.find(f => f.id === friendId);
  if (friend) {
    alert(`¡Has desafiado a ${friend.Name}!`);
  }
}

function messageAction(friendId) {
  const friend = friendsDB.find(f => f.id === friendId);
  if (friend) {
    alert(`¡Enviando mensaje a ${friend.Name}!`);
  }
}

function loadFriendsRequests() {
  const friendsRequestsDiv = document.getElementById("friendsRequests");
  friendsRequestsDiv.innerHTML = `<h4>Solicitudes de amistad</h4>`

  let friendsRequestList = [];
  
  friendsRequestesDB.forEach(fRequest => {
    const friend = usersDB.find(f => f.id === fRequest.id);
    if (friend) friendsRequestList.push(friend);
  });

  friendsRequestList.forEach(friendReq => {
    let friendReqDiv = `
      <div class="flex-space-between sec-color">
        <div class="f-alg-center g-10">
          <div class="profile-container">
            <div class="f-alg-center fs-2">&#128100;</div> <!--Poner imagen de perfil-->
          </div>
          <div class="flex-column pad-20-0">
            <strong>${friendReq.Name}</strong>
            <small class="fs-xs">${friendReq.Banner}</small>
          </div>
        </div>

        <div class="f-alg-center g-20">
          <button onclick="addFriend(${friendReq.id})" class="btn">
            +
          </button>
        </div>
      </div>
    `;

    friendsRequestsDiv.innerHTML += friendReqDiv;
  })
}

function searchUser(friendId) {
  const resultUserDiv = document.querySelector('#friendsSearch > div:nth-child(2)');
  resultUserDiv.innerHTML = `No se encontraron coincidencias`;

  let user = usersDB.find(u => u.id === parseInt(friendId));

  console.log("User: " + user)

  if (user) {
    let userDiv = `
      <div class="flex-space-between sec-color">
        <div class="f-alg-center g-10">
          <div class="profile-container">
            <div class="f-alg-center fs-2">&#128100;</div> <!--Poner imagen de perfil-->
          </div>
          <div class="flex-column pad-20-0">
            <strong>${user.Name}</strong>
            <small class="fs-xs">${user.Banner}</small>
          </div>
        </div>

        <div class="f-alg-center g-20">
          <button onclick="sendFriendRequest(${user.id})" class="btn">
            +
          </button>
        </div>
      </div>
    `;

    resultUserDiv.innerHTML = userDiv;
  }
}

function sendFriendRequest() {

}

function addFriend(friendId) {

}
