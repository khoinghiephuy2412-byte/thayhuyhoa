// Dữ liệu Game Ôn tập Hóa 10 HK I — 61 câu hỏi chuẩn Đề cương 2026–2027
window.CHEM10_STAGES = [
  {
    "id": 1,
    "name": "Đảo Nguyên Tử",
    "subtitle": "Cấu tạo nguyên tử • Đồng vị • Lớp vỏ e",
    "icon": "⚛️",
    "color": "#0284c7",
    "bg": "linear-gradient(135deg,#0284c7,#0369a1)",
    "desc": "10 câu Trắc nghiệm + 5 câu Trả lời ngắn + 2 Boss Đồng vị"
  },
  {
    "id": 2,
    "name": "Tháp Tuần Hoàn",
    "subtitle": "Bảng tuần hoàn • Xu hướng biến đổi • Oxide/Hydroxide",
    "icon": "🏛️",
    "color": "#7c3aed",
    "bg": "linear-gradient(135deg,#7c3aed,#5b21b6)",
    "desc": "13 câu Trắc nghiệm + 2 Boss Đúng–Sai + 2 Boss Sắp xếp CK3"
  },
  {
    "id": 3,
    "name": "Pháo Đài Liên Kết",
    "subtitle": "Octet • Liên kết ion • Cộng hóa trị & Lewis",
    "icon": "🏰",
    "color": "#059669",
    "bg": "linear-gradient(135deg,#059669,#047857)",
    "desc": "17 câu Trắc nghiệm + 3 Boss Đúng–Sai + 5 TLN + 2 Boss Lewis"
  }
];
window.CHEM10_SVGS = {
  "HCl": "<svg viewBox=\"0 0 210 90\" style=\"max-width:210px;width:100%;height:auto;\" aria-label=\"Công thức Lewis HCl\">\n      <line x1=\"65\" y1=\"45\" x2=\"108\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <text x=\"45\" y=\"52\" font-family=\"system-ui,sans-serif\" font-size=\"22\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">H</text>\n      <text x=\"132\" y=\"52\" font-family=\"system-ui,sans-serif\" font-size=\"22\" font-weight=\"800\" fill=\"#1d4ed8\" text-anchor=\"middle\">Cl</text>\n      <circle cx=\"126\" cy=\"20\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"138\" cy=\"20\" r=\"2.8\" fill=\"#dc2626\"/>\n      <circle cx=\"126\" cy=\"68\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"138\" cy=\"68\" r=\"2.8\" fill=\"#dc2626\"/>\n      <circle cx=\"160\" cy=\"39\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"160\" cy=\"51\" r=\"2.8\" fill=\"#dc2626\"/>\n    </svg>",
  "NH3": "<svg viewBox=\"0 0 240 160\" style=\"max-width:230px;width:100%;height:auto;\" aria-label=\"Công thức Lewis NH3\">\n      <g stroke=\"#0f172a\" stroke-width=\"2.5\" stroke-linecap=\"round\">\n        <line x1=\"72\" y1=\"78\" x2=\"102\" y2=\"78\"/>\n        <line x1=\"138\" y1=\"78\" x2=\"168\" y2=\"78\"/>\n        <line x1=\"120\" y1=\"92\" x2=\"120\" y2=\"120\"/>\n      </g>\n      <circle cx=\"114\" cy=\"48\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"126\" cy=\"48\" r=\"3.2\" fill=\"#dc2626\"/>\n      <g font-family=\"system-ui,sans-serif\" font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\">\n        <text x=\"120\" y=\"85\" fill=\"#1d4ed8\">N</text>\n        <text x=\"55\" y=\"85\" fill=\"#0f172a\">H</text>\n        <text x=\"185\" y=\"85\" fill=\"#0f172a\">H</text>\n        <text x=\"120\" y=\"144\" fill=\"#0f172a\">H</text>\n      </g>\n      <text x=\"120\" y=\"25\" font-family=\"system-ui,sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#dc2626\" text-anchor=\"middle\">1 cặp e chưa liên kết</text>\n    </svg>",
  "H2O": "<svg viewBox=\"0 0 240 135\" style=\"max-width:230px;width:100%;height:auto;\" aria-label=\"Công thức Lewis H2O\">\n      <g stroke=\"#0f172a\" stroke-width=\"2.5\" stroke-linecap=\"round\">\n        <line x1=\"72\" y1=\"68\" x2=\"102\" y2=\"68\"/>\n        <line x1=\"138\" y1=\"68\" x2=\"168\" y2=\"68\"/>\n      </g>\n      <circle cx=\"114\" cy=\"39\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"126\" cy=\"39\" r=\"3.2\" fill=\"#dc2626\"/>\n      <circle cx=\"114\" cy=\"95\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"126\" cy=\"95\" r=\"3.2\" fill=\"#dc2626\"/>\n      <g font-family=\"system-ui,sans-serif\" font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\">\n        <text x=\"120\" y=\"75\" fill=\"#1d4ed8\">O</text>\n        <text x=\"55\" y=\"75\" fill=\"#0f172a\">H</text>\n        <text x=\"185\" y=\"75\" fill=\"#0f172a\">H</text>\n      </g>\n      <text x=\"120\" y=\"20\" font-family=\"system-ui,sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#dc2626\" text-anchor=\"middle\">2 cặp e chưa liên kết trên O</text>\n    </svg>",
  "CO2": "<svg viewBox=\"0 0 260 110\" style=\"max-width:250px;width:100%;height:auto;\" aria-label=\"Công thức Lewis CO2\">\n      <g stroke=\"#0f172a\" stroke-width=\"2.3\" stroke-linecap=\"round\">\n        <line x1=\"70\" y1=\"51\" x2=\"108\" y2=\"51\"/><line x1=\"70\" y1=\"59\" x2=\"108\" y2=\"59\"/>\n        <line x1=\"152\" y1=\"51\" x2=\"190\" y2=\"51\"/><line x1=\"152\" y1=\"59\" x2=\"190\" y2=\"59\"/>\n      </g>\n      <circle cx=\"44\" cy=\"30\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"56\" cy=\"30\" r=\"2.8\" fill=\"#dc2626\"/>\n      <circle cx=\"44\" cy=\"80\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"56\" cy=\"80\" r=\"2.8\" fill=\"#dc2626\"/>\n      <circle cx=\"204\" cy=\"30\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"216\" cy=\"30\" r=\"2.8\" fill=\"#dc2626\"/>\n      <circle cx=\"204\" cy=\"80\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"216\" cy=\"80\" r=\"2.8\" fill=\"#dc2626\"/>\n      <g font-family=\"system-ui,sans-serif\" font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\">\n        <text x=\"50\" y=\"62\" fill=\"#1d4ed8\">O</text>\n        <text x=\"130\" y=\"62\" fill=\"#0f172a\">C</text>\n        <text x=\"210\" y=\"62\" fill=\"#1d4ed8\">O</text>\n      </g>\n    </svg>",
  "N2": "<svg viewBox=\"0 0 210 90\" style=\"max-width:200px;width:100%;height:auto;\" aria-label=\"Công thức Lewis N2\">\n      <g stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\">\n        <line x1=\"78\" y1=\"38\" x2=\"132\" y2=\"38\"/>\n        <line x1=\"78\" y1=\"45\" x2=\"132\" y2=\"45\"/>\n        <line x1=\"78\" y1=\"52\" x2=\"132\" y2=\"52\"/>\n      </g>\n      <circle cx=\"38\" cy=\"39\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"38\" cy=\"51\" r=\"2.8\" fill=\"#dc2626\"/>\n      <circle cx=\"172\" cy=\"39\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"172\" cy=\"51\" r=\"2.8\" fill=\"#dc2626\"/>\n      <g font-family=\"system-ui,sans-serif\" font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#1d4ed8\">\n        <text x=\"60\" y=\"52\">N</text><text x=\"150\" y=\"52\">N</text>\n      </g>\n    </svg>"
};
window.CHEM10_THEORY = [
  {
    "id": 1,
    "title": "I. Cấu tạo nguyên tử",
    "html": "\n        <h4>1. Thành phần nguyên tử &amp; nguyên tố hóa học</h4>\n        <p>Nguyên tử gồm hạt nhân (proton, neutron; riêng <sup>1</sup><sub>1</sub>H không có neutron) và lớp vỏ electron. Hầu hết khối lượng tập trung ở hạt nhân.</p>\n        <table class=\"ref-table\">\n          <thead><tr><th>Hạt</th><th>Kí hiệu</th><th>Vị trí</th><th>Điện tích tương đối; khối lượng (amu)</th></tr></thead>\n          <tbody>\n            <tr><td>Proton</td><td><b>p</b></td><td>Hạt nhân</td><td>+1 ; &approx; 1</td></tr>\n            <tr><td>Neutron</td><td><b>n</b></td><td>Hạt nhân</td><td>0 ; &approx; 1</td></tr>\n            <tr><td>Electron</td><td><b>e</b></td><td>Lớp vỏ</td><td>−1 ; &approx; 0,00055</td></tr>\n          </tbody>\n        </table>\n        <ul>\n          <li>Kí hiệu nguyên tử <b><sup>A</sup><sub>Z</sub>X</b>: Z là số hiệu nguyên tử, A là số khối. Trung hòa điện: <b>p = e = Z</b>, <b>n = A − Z</b>.</li>\n          <li><b>Đồng vị:</b> các nguyên tử có cùng số proton (Z) nhưng khác số neutron (A).</li>\n          <li><b>Nguyên tử khối trung bình:</b> <b>A&#772; = (A<sub>1</sub>a<sub>1</sub> + A<sub>2</sub>a<sub>2</sub> + …) / 100</b> (khi đề cho số khối thay cho nguyên tử khối thì dùng giá trị gần đúng đó).</li>\n        </ul>\n        <h4>2. Cấu trúc lớp vỏ electron</h4>\n        <table class=\"ref-table\">\n          <thead><tr><th>Lớp</th><th>K (1)</th><th>L (2)</th><th>M (3)</th><th>N (4)</th></tr></thead>\n          <tbody>\n            <tr><td><b>Phân lớp</b></td><td>1s</td><td>2s, 2p</td><td>3s, 3p, 3d</td><td>4s, 4p, 4d, 4f</td></tr>\n            <tr><td><b>Số e tối đa</b></td><td>2</td><td>8</td><td>18</td><td>32</td></tr>\n          </tbody>\n        </table>\n        <p style=\"margin-top:6px;\">Phân lớp <b>s, p, d, f</b> chứa tối đa <b>2, 6, 10, 14</b> electron. Thứ tự điền e (20 nguyên tố đầu): <b>1s &rarr; 2s &rarr; 2p &rarr; 3s &rarr; 3p &rarr; 4s</b>.</p>\n        <table class=\"ref-table\">\n          <thead><tr><th>Số e lớp ngoài cùng</th><th>Dự đoán tính chất (nhóm A)</th></tr></thead>\n          <tbody>\n            <tr><td>1, 2, 3</td><td>Thường là <b>kim loại</b> (trừ H, He, B)</td></tr>\n            <tr><td>5, 6, 7</td><td>Thường là <b>phi kim</b></td></tr>\n            <tr><td>4</td><td>Có thể là kim loại hoặc phi kim</td></tr>\n            <tr><td>8 (riêng He có 2)</td><td><b>Khí hiếm</b></td></tr>\n          </tbody>\n        </table>\n        "
  },
  {
    "id": 2,
    "title": "II. Bảng tuần hoàn & Định luật tuần hoàn",
    "html": "\n        <h4>1. Cấu tạo &amp; ý nghĩa</h4>\n        <ul>\n          <li>Bảng tuần hoàn có <b>7 chu kì, 18 cột</b>, sắp xếp theo chiều tăng điện tích hạt nhân.</li>\n          <li><b>STT ô = Z</b>; <b>STT chu kì = số lớp electron</b>; với nhóm A: <b>STT nhóm A = số e hóa trị</b> (riêng He).</li>\n          <li><b>Nguyên tố s, p:</b> có electron cuối cùng điền vào phân lớp s hoặc p tương ứng.</li>\n        </ul>\n        <h4>2. Xu hướng biến đổi tính chất</h4>\n        <table class=\"ref-table\">\n          <thead><tr><th>Tính chất</th><th>Trong một chu kì (trái &rarr; phải)</th><th>Trong một nhóm A (trên &rarr; dưới)</th></tr></thead>\n          <tbody>\n            <tr><td>Bán kính nguyên tử</td><td>Giảm dần</td><td>Tăng dần</td></tr>\n            <tr><td>Độ âm điện</td><td>Tăng dần</td><td>Giảm dần</td></tr>\n            <tr><td>Tính kim loại</td><td>Giảm dần</td><td>Tăng dần</td></tr>\n            <tr><td>Tính phi kim</td><td>Tăng dần</td><td>Giảm dần</td></tr>\n          </tbody>\n        </table>\n        <h4>3. Oxide và hydroxide ứng với hóa trị cao nhất trong chu kì 3</h4>\n        <table class=\"ref-table\">\n          <thead><tr><th>Nguyên tố</th><th>Na</th><th>Mg</th><th>Al</th><th>Si</th><th>P</th><th>S</th><th>Cl</th></tr></thead>\n          <tbody>\n            <tr><td><b>Oxide</b></td><td>Na<sub>2</sub>O</td><td>MgO</td><td>Al<sub>2</sub>O<sub>3</sub></td><td>SiO<sub>2</sub></td><td>P<sub>2</sub>O<sub>5</sub></td><td>SO<sub>3</sub></td><td>Cl<sub>2</sub>O<sub>7</sub></td></tr>\n            <tr><td><b>Hydroxide</b></td><td>NaOH</td><td>Mg(OH)<sub>2</sub></td><td>Al(OH)<sub>3</sub></td><td>H<sub>2</sub>SiO<sub>3</sub></td><td>H<sub>3</sub>PO<sub>4</sub></td><td>H<sub>2</sub>SO<sub>4</sub></td><td>HClO<sub>4</sub></td></tr>\n            <tr><td><b>Tính chất</b></td><td>Base</td><td>Base</td><td><b>Lưỡng tính</b></td><td>Acid</td><td>Acid</td><td>Acid</td><td>Acid</td></tr>\n          </tbody>\n        </table>\n        <p style=\"margin-top:6px;\">Trong một chu kì, từ trái sang phải: tính base của oxide/hydroxide <b>giảm dần</b>, tính acid <b>tăng dần</b>.</p>\n        "
  },
  {
    "id": 3,
    "title": "III. Liên kết hóa học",
    "html": "\n        <h4>1. Quy tắc octet &amp; Liên kết ion</h4>\n        <ul>\n          <li>Khi tạo liên kết, nguyên tử có xu hướng nhường, nhận hoặc góp chung electron để đạt <b>8 e lớp ngoài cùng</b> (riêng He có <b>2 e</b>).</li>\n          <li>Nhường e &rarr; <b>cation (+)</b>; nhận e &rarr; <b>anion (−)</b>. Lực hút tĩnh điện giữa các ion trái dấu tạo <b>liên kết ion</b>.</li>\n          <li>Hợp chất ion thường là chất <b>rắn tinh thể</b>, nhiệt độ nóng chảy cao, dẫn điện khi nóng chảy hoặc tan trong nước.</li>\n        </ul>\n        <h4>2. Liên kết cộng hóa trị &amp; công thức Lewis</h4>\n        <table class=\"ref-table\">\n          <thead><tr><th>Phân tử</th><th>Công thức cấu tạo</th><th>Số cặp e dùng chung</th></tr></thead>\n          <tbody>\n            <tr><td>H<sub>2</sub></td><td>H–H</td><td>1 (liên kết đơn)</td></tr>\n            <tr><td>O<sub>2</sub></td><td>O=O</td><td>2 (liên kết đôi)</td></tr>\n            <tr><td>N<sub>2</sub></td><td>N&equiv;N</td><td>3 (liên kết ba)</td></tr>\n            <tr><td>CO<sub>2</sub></td><td>O=C=O</td><td>4 (2 liên kết đôi)</td></tr>\n          </tbody>\n        </table>\n        <div style=\"display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:8px 0;\">\n          <div style=\"background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:6px 10px;text-align:center;\">\n            <b>Lewis HCl</b><div data-lewis=\"HCl\"></div>\n          </div>\n          <div style=\"background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:6px 10px;text-align:center;\">\n            <b>Lewis CO<sub>2</sub></b><div data-lewis=\"CO2\"></div>\n          </div>\n        </div>\n        <h4>3. Dự đoán loại liên kết dựa vào &Delta;&chi; = |&chi;<sub>A</sub> − &chi;<sub>B</sub>|</h4>\n        <table class=\"ref-table\">\n          <thead><tr><th>Hiệu độ âm điện</th><th>Loại liên kết</th></tr></thead>\n          <tbody>\n            <tr><td>0 &le; &Delta;&chi; &lt; 0,4</td><td>Cộng hóa trị <b>không phân cực</b></td></tr>\n            <tr><td>0,4 &le; &Delta;&chi; &lt; 1,7</td><td>Cộng hóa trị <b>phân cực</b></td></tr>\n            <tr><td>&Delta;&chi; &ge; 1,7</td><td><b>Ion</b></td></tr>\n          </tbody>\n        </table>\n        "
  }
];
window.CHEM10_ITEMS = [
  {
    "num": "I.1",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Hạt mang điện tích dương trong nguyên tử là",
    "options": [
      "proton",
      "neutron",
      "electron",
      "orbital"
    ],
    "answer": 0,
    "hint": "Nằm trong hạt nhân và có điện tích +1.",
    "solution": "Trong nguyên tử: <b>proton (p)</b> mang điện tích dương (+1); electron (e) mang điện âm (−1); neutron (n) không mang điện.",
    "id": 1
  },
  {
    "num": "I.2",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Hạt nào sau đây không mang điện?",
    "options": [
      "Electron",
      "Proton",
      "Neutron",
      "Cation"
    ],
    "answer": 2,
    "hint": "Tên gọi bắt nguồn từ 'neutral' (trung hòa).",
    "solution": "<b>Neutron</b> không mang điện (điện tích = 0). Electron tích −1, proton tích +1, cation là ion dương.",
    "id": 2
  },
  {
    "num": "I.3",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Khối lượng nguyên tử tập trung chủ yếu ở đâu?",
    "options": [
      "Lớp vỏ",
      "Hạt nhân",
      "Phân lớp p",
      "Phân lớp s"
    ],
    "answer": 1,
    "hint": "Khối lượng electron (~0,00055 amu) rất nhỏ so với p và n (~1 amu).",
    "solution": "Do khối lượng của p và n (~1 amu) lớn hơn khoảng 1840 lần so với khối lượng e (~0,00055 amu) nên hầu hết khối lượng nguyên tử tập trung ở <b>hạt nhân</b>.",
    "id": 3
  },
  {
    "num": "I.4",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Điện tích tương đối của electron bằng",
    "options": [
      "0",
      "+1",
      "+2",
      "−1"
    ],
    "answer": 3,
    "hint": "Electron là hạt mang điện âm ở lớp vỏ.",
    "solution": "Electron có điện tích tương đối bằng <b>−1</b> (proton là +1, neutron là 0).",
    "id": 4
  },
  {
    "num": "I.5",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Các nguyên tử thuộc cùng một nguyên tố hóa học có cùng",
    "options": [
      "số neutron.",
      "số proton.",
      "số khối.",
      "nguyên tử khối."
    ],
    "answer": 1,
    "hint": "Số hiệu nguyên tử Z đặc trưng cho mỗi nguyên tố.",
    "solution": "Nguyên tố hóa học là tập hợp các nguyên tử có cùng điện tích hạt nhân, tức là cùng <b>số proton</b> (Z).",
    "id": 5
  },
  {
    "num": "I.6",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Đồng vị là những nguyên tử có cùng số proton nhưng khác",
    "options": [
      "số neutron.",
      "số electron (nguyên tử trung hòa).",
      "số hiệu nguyên tử.",
      "điện tích hạt nhân."
    ],
    "answer": 0,
    "hint": "Khác số hạt không mang điện trong hạt nhân.",
    "solution": "Đồng vị là các nguyên tử có cùng số proton (cùng Z) nhưng khác <b>số neutron</b> (nên khác số khối A).",
    "id": 6
  },
  {
    "num": "I.7",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Trong kí hiệu nguyên tử <sup>A</sup><sub>Z</sub>X, đại lượng A biểu thị",
    "options": [
      "số electron.",
      "số neutron.",
      "số hiệu nguyên tử.",
      "số khối."
    ],
    "answer": 3,
    "hint": "A = Z + N (tổng số hạt nucleon trong hạt nhân).",
    "solution": "Trong kí hiệu <sup>A</sup><sub>Z</sub>X: Z là số hiệu nguyên tử, <b>A là số khối</b> (A = Z + N).",
    "id": 7
  },
  {
    "num": "I.8",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Lớp electron thứ hai (L) gồm các phân lớp nào?",
    "options": [
      "1s và 2s",
      "2p và 3p",
      "2s và 2p",
      "3s và 3p"
    ],
    "answer": 2,
    "hint": "Lớp n = 2 có 2 phân lớp bắt đầu bằng số 2.",
    "solution": "Lớp thứ <i>n</i> có <i>n</i> phân lớp. Lớp L (n = 2) gồm 2 phân lớp là <b>2s và 2p</b> (chứa tối đa 2 + 6 = 8 e).",
    "id": 8
  },
  {
    "num": "I.9",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Lớp electron thứ ba (M) có bao nhiêu phân lớp?",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "answer": 0,
    "hint": "Mỗi lớp thứ n (1..4) có đúng n phân lớp.",
    "solution": "Lớp M là lớp n = 3 nên có <b>3 phân lớp</b> (3s, 3p, 3d).",
    "id": 9
  },
  {
    "num": "I.10",
    "stage": 1,
    "type": "mcq",
    "xp": 100,
    "q": "Các electron trong cùng một phân lớp có",
    "options": [
      "điện tích khác nhau.",
      "khối lượng khác nhau.",
      "năng lượng bằng nhau.",
      "số proton khác nhau."
    ],
    "answer": 2,
    "hint": "Xem mục I.2: 'trong cùng lớp năng lượng gần bằng nhau; trong cùng phân lớp...'",
    "solution": "Các electron trong cùng một phân lớp có mức <b>năng lượng bằng nhau</b> (cùng lớp thì năng lượng gần bằng nhau).",
    "id": 10
  },
  {
    "num": "I.11",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Các nguyên tố trong bảng tuần hoàn được sắp xếp theo chiều tăng dần của",
    "options": [
      "số neutron.",
      "bán kính nguyên tử.",
      "nguyên tử khối.",
      "điện tích hạt nhân."
    ],
    "answer": 3,
    "hint": "Nguyên tắc sắp xếp của bảng tuần hoàn hiện đại.",
    "solution": "Các nguyên tố hóa học trong bảng tuần hoàn được sắp xếp theo chiều tăng dần của <b>điện tích hạt nhân</b> (Z).",
    "id": 11
  },
  {
    "num": "I.12",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Bảng tuần hoàn hiện nay có bao nhiêu chu kì?",
    "options": [
      "6",
      "7",
      "8",
      "18"
    ],
    "answer": 1,
    "hint": "Gồm 3 chu kì nhỏ và 4 chu kì lớn.",
    "solution": "Bảng tuần hoàn hiện nay có <b>7 chu kì</b> (chu kì 1, 2, 3 là chu kì nhỏ; chu kì 4, 5, 6, 7 là chu kì lớn) và 18 cột.",
    "id": 12
  },
  {
    "num": "I.13",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Số thứ tự chu kì bằng số",
    "options": [
      "lớp electron.",
      "electron lớp ngoài cùng.",
      "neutron.",
      "phân lớp electron."
    ],
    "answer": 0,
    "hint": "Chu kì 3 thì nguyên tử có 3 lớp electron.",
    "solution": "Số thứ tự của chu kì bằng <b>số lớp electron</b> của nguyên tử nguyên tố thuộc chu kì đó.",
    "id": 13
  },
  {
    "num": "I.14",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Số thứ tự ô nguyên tố bằng",
    "options": [
      "số khối.",
      "số neutron.",
      "số hiệu nguyên tử.",
      "số lớp electron."
    ],
    "answer": 2,
    "hint": "Ô thứ 11 chính là Na (Z = 11).",
    "solution": "Số thứ tự của ô nguyên tố trong bảng tuần hoàn bằng đúng <b>số hiệu nguyên tử</b> (Z).",
    "id": 14
  },
  {
    "num": "I.15",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Trong một chu kì, từ trái sang phải, tính kim loại biến đổi theo xu hướng",
    "options": [
      "tăng dần.",
      "giảm dần.",
      "không đổi.",
      "tăng rồi giảm."
    ],
    "answer": 1,
    "hint": "Chu kì 3 bắt đầu từ Na (kim loại mạnh) sang Cl (phi kim mạnh).",
    "solution": "Trong một chu kì (trái &rarr; phải), bán kính giảm, độ âm điện tăng nên <b>tính kim loại giảm dần</b> (tính phi kim tăng dần).",
    "id": 15
  },
  {
    "num": "I.16",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Trong một nhóm A, từ trên xuống dưới, tính kim loại có xu hướng",
    "options": [
      "giảm dần.",
      "không đổi.",
      "giảm rồi tăng.",
      "tăng dần."
    ],
    "answer": 3,
    "hint": "Số lớp tăng &rarr; bán kính tăng &rarr; càng dễ nhường electron.",
    "solution": "Trong một nhóm A (trên &rarr; dưới), điện tích hạt nhân tăng nhưng bán kính nguyên tử tăng nhanh nên lực hút với e ngoài cùng giảm &rarr; <b>tính kim loại tăng dần</b>.",
    "id": 16
  },
  {
    "num": "I.17",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Trong một chu kì, từ trái sang phải, tính phi kim có xu hướng",
    "options": [
      "tăng dần.",
      "giảm dần.",
      "không đổi.",
      "biến mất."
    ],
    "answer": 0,
    "hint": "Ngược chiều biến đổi với tính kim loại.",
    "solution": "Trong một chu kì, từ trái sang phải, <b>tính phi kim tăng dần</b> (từ kim loại kiềm đến halogen).",
    "id": 17
  },
  {
    "num": "I.18",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Trong một chu kì, tính acid của oxide ứng với hóa trị cao nhất thường",
    "options": [
      "giảm dần.",
      "không đổi.",
      "tăng dần.",
      "luôn bằng 0."
    ],
    "answer": 2,
    "hint": "Na2O (base) &rarr; Al2O3 (lưỡng tính) &rarr; SO3, Cl2O7 (acid rất mạnh).",
    "solution": "Trong một chu kì từ trái sang phải, tính phi kim tăng dần nên tính base của oxide/hydroxide giảm dần và <b>tính acid tăng dần</b>.",
    "id": 18
  },
  {
    "num": "I.19",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Hydroxide nào sau đây có tính lưỡng tính?",
    "options": [
      "NaOH",
      "Al(OH)<sub>3</sub>",
      "H<sub>2</sub>SO<sub>4</sub>",
      "HClO<sub>4</sub>"
    ],
    "answer": 1,
    "hint": "Vừa tan được trong dung dịch acid vừa tan trong dung dịch kiềm mạnh.",
    "solution": "Trong chu kì 3: NaOH, Mg(OH)<sub>2</sub> có tính base; <b>Al(OH)<sub>3</sub></b> lưỡng tính; H<sub>2</sub>SiO<sub>3</sub>, H<sub>3</sub>PO<sub>4</sub>, H<sub>2</sub>SO<sub>4</sub>, HClO<sub>4</sub> có tính acid.",
    "id": 19
  },
  {
    "num": "I.20",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Oxide ứng với hóa trị cao nhất của sulfur ở chu kì 3 là",
    "options": [
      "Na<sub>2</sub>O",
      "SO<sub>2</sub>",
      "MgO",
      "SO<sub>3</sub>"
    ],
    "answer": 3,
    "hint": "Sulfur (S) ở nhóm VIA nên hóa trị cao nhất với oxygen là VI.",
    "solution": "Sulfur ở nhóm VIA &rArr; hóa trị cao nhất bằng 6 &rArr; công thức oxide cao nhất là <b>SO<sub>3</sub></b>.",
    "id": 20
  },
  {
    "num": "I.21",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Theo định luật tuần hoàn, tính chất các nguyên tố biến đổi tuần hoàn theo chiều tăng của",
    "options": [
      "số neutron.",
      "khối lượng neutron.",
      "điện tích hạt nhân.",
      "số đồng vị."
    ],
    "answer": 2,
    "hint": "Nội dung định luật tuần hoàn (Mendeleev hiện đại).",
    "solution": "Định luật tuần hoàn: Tính chất của các nguyên tố, đơn chất và hợp chất biến đổi tuần hoàn theo chiều tăng của <b>điện tích hạt nhân</b>.",
    "id": 21
  },
  {
    "num": "I.22",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Tính chất hóa học cơ bản của nguyên tố nhóm A liên hệ trực tiếp với",
    "options": [
      "số electron lớp ngoài cùng.",
      "màu sắc hạt nhân.",
      "số đồng vị bền.",
      "khối lượng neutron."
    ],
    "answer": 0,
    "hint": "Nhóm A có STT nhóm = số e lớp ngoài cùng.",
    "solution": "Nguyên tố cùng nhóm A có cùng <b>số electron lớp ngoài cùng</b> nên có tính chất hóa học tương tự nhau.",
    "id": 22
  },
  {
    "num": "I.23",
    "stage": 2,
    "type": "mcq",
    "xp": 100,
    "q": "Từ vị trí của nguyên tố trong bảng tuần hoàn, có thể suy ra trực tiếp",
    "options": [
      "số đồng vị trong tự nhiên.",
      "màu của đơn chất.",
      "nhiệt độ sôi chính xác.",
      "số lớp electron của nguyên tử."
    ],
    "answer": 3,
    "hint": "Số thứ tự chu kì cho biết ngay số lớp e.",
    "solution": "Từ vị trí (ô, chu kì, nhóm) suy ra trực tiếp số p/e (= Z), <b>số lớp electron</b> (= STT chu kì) và số e hóa trị.",
    "id": 23
  },
  {
    "num": "I.24",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Theo quy tắc octet, khi tạo liên kết, các nguyên tử có xu hướng đạt cấu hình electron bền như",
    "options": [
      "kim loại kiềm.",
      "khí hiếm.",
      "halogen.",
      "kim loại kiềm thổ."
    ],
    "answer": 1,
    "hint": "Nhóm VIIIA có 8 e (hoặc 2 e với He) rất bền vững.",
    "solution": "Quy tắc octet: Nguyên tử có xu hướng đạt lớp vỏ ngoài cùng bền vững của <b>khí hiếm</b> (8 electron, riêng He là 2 electron).",
    "id": 24
  },
  {
    "num": "I.25",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Cấu hình bền của helium có bao nhiêu electron ở lớp ngoài cùng?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": 0,
    "hint": "He có Z = 2 (1s²).",
    "solution": "Helium (Z = 2) chỉ có 1 lớp electron (1s<sup>2</sup>) nên cấu hình bền chứa <b>2 electron</b>.",
    "id": 25
  },
  {
    "num": "I.26",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Nguyên tử có thể đạt cấu hình electron bền khi tạo liên kết bằng cách",
    "options": [
      "chỉ nhường proton.",
      "chỉ nhận neutron.",
      "thay đổi số proton.",
      "nhường, nhận hoặc góp chung electron."
    ],
    "answer": 3,
    "hint": "Tạo liên kết hóa học chỉ làm thay đổi/dùng chung electron.",
    "solution": "Nguyên tử đạt cấu hình bền bằng cách <b>nhường, nhận electron</b> (tạo liên kết ion) hoặc <b>góp chung electron</b> (tạo liên kết cộng hóa trị).",
    "id": 26
  },
  {
    "num": "I.27",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Liên kết ion hình thành do lực hút tĩnh điện giữa",
    "options": [
      "hai electron.",
      "hai hạt neutron.",
      "các ion trái dấu.",
      "hai ion cùng dấu."
    ],
    "answer": 2,
    "hint": "Cation (+) hút anion (−).",
    "solution": "Liên kết ion là liên kết hóa học được hình thành bởi lực hút tĩnh điện giữa <b>các ion mang điện tích trái dấu</b>.",
    "id": 27
  },
  {
    "num": "I.28",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Nguyên tử nhường electron sẽ tạo thành",
    "options": [
      "anion.",
      "cation.",
      "neutron.",
      "đồng vị mới."
    ],
    "answer": 1,
    "hint": "Mất bớt điện tích âm (e) thì trở nên mang điện dương.",
    "solution": "Nguyên tử trung hòa nhường electron mang điện âm sẽ tạo thành ion dương gọi là <b>cation</b>.",
    "id": 28
  },
  {
    "num": "I.29",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Ion tạo thành khi nguyên tử Na nhường một electron là",
    "options": [
      "Na<sup>−</sup>",
      "Na<sup>2+</sup>",
      "Na<sup>+</sup>",
      "Na<sup>2−</sup>"
    ],
    "answer": 2,
    "hint": "Na &rarr; Na+ + 1e.",
    "solution": "Quá trình nhường 1 electron: Na &rarr; <b>Na<sup>+</sup></b> + 1e<sup>−</sup>.",
    "id": 29
  },
  {
    "num": "I.30",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Ion tạo thành khi nguyên tử O nhận hai electron là",
    "options": [
      "O<sup>+</sup>",
      "O<sup>2+</sup>",
      "O<sup>−</sup>",
      "O<sup>2−</sup>"
    ],
    "answer": 3,
    "hint": "O có 6 e lớp ngoài cùng, nhận 2 e để đạt 8 e.",
    "solution": "Quá trình nhận 2 electron: O + 2e<sup>−</sup> &rarr; <b>O<sup>2−</sup></b>.",
    "id": 30
  },
  {
    "num": "I.31",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Ở điều kiện thường, hợp chất ion thường tồn tại ở trạng thái",
    "options": [
      "rắn tinh thể.",
      "khí.",
      "lỏng dễ bay hơi.",
      "plasma."
    ],
    "answer": 0,
    "hint": "Ví dụ muối ăn NaCl, MgO...",
    "solution": "Do lực hút tĩnh điện mạnh giữa các ion trong mạng tinh thể nên hợp chất ion thường ở trạng thái <b>rắn tinh thể</b>, nhiệt độ nóng chảy cao.",
    "id": 31
  },
  {
    "num": "I.32",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Chất nào sau đây là hợp chất ion điển hình?",
    "options": [
      "H<sub>2</sub>",
      "NaCl",
      "N<sub>2</sub>",
      "Cl<sub>2</sub>"
    ],
    "answer": 1,
    "hint": "Tạo bởi kim loại điển hình (Na) và phi kim điển hình (Cl).",
    "solution": "<b>NaCl</b> (tạo từ cation Na<sup>+</sup> và anion Cl<sup>−</sup>) là hợp chất ion điển hình; H<sub>2</sub>, N<sub>2</sub>, Cl<sub>2</sub> là phân tử cộng hóa trị không phân cực.",
    "id": 32
  },
  {
    "num": "I.33",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Liên kết cộng hóa trị được tạo nên giữa hai nguyên tử bởi",
    "options": [
      "lực hút giữa hai neutron.",
      "sự trao đổi proton.",
      "lực hút giữa hai ion trái dấu.",
      "một hoặc nhiều cặp electron dùng chung."
    ],
    "answer": 3,
    "hint": "Các nguyên tử góp chung electron.",
    "solution": "Liên kết cộng hóa trị hình thành bằng <b>một hoặc nhiều cặp electron dùng chung</b> giữa hai nguyên tử.",
    "id": 33
  },
  {
    "num": "I.34",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Phân tử nào có liên kết cộng hóa trị đơn?",
    "options": [
      "O<sub>2</sub>",
      "N<sub>2</sub>",
      "H<sub>2</sub>",
      "CO<sub>2</sub>"
    ],
    "answer": 2,
    "hint": "Mỗi H góp 1 e tạo H–H.",
    "solution": "Trong <b>H<sub>2</sub></b> (H–H) có 1 cặp electron dùng chung (liên kết đơn); O<sub>2</sub> có liên kết đôi (O=O); N<sub>2</sub> có liên kết ba (N&equiv;N); CO<sub>2</sub> có 2 liên kết đôi.",
    "id": 34
  },
  {
    "num": "I.35",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Phân tử nào có liên kết cộng hóa trị ba?",
    "options": [
      "N<sub>2</sub>",
      "H<sub>2</sub>",
      "Cl<sub>2</sub>",
      "O<sub>2</sub>"
    ],
    "answer": 0,
    "hint": "Mỗi N (5 e ngoài cùng) góp 3 e tạo N≡N.",
    "solution": "Trong <b>N<sub>2</sub></b> (N&equiv;N), hai nguyên tử N góp chung 3 cặp electron tạo liên kết ba rất bền.",
    "id": 35
  },
  {
    "num": "I.36",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Trong phân tử O<sub>2</sub>, hai nguyên tử O liên kết với nhau bằng",
    "options": [
      "liên kết đơn.",
      "liên kết ion.",
      "liên kết ba.",
      "liên kết đôi."
    ],
    "answer": 3,
    "hint": "Công thức cấu tạo là O=O.",
    "solution": "Mỗi nguyên tử O (6 e lớp ngoài cùng) góp chung 2 e &rarr; có 2 cặp e dùng chung tạo <b>liên kết đôi</b> (O=O).",
    "id": 36
  },
  {
    "num": "I.37",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Một liên kết cộng hóa trị đơn được tạo bởi bao nhiêu cặp electron dùng chung?",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "answer": 1,
    "hint": "Biểu diễn bằng 1 gạch nối (–).",
    "solution": "Liên kết đơn tạo bởi <b>1</b> cặp electron dùng chung.",
    "id": 37
  },
  {
    "num": "I.38",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Một liên kết cộng hóa trị đôi gồm bao nhiêu cặp electron dùng chung?",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "answer": 0,
    "hint": "Biểu diễn bằng 2 gạch nối (=).",
    "solution": "Liên kết đôi gồm <b>2</b> cặp electron dùng chung.",
    "id": 38
  },
  {
    "num": "I.39",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Một liên kết cộng hóa trị ba gồm bao nhiêu cặp electron dùng chung?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "hint": "Biểu diễn bằng 3 gạch nối (≡).",
    "solution": "Liên kết ba gồm <b>3</b> cặp electron dùng chung.",
    "id": 39
  },
  {
    "num": "I.40",
    "stage": 3,
    "type": "mcq",
    "xp": 100,
    "q": "Phân tử nào sau đây chứa hai liên kết đôi?",
    "options": [
      "H<sub>2</sub>",
      "CO<sub>2</sub>",
      "N<sub>2</sub>",
      "HCl"
    ],
    "answer": 1,
    "hint": "Công thức cấu tạo dạng thẳng O=C=O.",
    "solution": "Trong phân tử <b>CO<sub>2</sub></b> (O=C=O) có hai liên kết đôi C=O (tổng 4 cặp electron dùng chung).",
    "id": 40
  },
  {
    "num": "II.1",
    "stage": 2,
    "type": "tf",
    "xp": 200,
    "bossName": "Boss Tuần Hoàn I: Thần Sodium (Na)",
    "q": "Nguyên tố X là sodium (Na), nằm ở ô 11, chu kì 3, nhóm IA trong bảng tuần hoàn.",
    "statements": [
      {
        "text": "Số hiệu nguyên tử của X bằng 11.",
        "answer": true,
        "explain": "<b>Đúng.</b> Số thứ tự ô nguyên tố = Z = 11."
      },
      {
        "text": "X có ba lớp electron.",
        "answer": true,
        "explain": "<b>Đúng.</b> X ở chu kì 3 nên có 3 lớp electron."
      },
      {
        "text": "Nguyên tử X có cấu hình electron lớp ngoài cùng là 3s<sup>2</sup>.",
        "answer": false,
        "explain": "<b>Sai.</b> Na (Z = 11): 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup><b>3s<sup>1</sup></b> (nhóm IA, có 1 e lớp ngoài cùng)."
      },
      {
        "text": "X có một electron lớp ngoài cùng, dễ nhường electron nên có tính kim loại.",
        "answer": true,
        "explain": "<b>Đúng.</b> Nguyên tố nhóm IA dễ nhường 1e tạo Na<sup>+</sup> nên là kim loại kiềm mạnh."
      }
    ],
    "hint": "STT ô = Z; STT chu kì = số lớp e; nhóm IA = 1e ngoài cùng.",
    "solution": "Cấu hình Na (Z = 11): 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>1</sup> &rArr; có 3 lớp e, lớp ngoài cùng 3s<sup>1</sup> (1e), dễ nhường 1e nên là kim loại.",
    "id": 41
  },
  {
    "num": "II.2",
    "stage": 2,
    "type": "tf",
    "xp": 200,
    "bossName": "Boss Tuần Hoàn II: Á Thần Chlorine (Cl)",
    "q": "Nguyên tố Y là chlorine (Cl), nằm ở ô 17, chu kì 3, nhóm VIIA trong bảng tuần hoàn.",
    "statements": [
      {
        "text": "Điện tích hạt nhân của Y là +17<i>e</i> (với <i>e</i> là điện tích nguyên tố dương).",
        "answer": true,
        "explain": "<b>Đúng.</b> Z = 17 &rArr; hạt nhân có 17 proton, điện tích +17<i>e</i>."
      },
      {
        "text": "Y thuộc chu kì 2.",
        "answer": false,
        "explain": "<b>Sai.</b> Đề bài cho Y nằm ở <b>chu kì 3</b> (có 3 lớp electron)."
      },
      {
        "text": "Nguyên tử Y có cấu hình electron lớp ngoài cùng là 3s<sup>2</sup> 3p<sup>5</sup>.",
        "answer": true,
        "explain": "<b>Đúng.</b> Cl (Z = 17): 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>5</sup> (7 e ngoài cùng)."
      },
      {
        "text": "Y có tính kim loại mạnh vì dễ nhường bảy electron lớp ngoài cùng.",
        "answer": false,
        "explain": "<b>Sai.</b> Y có 7 e lớp ngoài cùng nên rất dễ <b>nhận thêm 1 e</b> &rarr; tính <b>phi kim mạnh</b>."
      }
    ],
    "hint": "Nhóm VIIA có 7e ngoài cùng, xu hướng nhận 1e để đạt octet.",
    "solution": "Cl (Z = 17, chu kì 3, nhóm VIIA) có cấu hình 3s<sup>2</sup>3p<sup>5</sup> ở lớp ngoài cùng, rất dễ nhận 1e thành Cl<sup>−</sup> nên có tính phi kim mạnh.",
    "id": 42
  },
  {
    "num": "II.3",
    "stage": 3,
    "type": "tf",
    "xp": 200,
    "bossName": "Boss Liên Kết I: Bộ Ba NaCl – Cl₂ – HCl",
    "q": "Xét sodium chloride (NaCl), chlorine (Cl<sub>2</sub>) và hydrogen chloride (HCl). Cho độ âm điện: Na = 0,93; H = 2,20; Cl = 3,16.",
    "statements": [
      {
        "text": "NaCl là hợp chất ion.",
        "answer": true,
        "explain": "<b>Đúng.</b> &Delta;&chi; = 3,16 − 0,93 = 2,23 &ge; 1,7 (tạo từ ion Na<sup>+</sup> và Cl<sup>−</sup>)."
      },
      {
        "text": "Trong NaCl, ion sodium mang điện tích âm.",
        "answer": false,
        "explain": "<b>Sai.</b> Na nhường 1e thành cation <b>Na<sup>+</sup> mang điện tích dương</b>."
      },
      {
        "text": "Liên kết H–Cl là liên kết cộng hóa trị phân cực vì hiệu độ âm điện bằng 0,96.",
        "answer": true,
        "explain": "<b>Đúng.</b> &Delta;&chi; = 3,16 − 2,20 = 0,96 thuộc khoảng [0,4 ; 1,7) nên là CHT phân cực."
      },
      {
        "text": "Liên kết trong Cl<sub>2</sub> là liên kết ion vì hai nguyên tử Cl có độ âm điện bằng nhau.",
        "answer": false,
        "explain": "<b>Sai.</b> &Delta;&chi; = 0 (&lt; 0,4) nên là liên kết <b>cộng hóa trị không phân cực</b>."
      }
    ],
    "hint": "Dùng bảng &Delta;&chi;: &lt;0,4 (CHT không cực), 0,4..&lt;1,7 (CHT phân cực), &ge;1,7 (Ion).",
    "solution": "&Delta;&chi;(Na–Cl) = 2,23 &ge; 1,7 (ion Na<sup>+</sup>, Cl<sup>−</sup>); &Delta;&chi;(H–Cl) = 0,96 (CHT phân cực); &Delta;&chi;(Cl–Cl) = 0 (CHT không phân cực).",
    "id": 43
  },
  {
    "num": "II.4",
    "stage": 3,
    "type": "tf",
    "xp": 200,
    "bossName": "Boss Liên Kết II: Bộ Ba MgO – O₂ – CO₂",
    "q": "Xét magnesium oxide (MgO), oxygen (O<sub>2</sub>) và carbon dioxide (CO<sub>2</sub>). Cho độ âm điện: Mg = 1,31; C = 2,55; O = 3,44.",
    "statements": [
      {
        "text": "MgO được cấu tạo từ các ion Mg<sup>2+</sup> và O<sup>2−</sup>.",
        "answer": true,
        "explain": "<b>Đúng.</b> Mg nhường 2e cho O tạo Mg<sup>2+</sup> và O<sup>2−</sup> (&Delta;&chi; = 2,13 &ge; 1,7)."
      },
      {
        "text": "Ở điều kiện thường, MgO là chất khí.",
        "answer": false,
        "explain": "<b>Sai.</b> Hợp chất ion MgO tồn tại ở trạng thái <b>rắn tinh thể</b> (nhiệt độ nóng chảy rất cao)."
      },
      {
        "text": "Liên kết C–O trong CO<sub>2</sub> không phân cực vì hiệu độ âm điện bằng 0,89.",
        "answer": false,
        "explain": "<b>Sai.</b> &Delta;&chi; = 3,44 − 2,55 = 0,89 thuộc [0,4 ; 1,7) nên liên kết C–O là liên kết CHT <b>phân cực</b> (chú ý phân tử CO<sub>2</sub> thẳng hàng thì không phân cực, còn bản thân liên kết C–O là phân cực!)."
      },
      {
        "text": "Liên kết trong O<sub>2</sub> là liên kết cộng hóa trị không phân cực vì hiệu độ âm điện bằng 0.",
        "answer": true,
        "explain": "<b>Đúng.</b> Hai nguyên tử O giống nhau có &Delta;&chi; = 0."
      }
    ],
    "hint": "Cẩn thận ý b) trạng thái chất ion và ý c) hiệu độ âm điện 0,89.",
    "solution": "• MgO: &Delta;&chi; = 2,13 &rArr; hợp chất ion (rắn tinh thể).<br>• C–O: &Delta;&chi; = 0,89 &isin; [0,4 ; 1,7) &rArr; liên kết cộng hóa trị <b>phân cực</b>.<br>• O<sub>2</sub>: &Delta;&chi; = 0 &rArr; CHT không phân cực.",
    "id": 44
  },
  {
    "num": "II.5",
    "stage": 3,
    "type": "tf",
    "xp": 200,
    "bossName": "Boss Liên Kết III: Bộ Ba CaCl₂ – N₂ – NH₃",
    "q": "Xét calcium chloride (CaCl<sub>2</sub>), nitrogen (N<sub>2</sub>) và ammonia (NH<sub>3</sub>). Cho độ âm điện: Ca = 1,00; Cl = 3,16; N = 3,04; H = 2,20.",
    "statements": [
      {
        "text": "CaCl<sub>2</sub> là hợp chất ion.",
        "answer": true,
        "explain": "<b>Đúng.</b> &Delta;&chi; = 3,16 − 1,00 = 2,16 &ge; 1,7 (gồm ion Ca<sup>2+</sup> và Cl<sup>−</sup>)."
      },
      {
        "text": "Khi hình thành ion Ca<sup>2+</sup>, nguyên tử Ca nhận hai electron.",
        "answer": false,
        "explain": "<b>Sai.</b> Để tạo ion dương Ca<sup>2+</sup>, nguyên tử Ca phải <b>nhường hai electron</b>."
      },
      {
        "text": "Liên kết N–H trong NH<sub>3</sub> là liên kết cộng hóa trị phân cực vì hiệu độ âm điện bằng 0,84.",
        "answer": true,
        "explain": "<b>Đúng.</b> &Delta;&chi; = 3,04 − 2,20 = 0,84 &isin; [0,4 ; 1,7)."
      },
      {
        "text": "Liên kết trong N<sub>2</sub> là liên kết cộng hóa trị không phân cực.",
        "answer": true,
        "explain": "<b>Đúng.</b> &Delta;&chi; = 0."
      }
    ],
    "hint": "Kim loại Ca nhường 2e; hiệu độ âm điện N–H là 0,84.",
    "solution": "• Ca &rarr; Ca<sup>2+</sup> + 2e<sup>−</sup> (nhường 2e).<br>• &Delta;&chi;(Ca–Cl) = 2,16 (ion); &Delta;&chi;(N–H) = 0,84 (CHT phân cực); &Delta;&chi;(N–N) = 0 (CHT không phân cực).",
    "id": 45
  },
  {
    "num": "III.1",
    "stage": 1,
    "type": "short",
    "xp": 150,
    "q": "Cho cấu hình electron của bốn nguyên tử ở trạng thái cơ bản:<br>(1) 1s<sup>2</sup> 2s<sup>1</sup>; &nbsp;(2) 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>4</sup>;<br>(3) 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup>; &nbsp;(4) 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>5</sup>.<br>Có bao nhiêu nguyên tố là kim loại?",
    "answer": "2",
    "accept": [
      "2"
    ],
    "unit": "nguyên tố",
    "hint": "Đếm nguyên tố có 1, 2, 3 e lớp ngoài cùng (trừ H, He, B).",
    "solution": "(1) có 1 e ngoài cùng (Li - KL); (2) có 6 e ngoài cùng (O - PK); (3) có 2 e ngoài cùng (Mg - KL); (4) có 7 e ngoài cùng (Cl - PK) &rArr; Có <b>2</b> kim loại: (1) và (3).",
    "id": 46
  },
  {
    "num": "III.2",
    "stage": 1,
    "type": "short",
    "xp": 150,
    "q": "Cho các cấu hình electron lớp ngoài cùng của bốn nguyên tử nhóm A thông dụng: 2s<sup>2</sup> 2p<sup>3</sup>, 3s<sup>1</sup>, 3s<sup>2</sup> 3p<sup>4</sup>, 3s<sup>2</sup> 3p<sup>6</sup>. Có bao nhiêu nguyên tố là phi kim (không tính khí hiếm)?",
    "answer": "2",
    "accept": [
      "2"
    ],
    "unit": "nguyên tố",
    "hint": "Phi kim thường có 5, 6, 7 electron lớp ngoài cùng.",
    "solution": "• 2s<sup>2</sup>2p<sup>3</sup> (5 e &rarr; phi kim)<br>• 3s<sup>1</sup> (1 e &rarr; kim loại)<br>• 3s<sup>2</sup>3p<sup>4</sup> (6 e &rarr; phi kim)<br>• 3s<sup>2</sup>3p<sup>6</sup> (8 e &rarr; khí hiếm, không tính)<br>&rArr; Có <b>2</b> phi kim.",
    "id": 47
  },
  {
    "num": "III.3",
    "stage": 1,
    "type": "short",
    "xp": 150,
    "q": "Cho cấu hình electron lớp ngoài cùng của năm nguyên tử nhóm A: 2s<sup>1</sup>, 2s<sup>2</sup> 2p<sup>5</sup>, 3s<sup>2</sup>, 3s<sup>2</sup> 3p<sup>1</sup>, 3s<sup>2</sup> 3p<sup>3</sup>. Có bao nhiêu nguyên tố là kim loại?",
    "answer": "3",
    "accept": [
      "3"
    ],
    "unit": "nguyên tố",
    "hint": "Các cấu hình có 1, 2 hoặc 3 electron lớp ngoài cùng.",
    "solution": "• 2s<sup>1</sup> (1 e, Li) &rarr; KL<br>• 2s<sup>2</sup>2p<sup>5</sup> (7 e) &rarr; PK<br>• 3s<sup>2</sup> (2 e, Mg) &rarr; KL<br>• 3s<sup>2</sup>3p<sup>1</sup> (3 e, Al) &rarr; KL<br>• 3s<sup>2</sup>3p<sup>3</sup> (5 e) &rarr; PK<br>&rArr; Có <b>3</b> kim loại.",
    "id": 48
  },
  {
    "num": "III.4",
    "stage": 1,
    "type": "short",
    "xp": 150,
    "q": "Cho các nguyên tử có cấu hình electron: 1s<sup>2</sup> 2s<sup>2</sup>; 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>5</sup>; 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>1</sup>; 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>1</sup>. Có bao nhiêu nguyên tố s?",
    "answer": "2",
    "accept": [
      "2"
    ],
    "unit": "nguyên tố",
    "hint": "Nguyên tố s có electron cuối cùng điền vào phân lớp s.",
    "solution": "Xét phân lớp cuối cùng của từng cấu hình:<br>• 1s<sup>2</sup><b>2s<sup>2</sup></b> &rarr; nguyên tố <b>s</b><br>• 1s<sup>2</sup>2s<sup>2</sup><b>2p<sup>5</sup></b> &rarr; nguyên tố p<br>• 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup><b>3s<sup>1</sup></b> &rarr; nguyên tố <b>s</b><br>• 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup><b>3p<sup>1</sup></b> &rarr; nguyên tố p<br>&rArr; Có <b>2</b> nguyên tố s.",
    "id": 49
  },
  {
    "num": "III.5",
    "stage": 1,
    "type": "short",
    "xp": 150,
    "q": "Cho các nguyên tử có cấu hình electron:<br>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>2</sup>; &nbsp;1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>;<br>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup>; &nbsp;1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>3</sup>.<br>Có bao nhiêu nguyên tố p?",
    "answer": "3",
    "accept": [
      "3"
    ],
    "unit": "nguyên tố",
    "hint": "Nguyên tố p có electron cuối cùng điền vào phân lớp p.",
    "solution": "• 1s<sup>2</sup>2s<sup>2</sup><b>2p<sup>2</sup></b> (p)<br>• 1s<sup>2</sup>2s<sup>2</sup><b>2p<sup>6</sup></b> (p)<br>• 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup><b>3s<sup>2</sup></b> (s)<br>• 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup><b>3p<sup>3</sup></b> (p)<br>&rArr; Có <b>3</b> nguyên tố p.",
    "id": 50
  },
  {
    "num": "III.6",
    "stage": 3,
    "type": "short",
    "xp": 150,
    "q": "Khi tạo thành một đơn vị công thức Al<sub>2</sub>O<sub>3</sub> từ các nguyên tử Al và O theo quy tắc octet, tổng số electron mà hai nguyên tử Al nhường là bao nhiêu?",
    "answer": "6",
    "accept": [
      "6"
    ],
    "unit": "electron",
    "hint": "Mỗi Al (nhóm IIIA) nhường 3 electron tạo Al³⁺.",
    "solution": "1 nguyên tử Al nhường 3 e để thành Al<sup>3+</sup> &rArr; <b>2 nguyên tử Al</b> nhường tổng cộng 2 &times; 3 = <b>6 electron</b> (cho 3 nguyên tử O, mỗi O nhận 2e).",
    "id": 51
  },
  {
    "num": "III.7",
    "stage": 3,
    "type": "short",
    "xp": 150,
    "q": "Khi tạo thành một đơn vị công thức CaF<sub>2</sub> từ các nguyên tử Ca và F theo quy tắc octet, tổng số electron mà hai nguyên tử F nhận là bao nhiêu?",
    "answer": "2",
    "accept": [
      "2"
    ],
    "unit": "electron",
    "hint": "Mỗi nguyên tử F (7 e ngoài cùng) chỉ cần nhận 1 e để đủ 8 e.",
    "solution": "Mỗi nguyên tử F nhận 1 e để thành F<sup>−</sup> &rArr; <b>2 nguyên tử F</b> nhận tổng cộng 2 &times; 1 = <b>2 electron</b> (do 1 nguyên tử Ca nhường ra).",
    "id": 52
  },
  {
    "num": "III.8",
    "stage": 3,
    "type": "short",
    "xp": 150,
    "q": "Mỗi nguyên tử N có 5 electron hóa trị. Hai nguyên tử N góp chung electron để tạo phân tử N<sub>2</sub> thỏa mãn quy tắc octet. Có bao nhiêu cặp electron dùng chung trong phân tử?",
    "answer": "3",
    "accept": [
      "3"
    ],
    "unit": "cặp",
    "hint": "N thiếu 3 e để đạt octet nên góp chung 3 e với N kia.",
    "solution": "Mỗi N có 5 e hóa trị (thiếu 3 e để đạt 8 e) nên mỗi N góp ra 3 e để dùng chung &rArr; có <b>3 cặp electron dùng chung</b> (liên kết ba N&equiv;N).",
    "id": 53
  },
  {
    "num": "III.9",
    "stage": 3,
    "type": "short",
    "xp": 150,
    "q": "Phân tử CO<sub>2</sub> gồm một nguyên tử C (4 electron hóa trị) và hai nguyên tử O (6 electron hóa trị mỗi nguyên tử). Nếu các nguyên tử đều đạt octet, tổng số cặp electron dùng chung trong phân tử là bao nhiêu?",
    "answer": "4",
    "accept": [
      "4"
    ],
    "unit": "cặp",
    "hint": "Cấu tạo CO2: O=C=O (mỗi nối đôi là 2 cặp).",
    "solution": "Nguyên tử C góp 4 e (chia cho 2 bên O, mỗi bên 2 e), mỗi O góp 2 e &rArr; tạo hai liên kết đôi O=C=O, gồm tổng cộng 2 + 2 = <b>4 cặp electron dùng chung</b>.",
    "id": 54
  },
  {
    "num": "III.10",
    "stage": 3,
    "type": "short",
    "xp": 150,
    "q": "Phân tử CH<sub>4</sub> gồm một nguyên tử C có 4 electron hóa trị và bốn nguyên tử H có 1 electron hóa trị mỗi nguyên tử. Theo quy tắc octet (H đạt 2 electron), có bao nhiêu cặp electron dùng chung trong phân tử?",
    "answer": "4",
    "accept": [
      "4"
    ],
    "unit": "cặp",
    "hint": "Mỗi nguyên tử H liên kết đơn với C.",
    "solution": "Nguyên tử C (4 e hóa trị) góp 4 e, mỗi trong 4 nguyên tử H góp 1 e tạo 4 liên kết đơn C–H &rArr; có <b>4 cặp electron dùng chung</b>.",
    "id": 55
  },
  {
    "num": "IV.1",
    "stage": 1,
    "type": "boss",
    "bossMode": "numeric",
    "xp": 300,
    "bossName": "Boss Tự Luận 1: Chúa Tể Phổ Khối Lượng Cl",
    "q": "Kết quả phân tích phổ khối lượng của một mẫu chlorine cho tỉ lệ các đồng vị như bảng dưới. Tính nguyên tử khối trung bình của chlorine trong mẫu (lấy nguyên tử khối mỗi đồng vị gần đúng bằng số khối).<table class='q-table'><thead><tr><th>Đồng vị</th><th><sup>35</sup><sub>17</sub>Cl</th><th><sup>37</sup><sub>17</sub>Cl</th></tr></thead><tbody><tr><td><b>Phần trăm số nguyên tử</b></td><td>75%</td><td>25%</td></tr></tbody></table>",
    "answer": "35,5",
    "accept": [
      "35,5",
      "35.5"
    ],
    "unit": "",
    "hint": "Ā = (35 × 75 + 37 × 25) / 100",
    "solution": "<b>Lời giải tự luận chuẩn:</b><br>Áp dụng công thức tính nguyên tử khối trung bình:<br><div class='chem-eq'>A&#772;<sub>Cl</sub> = (35 &times; 75 + 37 &times; 25) / 100 = (2625 + 925) / 100 = <b>35,5</b></div>",
    "id": 56
  },
  {
    "num": "IV.2",
    "stage": 1,
    "type": "boss",
    "bossMode": "numeric",
    "xp": 300,
    "bossName": "Boss Tự Luận 2: Phổ Khối Lượng Magnesium",
    "q": "Dữ liệu phổ khối lượng của một mẫu magnesium được cho trong bảng. Tính nguyên tử khối trung bình của magnesium trong mẫu (lấy nguyên tử khối mỗi đồng vị gần đúng bằng số khối).<table class='q-table'><thead><tr><th>Đồng vị</th><th><sup>24</sup><sub>12</sub>Mg</th><th><sup>25</sup><sub>12</sub>Mg</th><th><sup>26</sup><sub>12</sub>Mg</th></tr></thead><tbody><tr><td><b>Phần trăm số nguyên tử</b></td><td>79%</td><td>10%</td><td>11%</td></tr></tbody></table>",
    "answer": "24,32",
    "accept": [
      "24,32",
      "24.32"
    ],
    "unit": "",
    "hint": "Ā = (24 × 79 + 25 × 10 + 26 × 11) / 100",
    "solution": "<b>Lời giải tự luận chuẩn:</b><br>Áp dụng công thức tính nguyên tử khối trung bình:<br><div class='chem-eq'>A&#772;<sub>Mg</sub> = (24 &times; 79 + 25 &times; 10 + 26 &times; 11) / 100 = (1896 + 250 + 286) / 100 = <b>24,32</b></div>",
    "id": 57
  },
  {
    "num": "IV.3",
    "stage": 2,
    "type": "boss",
    "bossMode": "order",
    "xp": 300,
    "bossName": "Boss Tự Luận 3: Bậc Thang Base Chu Kì 3",
    "q": "Na, Mg và Al là ba nguyên tố liên tiếp trong chu kì 3, theo thứ tự tăng dần điện tích hạt nhân. Hãy sắp xếp NaOH, Mg(OH)<sub>2</sub>, Al(OH)<sub>3</sub> theo chiều <b>giảm dần tính base</b> (bấm chọn lần lượt từ mạnh nhất &rarr; yếu nhất).",
    "choices": [
      "Al(OH)<sub>3</sub>",
      "NaOH",
      "Mg(OH)<sub>2</sub>"
    ],
    "correctOrder": [
      "NaOH",
      "Mg(OH)<sub>2</sub>",
      "Al(OH)<sub>3</sub>"
    ],
    "separator": " > ",
    "hint": "Từ trái sang phải trong chu kì 3: Z(Na)=11 &lt; Z(Mg)=12 &lt; Z(Al)=13, tính kim loại giảm dần nên tính base giảm dần.",
    "solution": "<b>Lời giải tự luận chuẩn:</b><br>• <b>Sắp xếp theo chiều giảm dần tính base:</b> <b>NaOH &gt; Mg(OH)<sub>2</sub> &gt; Al(OH)<sub>3</sub></b>.<br>• <b>Giải thích:</b> Na (Z=11), Mg (Z=12), Al (Z=13) nằm liên tiếp trong cùng chu kì 3 theo chiều tăng dần điện tích hạt nhân. Theo quy luật tuần hoàn trong một chu kì, từ trái sang phải, tính kim loại giảm dần (tính phi kim tăng dần) nên tính base của các hydroxide tương ứng giảm dần (NaOH là base mạnh, Mg(OH)<sub>2</sub> là base trung bình/yếu, Al(OH)<sub>3</sub> là hydroxide lưỡng tính).",
    "id": 58
  },
  {
    "num": "IV.4",
    "stage": 2,
    "type": "boss",
    "bossMode": "order",
    "xp": 300,
    "bossName": "Boss Tự Luận 4: Tháp Acid Chu Kì 3",
    "q": "Si, P và S cùng thuộc chu kì 3, theo thứ tự tăng dần điện tích hạt nhân. Hãy sắp xếp SiO<sub>2</sub>, P<sub>2</sub>O<sub>5</sub>, SO<sub>3</sub> theo chiều <b>tăng dần tính acid</b> (bấm chọn lần lượt từ yếu nhất &rarr; mạnh nhất).",
    "choices": [
      "SO<sub>3</sub>",
      "SiO<sub>2</sub>",
      "P<sub>2</sub>O<sub>5</sub>"
    ],
    "correctOrder": [
      "SiO<sub>2</sub>",
      "P<sub>2</sub>O<sub>5</sub>",
      "SO<sub>3</sub>"
    ],
    "separator": " < ",
    "hint": "Từ trái sang phải trong chu kì 3: Z(Si)=14 &lt; Z(P)=15 &lt; Z(S)=16, tính phi kim tăng dần nên tính acid tăng dần.",
    "solution": "<b>Lời giải tự luận chuẩn:</b><br>• <b>Sắp xếp theo chiều tăng dần tính acid:</b> <b>SiO<sub>2</sub> &lt; P<sub>2</sub>O<sub>5</sub> &lt; SO<sub>3</sub></b>.<br>• <b>Giải thích:</b> Si (Z=14), P (Z=15), S (Z=16) thuộc cùng chu kì 3 theo thứ tự tăng dần điện tích hạt nhân. Trong một chu kì từ trái sang phải, tính phi kim tăng dần nên tính acid của các oxide ứng với hóa trị cao nhất tương ứng cũng tăng dần.",
    "id": 59
  },
  {
    "num": "IV.5",
    "stage": 3,
    "type": "boss",
    "bossMode": "lewis",
    "xp": 300,
    "bossName": "Boss Tự Luận 5: Triệu Hồi Lewis NH₃",
    "q": "Phân tử ammonia (NH<sub>3</sub>) gồm một nguyên tử N có 5 electron hóa trị và ba nguyên tử H, mỗi nguyên tử có 1 electron hóa trị. Vận dụng quy tắc octet để xác định số cặp electron dùng chung và số cặp electron chưa liên kết trên N nhằm tạo công thức Lewis của NH<sub>3</sub>.",
    "sharedPairs": 3,
    "lonePairs": 1,
    "centralAtom": "N",
    "svgKey": "NH3",
    "hint": "N có 5 e hóa trị, cần thêm 3 e nên liên kết với 3 H (3 cặp chung) và còn dư 2 e = 1 cặp chưa liên kết.",
    "solution": "<b>Lời giải tự luận chuẩn:</b><br>• Nguyên tử N có 5 electron hóa trị (thiếu 3 e để đạt octet 8 e); mỗi nguyên tử H có 1 electron hóa trị (thiếu 1 e để đạt cấu hình bền He có 2 e).<br>• Nguyên tử N góp 3 e (mỗi H góp 1 e) tạo thành <b>3 cặp electron dùng chung</b> (3 liên kết đơn N–H). Khi đó mỗi H có 2 e; xung quanh N có 3 &times; 2 + 2 = 8 e (thỏa mãn octet) và còn lại <b>1 cặp electron chưa liên kết</b> trên N.<br>• <b>Công thức Lewis của NH<sub>3</sub>:</b>",
    "id": 60
  },
  {
    "num": "IV.6",
    "stage": 3,
    "type": "boss",
    "bossMode": "lewis",
    "xp": 300,
    "bossName": "Boss Tự Luận 6: Triệu Hồi Lewis H₂O",
    "q": "Phân tử nước (H<sub>2</sub>O) gồm một nguyên tử O có 6 electron hóa trị và hai nguyên tử H, mỗi nguyên tử có 1 electron hóa trị. Vận dụng quy tắc octet để xác định số cặp electron dùng chung và số cặp electron chưa liên kết trên O nhằm tạo công thức Lewis của H<sub>2</sub>O.",
    "sharedPairs": 2,
    "lonePairs": 2,
    "centralAtom": "O",
    "svgKey": "H2O",
    "hint": "O có 6 e hóa trị, cần thêm 2 e nên tạo 2 liên kết đơn O–H và còn dư 4 e = 2 cặp chưa liên kết.",
    "solution": "<b>Lời giải tự luận chuẩn:</b><br>• Nguyên tử O có 6 electron hóa trị (thiếu 2 e để đạt octet 8 e); mỗi nguyên tử H có 1 electron hóa trị (thiếu 1 e để đạt 2 e bền như He).<br>• Nguyên tử O góp 2 e với 2 nguyên tử H (mỗi H góp 1 e) tạo thành <b>2 cặp electron dùng chung</b> (2 liên kết đơn O–H). Khi đó mỗi H có 2 e; xung quanh O có 2 &times; 2 + 4 = 8 e (thỏa mãn octet) và còn lại <b>2 cặp electron chưa liên kết</b> trên O.<br>• <b>Công thức Lewis của H<sub>2</sub>O:</b>",
    "id": 61
  }
];
