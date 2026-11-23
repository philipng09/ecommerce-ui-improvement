// ===== Mộc Da – script dùng chung =====
$(function () {
  // Bật tooltip cho nút "Thêm vào giỏ"
  $('[data-toggle="tooltip"]').tooltip();

  // Star rating chỉ để hiển thị (thay cho glyphicon-star)
  $('.rating-display').rating({
    theme: 'krajee-svg', displayOnly: true, size: 'xs',
    showCaption: false, step: 0.5
  });

  // Đếm ngược thời gian khuyến mãi: mỗi thẻ có data-end (giây còn lại)
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    $('.countdown').each(function () {
      var s = Math.max(0, parseInt($(this).attr('data-left'), 10) - 1);
      $(this).attr('data-left', s);
      var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600),
          m = Math.floor(s % 3600 / 60), sec = s % 60;
      $(this).text(d + ' ngày ' + pad(h) + ':' + pad(m) + ':' + pad(sec));
    });
  }
  tick(); setInterval(tick, 1000);
});
