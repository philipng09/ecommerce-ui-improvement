// ============================================================
// Nhóm 2 – jQuery cho trang LMS UEH (Moodle)
// Cách 1: mở trang môn học trên LMS -> Ctrl+Shift+J (Console) -> dán file này -> Enter
// Cách 2 (không cần DevTools): dùng nút bookmark trong trang bookmarklet.html
// Kết quả vừa in ra Console, vừa hiện trong khung nổi trên trang để chụp màn hình
// ============================================================
(function () {
  function chay($) {
    var dong = [];                          // các dòng kết quả để hiển thị lên khung nổi
    function ghi(text, kieu) { console.log(text); dong.push({ text: text, kieu: kieu || "" }); }

    // Lấy tên bài sạch: bỏ chữ ẩn "Assignment" Moodle chèn trong span.accesshide
    function tenSach($el) {
      return $el.clone().find(".accesshide").remove().end().text().trim();
    }

    // ---------- YÊU CẦU 1: in ra bài nộp thứ 5 ----------
    var dsBaiTap = [];
    $(".modtype_assign").each(function (index, value) {
      $(value).find(".instancename").each(function (i, ten) {
        dsBaiTap.push(tenSach($(ten)));
      });
    });
    ghi("YÊU CẦU 1 – Tổng số bài tập: " + dsBaiTap.length, "h");
    // index bắt đầu từ 0 nên bài thứ 5 là phần tử [4]
    ghi("Bài nộp thứ 5: " + (dsBaiTap[4] || "(môn này có ít hơn 5 bài tập)"), "b");

    // ---------- YÊU CẦU 2: mọi chủ đề, có bài tập hay không, deadline ----------
    ghi("YÊU CẦU 2 – Danh sách chủ đề", "h");
    // Moodle 3.x dùng li.section, Moodle 4.x dùng .course-section
    $("li.section, .course-section").each(function () {
      var $chuDe = $(this);
      var tenChuDe = $chuDe.find(".sectionname, h3").first().text().trim();
      if (!tenChuDe) return;
      var $baiTap = $chuDe.find(".modtype_assign");
      if ($baiTap.length === 0) { ghi("📂 " + tenChuDe + ": KHÔNG có bài tập"); return; }
      ghi("📂 " + tenChuDe + ": có " + $baiTap.length + " bài tập", "b");
      $baiTap.each(function () {
        var ten = tenSach($(this).find(".instancename").first());
        // Moodle 4 hiện hạn nộp trong .activity-dates, dòng có chữ Due / Hạn / Đến hạn
        var deadline = "không hiển thị trên trang chủ môn";
        $(this).find(".activity-dates div, .activity-dates span").each(function () {
          var t = $(this).text().trim();
          if (/due|hạn|đến hạn/i.test(t)) { deadline = t; return false; }
        });
        ghi("      • " + ten + " — " + deadline);
      });
    });

    // ---------- Khung nổi hiển thị kết quả (để chụp minh chứng) ----------
    $("#np-lms-ketqua").remove();
    var $khung = $('<div id="np-lms-ketqua"></div>').css({
      position: "fixed", top: "12px", right: "12px", zIndex: 99999, width: "520px", maxHeight: "85vh",
      overflow: "auto", background: "#fff", color: "#1d2a44", border: "3px solid #1d2a44",
      borderRadius: "8px", boxShadow: "0 8px 30px rgba(0,0,0,.35)", font: "14px/1.5 Arial, sans-serif"
    });
    $khung.append($('<div>').text("jQuery LMS – Nguyễn Nhật Phi · 31241025042")
      .css({ background: "#1d2a44", color: "#ffd65a", padding: "8px 12px", fontWeight: "bold" }));
    var $nd = $("<div>").css({ padding: "8px 12px" });
    dong.forEach(function (d) {
      $nd.append($("<div>").text(d.text).css({
        fontWeight: d.kieu ? "bold" : "normal", marginTop: d.kieu === "h" ? "10px" : "2px",
        color: d.kieu === "h" ? "#e8483b" : "inherit", whiteSpace: "pre-wrap"
      }));
    });
    $khung.append($nd);
    $khung.append($('<button type="button">Đóng</button>').css({ margin: "0 12px 10px", padding: "4px 12px" })
      .on("click", function () { $khung.remove(); }));
    $("body").append($khung);
  }

  // LMS có thể không bật jQuery dưới tên $: thử window.jQuery, rồi tới bộ nạp AMD của Moodle
  if (window.jQuery) chay(window.jQuery);
  else if (window.require) window.require(["jquery"], chay);
  else alert("Không tìm thấy jQuery trên trang này. Hãy mở đúng trang chính của môn học trên LMS.");
})();
