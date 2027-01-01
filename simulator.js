(function () {
  var schools = document.getElementById('sim-schools');
  var months = document.getElementById('sim-months');
  var result = document.getElementById('sim-result');
  if (!schools || !months || !result) return;
  function yen(n) { return n.toLocaleString('ja-JP') + '円'; }
  function update() {
    var count = Math.max(1, Math.min(1000, parseInt(schools.value, 10) || 1));
    var period = parseInt(months.value, 10) || 12;
    var monthly = 2200 * count;
    result.textContent = '月額 税込' + yen(monthly) + '／期間合計 税込' + yen(monthly * period);
  }
  schools.addEventListener('input', update);
  months.addEventListener('change', update);
  update();
})();
