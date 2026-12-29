// SixM updates page: render channel info from the hosted update manifests.
(function () {
  ['stable', 'canary'].forEach(function (channel) {
    var el = document.getElementById('channel-' + channel);
    if (!el) return;
    fetch('updates/' + channel + '.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (m) {
        var version = m.latestVersion ? 'v' + m.latestVersion : 'Not released yet';
        var when = m.releasedAt ? ' · ' + m.releasedAt : '';
        var notes = (m.notes || []).map(function (n) { return '<li>' + n + '</li>'; }).join('');
        el.innerHTML = '<p><strong>Latest: ' + version + '</strong>' + when + '</p>' +
          (notes ? '<ul>' + notes + '</ul>' : '');
      })
      .catch(function () {
        el.innerHTML = '<p class="status">Update manifest unavailable right now.</p>';
      });
  });
})();
