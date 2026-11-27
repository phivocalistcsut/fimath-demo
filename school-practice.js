"use strict";

const FimathSchoolPractice = (() => {
  const item = (id, topic, skill, level, sourcePart, build) => ({ id, topic, skill, level, sourcePart, build });
  const paper = (school, period, url, build) => ({ school, label: `${school} · ${period} 2024–2025`, url, build });
  const vi = value => String(value).replace(".", ",").replace("-", "−");

  function phanDinhGiotSix({ number, choice, truth }) {
    return [
      item("ghep-cap-so-nguyen", "so-nguyen", "Ghép cặp để tính tổng số nguyên", 1, "Bài 1a–b", i => {
        const a = 56 + i, b = 80 + 10 * i, c = 14 + i;
        return number(`Tính nhanh (−${a}) + ${b + c} − ${b} + ${a + 7} − ${2 * c}.`, 7 - c,
          "Ghép số hạng âm với số hạng dương có độ lớn gần bằng nó.",
          `Ghép (−${a}) với ${a + 7} được 7. Ghép ${b + c} với −${b} được ${c}. Vậy tổng là 7 + ${c} − ${2 * c} = ${vi(7 - c)}.`);
      }),
      item("so-nguyen-trong-luy-thua-bac-ba", "tim-x", "Tìm số nguyên từ một lập phương", 2, "Bài 2c", i => {
        const r = i + 4, a = i + 3, b = i + 12, x = a - r;
        return number(`Tìm số nguyên x biết (x − ${a})³ + ${b} = ${vi(b - r ** 3)}.`, x,
          "Tách lũy thừa. Lập phương âm thì cơ số mang dấu gì?",
          `Trừ ${b} ở hai vế được (x − ${a})³ = −${r ** 3} = (−${r})³. Vậy x − ${a} = −${r}, suy ra x = ${vi(x)}.`);
      }),
      item("tich-co-mot-thua-so-luon-duong", "tim-x", "Tìm x trong tích có một thừa số luôn dương", 2, "Bài 2d", i => {
        const a = i + 3, b = i + 5;
        return choice(i, `Số nguyên nào thỏa mãn (x² + ${a})(x + ${b}) = 0?`, vi(-b),
          [vi(-a), String(b), "0"], "Xét thừa số nào có thể bằng 0. Bình phương của số nguyên có âm không?",
          `x² ≥ 0 nên x² + ${a} luôn dương. Tích bằng 0 khi x + ${b} = 0, tức x = ${vi(-b)}.`);
      }),
      item("ba-cach-dong-goi", "chia-het", "Tìm bội chung của ba số rồi đổi số nhóm", 2, "Bài 3", i => {
        const notebooks = (3 + i) * 180;
        return number(`Một kho có từ ${notebooks - 45} đến ${notebooks + 40} quyển vở. Khi đóng mỗi thùng 12, 18 hoặc 20 quyển thì đều vừa hết. Nếu chọn 18 quyển mỗi thùng, cần bao nhiêu thùng?`,
          notebooks / 18, "Tìm BCNN của 12, 18 và 20, rồi tìm bội duy nhất nằm trong khoảng.",
          `BCNN(12, 18, 20) = 2² × 3² × 5 = 180. Chỉ có ${notebooks} là bội của 180 nằm trong khoảng. Cần ${notebooks} ÷ 18 = ${notebooks / 18} thùng.`);
      }),
      item("chieu-cao-tu-chi-phi-hinh-thang", "hinh-phang", "Tính ngược chiều cao hình thang từ chi phí", 2, "Bài 4.2", i => {
        const a = i + 10, b = i + 6, h = i + 4, price = i + 5;
        const area = (a + b) * h / 2;
        return number(`Phần lát gạch ở sân có dạng hình thang với hai đáy dài ${a} m và ${b} m. Công lát giá ${price} chục nghìn đồng/m² và tổng tiền công là ${area * price} chục nghìn đồng. Tính chiều cao hình thang theo mét.`,
          h, "Tìm diện tích từ tiền công rồi dùng công thức diện tích hình thang.",
          `Diện tích là ${area * price} ÷ ${price} = ${area} m². Chiều cao bằng 2 × ${area} ÷ (${a} + ${b}) = ${h} m.`);
      }),
      item("nhom-luy-thua-tim-so-du", "chia-het", "Gom nhóm lũy thừa để tìm số dư", 2, "Bài 5", i => {
        const end = 4 * (i + 4) + 1;
        return number(`Tìm số dư khi chia tổng 3¹ + 3² + 3³ + … + 3^${end} cho 40.`, 3,
          "Gom bốn lũy thừa liên tiếp, rồi xét số hạng đứng riêng ở cuối.",
          `Mỗi nhóm bốn hạng tử có thừa số 1 + 3 + 9 + 27 = 40. Còn lại 3^${end}. Vì 3⁴ = 81 = 2 × 40 + 1, nhân thêm 3⁴ giữ nguyên số dư khi chia cho 40. Số dư của 3^${end} bằng số dư của 3¹, tức 3.`);
      })
    ];
  }

  function nguyenThiDinhSix({ number, choice, truth }) {
    return [
      item("nhiet-do-doi-qua-moc-khong", "so-nguyen", "Theo dõi nhiệt độ qua nhiều lần thay đổi", 1, "Phần II, Bài 1c", i => {
        const morning = -5 - i, rise = i + 11, fall = i + 9, evening = morning + rise - fall;
        return truth(`Buổi sáng một trạm đo ghi ${vi(morning)}°C. Đến trưa nhiệt độ tăng ${rise}°C so với sáng, rồi giảm ${fall}°C từ trưa đến tối. Buổi tối nhiệt độ là ${vi(evening + (i === 0 ? 0 : 2))}°C.`,
          i === 0, "Tính nhiệt độ buổi trưa trước rồi trừ mức giảm buổi tối.",
          `Buổi trưa là ${vi(morning)} + ${rise} = ${morning + rise}°C. Buổi tối là ${morning + rise} − ${fall} = ${vi(evening)}°C.`);
      }),
      item("sua-so-lieu-tu-tong", "du-lieu", "Phát hiện và sửa số liệu từ tổng", 1, "Phần I, Câu 10", i => {
        const a = i + 12, b = i + 7, c = i + 9;
        return number(`Khảo sát ${a + b + c} học sinh, mỗi em chọn đúng một hoạt động trong ba hoạt động. Nhóm đá cầu có ${a} em, nhóm cờ vua có ${b} em và nhóm bơi ghi nhầm thành −${c} em. Từ tổng đã biết, tính số học sinh thực tế chọn bơi.`, c,
          "Số học sinh không thể âm. Dùng tổng và hai nhóm đã ghi đúng.",
          `Số bạn chọn bơi là ${a + b + c} − ${a} − ${b} = ${c} em.`);
      }),
      item("doc-bang-diem-hai-moc", "du-lieu", "Đọc bảng tần số theo hai mốc điểm", 1, "Phần I, Câu 12", i => {
        const counts = [i + 4, i + 6, i + 9, i + 3, i + 2];
        const right = counts[1] + counts[2] + counts[3];
        return choice(i, `Bảng điểm ghi các mức 6, 7, 8, 9, 10 có số học sinh lần lượt là ${counts.join(", ")}. Có bao nhiêu em đạt ít nhất 7 điểm nhưng dưới 10 điểm?`,
          right, [right + counts[4], right + counts[0], right - counts[1]], "Gồm điểm 7, 8, 9. Mốc 10 có được tính không?",
          `Cộng ba tần số ở điểm 7, 8, 9 được ${counts[1]} + ${counts[2]} + ${counts[3]} = ${right} em.`);
      }),
      item("luy-thua-thu-tu-co-mu-khong", "tu-nhien", "Kết hợp chia lũy thừa và thứ tự phép tính", 1, "Phần II, Bài 2b", i => {
        const a = i + 2, b = i + 4, answer = 2 * (a * a + 8) - 1;
        return number(`Tính [${a}^${b + 2} ÷ ${a}^${b} + 2³] × 2 − 5⁰.`, answer,
          "Chia hai lũy thừa cùng cơ số bằng cách trừ số mũ. Chú ý 5⁰ bằng bao nhiêu.",
          `Thương hai lũy thừa là ${a}² = ${a * a}. Ta có 2³ = 8 và 5⁰ = 1. Vậy biểu thức bằng (${a * a} + 8) × 2 − 1 = ${answer}.`);
      }),
      item("dien-tich-con-lai-hai-khoang", "hinh-phang", "Trừ các phần không lát để tìm diện tích", 2, "Phần II, Bài 3", i => {
        const a = i + 13, b = i + 10, s = i + 3, result = a * b - 2 * s * s;
        return number(`Một sân hình chữ nhật dài ${a} m, rộng ${b} m. Chừa lại hai ô trồng cây hình vuông, mỗi ô cạnh ${s} m và hai ô không chồng nhau. Tính diện tích lát gạch còn lại theo m².`,
          result, "Lấy diện tích toàn sân trừ tổng diện tích hai ô vuông.",
          `Diện tích sân là ${a * b} m². Hai ô vuông chiếm 2 × ${s}² = ${2 * s * s} m². Phần lát gạch là ${a * b} − ${2 * s * s} = ${result} m².`);
      }),
      item("lich-trung-sau-nhieu-chu-ky", "chia-het", "Tìm ngày trùng tiếp theo từ hai chu kỳ", 2, "Phần II, Bài 5", i => {
        const factor = i + 2, a = 4 * factor, b = 7 * factor, repeat = i + 2;
        return number(`Hai nhóm tưới cây theo lịch ${a} ngày/lần và ${b} ngày/lần. Hôm nay hai nhóm cùng tưới. Không tính hôm nay, sau bao nhiêu ngày họ cùng tưới lần thứ ${repeat}?`,
          28 * factor * repeat, "Tìm khoảng cách giữa hai lần gặp nhau rồi nhân với số lần.",
          `Lịch hai nhóm trùng sau mỗi BCNN(${a}, ${b}) = ${28 * factor} ngày. Lần thứ ${repeat} kể từ hôm nay là sau ${28 * factor} × ${repeat} = ${28 * factor * repeat} ngày.`);
      })
    ];
  }

  function aChauSeven({ number, choice, truth }) {
    return [
      item("nhom-thua-so-huu-ti", "huu-ti", "Đặt thừa số chung với số hữu tỉ", 1, "Phần II, Câu 2", i => {
        const a = i + 3, q = i + 7, p = i + 2;
        return number(`Tính ${a}/${a + 2} × (−${p}/${q}) − ${a}/${a + 2} × ${q - p}/${q} + 1.`,
          2 / (a + 2), "Gom hai tích có cùng thừa số rồi tính trong ngoặc trước.",
          `Đặt ${a}/${a + 2} ra ngoài, trong ngoặc được −${p}/${q} − ${q - p}/${q} = −1. Biểu thức bằng 1 − ${a}/${a + 2} = 2/${a + 2}.`, `2/${a + 2}`);
      }),
      item("huu-ti-ngoac-kep", "tim-x", "Tìm x với hai lớp dấu ngoặc", 2, "Phần II, Câu 3", i => {
        const a = i + 4;
        return number(`Tìm x biết 1/2 − (${a}/12 − (1/4 − x/3)) = 1/6.`,
          (7 - a) / 4, "Bỏ từng lớp ngoặc từ ngoài vào trong và theo dõi dấu của x.",
          `Bỏ ngoặc được 1/2 − ${a}/12 + 1/4 − x/3 = 1/6. Do đó x/3 = 1/2 − ${a}/12 + 1/4 − 1/6 = ${7 - a}/12. Vậy x = ${7 - a}/4.`, `${7 - a}/4`);
      }),
      item("goc-doi-dinh-va-ke-bu", "song-song", "Kết hợp góc đối đỉnh và góc kề bù", 1, "Phần II, Câu 1", i => {
        const x = i + 21, a = i + 7, b = 180 - 6 * x - a, angle = 2 * x + a;
        return choice(i, `Hai đường thẳng cắt nhau tại O. Hai góc kề bù có số đo (2x + ${a})° và (4x + ${b})°. Góc đối đỉnh với góc thứ nhất bằng bao nhiêu độ?`, angle,
          [180 - angle, x, angle + 10], "Tìm x từ tổng 180°. Sau đó dùng tính chất hai góc đối đỉnh.",
          `Ta có 6x + ${a + b} = 180 nên x = ${x}. Hai góc đối đỉnh bằng nhau, nên góc cần tìm bằng 2 × ${x} + ${a} = ${angle}°.`);
      }),
      item("chieu-cao-tu-tien-kinh", "hinh-khoi", "Tìm chiều cao bể qua diện tích kính", 2, "Phần II, Câu 4", i => {
        const a = i + 6, b = i + 4, h = i + 5, rate = i + 2;
        const area = a * b + 2 * (a + b) * h;
        return number(`Một bể kính hình hộp chữ nhật không nắp có đáy ${a} dm × ${b} dm. Người ta dùng kính cho đáy và bốn mặt bên, không tính phần hao hụt. Kính giá ${100 * rate} nghìn đồng/m² và tổng chi phí là ${area * rate} nghìn đồng. Tính chiều cao bể theo dm.`,
          h, "Tính diện tích kính từ chi phí rồi đổi sang dm². Trừ diện tích đáy để còn bốn mặt bên.",
          `Tổng diện tích kính bằng ${area} dm² vì 1 m² bằng 100 dm². Bốn mặt bên có diện tích ${area} − ${a * b} = ${2 * (a + b) * h} dm². Chia cho chu vi đáy ${2 * (a + b)} dm được ${h} dm.`);
      }),
      item("chuyen-xe-lang-tru", "hinh-khoi", "Thể tích sử dụng và số chuyến tối thiểu", 2, "Phần II, Câu 5", i => {
        const a = i + 8, b = i + 4, h = i + 2, depth = i + 4;
        const volume = (a + b) * h * depth / 2, capacity = 3 * volume / 4, trips = i + 12;
        const amount = capacity * (trips - 0.5);
        return number(`Ngăn chứa nước có dạng lăng trụ đứng, đáy là hình thang có hai cạnh đáy ${a} dm và ${b} dm, chiều cao hình thang ${h} dm. Chiều cao lăng trụ là ${depth} dm. Mỗi chuyến chỉ chở tối đa 75% thể tích ngăn. Cần ít nhất bao nhiêu chuyến để chở ${vi(amount)} lít nước?`,
          trips, "Tính thể tích tối đa mỗi chuyến rồi làm tròn số chuyến lên.",
          `Thể tích ngăn là (${a} + ${b}) × ${h} × ${depth} ÷ 2 = ${volume} dm³. Mỗi chuyến chở tối đa ${vi(capacity)} lít. Số chuyến cần là ${vi(amount)} ÷ ${vi(capacity)} = ${vi(trips - 0.5)}, nên phải đi ít nhất ${trips} chuyến.`);
      }),
      item("giam-gia-phan-con-lai", "ti-le", "Tìm phần trăm giảm giá từ mức lãi", 2, "Phần II, Câu 6", i => {
        const cost = 80 + 20 * i, regular = 1.5 * cost, discount = 10 + 10 * i;
        const last = regular * (100 - discount) / 100, profit = 18 * regular + 12 * last - 30 * cost;
        return truth(`Một cửa hàng nhập 30 cuốn sổ với giá ${cost} nghìn đồng/cuốn. Cửa hàng bán 18 cuốn với giá bằng 150% giá vốn mỗi cuốn. Để lãi đúng ${profit} nghìn đồng khi bán hết lô, giá bán mỗi cuốn còn lại phải giảm ${discount + (i % 2 ? 5 : 0)}% so với giá bán 18 cuốn đầu.`,
          i % 2 === 0, "Cộng tổng vốn và lãi để có doanh thu mục tiêu. Từ đó tìm giá mỗi cuốn còn lại.",
          `Doanh thu cần đạt là ${30 * cost} + ${profit} = ${30 * cost + profit} nghìn đồng. Trừ doanh thu ${18 * regular} nghìn từ 18 cuốn đầu rồi chia 12 được ${last} nghìn mỗi cuốn. Tỉ lệ giảm đúng là (${regular} − ${last})/${regular} = ${discount}%.`);
      })
    ];
  }

  function ngocThuySeven({ number, choice, truth }) {
    return [
      item("lam-tron-khoang-nguyen", "so-thuc", "Tìm ngược khoảng giá trị sau khi làm tròn", 1, "Phần I, Câu 4", i => {
        const n = 5200 + 100 * i;
        return choice(i, `Một số tự nhiên được làm tròn đến hàng trăm và cho kết quả ${n}. Số ban đầu lớn nhất có thể là bao nhiêu?`,
          n + 49, [n + 50, n - 1, n + 99], "Thử mốc nằm đúng giữa hai số tròn trăm liên tiếp.",
          `Các số từ ${n - 50} đến ${n + 49} cùng làm tròn thành ${n}. Từ ${n + 50} sẽ làm tròn lên ${n + 100}. Vậy số lớn nhất là ${n + 49}.`);
      }),
      item("the-tich-tu-son-hop-lap-phuong", "hinh-khoi", "Tính thể tích hình lập phương từ diện tích bên", 1, "Phần I, Câu 6", i => {
        const a = i + 4;
        return number(`Bốn mặt bên của một hộp hình lập phương có tổng diện tích ${4 * a * a} cm². Hộp chứa được bao nhiêu cm³ nếu bỏ qua độ dày thành hộp?`,
          a ** 3, "Bốn mặt bên là bốn hình vuông. Tìm cạnh rồi mới tính thể tích.",
          `Mỗi mặt có diện tích ${a * a} cm² nên cạnh hộp là ${a} cm. Thể tích bằng ${a}³ = ${a ** 3} cm³.`);
      }),
      item("goc-dinh-tuong-ung", "tam-giac", "Ghép đỉnh tương ứng của hai tam giác bằng nhau", 1, "Phần I, Câu 7–8", i => {
        const a = 43 + 4 * i, b = 67 - i, c = 180 - a - b;
        return number(`Hai tam giác bằng nhau theo đúng thứ tự ABC và QMP. Góc tại A là ${a}°, góc tại B là ${b}°. Tính góc tại P theo độ.`,
          c, "Dựa vào thứ tự tên đỉnh để biết P tương ứng với đỉnh nào.",
          `P tương ứng với C. Góc C = 180° − ${a}° − ${b}° = ${c}°, nên góc P cũng bằng ${c}°.`);
      }),
      item("chia-ti-le-sau-khi-tang", "ti-le", "Chia theo tỉ lệ có phần bổ sung", 2, "Phần II, Bài 3", i => {
        const k = i + 6, extra = i + 4;
        return number(`Ba nhóm chia số cây giống theo tỉ lệ 2 : 5 : 6. Sau đó nhóm thứ hai được tặng riêng thêm ${extra} cây nên cả ba nhóm có ${13 * k + extra} cây. Hỏi nhóm thứ hai hiện có bao nhiêu cây?`,
          5 * k + extra, "Trừ số cây được tặng thêm trước khi chia tổng theo tỉ lệ.",
          `Ban đầu có ${13 * k} cây. Mỗi phần bằng ${13 * k} ÷ (2 + 5 + 6) = ${k} cây. Nhóm hai có 5 × ${k} + ${extra} = ${5 * k + extra} cây.`);
      }),
      item("phan-giac-trong-ngoai", "song-song", "Góc giữa hai tia phân giác của góc kề bù", 2, "Phần II, Bài 4.2", i => {
        const angle = 104 + 6 * i, display = i % 2 ? 180 - angle : 90;
        return truth(`Hai góc AOB và BOC kề bù, góc AOB bằng ${angle}°. Góc giữa tia phân giác của AOB và tia phân giác của BOC bằng ${display}°.`,
          i % 2 === 0, "Cộng một nửa của mỗi góc kề bù ở hai phía của tia OB.",
          `Góc BOC bằng ${180 - angle}°. Góc cần tìm bằng ${angle / 2}° + ${(180 - angle) / 2}° = 90°.`);
      }),
      item("cong-ba-ti-so-co-he-so", "tim-x", "Cộng ba đẳng thức để tìm tổng ba ẩn", 2, "Phần II, Bài 5", i => {
        const a = i + 2, b = i + 4, c = i + 6;
        return number(`Với các số thực x, y, z khác 0, biết (y + z + ${a})/x = (x + z + ${b})/y = (x + y + ${c})/z = 3. Tính x + y + z.`,
          a + b + c, "Khử mẫu từng đẳng thức rồi cộng ba đẳng thức. Mỗi ẩn xuất hiện mấy lần ở vế trái?",
          `Đặt S = x + y + z. Sau khi khử mẫu và cộng, ta được 2S + ${a + b + c} = 3S. Vì vậy S = ${a + b + c}.`);
      })
    ];
  }

  function thanhQuanEight({ number, choice, truth }) {
    return [
      item("chia-co-he-so-va-so-mu", "da-thuc", "Chia đơn thức nhiều biến và xét hệ số", 1, "Phần I, Câu 3", i => {
        const a = i + 3, b = i + 2;
        return choice(i, `Với x, y khác 0, thương của −${4 * a}x³y^${b + 2} chia cho 4xy² là gì?`,
          `−${a}x²y^${b}`, [`${a}x²y^${b}`, `−${a}x³y^${b}`, `−${a}x²y^${b + 1}`],
          "Chia hệ số và trừ số mũ của từng biến.",
          `Hệ số bằng −${4 * a}/4 = −${a}. Số mũ của x là 3 − 1 = 2, của y là ${b + 2} − 2 = ${b}.`);
      }),
      item("rut-gon-roi-the-hai-an", "da-thuc", "Rút gọn đa thức trước khi thay hai biến", 2, "Phần II, Bài I", i => {
        const x = i + 2, y = -(i + 1);
        return number(`Tính M = (2x − y)² − (2x + y)(2x − y) + 5xy tại x = ${x}, y = ${vi(y)}.`,
          x * y + 2 * y * y, "Đặt 2x − y làm thừa số chung của hai hạng tử đầu.",
          `Hai hạng tử đầu bằng (2x − y)(−2y) = −4xy + 2y². Cộng 5xy còn xy + 2y². Thay vào, M = ${vi(x * y)} + ${2 * y * y} = ${vi(x * y + 2 * y * y)}.`);
      }),
      item("triet-tieu-x-binh", "tim-x", "Tìm x khi các hạng tử bậc hai triệt tiêu", 2, "Phần II, Bài II", i => {
        const a = 3 + i, x = 2 + i, b = (2 * a + 3) * x + a * a + 1;
        return number(`Tìm x biết (x + ${a})² − (x − 1)(x + 1) = ${b} − 3x.`, x,
          "Khai triển bình phương và tích hai biểu thức liên hợp rồi thu gọn.",
          `Vế trái bằng 2 × ${a}x + ${a * a + 1}. Chuyển 3x sang trái, được ${2 * a + 3}x = ${b - a * a - 1}. Suy ra x = ${vi((b - a * a - 1) / (2 * a + 3))}.`);
      }),
      item("hieu-lap-phuong-va-nhom", "hang-dang-thuc", "Phân tích bằng hiệu hai lập phương và nhóm hạng tử", 2, "Phần II, Bài III", i => {
        const a = i + 3;
        return choice(i, `Chọn cách phân tích x³ − ${a ** 3} + 2x − ${2 * a} thành tích.`,
          `(x − ${a})(x² + ${a}x + ${a * a + 2})`,
          [`(x − ${a})(x² − ${a}x + ${a * a + 2})`, `(x + ${a})(x² − ${a}x + ${a * a + 2})`, `(x − ${a})(x² + ${a}x + ${a * a})`],
          "Tách hiệu hai lập phương rồi viết 2x − 2a dưới dạng có cùng nhân tử.",
          `x³ − ${a ** 3} = (x − ${a})(x² + ${a}x + ${a * a}), còn 2x − ${2 * a} = 2(x − ${a}). Đặt nhân tử chung được (x − ${a})(x² + ${a}x + ${a * a + 2}).`);
      }),
      item("son-mai-chop-co-cua", "pythagore", "Tính chi phí từ diện tích xung quanh hình chóp", 2, "Phần II, Bài IV", i => {
        const a = 6 + 2 * i, slant = 5 + i, door = 3 + i, price = 20 + 5 * i;
        const area = 2 * a * slant - door;
        return number(`Mái che hình chóp tứ giác đều có cạnh đáy ${a} m và trung đoạn ${slant} m. Bốn mặt xung quanh cần phủ bạt trừ một cửa rộng ${door} m². Bạt giá ${price} nghìn đồng/m². Cần bao nhiêu nghìn đồng, bỏ qua phần hao hụt?`,
          area * price, "Tính diện tích bốn tam giác bên theo trung đoạn, rồi trừ diện tích cửa.",
          `Diện tích xung quanh bằng 4 × ${a} × ${slant} ÷ 2 = ${2 * a * slant} m². Phủ ${area} m² nên tiền bạt là ${area} × ${price} = ${area * price} nghìn đồng.`);
      }),
      item("hai-tam-giac-chung-cao", "pythagore", "Dùng Pythagore ở cả hai phía của đường cao", 2, "Phần II, Bài V.1", i => {
        const k = i + 2;
        return truth(`Đường cao AH của tam giác ABC có H nằm giữa B và C. Biết AH = ${12 * k} cm, AB = ${15 * k} cm, AC = ${13 * k} cm. Chu vi tam giác ABC bằng ${(i % 2 ? 41 : 42) * k} cm.`,
          i % 2 === 0, "Tìm BH và CH bằng hai tam giác vuông khác nhau.",
          `Pythagore cho BH = √(${(15 * k) ** 2} − ${(12 * k) ** 2}) = ${9 * k} cm và CH = ${5 * k} cm. Vậy chu vi là AB + AC + BH + CH = ${42 * k} cm.`);
      })
    ];
  }

  function phanDinhGiotEight({ number, choice, truth }) {
    return [
      item("lap-phuong-khu-hang-bac-ba", "hang-dang-thuc", "Rút gọn bằng tổng hai lập phương", 2, "Bài 1b", i => {
        const a = i + 2, x = i + 3;
        return number(`Tính (x + ${a})(x² − ${a}x + ${a * a}) − x(x² − ${a}) tại x = ${x}.`,
          a ** 3 + a * x, "Nhận dạng tổng hai lập phương ở tích đầu.",
          `Tích đầu bằng x³ + ${a ** 3}. Trừ x³ − ${a}x còn ${a ** 3} + ${a}x. Với x = ${x}, kết quả bằng ${a ** 3 + a * x}.`);
      }),
      item("binh-phuong-va-hieu-hai-can", "tim-x", "Phân tích bình phương hoàn chỉnh để tìm hai nghiệm", 2, "Bài 2.1c, 2.2", i => {
        const a = i + 5, b = i + 2;
        return choice(i, `Tập nghiệm của x² − ${2 * a}x + ${a * a - b * b} = 0 là gì?`,
          `{${a - b}; ${a + b}}`, [`{${a - b}}`, `{${a}; ${a + b}}`, `{${a - b}; ${a}}`],
          "Bổ sung số hạng để viết vế trái dưới dạng (x − a)² − b².",
          `Vế trái bằng (x − ${a})² − ${b}². Ta được x − ${a} = ${b} hoặc x − ${a} = −${b}, tức x = ${a + b} hoặc x = ${a - b}.`);
      }),
      item("doc-hai-day-du-lieu", "thong-ke", "Đối chiếu hai dãy dữ liệu theo cùng mốc", 1, "Bài 3", i => {
        const rain = [14 + i, 26 + i, 20 + i, 24 + i], temperature = [29, 25, 28, 31];
        return number(`Theo thứ tự bốn ngày liên tiếp, lượng mưa lần lượt là ${rain.join(", ")} mm và nhiệt độ cao nhất tương ứng là ${temperature.join(", ")}°C. Tính tổng lượng mưa của những ngày vừa có ít nhất ${20 + i} mm mưa, vừa có nhiệt độ cao nhất dưới 30°C.`,
          rain[1] + rain[2], "Đối chiếu hai dãy theo số thứ tự ngày, rồi lọc đồng thời theo hai điều kiện.",
          `Ngày 2 và ngày 3 thỏa mãn cả hai điều kiện. Ngày 1 thiếu mưa, còn ngày 4 có nhiệt độ 31°C. Cộng lượng mưa hai ngày: ${rain[1]} + ${rain[2]} = ${rain[1] + rain[2]} mm.`);
      }),
      item("do-gian-tiep-nho-thales", "thales", "Dùng Thalès để đo khoảng cách gián tiếp", 2, "Bài 4.1", i => {
        const k = i + 2;
        return number(`Hai tia Ox và Oy tạo thành một góc. Trên Ox lấy A rồi B, với OA = ${3 * k} m và AB = ${2 * k} m. Trên Oy lấy C rồi D sao cho AC song song BD và CD = ${4 * k} m. Tính OC theo mét.`,
          6 * k, "Lập tỉ số OA/AB và OC/CD từ định lý Thalès.",
          `Ta có OA/AB = OC/CD = 3/2. Do đó OC = 3/2 × ${4 * k} = ${6 * k} m.`);
      }),
      item("tu-giac-tu-hai-trung-diem", "tu-giac", "Dùng đường chéo để nhận biết hình chữ nhật", 2, "Bài 4.2b", i => {
        const a = i + 5, b = a + i % 2;
        return truth(`Trong tứ giác ABCD, hai đường chéo AC và BD cắt nhau tại trung điểm O của mỗi đường. Biết AC dài ${a} cm và BD dài ${b} cm. Khi đó ABCD là hình chữ nhật.`,
          i % 2 === 0, "Hai đường chéo cắt nhau tại trung điểm nói lên điều gì? Cần thêm điều kiện nào để có hình chữ nhật?",
          `Hai đường chéo cắt nhau tại trung điểm nên ABCD là hình bình hành. ${a === b ? "Hai đường chéo bằng nhau nên hình bình hành này là hình chữ nhật." : "Các đường chéo có độ dài khác nhau, nên hình bình hành này không phải hình chữ nhật."}`);
      }),
      item("dien-tich-lon-nhat", "tim-x", "Tìm diện tích lớn nhất bằng bình phương hoàn chỉnh", 2, "Bài 5", i => {
        const length = 12 + 2 * i, width = 8, x = (2 * length - width) / 4;
        return number(`Một mảnh đất dài ${length} m và rộng ${width} m. Người ta giảm chiều dài x mét và tăng chiều rộng 2x mét, với 0 ≤ x < ${length}. Giá trị x nào làm diện tích mới lớn nhất?`,
          x, "Khai triển diện tích mới rồi viết thành một hằng số trừ đi hai lần một bình phương.",
          `Diện tích là (${length} − x)(${width} + 2x) = ${length * width} + ${2 * length - width}x − 2x² = ${length * width + 2 * x * x} − 2(x − ${x})². Bình phương nhỏ nhất bằng 0 khi x = ${x}, nằm trong khoảng cho phép.`);
      })
    ];
  }

  function longBienNine({ number, choice, truth }) {
    return [
      item("he-phuong-trinh-the-hai-lan", "tim-x", "Tìm x bằng phương pháp thế sau khi bỏ ngoặc", 2, "Câu I.1", i => {
        const x = i + 4, y = i + 2, a = x - 2 * (y - 1), b = x + y + 2;
        return number(`Tìm x trong hệ gồm x = 2(y − 1) + ${vi(a)} và y = ${b} − (x + 2).`, x,
          "Thế biểu thức của y từ phương trình thứ hai vào phương trình thứ nhất.",
          `Từ phương trình thứ hai được y = ${b - 2} − x. Thế vào phương trình đầu được x = 2(${b - 3} − x) + (${vi(a)}). Thu gọn: 3x = ${3 * x}, nên x = ${x}.`);
      }),
      item("bpt-khu-mau-doi-chieu", "bat-phuong-trinh", "Khử mẫu rồi đảo chiều bất phương trình", 2, "Câu I.2", i => {
        const a = i + 3, bound = i + 4, b = 4 * a - bound;
        return choice(i, `Bất phương trình (${a} − x)/3 + x/4 ≥ ${b}/12 có tập nghiệm nào?`,
          `x ≤ ${bound}`, [`x ≥ ${bound}`, `x < ${bound}`, `x ≥ ${b}`],
          "Nhân 12 trước, thu gọn các hạng tử chứa x rồi chú ý dấu của hệ số.",
          `Nhân 12, được 4(${a} − x) + 3x ≥ ${b}. Suy ra −x ≥ −${bound}, hay x ≤ ${bound}.`);
      }),
      item("mau-lien-hop-hai-vo", "bat-phuong-trinh", "Phương trình chứa hai mẫu liên hợp", 2, "Câu I.3", i => {
        const a = i + 3, b = i + 2, x = i + 6, c = 2 * b * (x + a);
        return number(`Tìm x biết (x + ${a})/(x − ${b}) − (x + ${a})/(x + ${b}) = ${c}/(x² − ${b * b}).`, x,
          "Ghi điều kiện xác định, rồi quy đồng theo hiệu hai bình phương.",
          `Điều kiện x ≠ ${b} và x ≠ −${b}. Nhân hai vế với (x − ${b})(x + ${b}), vế trái còn (x + ${a}) × ${2 * b}. Suy ra x + ${a} = ${x + a}. Vậy x = ${x}, thỏa điều kiện.`);
      }),
      item("tim-x-tu-tong-hai-can", "tim-x", "Dùng tổng và hiệu để giải phương trình hai căn", 2, "Câu V", i => {
        const a = i + 3, b = 4 * a + 4, sum = 2 * a + 2;
        return number(`Tìm x biết √x + √(x + ${b}) = ${sum}.`, a * a,
          "Nhân tổng hai căn với hiệu của chúng để khử căn, rồi tìm riêng từng căn.",
          `Điều kiện x ≥ 0. Hiệu √(x + ${b}) − √x bằng ${b} ÷ ${sum} = 2 vì hiệu hai bình phương bằng ${b}. Từ tổng và hiệu, √x = (${sum} − 2) ÷ 2 = ${a}. Vậy x = ${a * a}. Thay lại, hai căn bằng ${a} và ${a + 2}, nên nghiệm hợp lệ.`);
      }),
      item("hinh-chieu-day-qua-goc", "luong-giac", "Dùng cosin để tìm hình chiếu trong thực tế", 1, "Câu IV.1", i => {
        const k = i + 2;
        return number(`Một cáp thẳng từ ngọn cột thẳng đứng tới điểm neo dưới đất dài ${5 * k} m. Góc giữa cáp và mặt đất nằm ngang có cosin bằng 0,8. Tính khoảng cách từ điểm neo tới chân cột theo mét.`,
          4 * k, "Điểm neo tới chân cột là cạnh kề. Sợi cáp là cạnh huyền.",
          `Khoảng cách cần tìm bằng cạnh huyền nhân cosin của góc, tức ${5 * k} × 0,8 = ${4 * k} m.`);
      }),
      item("chieu-cao-tu-duong-kinh", "duong-tron", "Góc chắn đường kính và hình chiếu cạnh", 2, "Câu IV.2", i => {
        const k = 5 * (i + 1), h = 9 * k / 5, claim = h + (i === 1 ? 0 : k);
        return truth(`M là một điểm trên nửa đường tròn đường kính AB, khác A và B. H là hình chiếu của M trên AB. Biết AB = ${5 * k} cm và AM = ${3 * k} cm. Khi đó AH = ${claim} cm.`,
          i === 1, "Góc AMB là góc gì? So sánh tam giác AHM với tam giác AMB.",
          `Góc AMB bằng 90° vì chắn đường kính. Hai tam giác vuông AHM và AMB đồng dạng theo góc A, nên AH × AB = AM². Vậy AH = ${3 * k}² ÷ ${5 * k} = ${h} cm.`);
      })
    ];
  }

  function ngocThuyNine({ number, choice, truth }) {
    return [
      item("tan-so-ghep-nhom-phan-bu", "thong-ke", "Tần số tương đối ghép nhóm và nhóm còn lại", 1, "Bài I.1", i => {
        const k = i + 3, left = 6 * k, right = 5 * k, total = (23 + i) * k;
        const middle = total - left - right;
        return number(`Có ${total} phép đo thời gian. Nhóm từ 10 đến dưới 15 giây có ${left} phép đo, nhóm từ 20 đến dưới 25 giây có ${right} phép đo. Số còn lại thuộc nhóm từ 15 đến dưới 20 giây. Tính tần số tương đối của nhóm giữa dưới dạng phân số, số thập phân hoặc phần trăm.`,
          middle / total, "Tìm tần số của nhóm giữa, rồi chia cho tổng số phép đo.",
          `Tần số nhóm giữa là ${total} − ${left} − ${right} = ${middle}. Tần số tương đối là ${middle}/${total}.`, `${middle}/${total}`);
      }),
      item("dem-boi-chung-tranh-trung", "thong-ke", "Tính xác suất bằng cách trừ phần đếm trùng", 2, "Bài I.2", i => {
        const total = 24 + 12 * i, limit = 6 + 4 * i;
        const count = divisor => Math.floor(total / divisor) - Math.floor(limit / divisor);
        const good = count(4) + count(6) - count(12);
        return number(`Rút ngẫu nhiên một thẻ trong bộ đánh số từ 1 đến ${total}, mỗi số xuất hiện một lần. Tính xác suất thẻ rút được mang số lớn hơn ${limit} và chia hết cho ít nhất một trong hai số 4, 6.`,
          good / total, "Đếm các bội của 4 và bội của 6 rồi trừ những số đã bị tính hai lần.",
          `Trong khoảng cần xét có ${count(4)} bội của 4, ${count(6)} bội của 6 và ${count(12)} bội chung của cả hai. Vậy có ${good} thẻ đạt yêu cầu. Xác suất bằng ${good}/${total}.`, `${good}/${total}`);
      }),
      item("can-o-mau-so-doi-dau", "bat-phuong-trinh", "Xét dấu mẫu chứa căn và đếm nghiệm nguyên", 2, "Bài II.3", i => {
        const a = i + 3, count = a * a - 1;
        return choice(i, `Có bao nhiêu số nguyên dương x thỏa mãn (√x + ${a})/(√x − ${a}) < 1?`, count,
          [count + 1, a - 1, count - 1], "Trừ 1 ở hai vế và xét dấu phân thức còn lại. Mẫu có thể bằng 0 không?",
          `Điều kiện x > 0 và x ≠ ${a * a}. Trừ 1, được ${2 * a}/(√x − ${a}) < 0. Tử dương nên mẫu phải âm, tức √x < ${a}. Vậy x nguyên dương từ 1 đến ${count}, có ${count} nghiệm.`);
      }),
      item("he-chu-vi-va-dien-tich-tang", "he-phuong-trinh", "Lập hệ từ chu vi và phần diện tích tăng", 2, "Bài III.1", i => {
        const length = i + 18, width = i + 10, sum = length + width, increase = 2 * length + 3 * width + 6;
        return number(`Một mảnh đất hình chữ nhật có chu vi ${2 * sum} m. Khi tăng chiều dài 3 m và chiều rộng 2 m, diện tích tăng ${increase} m². Tính chiều rộng ban đầu theo mét.`,
          width, "Viết hai hệ thức từ nửa chu vi và hiệu hai diện tích. Hạng tử tích hai ẩn sẽ triệt tiêu.",
          `Gọi chiều dài là a và chiều rộng là b. Ta có a + b = ${sum}. Khai triển (a + 3)(b + 2) − ab = ${increase} được 2a + 3b = ${increase - 6}. Trừ đi hai lần a + b cho b = ${width} m.`);
      }),
      item("da-chim-muc-nuoc-dang", "hinh-tru", "Suy thể tích vật chìm từ mực nước dâng", 1, "Bài IV.1b", i => {
        const r = i + 3, rise = i + 2, first = i + 7, coefficient = r * r * rise;
        return number(`Một bình trụ bán kính đáy ${r} cm. Thả một vật chìm hoàn toàn vào bình, nước dâng từ ${first} cm lên ${first + rise} cm mà không tràn. Thể tích vật là kπ cm³. Tìm k.`,
          coefficient, "Phần nước dâng có cùng diện tích đáy với bình. Chỉ lấy độ tăng chiều cao.",
          `Mực nước tăng ${rise} cm. Thể tích phần nước dâng bằng π × ${r}² × ${rise} = ${coefficient}π cm³. Vậy k = ${coefficient}.`);
      }),
      item("dien-tich-nho-nhat-qua-diem", "bat-phuong-trinh", "Tìm diện tích nhỏ nhất bằng bất đẳng thức", 2, "Bài V", i => {
        const p = i + 3, q = i + 5;
        return number(`Hai tia Ax và Ay vuông góc. Bên trong góc có điểm E cách tia Ay ${p} m và cách tia Ax ${q} m. Một đường thẳng qua E cắt Ax tại M và Ay tại N, với E ở giữa M và N. Tìm diện tích nhỏ nhất của tam giác AMN theo m².`,
          2 * p * q, "Gọi AM = a, AN = b. Tam giác đồng dạng cho khoảng cách từ E tới Ay chia a, cộng khoảng cách tới Ax chia b, bằng 1.",
          `Đặt a = AM, b = AN và gọi H là hình chiếu của E lên Ax. Tam giác MHE đồng dạng MAN, nên (a − ${p})/a = ${q}/b. Nhân chéo rồi sắp xếp được (a − ${p})(b − ${q}) = ${p * q}. Với u = a − ${p} và v = b − ${q}, ta có u, v dương và uv = ${p * q}. Khi đó ab = ${2 * p * q} + ${q}u + ${p}v ≥ ${2 * p * q} + 2√(${p * q}uv) = ${4 * p * q}. Dấu bằng đạt khi a = ${2 * p} và b = ${2 * q}. Diện tích nhỏ nhất là ${2 * p * q} m².`);
      })
    ];
  }

  const papers = {
    6: [
      paper("THCS Phan Đình Giót", "Cuối học kỳ I", "https://thcs.toanmath.com/thcs-pdf/de-hoc-ki-1-toan-6-nam-2024-2025-truong-thcs-phan-dinh-giot-ha-noi.pdf", phanDinhGiotSix),
      paper("THCS Nguyễn Thị Định", "Đề tham khảo cuối học kỳ I", "https://thanglongbinhtan.edu.vn/wp-content/uploads/2025/05/de-tham-khao-cuoi-ky-1-toan-6-nam-2024-2025-phong-gddt-thu-duc-tp-hcm.pdf#page=104", nguyenThiDinhSix)
    ],
    7: [
      paper("Quốc tế Á Châu", "Đề tham khảo giữa học kỳ I", "https://navi.edu.vn/thu-vien/wp-content/uploads/2024/10/de-tham-khao-giua-ky-1-toan-7-nam-2024-2025-th-thcs-thpt-quoc-te-a-chau.pdf", aChauSeven),
      paper("THCS Ngọc Thụy", "Cuối học kỳ I", "https://thcsngocthuy.hanoi.edu.vn/de-thi-hoc-ky/de-kiem-tra-cuoi-hoc-ki-i-nam-hoc-2024-2025-mon-toan-7/ctmb/8835/927862", ngocThuySeven)
    ],
    8: [
      paper("THCS Thanh Quan", "Giữa học kỳ I", "https://navi.edu.vn/thu-vien/wp-content/uploads/2024/11/de-kiem-tra-giua-ki-1-toan-8-nam-2024-2025-thcs-thanh-quan-ha-noi.pdf", thanhQuanEight),
      paper("THCS Phan Đình Giót", "Cuối học kỳ I", "https://file.montoan.vn/file-pdf/de-hoc-ki-1-toan-8-nam-2024-2025-truong-thcs-phan-dinh-giot-ha-noi.pdf", phanDinhGiotEight)
    ],
    9: [
      paper("Phòng GD&ĐT Long Biên", "Cuối học kỳ I, do THCS Phúc Đồng đăng", "https://thcsphucdong.hanoi.edu.vn/de-thi-noi-dung-on-tap/de-kiem-tra-cuoi-ki-i-lop-9-mon-toan-nam-hoc-2024-2025/ctmb/4462/903931", longBienNine),
      paper("THCS Ngọc Thụy", "Cuối học kỳ II", "https://thcsngocthuy.hanoi.edu.vn/de-thi-hoc-ky/de-kiem-tra-cuoi-hoc-ki-ii-nam-hoc-2024-2025-mon-toan-9/ctmb/8835/969422", ngocThuyNine)
    ]
  };

  const summaries = {
    6: "Số nguyên, chia hết, lũy thừa, diện tích và đọc dữ liệu.",
    7: "Số hữu tỉ, tỉ lệ, góc, tam giác và hình khối.",
    8: "Hằng đẳng thức, tìm x, hình chóp, Thalès và đọc dữ liệu.",
    9: "Phương trình chứa căn, lập hệ, xác suất và hình học."
  };

  function add(courses, questions, builders) {
    for (const [gradeText, sources] of Object.entries(papers)) {
      const grade = Number(gradeText);
      const course = courses[grade];
      const topics = new Map(course.topics.map(topic => [topic.id, topic]));
      const references = [];
      const examQuestions = [];
      for (const { school, label, url, build } of sources) {
        const questionsForPaper = build(builders);
        const coverage = questionsForPaper.map(({ skill, sourcePart }) => ({ skill, sourcePart }));
        references.push({ school, label, url, coverage });
        for (const spec of questionsForPaper) {
          const { topic, level, skill, sourcePart } = spec;
          const make = variant => {
            const id = `${grade}-de-truong-${spec.id}-${level}-${variant}`;
            questions[id] = { ...spec.build(variant), id, grade, topic, level, skill, reference: { school, url, sourcePart } };
            return id;
          };
          topics.get(topic).practice.push(make(0), make(1));
          examQuestions.push(make(2));
        }
      }
      course.exams.push({
        id: `${grade}-5`,
        kind: "review",
        title: grade === 9 ? "Đề ôn tổng hợp từ nhiều nguồn" : "Đề ôn học kỳ I từ nhiều nguồn",
        summary: summaries[grade],
        minutes: grade >= 8 ? 60 : 50,
        references,
        ids: examQuestions.sort((a, b) => questions[a].level - questions[b].level)
      });
    }
  }

  return { add };
})();
