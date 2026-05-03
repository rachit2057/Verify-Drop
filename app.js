/* ============================================================
   VerifyDrop — app.js
   All interactions merged from:
     - verifydrop_alcohol_authentication_platform.html (showState, setFeature)
     - verifydrop_hifi_phone_hero.html (switchTab)
   ============================================================ */

/**
 * switchTab — Phone hero: toggle between Genuine and Suspect scan states.
 * Used by the segmented tabs inside the hi-fi phone mockup in the hero section.
 * @param {string} mode  'genuine' | 'suspect'
 */
function switchTab(mode) {
  const genuinePanel = document.getElementById('genuinePanel');
  const suspectPanel = document.getElementById('suspectPanel');
  const genuineBtn   = document.getElementById('genuineBtn');
  const suspectBtn   = document.getElementById('suspectBtn');
  const tabG         = document.getElementById('tab-genuine');
  const tabS         = document.getElementById('tab-suspect');
  const scanLine     = document.getElementById('scanLine');

  if (mode === 'genuine') {
    genuinePanel.style.display = 'flex';
    suspectPanel.style.display = 'none';
    genuineBtn.style.display   = 'flex';
    suspectBtn.style.display   = 'none';
    tabG.className = 'seg-tab active';
    tabS.className = 'seg-tab inactive';
    scanLine.style.background  =
      'linear-gradient(90deg, transparent 0%, rgba(250,82,15,0.8) 30%, #fa520f 50%, rgba(250,82,15,0.8) 70%, transparent 100%)';
  } else {
    genuinePanel.style.display = 'none';
    suspectPanel.style.display = 'flex';
    genuineBtn.style.display   = 'none';
    suspectBtn.style.display   = 'flex';
    tabG.className = 'seg-tab inactive';
    tabS.className = 'seg-tab suspect-active';
    scanLine.style.background  =
      'linear-gradient(90deg, transparent 0%, rgba(239,68,68,0.8) 30%, #ef4444 50%, rgba(239,68,68,0.8) 70%, transparent 100%)';
  }
}

/**
 * setFeature — Features section: highlight active feature item and show
 * its corresponding preview panel on the right.
 * @param {HTMLElement} el   The clicked .feature-item element
 * @param {string}      key  'offline' | 'community' | 'authority' | 'history'
 */
function setFeature(el, key) {
  // Deactivate all feature rows
  document.querySelectorAll('.feature-item').forEach(function(item) {
    item.classList.remove('active');
  });
  el.classList.add('active');

  // Hide all preview panels
  var previews = ['offline', 'community', 'authority', 'history'];
  previews.forEach(function(p) {
    var panel = document.getElementById('preview-' + p);
    if (panel) panel.classList.add('hidden');
  });

  // Show the requested panel
  var target = document.getElementById('preview-' + key);
  if (target) target.classList.remove('hidden');
}
