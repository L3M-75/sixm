// SixM website — launcher preview (client-side only, nothing is uploaded).
(function () {
  var input = document.getElementById('game-folder');
  if (!input) return;
  var status = document.getElementById('folder-status');
  var play = document.getElementById('play-btn');
  input.addEventListener('change', function () {
    var names = Array.prototype.map.call(input.files, function (f) {
      return (f.webkitRelativePath || f.name).split('/').pop().toLowerCase();
    });
    if (names.indexOf('gta5.exe') !== -1) {
      status.textContent = 'Game files verified — GTA5.exe found. You are ready to play.';
      status.className = 'status ok';
      play.disabled = false;
    } else {
      status.textContent = 'GTA5.exe was not found in that folder. Select the folder where your game is installed.';
      status.className = 'status err';
      play.disabled = true;
    }
  });
  play.addEventListener('click', function () {
    status.textContent = 'This is the web preview. The Windows launcher will start the game and connect you to your server.';
    status.className = 'status ok';
  });
})();
