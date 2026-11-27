"use strict";

const FimathExamPractice = (() => {
  const style = (id, topic, skill, level, build) => ({ id, topic, skill, level, build });
  const findX = (id, skill, level, build) => style(id, "tim-x", skill, level, build);
  const decimal = value => String(value).replace(".", ",").replace("-", "−");
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const fraction = (a, b) => {
    const divisor = gcd(a, b);
    return b === divisor ? decimal(a / divisor) : `${decimal(a / divisor)}/${b / divisor}`;
  };
  const source = (grade, part, article) => {
    const period = part === "midterm" ? "giữa" : "cuối";
    const path = part === "midterm" ? "giua" : "cuoi";
    return {
      label: `THCS Phúc Lợi · Đề Toán ${grade} ${period} học kỳ II 2024–2025`,
      url: `https://thcsphucloi.hanoi.edu.vn/khoi-${grade}/de-kiem-tra-${path}-hoc-ky-ii-nam-hoc-2024-2025/${grade === 6 && part === "semester" ? "ctmb" : "ct"}/${7309 + grade}/${article}`
    };
  };

  function gradeSix({ number, choice, truth }) {
    return [
      findX("luy-thua", "Thứ tự phép tính", 0, i => {
        const a = i + 3, b = i + 5, c = i + 2;
        return number(`Tìm x biết (x + ${b}) ÷ ${a} = 2³ − ${c}.`, a * (8 - c) - b,
          "Tính vế phải, sau đó đảo phép chia và phép cộng.",
          `Vế phải bằng 8 − ${c} = ${8 - c}. Vậy x + ${b} = ${a} × ${8 - c} = ${a * (8 - c)}, nên x = ${a * (8 - c) - b}.`);
      }),
      findX("dau-am", "Phép tính số nguyên", 1, i => {
        const a = i + 3, b = i + 4, c = i + 5, x = -(i + 2);
        const right = -a * (x - b) + c;
        return number(`Tìm x biết (−${a}) × (x − ${b}) + ${c} = ${right}.`, x,
          "Trừ số hạng đứng ngoài tích trước. Chú ý dấu khi chia cho số âm.",
          `Bớt ${c} ở hai vế được (−${a}) × (x − ${b}) = ${right - c}. Chia cho −${a} được x − ${b} = ${decimal(x - b)}, nên x = ${decimal(x)}.`);
      }),
      findX("ngoac-phan-so", "Tìm x với phân số", 1, i => {
        const d = i + 5;
        return number(`Tìm x biết 3/${d} − (x − 1/${d}) = 1/2.`, (8 - d) / (2 * d),
          "Bỏ ngoặc có dấu trừ ở trước rồi gộp hai phân số cùng mẫu.",
          `Ta được 4/${d} − x = 1/2. Do đó x = 4/${d} − 1/2 = (8 − ${d})/${2 * d} = ${fraction(8 - d, 2 * d)}.`, fraction(8 - d, 2 * d));
      }),
      findX("chia-phan-so", "Tìm x với phân số", 1, i => {
        const a = i + 1, b = i + 5, n = 3 * b - 2 * a;
        return number(`Tìm x biết (x + ${a}/12) ÷ (3/4) = ${b}/6.`, n / 24,
          "Để khôi phục số bị chia, nhân thương với số chia.",
          `x + ${a}/12 = (${b}/6) × (3/4) = ${b}/8. Quy đồng hai phân số còn lại, x = (${3 * b} − ${2 * a})/24 = ${fraction(n, 24)}.`, fraction(n, 24));
      }),
      findX("thap-phan", "Tìm x với số thập phân", 1, i => {
        const t = 12 + 4 * i, product = t / 4, x = product + 0.75;
        return choice(i, `Giá trị nào của x thỏa mãn (x − 0,75) ÷ 2,5 = ${decimal(t / 10)}?`,
          decimal(x), [decimal(product), decimal(x + 0.75), decimal(-x)],
          "Tìm số bị chia rồi cộng lại 0,75.",
          `x − 0,75 = ${decimal(t / 10)} × 2,5 = ${decimal(product)}. Vì thế x = ${decimal(product)} + 0,75 = ${decimal(x)}.`);
      }),
      findX("chia-du", "Chia hết, ƯCLN và BCNN", 2, i => {
        const a = 6 + 2 * i, b = 10 + 4 * i, r = i + 1;
        const multiple = a * b / gcd(a, b);
        return number(`Tìm số tự nhiên x lớn hơn ${multiple + r} và nhỏ hơn ${3 * multiple + r}, biết x chia cho cả ${a} và ${b} đều dư ${r}.`,
          2 * multiple + r, "Trừ số dư chung để biến x thành một bội chung.",
          `x − ${r} chia hết cho ${a} và ${b}. BCNN(${a}, ${b}) = ${multiple}. Trong khoảng đã cho, chỉ có x − ${r} = 2 × ${multiple} = ${2 * multiple}. Vậy x = ${2 * multiple + r}.`);
      }),
      findX("gia-ban-dau", "Tìm số từ phần trăm", 2, i => {
        const discount = 10 + 5 * i, original = 200 + 40 * i, fee = 12 + 2 * i;
        const discounted = original * (100 - discount) / 100;
        return number(`Một món hàng giá x nghìn đồng được giảm ${discount}%. Sau khi cộng ${fee} nghìn đồng phí giao, khách trả ${discounted + fee} nghìn đồng. Tìm x.`, original,
          "Tách phí giao hàng. Số tiền còn lại chiếm bao nhiêu phần trăm giá gốc?",
          `Tiền hàng sau giảm là ${discounted + fee} − ${fee} = ${discounted} nghìn đồng, bằng ${100 - discount}% giá gốc. Chia ${discounted} cho ${fraction(100 - discount, 100)} được x = ${original}.`);
      }),
      findX("phan-so-bang-nhau", "Tìm x với phân số", 2, i => {
        const d = i + 3, a = 2 * d + 1, b = i + 2, x = -a - 3 * b;
        return truth(`Một bạn kết luận x = ${decimal(x + i % 2)} khi giải (2x − ${a})/${3 * d} = (x + ${b})/${d}. Kết luận đó đúng hay sai?`, i % 2 === 0,
          "Quy đồng rồi gom các số hạng có x về cùng một vế.",
          `Nhân cả hai vế với ${3 * d} được 2x − ${a} = 3x + ${3 * b}. Bớt 2x và ${3 * b} ở hai vế, được x = ${decimal(x)}.`);
      }),
      style("phan-so-rut-gon", "phan-so", "Tính hợp lý với phân số", 2, i => {
        const a = i + 2, b = a + 5, n = b - a, d = a * b;
        const terms = Array.from({ length: n }, (_, step) => `1/(${a + step} × ${a + step + 1})`).join(" + ");
        return number(`Tính nhanh ${terms}.`, n / d,
          "Viết mỗi phân số 1/(k × (k + 1)) thành hiệu hai phân số liên tiếp.",
          `Vì 1/(k × (k + 1)) = 1/k − 1/(k + 1), các hạng giữa triệt tiêu từng cặp. Chỉ còn 1/${a} − 1/${b} = ${fraction(n, d)}.`, fraction(n, d));
      }),
      style("nhom-tich", "so-nguyen", "Tính hợp lý với số nguyên", 1, i => {
        const a = 11 + i, b = 32 + i, gap = i + 4, c = i + 3, result = -a * gap + c;
        return choice(i, `Tính (−${a}) × ${b} + ${a} × ${b - gap} + ${c}.`, result, [-result, -a * gap - c, result + a],
          `Đặt ${a} làm thừa số chung của hai tích.`,
          `Hai tích đầu bằng ${a} × (−${b} + ${b - gap}) = ${a} × (−${gap}) = ${decimal(-a * gap)}. Cộng ${c} cho kết quả ${decimal(result)}.`);
      }),
      style("ke-hoach-phan-tram", "thap-phan", "Tìm số từ phần trăm", 2, i => {
        const total = 400 + 80 * i, first = total / 4, second = (total - first) / 5;
        return number(`Một nhóm dự kiến thu gom ${total} chai nhựa. Ngày đầu thu được 25% kế hoạch. Ngày thứ hai thu được 20% số chai còn thiếu sau ngày đầu. Hỏi sau hai ngày còn thiếu bao nhiêu chai?`,
          total - first - second, "Mức 20% được tính trên phần còn thiếu, hãy tìm phần đó trước.",
          `Ngày đầu thu ${total}/4 = ${first} chai. Còn thiếu ${total - first} chai, nên ngày hai thu ${second} chai. Sau hai ngày còn thiếu ${total - first} − ${second} = ${total - first - second} chai.`);
      }),
      style("hai-trung-diem", "duong-va-goc", "Đoạn thẳng và trung điểm", 2, i => {
        const a = 4 + i, b = 7 + i, distance = a + b;
        return number(`A và B thuộc hai tia đối nhau gốc O, với OA = ${2 * a} cm và OB = ${2 * b} cm. Gọi M, N lần lượt là trung điểm của OA, OB. Tính MN theo cm.`,
          distance, "Xác định thứ tự của M, O, N trước khi cộng hoặc trừ độ dài.",
          `OM = OA/2 = ${a} cm và ON = OB/2 = ${b} cm. Vì M và N ở hai phía của O nên MN = OM + ON = ${distance} cm.`);
      }),
      style("duong-di", "hinh-phang", "Diện tích nhiều bước", 2, i => {
        const a = i + 12, b = i + 8, w = i % 2 + 2, area = w * (a + b - w);
        return truth(`Một sân hình chữ nhật dài ${a} m, rộng ${b} m. Hai lối đi rộng ${w} m chạy hết chiều dài và chiều rộng sân, vuông góc với nhau. Phần sân thuộc ít nhất một lối đi có diện tích ${i % 2 ? area + w * w : area} m².`,
          i % 2 === 0, "Hai lối đi có phần giao bị tính hai lần nếu chỉ cộng diện tích.",
          `Tổng diện tích hai dải là ${w} × ${a} + ${w} × ${b} = ${w * (a + b)} m². Phần giao là hình vuông cạnh ${w} m. Trừ ${w * w} m² đã tính trùng, được ${area} m².`);
      }),
      style("tan-suat-sau-luot", "du-lieu", "Xác suất thực nghiệm", 2, i => {
        const k = i + 4;
        return number(`Trong ${5 * k} lượt đầu, một người ném trúng ${2 * k} lượt. Sau đó người đó ném thêm ${k} lượt và trúng tất cả. Tính xác suất thực nghiệm ném trúng sau cả hai đợt.`,
          0.5, "Cập nhật cả số lượt trúng và số lượt đã ném.",
          `Sau hai đợt có ${3 * k} lượt trúng trên ${6 * k} lượt ném. Xác suất thực nghiệm là ${3 * k}/${6 * k} = 1/2.`, "1/2");
      }),
      style("cat-day", "chia-het", "Chia hết, ƯCLN và BCNN", 1, i => {
        const k = i + 5;
        return number(`Có ba cuộn dây dài ${6 * k}, ${10 * k} và ${15 * k} cm. Cắt hết thành những đoạn bằng nhau dài nhất có thể. Mỗi đoạn dài bao nhiêu cm?`,
          k, "Độ dài một đoạn phải là ước chung của cả ba độ dài.",
          `ƯCLN của 6, 10 và 15 là 1. Ba độ dài có thừa số chung ${k}, nên ƯCLN bằng ${k} cm. Mỗi cuộn đều cắt vừa hết ở độ dài này.`);
      }),
      style("chia-goc-vuong", "duong-va-goc", "Góc và tia phân giác", 1, i => {
        const a = 26 + 4 * i, angle = (90 - a) / 2;
        return choice(i, `Tia OC nằm trong góc vuông AOB và góc AOC bằng ${a}°. OD là tia phân giác của góc COB. Góc DOB bằng bao nhiêu độ?`,
          angle, [90 - a, a / 2, 45], "Tìm góc COB trước rồi áp dụng định nghĩa tia phân giác.",
          `Góc COB = 90° − ${a}° = ${90 - a}°. Vì OD chia góc COB thành hai phần bằng nhau, góc DOB là ${90 - a}° ÷ 2 = ${angle}°.`);
      })
    ];
  }

  function gradeSeven({ number, choice, truth }) {
    return [
      findX("huu-ti", "Tìm x với số hữu tỉ", 1, i => {
        const b = i + 6, n = b - 10;
        return number(`Tìm x biết (3/4)x + 5/6 = ${b}/12.`, n / 9,
          "Đưa 5/6 sang vế phải và quy đồng mẫu với 12.",
          `Ta có (3/4)x = (${b} − 10)/12 = ${fraction(n, 12)}. Nhân hai vế với 4/3 được x = ${fraction(n, 9)}.`, fraction(n, 9));
      }),
      findX("luy-thua-huu-ti", "Tìm x trong số mũ", 1, i => {
        const k = i + 2;
        return number(`Tìm số tự nhiên x biết (1/3)^(x + 1) = (1/9)^${k}.`, 2 * k - 1,
          "Biểu diễn 1/9 dưới dạng lũy thừa của 1/3.",
          `Vì 1/9 = (1/3)² nên vế phải bằng (1/3)^${2 * k}. Các lũy thừa của 1/3 với số mũ tự nhiên khác nhau có giá trị khác nhau. Do đó x + 1 = ${2 * k} và x = ${2 * k - 1}.`);
      }),
      findX("tri-tuyet-doi", "Phương trình giá trị tuyệt đối", 2, i => {
        const a = 10 + 4 * i, b = 4 + 2 * i, low = (a - b) / 2, high = (a + b) / 2;
        return number(`Tìm nghiệm nhỏ hơn của |2x − ${a}| = ${b}.`, low,
          "Một số có giá trị tuyệt đối bằng một số dương có thể mang hai dấu khác nhau.",
          `Ta có 2x − ${a} = ${b} hoặc 2x − ${a} = −${b}. Hai nghiệm là ${high} và ${low}. Nghiệm nhỏ hơn là ${low}.`);
      }),
      findX("ti-le-ngoac", "Tìm x trong tỉ lệ thức", 1, i => {
        const a = i + 3, c = i + 2, b = i + 5, answer = b + 2 * c;
        return choice(i, `Giá trị nào thỏa mãn (x − ${c})/${a} = (x + ${b})/${2 * a}?`,
          answer, [b + c, b - 2 * c, answer + a],
          "Nhân cả hai vế với mẫu lớn hơn để bỏ mẫu.",
          `Nhân cả hai vế với ${2 * a} ta có 2(x − ${c}) = x + ${b}. Khai triển rồi gom x, được x = ${b} + ${2 * c} = ${answer}.`);
      }),
      findX("day-ti-so", "Dãy tỉ số bằng nhau", 2, i => {
        const k = i + 3;
        return number(`Tìm x biết x/3 = y/(−2) = z/5 và x − 2y + z = ${12 * k}.`, 3 * k,
          "Đặt cả ba tỉ số bằng k rồi biểu diễn x, y, z theo k.",
          `Từ x = 3k, y = −2k và z = 5k, thay vào điều kiện được 3k + 4k + 5k = 12k = ${12 * k}. Suy ra k = ${k}, nên x = ${3 * k}.`);
      }),
      findX("nghiem-da-thuc", "Nghiệm của đa thức", 2, i => {
        const a = i + 5, b = i + 2, k = i + 1;
        return number(`Cho P(x) = (x − ${a})(x + ${b}) − ${k}(x − ${a}). Tính tích hai nghiệm của P(x).`, -a,
          "Hai hạng tử có cùng thừa số (x − a). Đặt thừa số đó ra ngoài.",
          `P(x) = (x − ${a})(x + ${b} − ${k}) = (x − ${a})(x + 1). Tích bằng 0 khi x = ${a} hoặc x = −1. Tích hai nghiệm là ${decimal(-a)}.`);
      }),
      findX("can-so-hoc", "Tìm x với căn bậc hai", 0, i => {
        const a = i + 4, b = i + 6;
        return number(`Tìm x biết √(x + ${a}) = ${b}.`, b * b - a,
          "Nhắc lại định nghĩa căn bậc hai số học, rồi bình phương hai vế.",
          `Vì ${b} là số dương, đẳng thức tương đương với x + ${a} = ${b}² = ${b * b}. Do đó x = ${b * b - a}, thỏa mãn x + ${a} ≥ 0.`);
      }),
      findX("tile-nghich", "Đại lượng tỉ lệ nghịch", 2, i => {
        const groups = i + 3, hours = 10 + 2 * i, newGroups = 2 * groups;
        return truth(`${groups} máy cùng làm xong một đơn hàng trong ${hours} giờ. Nếu dùng ${newGroups} máy cùng năng suất để làm đơn hàng đó, thời gian x bằng ${hours / 2 + i % 2} giờ.`,
          i % 2 === 0, "Số máy tăng lên thì thời gian giảm theo tỉ lệ nào?",
          `Cùng một công việc, số máy nhân thời gian là hằng số. Có ${newGroups} = 2 × ${groups} máy nên x = ${hours} ÷ 2 = ${hours / 2} giờ.`);
      }),
      style("so-sanh-can", "so-thuc", "So sánh căn bậc hai", 2, i => {
        const a = i + 3, target = a * a + a;
        return choice(i, `Chọn khoảng đúng chứa √${target}.`, `Từ ${a} đến ${decimal(a + 0.5)}`,
          [`Từ ${decimal(a - 0.5)} đến ${a}`, `Từ ${decimal(a + 0.5)} đến ${a + 1}`, `Từ ${a + 1} đến ${decimal(a + 1.5)}`],
          "Bình phương hai đầu mút của từng khoảng rồi so sánh với số dưới dấu căn.",
          `Ta có ${a}² = ${a * a} < ${target} < ${decimal(target + 0.25)} = (${decimal(a + 0.5)})². Lấy căn bậc hai số học, suy ra ${a} < √${target} < ${decimal(a + 0.5)}.`);
      }),
      style("chia-ti-le", "ti-le", "Dãy tỉ số bằng nhau", 2, i => {
        const k = i + 5;
        return number(`Ba tổ thu gom giấy theo tỉ lệ 3 : 5 : 7. Tổ thu nhiều nhất góp hơn tổ thu ít nhất ${4 * k} kg. Tổng ba tổ góp bao nhiêu kg?`,
          15 * k, "Chênh lệch giữa hai tổ bằng bốn phần của tỉ lệ.",
          `Mỗi phần có ${4 * k} ÷ (7 − 3) = ${k} kg. Ba tổ có tổng 3 + 5 + 7 = 15 phần, nên góp ${15 * k} kg.`);
      }),
      style("du-da-thuc", "da-thuc", "Chia đa thức một biến", 2, i => {
        const a = i + 2, b = i + 3, remainder = b + 2 * a;
        return number(`Tìm số dư khi chia P(x) = x³ − ${a}x² + 2x + ${b} cho x − ${a}.`,
          remainder, "Viết hai hạng tử bậc cao thành tích có nhân tử x − a.",
          `P(x) = x²(x − ${a}) + 2(x − ${a}) + ${remainder}. Vì vậy thương là x² + 2 và số dư là ${remainder}.`);
      }),
      style("goc-ngoai", "tam-giac", "Góc của tam giác cân", 2, i => {
        const outside = 108 + 4 * i, base = 180 - outside, apex = 180 - 2 * base;
        return number(`Tam giác ABC cân tại A. Góc ngoài tại B kề bù với góc trong tại B bằng ${outside}°. Tính số đo góc A theo độ.`,
          apex, "Từ góc ngoài tìm góc trong tại B. Góc tại C có quan hệ gì với góc tại B?",
          `Góc B = 180° − ${outside}° = ${base}°. Tam giác cân nên C = ${base}°. Góc A là 180° − 2 × ${base}° = ${apex}°.`);
      }),
      style("canh-nguyen-cua-tam-giac", "tam-giac", "Bất đẳng thức tam giác", 2, i => {
        const a = i + 3, b = 2 * a + 1;
        return number(`Hai cạnh của một tam giác lần lượt dài ${a} cm và ${b} cm. Có bao nhiêu độ dài nguyên theo cm có thể làm cạnh thứ ba?`,
          2 * a - 1, "Cạnh còn lại nằm giữa hiệu và tổng của hai cạnh, không kể hai đầu mút.",
          `Gọi c là cạnh còn lại. Ta cần ${b - a} < c < ${a + b}. Vậy có ${a + b} − ${b - a} − 1 = ${2 * a - 1} giá trị nguyên thỏa mãn.`);
      }),
      style("bang-nhau-can-canh", "tam-giac", "Tam giác bằng nhau và trung trực", 2, i => {
        const a = i + 3, b = i + 5;
        return truth(`Hai tam giác ABC và DBC có A, D nằm ở hai phía của BC. Biết AB = AC = ${a} cm, DB = DC = ${b} cm. Khi đó AD là đường trung trực của BC.`,
          true, "Xét những điểm cách đều hai đầu mút B và C.",
          "Vì AB = AC và DB = DC, cả A và D đều thuộc đường trung trực của BC. A và D phân biệt nên đường thẳng AD chính là đường trung trực của BC.");
      }),
      style("trong-cung-phia", "song-song", "Góc với hai đường thẳng song song", 1, i => {
        const x = 40 + i, c = 180 - 4 * x;
        return choice(i, `Một đường cắt hai đường thẳng song song. Hai góc trong cùng phía có số đo x° và (3x + ${c})°. Tìm x.`, x,
          [x + c, 180 - x, x - 1], "Tổng của hai góc trong cùng phía bằng 180°.",
          `Từ x + 3x + ${c} = 180, suy ra 4x = ${4 * x}. Vậy x = ${x}.`);
      }),
      style("lang-tru-khong-nap", "hinh-khoi", "Diện tích lăng trụ", 2, i => {
        const k = i + 2, h = i + 8, lateral = 12 * k * h, base = 6 * k * k;
        return number(`Một hộp dạng lăng trụ đứng cao ${h} cm có đáy tam giác vuông với cạnh góc vuông ${3 * k} cm và ${4 * k} cm, cạnh huyền ${5 * k} cm. Hộp không có nắp trên. Tính diện tích vật liệu theo cm², bỏ qua mép ghép.`,
          lateral + base, "Tính diện tích ba mặt bên và chỉ cộng một đáy.",
          `Chu vi đáy là ${12 * k} cm nên diện tích ba mặt bên là ${lateral} cm². Diện tích một đáy là (${3 * k} × ${4 * k}) ÷ 2 = ${base} cm². Tổng là ${lateral + base} cm².`);
      }),
      style("doc-bieu-do-quat", "thong-ke", "Biểu đồ quạt tròn", 1, i => {
        const total = 80 + 40 * i, a = total / 5, b = total / 8;
        return number(`Trong biểu đồ quạt tròn của ${total} học sinh, phần chọn bơi có góc 72° và phần chọn đá cầu có góc 45°. Mỗi học sinh chọn một môn. Số học sinh chọn bơi nhiều hơn bao nhiêu em?`,
          a - b, "Dùng tỉ số góc ở tâm so với 360° để đổi sang số học sinh.",
          `Chọn bơi chiếm 72/360 = 1/5, tương ứng ${a} em. Đá cầu chiếm 45/360 = 1/8, tương ứng ${b} em. Hiệu là ${a - b} em.`);
      }),
      style("cap-nhat-xac-suat", "thong-ke", "Xác suất sau khi thay đổi dữ liệu", 2, i => {
        const k = i + 3, green = 2 * k, red = 3 * k, removed = k;
        return truth(`Hộp có ${green} bi xanh và ${red} bi đỏ cùng kích thước, khối lượng. Sau khi bỏ ${removed} bi đỏ ra, xác suất rút ngẫu nhiên được bi xanh là ${i % 2 ? "2/5" : "1/2"}.`,
          i % 2 === 0, "Việc bỏ bi đỏ có làm thay đổi mẫu số của xác suất không?",
          `Hộp còn ${red - removed} bi đỏ và ${green} bi xanh, tổng cộng ${green + red - removed} bi. Xác suất mới là ${green}/${green + red - removed} = 1/2.`);
      })
    ];
  }

  function gradeEight({ number, choice, truth }) {
    return [
      findX("hai-ve-co-ngoac", "Phương trình có ngoặc ở hai vế", 1, i => {
        const x = i + 4, a = i + 2, b = i + 3, c = 2 * x + 3 * a + b;
        return number(`Tìm x biết 3(x + ${a}) + ${b} = x + ${c}.`, x,
          "Khai triển, chuyển các hạng tử chứa x sang cùng một vế.",
          `Khai triển được 3x + ${3 * a + b} = x + ${c}. Suy ra 2x = ${2 * x}, vậy x = ${x}.`);
      }),
      findX("quy-dong-phuong-trinh", "Phương trình có nhiều mẫu số", 2, i => {
        const x = 24 + 12 * i, a = i + 3, b = a + 12 + x / 12;
        return number(`Tìm x biết x/3 + ${a} = x/4 + ${b} − 12.`, x,
          "Nhân cả hai vế với 12 để khử mẫu, kể cả các số hạng nguyên.",
          `Nhân 12 rồi thu gọn: 4x + ${12 * a} = 3x + ${12 * b} − 144. Vậy x = ${12 * b} − 144 − ${12 * a} = ${x}.`);
      }),
      findX("phan-thuc-loai-nghiem", "Điều kiện xác định và loại nghiệm", 2, i => {
        const a = i + 3, offset = i % 2;
        return truth(`Phương trình (x² − ${a * a})/(x − ${a}) = ${2 * a + offset} có nghiệm.`,
          Boolean(offset), "Tìm điều kiện của mẫu số trước khi khử nhân tử chung.",
          `Điều kiện x ≠ ${a}. Tử số là (x − ${a})(x + ${a}), nên phương trình rút gọn thành x + ${a} = ${2 * a + offset}. Suy ra x = ${a + offset}. ${offset ? "Giá trị này thỏa mãn điều kiện." : "Giá trị này bị loại, nên phương trình vô nghiệm."}`);
      }),
      findX("hieu-hai-binh-phuong", "Tìm x bằng hằng đẳng thức", 1, i => {
        const a = i + 3, x = i + 4;
        return number(`Tìm x biết (x + ${a})² − (x − ${a})² = ${4 * a * x}.`, x,
          "Dùng hiệu hai bình phương để tránh khai triển từng bình phương.",
          `Hiệu hai biểu thức trong ngoặc là ${2 * a}, tổng là 2x. Tích bằng ${4 * a}x. Chia hai vế cho ${4 * a} được x = ${x}.`);
      }),
      findX("tich-co-hang-dang-thuc", "Phân tích thành nhân tử để tìm x", 2, i => {
        const a = i + 2, b = i + 7;
        return choice(i, `Phương trình x² − ${a * a} + (x − ${a})(x + ${b}) = 0 có tập nghiệm nào?`,
          `{${a}; ${fraction(-(a + b), 2)}}`, [`{${a}}`, `{${decimal(-a)}; ${b}}`, `{${a}; ${fraction(a + b, 2)}}`],
          "Thay x² − a² bằng (x − a)(x + a), sau đó đặt nhân tử chung.",
          `Vế trái bằng (x − ${a})(2x + ${a + b}). Cho từng nhân tử bằng 0 được x = ${a} hoặc x = ${fraction(-(a + b), 2)}.`);
      }),
      findX("gia-goi-dich-vu", "Lập phương trình từ giá và phí cố định", 2, i => {
        const price = i + 8, fee = i + 5, x = i + 6, cost = price * x + fee;
        return number(`Một điểm thuê xe đạp có gói giờ giá ${price} nghìn đồng mỗi giờ và phụ phí ${fee} nghìn đồng mỗi lượt thuê. Bạn Mai trả ${cost} nghìn đồng cho một lượt. Hỏi x là số giờ Mai đã thuê.`,
          x, "Phân biệt phụ phí một lần với khoản phí tăng theo số giờ.",
          `Tổng phí là ${price}x + ${fee} nghìn đồng. Lấy ${cost} − ${fee} được ${price * x}, rồi chia cho ${price} được x = ${x} giờ.`);
      }),
      findX("thales-chia-canh", "Tìm độ dài bằng định lý Thalès", 2, i => {
        const a = i + 3, k = i + 2, x = 2 * k;
        return number(`Trong tam giác ABC, D thuộc AB, E thuộc AC và DE song song BC. Biết AD = ${a} cm, DB = ${2 * a} cm, AE = ${k} cm. Tìm độ dài x = EC theo cm.`,
          x, "Lập tỉ số giữa hai phần trên mỗi cạnh, hoặc tìm AC rồi trừ AE.",
          `Theo Thalès, DB/AD = EC/AE. Tỉ số DB/AD = 2 nên EC = 2 × ${k} = ${x} cm.`);
      }),
      findX("hai-duong-thang", "Hoành độ giao điểm hai đường thẳng", 1, i => {
        const a = i + 2, x = i + 4, b = i + 1, c = (a + 1) * x + b;
        return number(`Tìm hoành độ x của giao điểm hai đường thẳng y = ${a}x + ${b} và y = −x + ${c}.`, x,
          "Tại giao điểm, hai biểu thức tính y bằng nhau.",
          `Từ ${a}x + ${b} = −x + ${c}, được ${a + 1}x = ${c - b}. Vậy x = ${x}.`);
      }),
      style("trung-binh-nguoc", "thales", "Đường trung bình và chu vi", 2, i => {
        const k = i + 3, perimeter = 9 * k;
        return number(`D và E lần lượt là trung điểm của AB và AC trong tam giác ABC. Chu vi tam giác ADE bằng ${perimeter} cm, AB = ${6 * k} cm và AC = ${7 * k} cm. Tính BC theo cm.`,
          5 * k, "Cả ba cạnh tam giác ADE bằng một nửa các cạnh tương ứng của ABC.",
          `Chu vi ABC bằng 2 × ${perimeter} = ${2 * perimeter} cm. Trừ AB và AC, được BC = ${2 * perimeter} − ${6 * k} − ${7 * k} = ${5 * k} cm.`);
      }),
      style("dao-thales", "thales", "Định lý Thalès đảo", 1, i => {
        const a = i + 3, b = i + 5, deviation = i % 2;
        return truth(`Trong tam giác ABC, D nằm giữa A và B, E nằm giữa A và C. Nếu AD = ${a} cm, DB = ${2 * a} cm, AE = ${b} cm, EC = ${2 * b + deviation} cm thì DE song song với BC.`,
          !deviation, "So sánh tỉ số DB/AD với EC/AE.",
          `DB/AD = 2, còn EC/AE = ${fraction(2 * b + deviation, b)}. ${deviation ? "Hai tỉ số khác nhau nên DE không thể song song với BC." : "Hai tỉ số bằng nhau nên theo Thalès đảo, DE song song với BC."}`);
      }),
      style("do-dai-phan-giac", "thales", "Đường phân giác trong tam giác", 2, i => {
        const k = i + 6, length = 7 * (i + 4), x = 3 * (i + 4);
        return choice(i, `Tam giác ABC có AB = ${3 * k} cm, AC = ${4 * k} cm, BC = ${length} cm. Phân giác góc A cắt BC tại D. BD bằng bao nhiêu cm?`,
          x, [length - x, length / 2, x - 2], "Lập BD/DC = AB/AC rồi chia BC theo tỉ lệ.",
          `BD/DC = 3/4. Đoạn BC gồm 7 phần bằng nhau và BD chiếm 3 phần. Vậy BD = 3 × ${length} ÷ 7 = ${x} cm.`);
      }),
      style("dien-tich-dong-dang", "thales", "Tỉ số diện tích tam giác đồng dạng", 2, i => {
        const k = i + 3, area = 25 * k;
        return number(`D thuộc AB, E thuộc AC và DE song song BC. Biết AD/AB = 3/5 và diện tích tam giác ABC là ${area} cm². Tính diện tích tứ giác DBCE theo cm².`,
          16 * k, "Diện tích hai tam giác đồng dạng tỉ lệ với bình phương tỉ số hai cạnh tương ứng.",
          `Tam giác ADE đồng dạng ABC theo tỉ số 3/5. Diện tích ADE = 9/25 × ${area} = ${9 * k} cm². Tứ giác DBCE có diện tích ${area} − ${9 * k} = ${16 * k} cm².`);
      }),
      style("phan-tram-nhieu-nhom", "thong-ke", "Tỉ lệ gộp từ hai nhóm", 2, i => {
        const k = i + 2, first = 25 * k, second = 15 * k;
        return choice(i, `Hai câu lạc bộ có lần lượt ${first} và ${second} thành viên, không có ai đăng ký cả hai. Tỉ lệ tham gia buổi thi thử lần lượt là 40% và 60%. Trong tổng số thành viên, bao nhiêu phần trăm đã tham gia?`,
          "47,5%", ["50%", "52,5%", "45%"], "Tính số người từng nhóm, sau đó mới tính phần trăm trên tổng.",
          `Hai nhóm có ${10 * k} và ${9 * k} người tham gia. Tỉ lệ chung là ${19 * k}/${40 * k} = 47,5%.`);
      }),
      style("ti-le-thuc-nghiem", "thong-ke", "Xác suất thực nghiệm từ hai đợt", 2, i => {
        const k = i + 3, first = 12 * k, second = 8 * k;
        return number(`Một nhóm tung đồng xu ${first} lần, có ${5 * k} lần ngửa. Nhóm tung thêm ${second} lần, có ${6 * k} lần ngửa. Tính xác suất thực nghiệm xuất hiện mặt ngửa qua cả hai đợt.`,
          11 / 20, "Cộng số lần ngửa và tổng lượt tung của cả hai đợt.",
          `Có ${11 * k} lần ngửa trong ${20 * k} lượt tung. Xác suất thực nghiệm bằng ${11 * k}/${20 * k} = 11/20.`, "11/20");
      }),
      style("cap-khac-mau", "thong-ke", "Xác suất qua hai bước chọn", 2, i => {
        const k = i + 2;
        return truth(`Hộp A có ${k} thẻ đỏ và ${2 * k} thẻ xanh. Hộp B có ${3 * k} thẻ đỏ và ${k} thẻ xanh. Rút ngẫu nhiên một thẻ ở mỗi hộp. Xác suất hai thẻ khác màu là ${i % 2 ? "5/12" : "7/12"}.`,
          i % 2 === 0, "Đếm theo hai trường hợp: đỏ ở A hoặc đỏ ở B. Hai trường hợp này không trùng nhau.",
          `Có ${12 * k * k} cặp thẻ đồng khả năng. Số cặp khác màu là ${k} × ${k} + ${2 * k} × ${3 * k} = ${7 * k * k}. Xác suất bằng 7/12.`);
      }),
      style("thong-ke-thieu", "thong-ke", "Tìm số liệu còn thiếu từ phần trăm", 1, i => {
        const k = i + 4, a = 40 * k, b = 35 * k;
        return number(`Trong một khảo sát, ${a} học sinh chọn xe buýt, tương ứng 40%. Có ${b} học sinh chọn xe đạp, các em còn lại đi bộ. Mỗi em chỉ chọn một cách. Có bao nhiêu học sinh đi bộ?`,
          25 * k, "Tìm tổng số học sinh từ số bạn chọn xe buýt và tỉ lệ 40%.",
          `Tổng số học sinh là ${a} ÷ 0,4 = ${100 * k}. Số đi bộ là ${100 * k} − ${a} − ${b} = ${25 * k}.`);
      }),
      style("thay-doi-tuong-doi", "thong-ke", "So sánh phần trăm khi đổi mốc", 1, i => {
        const k = i + 3;
        return choice(i, `Số sách thư viện cho mượn trong hai tháng liên tiếp giảm từ ${5 * k} xuống ${4 * k}. Tháng sau cần tăng bao nhiêu phần trăm so với tháng thứ hai để trở lại mức ban đầu?`,
          "25%", ["20%", "40%", "80%"], "Dùng tháng thứ hai làm mốc tính phần trăm tăng.",
          `Cần tăng thêm ${k} cuốn trên mức hiện tại là ${4 * k} cuốn. Tỉ lệ tăng là ${k}/${4 * k} = 25%.`);
      }),
      style("ung-dung-bong-do", "thales", "Tam giác đồng dạng và chiều cao", 1, i => {
        const k = i + 3, s = i + 2;
        return number(`Trên sân phẳng, cọc thẳng đứng cao ${2 * s} m có bóng dài ${s} m. Cùng lúc đó, bóng của một cây thẳng đứng dài ${k * s} m. Tính chiều cao của cây theo mét.`,
          2 * k * s, "Coi các tia nắng song song và so sánh hai tam giác vuông cùng góc.",
          `Hai tam giác đồng dạng nên tỉ số chiều cao so với bóng là ${2 * s}/${s} = 2. Cây cao 2 × ${k * s} = ${2 * k * s} m.`);
      }),
      style("duong-cheo-hinh-thoi", "tu-giac", "Đường chéo và diện tích hình thoi", 2, i => {
        const k = i + 2;
        return number(`Một hình thoi có cạnh ${5 * k} cm và một đường chéo dài ${6 * k} cm. Tính diện tích hình thoi theo cm².`,
          24 * k * k, "Hai đường chéo vuông góc tại trung điểm. Dùng Pythagore để tìm nửa đường chéo còn lại.",
          `Nửa đường chéo đã biết là ${3 * k} cm. Nửa đường còn lại bằng √(${(5 * k) ** 2} − ${(3 * k) ** 2}) = ${4 * k} cm, nên diện tích là ${6 * k} × ${8 * k} ÷ 2 = ${24 * k * k} cm².`);
      }),
      style("duong-thang-song-song", "phuong-trinh", "Hệ số góc và đường thẳng song song", 1, i => {
        const a = i + 4, b = i + 2;
        return choice(i, `Đường thẳng y = (2m − ${b})x + 1 song song với đường thẳng y = ${2 * a - b}x + 4 khi m bằng bao nhiêu?`, a,
          [a - 1, a + 1, 2 * a], "Hai đường thẳng song song có cùng hệ số góc và khác tung độ gốc.",
          `Tung độ gốc là 1 và 4 nên chỉ cần 2m − ${b} = ${2 * a - b}. Suy ra m = ${a}.`);
      })
    ];
  }

  function gradeNine({ number, choice, truth }) {
    return [
      findX("can-co-nghiem-ngoai-lai", "Phương trình chứa căn và nghiệm ngoại lai", 2, i => {
        const t = i + 4, b = i + 2, a = t * t - b - t;
        return number(`Tìm x biết √(x + ${a}) = x − ${b}.`, b + t,
          "Đặt t = x − số ở vế phải và ghi điều kiện t ≥ 0 trước khi bình phương.",
          `Đặt t = x − ${b} ≥ 0. Bình phương được t² = t + ${t * (t - 1)}, hay (t − ${t})(t + ${t - 1}) = 0. Chỉ t = ${t} thỏa mãn. Thay x = ${b + t} vào hai vế đều được ${t}.`);
      }),
      findX("doi-bien-can", "Đặt ẩn phụ để giải phương trình chứa căn", 2, i => {
        const a = i + 2, t = i + 5, x = t * t;
        return number(`Với x > ${a * a}, biểu thức (x − ${a * a})/(√x − ${a}) bằng ${t + a}. Tìm x.`, x,
          "Phân tích tử số thành hiệu hai bình phương theo √x.",
          `Do x > ${a * a} nên √x − ${a} khác 0. Khử nhân tử chung, được √x + ${a} = ${t + a}, tức √x = ${t}. Suy ra x = ${x}, thỏa điều kiện.`);
      }),
      findX("mau-x-binh", "Phương trình chứa mẫu và điều kiện xác định", 2, i => {
        const a = i + 4, b = i + 6;
        return truth(`Phương trình (x² − ${a * a})/(x − ${a}) = ${i % 2 ? a + b : 2 * a} có đúng một nghiệm.`,
          i % 2 === 1, "Tách hiệu hai bình phương và giữ lại điều kiện của phương trình gốc.",
          `Điều kiện x ≠ ${a}. Vế trái rút gọn thành x + ${a}. ${i % 2 ? `Vì vậy nghiệm duy nhất là x = ${b}, thỏa điều kiện.` : `Giá trị duy nhất sau rút gọn là x = ${a}, bị loại.`}`);
      }),
      findX("he-hai-an", "Tìm x bằng phương pháp cộng đại số", 1, i => {
        const x = i + 4, y = i + 6, a = 3 * x + 2 * y, b = 2 * x - y;
        return number(`Tìm x trong hệ gồm hai phương trình 3x + 2y = ${a} và 2x − y = ${b}.`, x,
          "Nhân phương trình thứ hai với 2 rồi cộng để khử y.",
          `Cộng phương trình thứ nhất với hai lần phương trình thứ hai, được 7x = ${a + 2 * b}, suy ra x = ${x}. Thế lại được y = ${y}.`);
      }),
      findX("hai-loai-ve", "Lập hệ từ tổng số lượng và chi phí", 2, i => {
        const x = i + 7, y = 2 * i + 5, p = 30 + i, q = 45 + i, sum = p * x + q * y;
        return number(`Một nhóm mua ${x + y} vé sự kiện gồm vé học sinh giá ${p} nghìn đồng và vé thường giá ${q} nghìn đồng. Tổng giá tiền là ${sum} nghìn đồng. Tìm số vé học sinh x.`, x,
          "Giả sử trước rằng cả nhóm đều mua vé thường, rồi xem mỗi vé học sinh giúp giảm bao nhiêu tiền.",
          `Nếu cả nhóm mua vé thường thì trả ${q * (x + y)} nghìn đồng. Số tiền chênh là ${15 * x} nghìn đồng, mỗi vé học sinh giảm 15 nghìn đồng. Vậy có ${15 * x} ÷ 15 = ${x} vé học sinh.`);
      }),
      findX("nghiem-lon-hon", "Tìm nghiệm lớn hơn của phương trình bậc hai", 1, i => {
        const a = i + 3, b = i + 7;
        return choice(i, `Nghiệm lớn hơn của phương trình x² − ${a + b}x + ${a * b} = 0 là bao nhiêu?`, b,
          [a, a + b, b + 1], "Tìm hai số có tổng và tích lần lượt bằng các giá trị cho trong phương trình.",
          `Vế trái bằng (x − ${a})(x − ${b}). Hai nghiệm là ${a} và ${b}, nên nghiệm lớn hơn là ${b}.`);
      }),
      findX("viet-tham-so", "Tìm tham số bằng hệ thức Viète", 2, i => {
        const a = i + 2, b = i + 5, x = a * b;
        return number(`Tìm x để phương trình ẩn t là t² − ${a + b}t + x = 0 có hai nghiệm thực t₁, t₂ thỏa t₁² + t₂² = ${a * a + b * b}.`, x,
          "Viết tổng bình phương qua tổng và tích hai nghiệm. Sau đó kiểm tra phương trình có hai nghiệm thực.",
          `Theo Viète, t₁ + t₂ = ${a + b}, t₁t₂ = x. Nên ${a * a + b * b} = ${(a + b) ** 2} − 2x, suy ra x = ${x}. Khi đó phương trình là (t − ${a})(t − ${b}) = 0 nên điều kiện được thỏa mãn.`);
      }),
      findX("so-nguyen-thoa-bpt", "Bất phương trình và nghiệm nguyên", 2, i => {
        const h = i + 4, c = i + 3;
        return number(`Có bao nhiêu giá trị nguyên x thỏa đồng thời −2(x − ${c}) < ${2 * (c - h)} và x ≤ ${h + 4}?`, 4,
          "Khi chia cả hai vế cho một số âm, nhớ đảo chiều bất phương trình.",
          `Chia bất phương trình đầu cho −2 rồi thu gọn, được x > ${h}. Kết hợp x ≤ ${h + 4}, có các nghiệm nguyên ${[1, 2, 3, 4].map(k => h + k).join(", ")}.`);
      }),
      style("tan-so-ghep-nhom", "thong-ke", "Tần số ghép nhóm và mốc khoảng", 1, i => {
        const a = 4 + i, b = 7 + 2 * i, c = 9 + i, d = 4 + i;
        return number(`Thời gian chạy của một nhóm được ghi theo các khoảng [15–20), [20–25), [25–30), [30–35) phút với tần số lần lượt ${a}, ${b}, ${c}, ${d}. Có bao nhiêu người chạy dưới 25 phút?`,
          a + b, "Khoảng [25–30) bắt đầu ở 25, nên không được tính.",
          `Cộng tần số hai nhóm [15–20) và [20–25) được ${a} + ${b} = ${a + b} người.`);
      }),
      style("goc-hai-nhom", "thong-ke", "Tần số tương đối và biểu đồ quạt", 1, i => {
        const k = i + 2;
        return choice(i, `Có ${40 * k} bài kiểm tra. Số bài xếp loại Tốt và Khá lần lượt là ${9 * k} và ${13 * k}. Trên biểu đồ hình quạt, hai phần này có tổng số đo góc ở tâm là bao nhiêu?`,
          "198°", ["162°", "117°", "55°"], "Cộng hai tần số, chia cho tổng số bài rồi nhân 360°.",
          `Hai nhóm chiếm ${22 * k}/${40 * k} = 55%. Góc ở tâm tổng cộng là 0,55 × 360° = 198°.`);
      }),
      style("lap-so-hai-chu-so", "thong-ke", "Không gian mẫu có thứ tự và không lặp", 2, i => {
        const digits = [[1, 2, 3, 4, 5], [1, 2, 3, 6, 7], [1, 2, 5, 8, 9], [1, 2, 5, 6, 9]][i];
        return number(`Có năm thẻ mang các chữ số ${digits.join(", ")}. Rút ngẫu nhiên hai thẻ liên tiếp, không hoàn lại. Dùng chúng theo thứ tự làm chữ số hàng chục và hàng đơn vị. Tính xác suất số tạo được là số chẵn lớn hơn 20.`,
          3 / 10, "Xét từng chữ số hàng đơn vị chẵn rồi loại các trường hợp nhỏ hơn 20.",
          `Có 5 × 4 = 20 kết quả. Nếu hàng đơn vị là 2, hàng chục có thể là ${digits[2]}, ${digits[3]} hoặc ${digits[4]}. Nếu hàng đơn vị là ${digits[3]}, hàng chục có thể là 2, ${digits[2]} hoặc ${digits[4]}. Có 6 kết quả phù hợp nên xác suất là 6/20 = 3/10.`, "3/10");
      }),
      style("dem-hai-xuc-xac", "thong-ke", "Xác suất tổng của hai xúc xắc", 2, i => {
        const total = i + 7, favorable = 13 - total;
        return truth(`Gieo hai xúc xắc cân đối một lần. Xác suất tổng số chấm bằng ${total} là ${fraction(favorable + i % 2, 36)}.`,
          i % 2 === 0, "Cặp (a, b) là có thứ tự. Đếm các giá trị của a sao cho b = tổng − a vẫn từ 1 đến 6.",
          `Có 36 kết quả đồng khả năng. Mặt thứ nhất có thể mang số từ ${total - 6} đến 6, cho ${favorable} cặp. Xác suất đúng là ${fraction(favorable, 36)}.`);
      }),
      style("ban-kinh-qua-day", "duong-tron", "Dây cung, khoảng cách đến tâm và bán kính", 2, i => {
        const k = i + 2;
        return number(`Một đường tròn có dây AB dài ${8 * k} cm. Khoảng cách từ tâm đến dây AB bằng ${3 * k} cm. Tính bán kính theo cm.`,
          5 * k, "Đường vuông góc từ tâm xuống dây đi qua trung điểm của dây.",
          `Gọi H là trung điểm dây AB. AH = ${4 * k} cm và OH = ${3 * k} cm. Trong tam giác vuông OHA, bán kính OA = √(${(4 * k) ** 2} + ${(3 * k) ** 2}) = ${5 * k} cm.`);
      }),
      style("cung-lon-nho", "duong-tron", "Góc nội tiếp chắn cung lớn", 2, i => {
        const small = 80 + 10 * i, angle = (360 - small) / 2;
        return choice(i, `Trên đường tròn tâm O, cung nhỏ AB có số đo ${small}°. Lấy C nằm bên trong chính cung nhỏ AB. Góc ACB bằng bao nhiêu?`, `${angle}°`,
          [`${small / 2}°`, `${180 - small}°`, `${angle + 10}°`],
          "Góc ACB chắn cung AB không chứa đỉnh C.",
          `Góc ACB chắn cung lớn AB, có số đo 360° − ${small}° = ${360 - small}°. Số đo góc nội tiếp bằng một nửa số đo cung, nên bằng ${angle}°.`);
      }),
      style("noi-tiep-va-goc-vuong", "duong-tron", "Nhận biết tứ giác nội tiếp qua đường kính", 2, i => {
        const angleCondition = i === 2 ? "bù với góc ACB" : `bằng ${i % 2 ? 84 + i : 90}°`;
        return truth(`Cho bốn điểm phân biệt A, B, C, D. Nếu góc ACB bằng 90° và góc ADB ${angleCondition} thì C và D cùng nằm trên đường tròn đường kính AB.`,
          i % 2 === 0, "Xét quỹ tích những điểm nhìn đoạn AB dưới một góc vuông.",
          `Điểm C nằm trên đường tròn đường kính AB. ${i % 2 ? "Nếu D cũng nằm trên đường tròn đó thì góc ADB phải bằng 90°, trái với dữ kiện." : "Vì góc ADB cũng là góc vuông nên D thuộc cùng đường tròn."}`);
      }),
      style("cung-duong-di", "duong-tron", "Độ dài cung tròn và số vòng", 2, i => {
        const r = 18 + 6 * i, n = 2 + i;
        return number(`Một xe chạy ${n} vòng trên đường tròn bán kính ${r} m rồi chạy thêm một cung có góc ở tâm 60°. Quãng đường là kπ mét. Tìm k.`,
          2 * r * n + r / 3, "Cung 60° dài bằng 1/6 chu vi đường tròn.",
          `Quãng đường bằng 2π × ${r} × (${n} + 1/6) = ${2 * r * n + r / 3}π mét.`);
      }),
      style("tan-so-ghep-nguoc", "thong-ke", "Tìm tần số ghép nhóm từ tỉ lệ tích lũy", 2, i => {
        const k = i + 3, total = 20 * k;
        return number(`Trong ${total} lần đo thời gian, 45% kết quả dưới 20 phút. Có ${4 * k} kết quả dưới 15 phút. Tần số của khoảng từ 15 phút đến dưới 20 phút là bao nhiêu?`,
          5 * k, "Tính tần số dưới 20 phút rồi bỏ đi các kết quả dưới 15 phút.",
          `Có 45% × ${total} = ${9 * k} kết quả dưới 20 phút. Trừ ${4 * k} kết quả dưới 15 phút, khoảng cần tìm có ${5 * k} kết quả.`);
      }),
      style("tiep-tuyen-doi-xung", "duong-tron", "Tiếp tuyến và góc tạo bởi hai bán kính", 2, i => {
        const angle = 30 + 5 * i;
        return number(`Từ điểm M ngoài đường tròn tâm O, kẻ hai tiếp tuyến MA, MB với A, B là tiếp điểm. Biết góc AMO bằng ${angle}°. Tính số đo góc ở tâm AOB theo độ.`,
          180 - 2 * angle, "Dùng hai tam giác vuông OAM, OBM để chứng minh OM chia đôi góc AOB.",
          `Hai tam giác vuông OAM và OBM bằng nhau vì chung cạnh huyền OM và OA = OB. Nên góc AOB gấp đôi góc AOM, bằng 2 × (90° − ${angle}°) = ${180 - 2 * angle}°.`);
      }),
      style("viet-tong-nghich-dao", "bac-hai", "Hệ thức Viète với tổng nghịch đảo", 2, i => {
        const a = i + 2, b = i + 4, sum = a + b, product = a * b;
        return number(`Cho u, v là hai nghiệm của phương trình t² − ${sum}t + ${product} = 0. Tính 1/u + 1/v.`,
          sum / product, "Quy đồng biểu thức để dùng tổng và tích hai nghiệm.",
          `Theo Viète, u + v = ${sum} và uv = ${product} ≠ 0. Nên 1/u + 1/v = (u + v)/(uv) = ${fraction(sum, product)}.`, fraction(sum, product));
      }),
      style("rut-gon-hai-can", "can-thuc", "Rút gọn tổng căn thức", 1, i => {
        const a = i + 3, b = i + 5;
        return choice(i, `Rút gọn √${3 * a * a} + √${3 * b * b} − √12.`, `${a + b - 2}√3`,
          [`${a + b}√3`, `${a + b + 2}√3`, `${a + b - 1}√3`], "Tách số chính phương ra khỏi từng căn.",
          `Ba căn lần lượt bằng ${a}√3, ${b}√3 và 2√3. Vậy biểu thức bằng ${a + b - 2}√3.`);
      })
    ];
  }

  function add(courses, questions, builders) {
    const plans = {
      6: { build: gradeSix, articles: [959424, 1032737], summary: "Số nguyên, phân số, số thập phân và phần trăm" },
      7: { build: gradeSeven, articles: [959425, 1032738], summary: "Số hữu tỉ, tỉ lệ thức và đa thức" },
      8: { build: gradeEight, articles: [959426, 1032740], summary: "Hằng đẳng thức, phân thức và phương trình" },
      9: { build: gradeNine, articles: [959427, 1032742], summary: "Căn thức, hệ phương trình và phương trình bậc hai" }
    };
    for (const [key, plan] of Object.entries(plans)) {
      const grade = Number(key);
      const course = courses[grade];
      const specs = plan.build(builders);
      const findXTopic = { id: "tim-x", title: "Tìm x", summary: plan.summary, icon: "target", color: "violet", practice: [] };
      course.topics.unshift(findXTopic);
      const byTopic = new Map(course.topics.map(item => [item.id, item]));
      const byId = new Map(specs.map(spec => [spec.id, spec]));
      const create = (spec, variant) => {
        const id = `${grade}-luyen-thi-${spec.id}-${spec.level}-${variant}`;
        questions[id] = { ...spec.build(variant), id, grade, level: spec.level, topic: spec.topic, skill: spec.skill };
        return id;
      };
      for (const spec of specs) byTopic.get(spec.topic).practice.push(create(spec, 0), create(spec, 1));
      for (const [index, form] of examForms[grade].entries()) {
        const selection = form.ids.map(id => byId.get(id)).sort((a, b) => a.level - b.level);
        const kind = index ? "semester" : "midterm";
        course.exams.push({
          id: `${grade}-${index + 3}`, kind, title: form.title, summary: form.summary, minutes: form.minutes,
          reference: source(grade, kind, plan.articles[index]),
          ids: selection.map(spec => create(spec, index + 2))
        });
      }
    }
  }

  const examForms = {
    6: [
      { title: "Đề luyện giữa kỳ II", summary: "Phân số, tìm x, đoạn thẳng, góc và xác suất thực nghiệm.", minutes: 45,
        ids: ["luy-thua", "dau-am", "ngoac-phan-so", "chia-phan-so", "thap-phan", "phan-so-bang-nhau", "phan-so-rut-gon", "nhom-tich", "hai-trung-diem", "duong-di", "tan-suat-sau-luot", "chia-goc-vuong"] },
      { title: "Đề luyện cuối kỳ II", summary: "Phân số, phần trăm, hình học và xác suất thực nghiệm.", minutes: 55,
        ids: ["dau-am", "ngoac-phan-so", "chia-phan-so", "thap-phan", "gia-ban-dau", "phan-so-bang-nhau", "phan-so-rut-gon", "ke-hoach-phan-tram", "hai-trung-diem", "duong-di", "tan-suat-sau-luot", "chia-goc-vuong"] }
    ],
    7: [
      { title: "Đề luyện giữa kỳ II", summary: "Tỉ lệ thức, tam giác, góc, đọc dữ liệu và xác suất.", minutes: 45,
        ids: ["huu-ti", "ti-le-ngoac", "day-ti-so", "tile-nghich", "so-sanh-can", "chia-ti-le", "goc-ngoai", "canh-nguyen-cua-tam-giac", "bang-nhau-can-canh", "trong-cung-phia", "doc-bieu-do-quat", "cap-nhat-xac-suat"] },
      { title: "Đề luyện cuối kỳ II", summary: "Đa thức một biến, tam giác, lăng trụ và xác suất.", minutes: 55,
        ids: ["huu-ti", "ti-le-ngoac", "day-ti-so", "nghiem-da-thuc", "chia-ti-le", "du-da-thuc", "goc-ngoai", "canh-nguyen-cua-tam-giac", "bang-nhau-can-canh", "lang-tru-khong-nap", "doc-bieu-do-quat", "cap-nhat-xac-suat"] }
    ],
    8: [
      { title: "Đề luyện giữa kỳ II", summary: "Đọc dữ liệu, xác suất thực nghiệm, Thalès và đường trung bình.", minutes: 45,
        ids: ["thales-chia-canh", "dao-thales", "trung-binh-nguoc", "do-dai-phan-giac", "dien-tich-dong-dang", "ung-dung-bong-do", "phan-tram-nhieu-nhom", "thong-ke-thieu", "thay-doi-tuong-doi", "ti-le-thuc-nghiem", "cap-khac-mau", "duong-cheo-hinh-thoi"] },
      { title: "Đề luyện cuối kỳ II", summary: "Phương trình, hàm số, đọc dữ liệu và tam giác đồng dạng.", minutes: 55,
        ids: ["hai-ve-co-ngoac", "quy-dong-phuong-trinh", "gia-goi-dich-vu", "hai-duong-thang", "duong-thang-song-song", "thales-chia-canh", "do-dai-phan-giac", "dien-tich-dong-dang", "dao-thales", "phan-tram-nhieu-nhom", "ti-le-thuc-nghiem", "cap-khac-mau"] }
    ],
    9: [
      { title: "Đề luyện giữa kỳ II", summary: "Tần số ghép nhóm, xác suất, cung tròn và tứ giác nội tiếp.", minutes: 45,
        ids: ["tan-so-ghep-nhom", "goc-hai-nhom", "tan-so-ghep-nguoc", "lap-so-hai-chu-so", "dem-hai-xuc-xac", "ban-kinh-qua-day", "cung-lon-nho", "noi-tiep-va-goc-vuong", "cung-duong-di", "tiep-tuyen-doi-xung", "he-hai-an", "hai-loai-ve"] },
      { title: "Đề luyện cuối kỳ II", summary: "Căn thức, lập hệ, hệ thức Viète, xác suất và đường tròn.", minutes: 55,
        ids: ["rut-gon-hai-can", "doi-bien-can", "can-co-nghiem-ngoai-lai", "hai-loai-ve", "nghiem-lon-hon", "viet-tham-so", "viet-tong-nghich-dao", "tan-so-ghep-nguoc", "lap-so-hai-chu-so", "dem-hai-xuc-xac", "noi-tiep-va-goc-vuong", "tiep-tuyen-doi-xung"] }
    ]
  };

  return { add };
})();
