
var templateSuperior = 
`
<!DOCTYPE html>
<html>
  <head>
    <title>Love Letter</title>
    <meta charset="UTF-8" />
    <link rel="stylesheet" href="../css/estilos.css" />
	</head>
	<body class="flex-column">

  <div id="Header" class="flex-space-between">
    <div class="AdjContBox"><h3>Love Letter</h3></div>
    <div class="AdjContBox">
      <ul class="ulHeadFoot header-menu">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Jugar</a></li>
        <li><a href="#">Perfil</a></li>
        <li><a href="#">Clasificación</a></li>
        <li><a href="javascript:void(0)" onclick="toggleSocialPanel()">Social</a></li>
      </ul>
    </div>

    <!-- Contenedor del panel lateral -->
    <div id="social-panel" class="flex-column">
      <!-- Cabezera -->
      <div class="flex-space-between">
        <h3>Social</h3>
        <span id="close-panel" onclick="toggleSocialPanel()">&#10095;</span>
      </div>

      <!-- Zona de amigos agregados -->
      <div class="flex-column">
        <div id="conected-friends" class="flex-column"></div>
        <div id="disconected-friends" class="flex-column"></div>
      </div>

      <!-- Zona de busqueda y solicitudes -->
      <div class="flex-column g-20">
        <div id="friendsSearch" class="flex-column g-10">
          <div>
            <label for="friendId">Agregar amigo :</label>
            
            <div>
              <input type="text" id="friendId" placeholder="#0000">
              <button onclick="searchUser(document.getElementById('friendId').value)" class="btn">
                O
              </button>
            </div>
          </div>

          <div>
          </div>
        </div>
          
        <div id="friendsRequests">
        </div>
      </div>
    </div>
  </div>

  <script src="../js/socialFunctions.js"></script>
  `;

document.write(templateSuperior);
