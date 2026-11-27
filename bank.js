"use strict";

const FimathBank = (() => {
  const levels = ["Cơ bản", "Vận dụng", "Nâng cao"];
  const formats = { choice: "Trắc nghiệm", number: "Điền số", truth: "Đúng / Sai" };
  const topic = (id, title, summary, icon, color, ...make) => ({ id, title, summary, icon, color, make });
  const number = (prompt, answer, hint, solution, display) =>
    ({ type: "number", prompt, answer, hint, solution, display });
  const choice = (i, prompt, answer, other, hint, solution) => {
    const options = other.map(String);
    options.splice(i % 4, 0, String(answer));
    return { type: "choice", prompt, answer: String(answer), options, hint, solution };
  };
  const truth = (prompt, answer, hint, solution) =>
    ({ type: "truth", prompt, answer: answer ? "Đúng" : "Sai", options: ["Đúng", "Sai"], hint, solution });
  const pick = (i, ...values) => values[i];
  const vi = value => String(value).replace(".", ",");

  const courses = {
    6: {
      summary: "Số học & hình học cơ bản", color: "violet",
      topics: [
        topic("tu-nhien", "Số tự nhiên", "Lũy thừa, thứ tự thực hiện phép tính", "hash", "violet",
          i => { const a = i + 3, b = i + 2, n = a + b * 4;
            return choice(i, `Tính ${a} + ${b} × 4.`, n, [(a+b)*4, a+b+4, n+4], "Thực hiện phép nhân trước phép cộng.", `${b} × 4 = ${b*4}, rồi cộng ${a} được ${n}.`); },
          i => { const a = i + 3, n = a*a;
            return truth(`Lũy thừa ${a}² bằng ${i % 2 ? 2*a : n}.`, i % 2 === 0, "Số mũ 2 cho biết cơ số được nhân với chính nó.", `${a}² = ${a} × ${a} = ${n}.`); },
          i => { const a = i + 3, b = i + 2, n = 2*a*b+b*b;
            return number(`Tính nhanh (${a} + ${b})² − ${a}².`, n, "Tính hai lũy thừa riêng rồi lấy hiệu. Em cũng có thể tách hiệu thành một tích.", `Ta có (${a} + ${b})² = ${(a+b)**2} và ${a}² = ${a*a}. Hiệu là ${(a+b)**2} − ${a*a} = ${n}.`); }),
        topic("chia-het", "Tính chia hết", "Số nguyên tố, ước chung và bội chung", "divide", "mint",
          i => { const n = pick(i, 29, 31, 37, 41), square = (i+8)**2;
            return choice(i, `Trong các số ${n-1}, ${n}, ${n+1} và ${square}, số nào là số nguyên tố?`, n, [n-1, n+1, square], "Một số nguyên tố có đúng hai ước dương.", `${n} chỉ có hai ước dương là 1 và ${n}. Hai số chẵn còn lại chia hết cho 2, còn ${square} = ${i+8}².`); },
          i => { const d = i + 4, a = 3*d, b = 5*d;
            return number(`Tìm ƯCLN(${a}, ${b}).`, d, "Tách hai số thành tích có một thừa số chung.", `${a} = 3 × ${d} và ${b} = 5 × ${d}. Vì 3 và 5 nguyên tố cùng nhau nên ƯCLN là ${d}.`); },
          i => { const a = i+4, b = 2*a, c = 3*a, n = 6*a;
            return truth(`Hai chuông cùng reo lúc 8 giờ. Sau đó một chuông reo mỗi ${b} phút, chuông kia mỗi ${c} phút. Hai chuông sẽ cùng reo lại lần đầu sau ${i%2 ? 2*n : n} phút.`, i%2 === 0, "Tìm bội chung nhỏ nhất của hai chu kỳ.", `BCNN(${b}, ${c}) = 6 × ${a} = ${n} phút vì BCNN(2, 3) = 6. Những lần cùng reo tiếp theo cách nhau ${n} phút.`); }),
        topic("so-nguyen", "Số nguyên", "Số âm, giá trị tuyệt đối và phép tính", "plusMinus", "peach",
          i => { const a = i + 5, b = i + 9;
            return choice(i, `Tính (−${a}) + ${b}.`, b-a, [a-b, a+b, -a-b], "Trừ hai giá trị tuyệt đối rồi lấy dấu của số có giá trị tuyệt đối lớn hơn.", `Vì ${b} > ${a}, tổng mang dấu dương và bằng ${b} − ${a} = ${b-a}.`); },
          i => { const a = i+4, b = i+8;
            return truth(`Giá trị tuyệt đối của −${b} ${i%2 ? "nhỏ hơn" : "lớn hơn"} giá trị tuyệt đối của ${a}.`, i%2===0, "Giá trị tuyệt đối là khoảng cách đến 0.", `|−${b}| = ${b} và |${a}| = ${a}. Ta có ${b} > ${a}.`); },
          i => { const a = i+3, b=i+6, c=i+4, n = -a*b+c;
            return number(`Tính (−${a}) × ${b} − (−${c}).`, n, "Tính tích trước. Trừ số âm là cộng số đối của nó.", `Tích (−${a}) × ${b} bằng −${a*b}. Trừ (−${c}) ta được −${a*b} + ${c} = ${n}.`); }),
        topic("phan-so", "Phân số", "So sánh, quy đồng và tính với phân số", "fraction", "blue",
          i => { const a = 2*i+3, b = 2*a+2;
            return choice(i, `Phân số nào bằng ${a}/${b}?`, `${2*a}/${2*b}`, [`${a+2}/${b+2}`, `${b}/${a}`, `${2*a}/${b}`], "Nhân cả tử và mẫu với cùng một số khác 0.", `Nhân cả tử và mẫu của ${a}/${b} với 2 được ${2*a}/${2*b}.`); },
          i => { const a = i + 3, b = 2*a;
            return number(`Tính 1/${a} + 1/${b}. Nhập kết quả dưới dạng phân số hoặc số thập phân chính xác.`, 3/b, "Chọn mẫu chung gấp đôi mẫu của phân số đầu tiên.", `1/${a} = 2/${b}. Cộng hai tử số, ta được (2 + 1)/${b} = 3/${b}.`, `3/${b}`); },
          i => { const a = i + 2, b = a + 4, n = 5*b;
            return truth(`Một hộp có ${n} viên bi. Nếu lấy ${a}/${b} số bi thì còn lại ${i%2 ? 5*a : 20} viên.`, i%2===0 || a===4, "Tính phân số chỉ phần còn lại rồi nhân với số bi ban đầu.", `Phần còn lại là 1 − ${a}/${b} = 4/${b}. Số bi còn lại là ${n} × 4/${b} = 20.`); }),
        topic("thap-phan", "Số thập phân & phần trăm", "Làm tròn, tỉ số phần trăm và giảm giá", "percent", "rose",
          i => { const a = i+2, b = i+3, n = 10*a+b;
            return choice(i, `${a},${b} kg bằng bao nhiêu hectôgam (hg)?`, n, [100*a+10*b, a+b, `${a},${b}`], "Một kilôgam bằng 10 hectôgam.", `Nhân ${a},${b} với 10, ta được ${n} hg.`); },
          i => { const n = (i+3)*40000;
            return number(`Một món đồ giá ${n} đồng được giảm 15%. Hỏi số tiền giảm là bao nhiêu đồng?`, n*15/100, "Tiền được giảm bằng giá gốc nhân với 15/100.", `15% = 15/100. Số tiền giảm là ${n} × 15/100 = ${n*15/100} đồng.`); },
          i => { const n = (i+2)*100000;
            return truth(`Một sản phẩm giá ${n} đồng tăng giá 20% rồi giảm 20% so với giá mới. Giá cuối cùng ${i%2 ? "bằng" : "thấp hơn"} giá ban đầu.`, i%2===0, "Hai lần thay đổi dùng hai mức giá gốc khác nhau.", `Sau khi tăng, giá bằng 120% giá ban đầu. Giảm tiếp còn 80% × 120% = 96% giá ban đầu, tức ${n*96/100} đồng.`); }),
        topic("hinh-phang", "Hình phẳng quanh em", "Tam giác, hình chữ nhật và diện tích", "shapes", "mint",
          i => { const a = i+7, b=i+3, n=2*(a+b);
            return choice(i, `Hình chữ nhật dài ${a} cm, rộng ${b} cm có chu vi bao nhiêu cm?`, n, [a+b, a*b, 2*a+b], "Chu vi là tổng độ dài bốn cạnh.", `Hai cạnh dài bằng nhau và hai cạnh rộng bằng nhau nên chu vi là 2 × (${a} + ${b}) = ${n} cm.`); },
          i => { const a = 2*(i+5), h=i+4;
            return number(`Tam giác có đáy ${a} cm và chiều cao tương ứng ${h} cm. Tính diện tích theo cm².`, a*h/2, "Diện tích tam giác bằng một nửa tích đáy và chiều cao.", `S = ${a} × ${h} ÷ 2 = ${a*h/2} cm².`); },
          i => { const a = i+8, b=i+6, d=i+2, n=a*b-d*d;
            return number(`Từ một tấm bìa hình chữ nhật ${a} cm × ${b} cm, cắt đi một hình vuông cạnh ${d} cm. Tính diện tích phần còn lại theo cm².`, n, "Tính diện tích từng hình, sau đó lấy hiệu.", `Diện tích hình chữ nhật là ${a*b} cm². Diện tích hình vuông là ${d*d} cm². Phần còn lại có diện tích ${n} cm².`); }),
        topic("duong-va-goc", "Đoạn thẳng & góc", "Trung điểm, số đo góc và phân loại góc", "angle", "peach",
          i => { const a = 2*(i+5);
            return number(`M là trung điểm của đoạn thẳng AB dài ${a} cm. Tính AM theo cm.`, a/2, "Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau.", `AM = MB và AM + MB = AB. Vì vậy AM = AB/2 = ${a/2} cm.`); },
          i => { const a = 30+15*i;
            return truth(`Góc có số đo ${a}° là góc ${i%2 ? "tù" : "nhọn"}.`, i%2===0, "So sánh số đo góc với 90°.", `Vì 0° < ${a}° < 90° nên đây là góc nhọn.`); },
          i => { const a = i+3, b=2*a, n = b-a;
            return choice(i, `M và N thuộc tia Ox, OM = ${a} cm, ON = ${b} cm. Tính MN theo cm.`, n, [b, a+b, b+a+1], "Trên cùng một tia, điểm có khoảng cách đến gốc ngắn hơn nằm giữa gốc và điểm còn lại.", `M nằm giữa O và N, nên MN = ON − OM = ${b} − ${a} = ${n} cm.`); }),
        topic("du-lieu", "Dữ liệu & xác suất", "Đọc số liệu và xác suất thực nghiệm", "chart", "blue",
          i => { const a=i+3, b=i+5, c=i+8;
            return number(`Một nhóm đọc lần lượt ${a}, ${b}, ${c} quyển sách trong ba tháng. Tính tổng số sách đã đọc.`, a+b+c, "Cộng số sách của cả ba tháng.", `Tổng số sách là ${a} + ${b} + ${c} = ${a+b+c} quyển.`); },
          i => { const n=(i+3)*10, k=i+3;
            return choice(i, `Trong ${n} lần ném bóng, Lan ném trúng ${k} lần. Xác suất thực nghiệm của sự kiện ném trúng bằng bao nhiêu?`, "1/10", ["1/5", "9/10", "1/2"], "Lấy số lần ném trúng chia cho tổng số lần ném.", `Xác suất thực nghiệm bằng ${k}/${n} = 1/10.`); },
          i => { const n=(i+3)*20, k=3*(i+3);
            return truth(`Một đồng xu được tung ${n} lần và có ${k} lần xuất hiện mặt ngửa. Xác suất thực nghiệm của mặt sấp là ${i%2 ? "15%" : "85%"}.`, i%2===0, "Số lần ra mặt sấp bằng tổng số lần tung trừ số lần ra mặt ngửa.", `Có ${n} − ${k} = ${n-k} lần ra mặt sấp. Tỉ số ${n-k}/${n} = 17/20 = 85%.`); })
      ]
    },
    7: {
      summary: "Số hữu tỉ & tam giác", color: "mint",
      topics: [
        topic("huu-ti", "Số hữu tỉ", "Phép tính, lũy thừa và so sánh", "fraction", "violet",
          i => { const a=i+2, b=i+4;
            return choice(i, `Số đối của −${a}/${b} là số nào?`, `${a}/${b}`, [`−${a}/${b}`, `${b}/${a}`, "0"], "Hai số đối nhau có tổng bằng 0.", `−${a}/${b} + ${a}/${b} = 0, nên số đối là ${a}/${b}.`); },
          i => { const b=i+3;
            return truth(`Bình phương của −2/${b} bằng ${i%2 ? "−" : ""}4/${b*b}.`, i%2===0, "Tích của hai số âm là số dương.", `(−2/${b})² = (−2)²/${b}² = 4/${b*b}.`); },
          i => { const a=i+2, b=i+5;
            return number(`Tính (−${a}/${b}) ÷ (${a}/${2*b}) + 3.`, 1, "Thay phép chia phân số bằng phép nhân với nghịch đảo.", `(−${a}/${b}) × (${2*b}/${a}) = −2. Cộng 3 ta được 1.`); }),
        topic("so-thuc", "Số thực", "Căn bậc hai số học và làm tròn", "root", "mint",
          i => { const a=i+7;
            return choice(i, `Căn bậc hai số học của ${a*a} bằng bao nhiêu?`, a, [-a, a*a, a+1], "Tìm số không âm có bình phương bằng số đã cho.", `Vì ${a} ≥ 0 và ${a}² = ${a*a}, căn bậc hai số học của ${a*a} là ${a}.`); },
          i => { const a=i+3;
            return truth(`Số √${a*a+1} nằm ${i%2 ? "ngoài" : "giữa"} hai số nguyên ${a} và ${a+1}.`, i%2===0, "So sánh số dưới dấu căn với hai bình phương liền nhau.", `${a*a} < ${a*a+1} < ${(a+1)**2} nên ${a} < √${a*a+1} < ${a+1}.`); },
          i => { const a=i+2, n=a+0.76;
            return number(`Làm tròn số ${a},758 đến hàng phần trăm.`, n, "Giữ hai chữ số thập phân và xem chữ số thứ ba.", `Chữ số hàng phần nghìn là 8, nên tăng chữ số hàng phần trăm từ 5 lên 6. Kết quả là ${vi(n)}.`); }),
        topic("ti-le", "Tỉ lệ thức & đại lượng tỉ lệ", "Tỉ lệ thuận, tỉ lệ nghịch và chia theo tỉ lệ", "divide", "peach",
          i => { const a=i+3, n=2*a;
            return choice(i, `Tìm x biết x/${n} = 3/2.`, 3*a, [a, 2*a, 6*a], "Nhân hai vế với mẫu số của phân số chứa x.", `x = ${n} × 3/2 = ${3*a}.`); },
          i => { const a=i+4, b=2*a;
            return truth(`Nếu ${a} người hoàn thành một công việc trong 6 giờ thì ${b} người cùng năng suất hoàn thành công việc đó trong ${i%2 ? 12 : 3} giờ.`, i%2===0, "Cùng khối lượng công việc, số người và thời gian tỉ lệ nghịch.", `Số người tăng gấp đôi nên thời gian giảm còn một nửa, tức 6 ÷ 2 = 3 giờ.`); },
          i => { const a=i+5;
            return number(`Chia ${8*a} nghìn đồng thành ba phần theo tỉ lệ 2 : 3 : 3. Phần nhỏ nhất bằng bao nhiêu nghìn đồng?`, 2*a, "Tìm giá trị của một phần bằng cách cộng các hệ số tỉ lệ.", `Tổng số phần là 2 + 3 + 3 = 8. Mỗi phần là ${8*a} ÷ 8 = ${a} nghìn đồng nên phần nhỏ nhất là ${2*a} nghìn đồng.`); }),
        topic("da-thuc", "Biểu thức đại số", "Giá trị biểu thức và đa thức một biến", "function", "blue",
          i => { const a=i+3, n=2*a+3;
            return choice(i, `Giá trị của 2x + 3 tại x = ${a} bằng bao nhiêu?`, n, [2*(a+3), a+5, 2*a-3], "Thay x bằng số cho trước, rồi nhân trước cộng sau.", `2 × ${a} + 3 = ${2*a} + 3 = ${n}.`); },
          i => { const a=i+2;
            return truth(`Đa thức ${a}x³ − 4x² + 2 có bậc ${i%2 ? 2 : 3}.`, i%2===0, "Bậc là số mũ cao nhất có hệ số khác 0.", `Hạng tử ${a}x³ có số mũ lớn nhất là 3, nên đa thức có bậc 3.`); },
          i => { const a=i+3;
            return number(`Cho P(x) = x² − ${a+1}x + ${a}. Biết một nghiệm của P(x) là 1. Tìm nghiệm còn lại.`, a, "Thử tách hạng tử giữa thành −x và một hạng tử nữa rồi nhóm.", `P(x) = x(x − 1) − ${a}(x − 1) = (x − 1)(x − ${a}). Vậy nghiệm còn lại là ${a}.`); }),
        topic("song-song", "Góc & đường thẳng song song", "Góc đối đỉnh, kề bù và so le trong", "angle", "rose",
          i => { const a=45+5*i;
            return choice(i, `Góc đối đỉnh với góc ${a}° có số đo bao nhiêu độ?`, a, [180-a, a-5, a+15], "Hai góc đối đỉnh có số đo bằng nhau.", `Góc đối đỉnh bằng góc đã cho nên có số đo ${a}°.`); },
          i => { const a=55+5*i;
            return truth(`Nếu một đường thẳng cắt hai đường thẳng song song và một góc so le trong bằng ${a}°, thì góc so le trong còn lại bằng ${i%2 ? 180-a : a}°.`, i%2===0, "Nhớ tính chất góc so le trong của hai đường thẳng song song.", `Hai góc so le trong bằng nhau nên góc còn lại bằng ${a}°.`); },
          i => { const a=14+4*i, n=(180-a)/2;
            return number(`Hai góc kề bù. Góc lớn hơn góc nhỏ ${a}°. Tính số đo góc nhỏ theo độ.`, n, "Tổng là 180°. Lấy tổng trừ hiệu rồi chia đôi.", `Gọi góc nhỏ là x°. Ta có x + (x + ${a}) = 180, do đó x = (${180-a})/2 = ${n}.`); }),
        topic("tam-giac", "Tam giác", "Góc trong tam giác và các trường hợp bằng nhau", "shapes", "mint",
          i => { const a=40+5*i, b=50+3*i, n=180-a-b;
            return choice(i, `Tam giác có hai góc ${a}° và ${b}°. Góc thứ ba bằng bao nhiêu độ?`, n, [n+20, n+10, n-10], "Tổng ba góc của tam giác là 180°.", `Góc thứ ba bằng 180° − ${a}° − ${b}° = ${n}°.`); },
          i => { const a=i+4, b=i+5;
            return truth(`Ba đoạn thẳng dài ${a}, ${b}, ${a+b+(i%2 ? 0 : -1)} cm có thể tạo thành một tam giác.`, i%2===0, "Tổng hai cạnh ngắn phải lớn hơn cạnh dài nhất.", `Tổng hai cạnh ngắn là ${a+b} cm. ${i%2 ? "Cạnh dài nhất bằng tổng này, nên không tạo thành tam giác." : "Cạnh dài nhất nhỏ hơn tổng này, nên tạo thành tam giác."}`); },
          i => { const a=36+8*i, n=(180-a)/2;
            return number(`Tam giác ABC cân tại A, góc A bằng ${a}°. Tính số đo góc B theo độ.`, n, "Hai góc ở đáy của tam giác cân bằng nhau.", `B = C và B + C = 180° − ${a}° = ${180-a}°. Do đó B = ${n}°.`); }),
        topic("hinh-khoi", "Hình khối trong thực tiễn", "Hình hộp, lập phương và lăng trụ đứng", "box", "peach",
          i => { const a=i+3;
            return choice(i, `Hình lập phương cạnh ${a} cm có thể tích bao nhiêu cm³?`, a**3, [a*a, 2*a*a, 3*a+2], "Thể tích hình lập phương bằng lập phương độ dài cạnh.", `V = ${a} × ${a} × ${a} = ${a**3} cm³.`); },
          i => { const a=i+3, b=i+5, h=i+6;
            return number(`Một hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${h} cm có thể tích bao nhiêu cm³?`, a*b*h, "Nhân diện tích đáy với chiều cao.", `Đáy có diện tích ${a*b} cm². Thể tích là ${a*b} × ${h} = ${a*b*h} cm³.`); },
          i => { const a=i+3, h=i+6, p=3*a;
            return truth(`Lăng trụ đứng có đáy là tam giác đều cạnh ${a} cm và chiều cao ${h} cm. Diện tích xung quanh bằng ${i%2 ? 2*p*h : p*h} cm².`, i%2===0, "Nhân chu vi đáy với chiều cao, vì mỗi mặt bên là hình chữ nhật.", `Chu vi đáy bằng 3 × ${a} = ${p} cm. Diện tích xung quanh là ${p} × ${h} = ${p*h} cm².`); }),
        topic("thong-ke", "Thống kê & xác suất", "Biểu đồ tròn và xác suất biến cố", "chart", "blue",
          i => choice(i, `Gieo một xúc xắc 6 mặt cân đối. Xác suất xuất hiện mặt ${i+1} chấm bằng bao nhiêu?`, "1/6", ["1/3", "5/6", `1/${i+7}`], "Có sáu kết quả đồng khả năng và chỉ một kết quả thuận lợi.", "Xác suất xuất hiện một mặt cụ thể là 1/6."),
          i => { const a=(i+1)*10;
            return number(`Một nhóm chiếm ${a}% tổng số học sinh. Trên biểu đồ hình quạt tròn, góc ứng với nhóm đó bằng bao nhiêu độ?`, 360*a/100, "Cả vòng tròn là 360°.", `Góc của nhóm bằng ${a}/100 × 360° = ${360*a/100}°.`); },
          i => { const a=i+3, b=a+2;
            return truth(`Hộp có ${a} bi xanh và ${b} bi đỏ giống nhau về kích thước, khối lượng. Rút ngẫu nhiên một viên. Xác suất rút bi đỏ ${i%2 ? "bằng" : "lớn hơn"} 1/2.`, i%2===0, "So sánh số bi đỏ với một nửa tổng số viên bi.", `Xác suất là ${b}/${a+b}. Vì 2 × ${b} = ${2*b} > ${a+b}, xác suất này lớn hơn 1/2.`); })
      ]
    },
    8: {
      summary: "Đại số & hình học", color: "peach",
      topics: [
        topic("da-thuc", "Đa thức nhiều biến", "Thu gọn, nhân đa thức và tính giá trị", "hash", "violet",
          i => { const a=i+3, b=i+2;
            return choice(i, `Thu gọn ${a}xy + ${b}xy.`, `${a+b}xy`, [`${a*b}xy`, `${a+b}x²y²`, "xy"], "Cộng hệ số của hai hạng tử đồng dạng và giữ phần biến.", `Hai hạng tử có cùng phần biến xy, nên tổng bằng (${a} + ${b})xy = ${a+b}xy.`); },
          i => { const a=i+2;
            return truth(`Đơn thức ${a}x²y³ có bậc ${i%2 ? 3 : 5}.`, i%2===0, "Bậc của đơn thức khác 0 là tổng các số mũ.", `Hai số mũ là 2 và 3, nên bậc là 2 + 3 = 5.`); },
          i => { const a=i+2, b=i+3, n=a*b*(a-b);
            return number(`Tính xy(x − y) tại x = ${a}, y = ${b}.`, n, "Tính giá trị của hiệu trong ngoặc trước khi nhân.", `x − y = ${a} − ${b} = −1 và xy = ${a*b}. Tích bằng ${n}.`); }),
        topic("hang-dang-thuc", "Hằng đẳng thức", "Bình phương, hiệu hai bình phương và phân tích", "function", "mint",
          i => { const a=i+2;
            return choice(i, `Khai triển (x + ${a})².`, `x² + ${2*a}x + ${a*a}`, [`x² + ${a*a}`, `x² + ${a}x + ${a*a}`, `x² − ${2*a}x + ${a*a}`], "Dùng (u + v)² = u² + 2uv + v².", `Thay u = x và v = ${a}, ta được x² + ${2*a}x + ${a*a}.`); },
          i => { const a=i+3;
            return truth(`Với mọi x, x² − ${a*a} = (x − ${a})(x ${i%2 ? "−" : "+"} ${a}).`, i%2===0, "Hiệu hai bình phương là tích của hiệu và tổng.", `x² − ${a*a} = x² − ${a}² = (x − ${a})(x + ${a}).`); },
          i => { const a=20+5*i, b=a+2;
            return number(`Tính nhanh ${b}² − ${a}².`, (b-a)*(b+a), "Phân tích thành tích của tổng và hiệu.", `${b}² − ${a}² = (${b} − ${a})(${b} + ${a}) = 2 × ${b+a} = ${2*(b+a)}.`); }),
        topic("phan-thuc", "Phân thức đại số", "Điều kiện xác định và rút gọn", "fraction", "blue",
          i => { const a=i+3;
            return choice(i, `Điều kiện xác định của 1/(x − ${a}) là gì?`, `x ≠ ${a}`, [`x = ${a}`, "x ≠ 0", `x > ${a}`], "Mẫu số phải khác 0.", `x − ${a} ≠ 0 tương đương với x ≠ ${a}.`); },
          i => { const a=i+2;
            return truth(`Với x ≠ ${a}, (x² − ${a*a})/(x − ${a}) = x ${i%2 ? "−" : "+"} ${a}.`, i%2===0, "Phân tích tử số thành tích rồi rút gọn.", `Tử số bằng (x − ${a})(x + ${a}). Chia cả tử và mẫu cho x − ${a} được x + ${a}.`); },
          i => { const a=i+2, b=a+4;
            return number(`Tính (x² − ${a*a})/(x − ${a}) − 2x tại x = ${b}.`, a-b, "Rút gọn phân thức bằng hiệu hai bình phương trước khi thay số.", `Vì ${b} ≠ ${a}, biểu thức bằng x + ${a} − 2x = ${a} − x. Tại x = ${b}, giá trị bằng ${a-b}.`); }),
        topic("phuong-trinh", "Phương trình & hàm số", "Giải phương trình và hàm số bậc nhất", "target", "rose",
          i => { const a=i+2;
            return choice(i, `Nghiệm của phương trình 3x + 2 = ${3*a+2} là bao nhiêu?`, a, [a+2, a-1, 3*a], "Trừ 2 ở hai vế rồi chia cho 3.", `3x = ${3*a+2} − 2 = ${3*a}. Suy ra x = ${a}.`); },
          i => { const a=i+3, b=2*a-1;
            return truth(`Điểm (${a}, ${i%2 ? b+1 : b}) thuộc đồ thị y = 2x − 1.`, i%2===0, "Thay hoành độ vào công thức để kiểm tra tung độ.", `Với x = ${a}, y = 2 × ${a} − 1 = ${b}. Vì vậy điểm trên đồ thị có tung độ ${b} tại hoành độ này.`); },
          i => { const a=i+3, b=i+7, n=a+b;
            return number(`Hai số tự nhiên có hiệu ${b-a} và tổng ${n}. Tìm số nhỏ hơn.`, a, "Đặt số nhỏ là x. Viết số lớn theo x rồi lập phương trình tổng.", `Số lớn là x + ${b-a}. Từ x + (x + ${b-a}) = ${n}, suy ra 2x = ${2*a}, nên x = ${a}.`); }),
        topic("tu-giac", "Tứ giác", "Hình bình hành, hình chữ nhật và hình thoi", "shapes", "mint",
          i => { const a=50+5*i;
            return choice(i, `Hai góc kề nhau của một hình bình hành, trong đó một góc bằng ${a}°. Góc kia bằng bao nhiêu độ?`, 180-a, [a, 90-a, a+90], "Hai góc kề của hình bình hành bù nhau.", `Góc cần tìm bằng 180° − ${a}° = ${180-a}°.`); },
          i => truth(pick(i, "Hai đường chéo của hình thoi luôn vuông góc với nhau.", "Hai đường chéo của hình thoi luôn bằng nhau.", "Hai đường chéo của hình thoi cắt nhau tại trung điểm của mỗi đường.", "Nếu một góc của hình thoi bằng 60° thì hai đường chéo có độ dài bằng nhau."), i%2===0, "Nhớ tính chất đường chéo và xét một hình thoi có góc nhọn.", "Hai đường chéo của mọi hình thoi vuông góc và cắt nhau tại trung điểm. Chúng chỉ bằng nhau khi hình thoi là hình vuông."),
          i => { const a=2*(i+4), b=2*(i+6);
            return number(`Hình thoi có hai đường chéo dài ${a} cm và ${b} cm. Tính diện tích theo cm².`, a*b/2, "Diện tích bằng một nửa tích độ dài hai đường chéo.", `Hai đường chéo vuông góc và chia hình thoi thành bốn tam giác vuông. Cộng diện tích cho S = ${a} × ${b}/2 = ${a*b/2} cm².`); }),
        topic("thales", "Thalès & tam giác đồng dạng", "Đường trung bình và tỉ số đồng dạng", "angle", "peach",
          i => { const a=2*(i+4);
            return choice(i, `Đường trung bình của tam giác song song với cạnh dài ${a} cm có độ dài bao nhiêu cm?`, a/2, [a, 2*a, a/2+1], "Đường trung bình bằng một nửa cạnh song song với nó.", `Chiều dài cần tìm bằng ${a}/2 = ${a/2} cm.`); },
          i => { const a=i+2;
            return truth(`Tỉ số cạnh tương ứng của hai tam giác đồng dạng là ${a} : 1. Theo cùng thứ tự, tỉ số diện tích là ${i%2 ? a : a*a} : 1.`, i%2===0, "Cả cạnh đáy và chiều cao tương ứng đều thay đổi theo cùng tỉ số.", `Diện tích thay đổi theo bình phương tỉ số đồng dạng, nên tỉ số diện tích là ${a}² : 1 = ${a*a} : 1.`); },
          i => { const a=i+3, b=i+4;
            return number(`Trong tam giác ABC, D thuộc AB, E thuộc AC và DE ∥ BC. Biết AD = ${a} cm, DB = ${2*a} cm, AE = ${b} cm. Tính EC theo cm.`, 2*b, "Dùng hệ thức AD/DB = AE/EC của định lý Thalès.", `AD/DB = ${a}/${2*a} = 1/2. Vậy AE/EC = 1/2, suy ra EC = 2 × ${b} = ${2*b} cm.`); }),
        topic("pythagore", "Pythagore & hình khối", "Tam giác vuông và hình chóp đều", "box", "blue",
          i => { const a=i+2;
            return choice(i, `Tam giác vuông có hai cạnh góc vuông ${3*a} cm và ${4*a} cm. Tính cạnh huyền theo cm.`, 5*a, [7*a, a, 6*a], "Bình phương cạnh huyền bằng tổng hai bình phương cạnh góc vuông.", `c² = (${3*a})² + (${4*a})² = ${25*a*a}. Vì c > 0 nên c = ${5*a} cm.`); },
          i => { const a=i+2, h=3*(i+3);
            return number(`Hình chóp tứ giác đều có đáy cạnh ${a} cm và chiều cao ${h} cm. Tính thể tích theo cm³.`, a*a*h/3, "Thể tích hình chóp bằng một phần ba tích diện tích đáy với chiều cao.", `Đáy vuông có diện tích ${a*a} cm². Thể tích bằng ${a*a} × ${h}/3 = ${a*a*h/3} cm³.`); },
          i => { const a=i+2;
            return truth(`Một tam giác có ba cạnh dài ${5*a}, ${12*a} và ${(i%2 ? 14 : 13)*a} cm là tam giác vuông.`, i%2===0, "Kiểm tra bình phương cạnh dài nhất bằng định lý Pythagore đảo.", `Tổng bình phương hai cạnh ngắn bằng (25 + 144) × ${a}² = ${169*a*a}. Cạnh dài nhất có bình phương ${((i%2 ? 14 : 13)*a)**2}. ${i%2 ? "Hai giá trị khác nhau nên tam giác không vuông." : "Hai giá trị bằng nhau nên tam giác vuông."}`); }),
        topic("thong-ke", "Dữ liệu & xác suất", "Tỉ lệ, so sánh và xác suất đối", "chart", "rose",
          i => { const a=i+3;
            return choice(i, `Một lớp có ${10*a} học sinh, trong đó ${3*a} bạn tham gia câu lạc bộ Toán. Tỉ lệ tham gia là bao nhiêu?`, "30%", ["3%", "70%", "33%"], "Chia số bạn tham gia cho tổng số học sinh rồi đổi ra phần trăm.", `${3*a}/${10*a} = 3/10 = 30%.`); },
          i => { const total = 10+10*i, divisor=i%2 ? 5 : 2;
            return truth(`Rút ngẫu nhiên một thẻ từ ${total} thẻ giống nhau đánh số từ 1 đến ${total}. Xác suất rút thẻ mang số chia hết cho ${divisor} là 1/2.`, i%2===0, "Đếm các bội của số đã cho bằng cách chia số lớn nhất cho số đó.", `Có ${total/divisor} số chia hết cho ${divisor}. Xác suất bằng ${total/divisor}/${total} = 1/${divisor}.`); },
          i => { const a=i+3;
            return number(`Hộp có ${3*a} viên bi trắng, ${2*a} viên bi xanh và ${5*a} viên bi đỏ như nhau về kích thước, khối lượng. Chọn ngẫu nhiên một viên. Tính xác suất lấy được viên không đỏ.`, 0.5, "Có thể lấy 1 trừ xác suất lấy bi đỏ.", `Có ${10*a} viên, trong đó ${5*a} viên đỏ. Xác suất không đỏ bằng 1 − ${5*a}/${10*a} = 1/2.`, "1/2"); })
      ]
    },
    9: {
      summary: "Căn thức & phương trình", color: "blue",
      topics: [
        topic("can-thuc", "Căn thức", "Căn bậc hai, căn bậc ba và rút gọn", "root", "violet",
          i => { const a=i+5;
            return choice(i, `Tính √${a*a}.`, a, [-a, a*a, 2*a], "Dấu căn bậc hai biểu thị căn số học, luôn không âm.", `${a} ≥ 0 và ${a}² = ${a*a}, nên √${a*a} = ${a}.`); },
          i => { const a=i+3;
            return truth(`√((−${a})²) bằng ${i%2 ? "−" : ""}${a}.`, i%2===0, "Với mọi x thực, √(x²) = |x|.", `√((−${a})²) = |−${a}| = ${a}.`); },
          i => { const a=i+3, b=i+2;
            return number(`Tìm hệ số của √2 trong dạng rút gọn của √${2*a*a} + √${2*b*b}.`, a+b, "Viết mỗi số dưới dấu căn thành tích của 2 với một số chính phương.", `√${2*a*a} = ${a}√2 và √${2*b*b} = ${b}√2. Tổng bằng ${a+b}√2 nên hệ số là ${a+b}.`); }),
        topic("bat-phuong-trinh", "Phương trình & bất phương trình", "Phương trình tích, phương trình chứa mẫu", "divide", "peach",
          i => { const a=i+2, b=i+4;
            return choice(i, `Giải (x − ${a})(x + ${b}) = 0.`, `x = ${a} hoặc x = −${b}`, [`x = −${a} hoặc x = ${b}`, "x = 0", `x = ${a} hoặc x = ${b}`], "Một tích bằng 0 khi có ít nhất một thừa số bằng 0.", `Từ x − ${a} = 0 hoặc x + ${b} = 0, có hai nghiệm ${a} và −${b}.`); },
          i => { const a=i+3;
            return truth(`Bất phương trình −2x > −${2*a} có tập nghiệm x ${i%2 ? ">" : "<"} ${a}.`, i%2===0, "Chia hai vế cho số âm phải đổi chiều bất đẳng thức.", `Chia hai vế cho −2 và đổi dấu > thành <, ta được x < ${a}.`); },
          i => { const a=i+2, n=a+3;
            return number(`Giải phương trình (x − ${a})/(x − ${a+2}) = 3. Nhập nghiệm x.`, n, "Đặt điều kiện cho mẫu số rồi nhân hai vế với mẫu.", `Điều kiện x ≠ ${a+2}. Từ x − ${a} = 3(x − ${a+2}), suy ra 2x = ${2*n} và x = ${n}, thỏa điều kiện.`); }),
        topic("he-phuong-trinh", "Hệ phương trình", "Phương pháp thế, cộng đại số và bài toán thực tế", "plusMinus", "mint",
          i => { const a=i+3, b=i+2;
            return choice(i, `Giải hệ x + y = ${a+b} và x − y = ${a-b}. Giá trị x là bao nhiêu?`, a, [b, a+b, a+b+1], "Cộng hai phương trình để khử y.", `Cộng hai phương trình được 2x = ${a+b} + ${a-b} = ${2*a}. Vậy x = ${a}.`); },
          i => { const a=i+2, b=i+4;
            return truth(`Cặp (x, y) = (${a}, ${i%2 ? b+1 : b}) là nghiệm của hệ x + y = ${a+b} và 2x − y = ${2*a-b}.`, i%2===0, "Một nghiệm của hệ phải thỏa mãn cả hai phương trình.", `Với y = ${i%2 ? b+1 : b}, tổng x + y = ${i%2 ? a+b+1 : a+b}. ${i%2 ? "Tổng khác vế phải nên cặp số không là nghiệm." : `Đồng thời 2x − y = ${2*a-b}, nên cặp số là nghiệm.`}`); },
          i => { const a=i+5, b=i+3, n=a+b;
            return number(`Có ${n} vé gồm vé người lớn giá 40 nghìn đồng và vé trẻ em giá 25 nghìn đồng. Tổng tiền là ${40*a+25*b} nghìn đồng. Hỏi có bao nhiêu vé người lớn?`, a, "Gọi số vé người lớn là x và số vé trẻ em là y. Lập hệ theo số vé và tiền vé.", `Ta có x + y = ${n} và 40x + 25y = ${40*a+25*b}. Lấy phương trình tiền trừ 25 lần phương trình số vé được 15x = ${15*a}. Vậy x = ${a}.`); }),
        topic("bac-hai", "Hàm số & phương trình bậc hai", "Parabol, biệt thức và hệ thức Viète", "function", "blue",
          i => { const a=i+2;
            return choice(i, `Với y = 2x², tại x = −${a} thì y bằng bao nhiêu?`, 2*a*a, [-2*a*a, 2*a, 4*a*a], "Bình phương số âm trước khi nhân với 2.", `y = 2 × (−${a})² = 2 × ${a*a} = ${2*a*a}.`); },
          i => { const a=i+3;
            return truth(`Phương trình x² − ${2*a}x + ${a*a} = 0 có ${i%2 ? "hai nghiệm phân biệt" : "nghiệm kép"}.`, i%2===0, "Tìm biệt thức b² − 4ac hoặc nhận ra bình phương hoàn chỉnh.", `Vế trái bằng (x − ${a})². Phương trình có nghiệm kép x = ${a}.`); },
          i => { const a=i+2, b=i+5;
            return number(`Cho phương trình x² − ${a+b}x + ${a*b} = 0 có hai nghiệm x₁, x₂. Tính x₁² + x₂².`, a*a+b*b, "Viết tổng bình phương qua tổng và tích hai nghiệm.", `Theo Viète, x₁ + x₂ = ${a+b} và x₁x₂ = ${a*b}. Vậy x₁² + x₂² = (${a+b})² − 2 × ${a*b} = ${a*a+b*b}.`); }),
        topic("luong-giac", "Tỉ số lượng giác", "Sin, cos, tang và hệ thức trong tam giác vuông", "angle", "rose",
          i => { const a=i+2;
            return choice(i, `Trong tam giác vuông, góc A có cạnh đối dài ${3*a} cm và cạnh huyền dài ${5*a} cm. Tính sin A.`, "3/5", ["4/5", "3/4", "5/3"], "Sin của góc nhọn bằng cạnh đối chia cho cạnh huyền.", `sin A = ${3*a}/${5*a} = 3/5.`); },
          i => { const a=30+5*i;
            return truth(`Nếu hai góc nhọn A và B phụ nhau và A = ${a}°, thì sin A = ${i%2 ? "sin" : "cos"} B.`, i%2===0, "Hai góc phụ nhau có tổng 90°. Cạnh đối của góc này là cạnh kề của góc kia.", `Ta có sin A = cos B. ${a}° khác 45°, nên sin A và sin B khác nhau.`); },
          i => { const a=i+5;
            return number(`Một chiếc thang dài ${2*a} m tựa vào tường thẳng đứng, tạo với mặt đất góc 30°. Đầu thang cách mặt đất bao nhiêu mét?`, a, "Chiều cao là cạnh đối của góc 30°, còn thang là cạnh huyền.", `Chiều cao bằng ${2*a} × sin 30° = ${2*a} × 1/2 = ${a} m.`); }),
        topic("duong-tron", "Đường tròn", "Tiếp tuyến, góc nội tiếp và độ dài cung", "circle", "mint",
          i => { const a=i+3;
            return choice(i, `Đường tròn bán kính ${a} cm có chu vi bằng bao nhiêu?`, `${2*a}π cm`, [`${a}π cm`, `${a*a}π cm`, `${2*a+1}π cm`], "Chu vi đường tròn tính theo công thức C = 2πr.", `Với r = ${a} cm, C = 2π × ${a} = ${2*a}π cm.`); },
          i => { const a=60+10*i;
            return truth(`Một góc nội tiếp chắn cung ${a}° có số đo bằng ${i%2 ? a : a/2}°.`, i%2===0, "Góc nội tiếp bằng một nửa số đo cung bị chắn.", `Số đo góc là ${a}° ÷ 2 = ${a/2}°.`); },
          i => { const a=i+2;
            return number(`Từ điểm M, kẻ tiếp tuyến MA với đường tròn tâm O. Biết OA = ${3*a} cm, OM = ${5*a} cm. Tính MA theo cm.`, 4*a, "Bán kính vuông góc với tiếp tuyến tại A. Áp dụng Pythagore trong tam giác OAM.", `MA² = OM² − OA² = (${5*a})² − (${3*a})² = ${16*a*a}. Suy ra MA = ${4*a} cm.`); }),
        topic("hinh-tru", "Hình trụ, nón & cầu", "Diện tích xung quanh và thể tích", "box", "peach",
          i => { const a=i+3, h=i+5;
            return choice(i, `Hình trụ bán kính đáy ${a} cm và chiều cao ${h} cm có thể tích bằng bao nhiêu?`, `${a*a*h}π cm³`, [`${a*h}π cm³`, `${2*a*h}π cm³`, `${a*a}π cm³`], "Nhân diện tích đáy πr² với chiều cao.", `V = π × ${a}² × ${h} = ${a*a*h}π cm³.`); },
          i => { const a = i+2, h = i+4;
            return truth(`Một hình nón và một hình trụ cùng có bán kính đáy ${a} cm, chiều cao ${h} cm. Thể tích hình nón bằng ${i%2 ? "1/2" : "1/3"} thể tích hình trụ.`, i%2===0, "So sánh hai công thức có cùng diện tích đáy và chiều cao.", `Thể tích hình trụ là ${a*a*h}π cm³. Thể tích hình nón bằng thể tích hình trụ chia cho 3, nên tỉ số là 1/3.`); },
          i => { const a=i+2;
            return number(`Quả cầu có bán kính ${a} cm. Viết diện tích mặt cầu dưới dạng kπ cm² và nhập k.`, 4*a*a, "Diện tích mặt cầu là 4πr².", `S = 4π × ${a}² = ${4*a*a}π cm², nên k = ${4*a*a}.`); }),
        topic("thong-ke", "Thống kê & xác suất", "Tần số tương đối và không gian mẫu", "chart", "blue",
          i => { const a=i+3;
            return choice(i, `Trong ${5*a} lần khảo sát, một kết quả xuất hiện ${2*a} lần. Tần số tương đối của kết quả đó là bao nhiêu?`, "40%", ["20%", "60%", "25%"], "Lấy tần số của kết quả chia cho tổng số lần khảo sát.", `${2*a}/${5*a} = 2/5 = 40%.`); },
          i => { const a=i+2;
            return truth(`Chọn ngẫu nhiên một số nguyên từ 1 đến ${4*a}, mỗi số đồng khả năng. Xác suất chọn được bội của 4 bằng ${i%2 ? "1/2" : "1/4"}.`, i%2===0, "Đếm các số 4, 8, 12, … đến số lớn nhất.", `Có ${a} bội của 4 trong ${4*a} số. Xác suất là ${a}/${4*a} = 1/4.`); },
          i => { const n=i+3;
            return number(`Tung đồng thời một đồng xu cân đối và một xúc xắc ${2*n} mặt cân đối đánh số từ 1 đến ${2*n}. Tính xác suất xuất hiện mặt ngửa và số chẵn.`, 0.25, "Mỗi kết quả là một cặp. Đếm các cặp có mặt ngửa và số chẵn.", `Có 2 × ${2*n} = ${4*n} cặp đồng khả năng. Ghép mặt ngửa với ${n} số chẵn được ${n} cặp thuận lợi. Xác suất là ${n}/${4*n} = 1/4.`, "1/4"); })
      ]
    }
  };

  const questions = {};
  for (const [grade, course] of Object.entries(courses)) {
    const examQuestions = [[], []];
    course.topics.forEach((item, index) => {
      const create = (level, variant) => {
        const id = `${grade}-${item.id}-${level}-${variant}`;
        questions[id] = { ...item.make[level](variant), id, level, grade: Number(grade), topic: item.id };
        return id;
      };
      item.practice = item.make.flatMap((_, level) => [create(level, 0), create(level, 1)]);
      examQuestions.forEach((list, form) => {
        const omitted = (index + form) % 3;
        for (const level of [0, 1, 2].filter(value => value !== omitted)) list.push(create(level, form + 2));
      });
      delete item.make;
    });
    course.exams = examQuestions.map((ids, index) => ({
      id: `${grade}-${index + 1}`,
      title: `Đề tổng ôn ${index + 1}`,
      summary: index === 0 ? "Ôn lại kiến thức trọng tâm của cả năm học." : "Kiểm tra lại kiến thức với một bộ câu hỏi mới.",
      minutes: 35,
      ids: [...ids.filter(id => questions[id].level === 0), ...ids.filter(id => questions[id].level === 1), ...ids.filter(id => questions[id].level === 2)]
    }));
  }
  FimathExamPractice.add(courses, questions, { number, choice, truth });
  FimathSchoolPractice.add(courses, questions, { number, choice, truth });
  return { courses, questions, levels, formats };
})();
