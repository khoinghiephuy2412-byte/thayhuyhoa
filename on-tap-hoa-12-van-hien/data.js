// Ngân hàng 168 câu Ôn tập Hóa học 12 — THPT Văn Hiến (HK I 2026–2027)
// Đủ 7 chuyên đề, 4 dạng bài, giữ nguyên mã nguồn [A..F] và lời giải chi tiết câu khó/tính toán.
window.VH_TOPICS = [
  {
    "id": 1,
    "short": "1. Ester – Lipid",
    "title": "Chuyên đề 1. Ester – Lipid",
    "color": "#0284c7",
    "bg": "#e0f2fe",
    "note": "6 câu"
  },
  {
    "id": 2,
    "short": "2. Carbohydrate",
    "title": "Chuyên đề 2. Carbohydrate",
    "color": "#16a34a",
    "bg": "#dcfce7",
    "note": "6 câu"
  },
  {
    "id": 3,
    "short": "3. Hợp chất Nitrogen",
    "title": "Chuyên đề 3. Hợp chất chứa nitrogen",
    "color": "#7c3aed",
    "bg": "#f3e8ff",
    "note": "8 câu"
  },
  {
    "id": 4,
    "short": "4. Polymer",
    "title": "Chuyên đề 4. Polymer và vật liệu polymer",
    "color": "#ea580c",
    "bg": "#ffedd5",
    "note": "81 câu"
  },
  {
    "id": 5,
    "short": "5. Thế điện cực chuẩn",
    "title": "Chuyên đề 5. Thế điện cực chuẩn",
    "color": "#dc2626",
    "bg": "#fee2e2",
    "note": "24 câu"
  },
  {
    "id": 6,
    "short": "6. Pin Galvani",
    "title": "Chuyên đề 6. Pin Galvani",
    "color": "#0f766e",
    "bg": "#ccfbf1",
    "note": "30 câu"
  },
  {
    "id": 7,
    "short": "7. Pin NL – Acquy",
    "title": "Chuyên đề 7. Pin nhiên liệu – Acquy",
    "color": "#4f46e5",
    "bg": "#e0e7ff",
    "note": "13 câu"
  }
];
window.VH_ITEMS = [
  {
    "topicId": 1,
    "topicNum": 1,
    "src": "A1",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Tên gọi theo danh pháp thay thế (IUPAC) của ester có công thức cấu tạo CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>3</sub> là",
    "options": [
      "propyl methanoate.",
      "methyl propanoate.",
      "ethyl ethanoate.",
      "methyl ethanoate."
    ],
    "answer": 1,
    "brief": "Gốc R′ là CH<sub>3</sub>– (methyl); phần acid CH<sub>3</sub>CH<sub>2</sub>COO– (3C) là propanoate → <b>methyl propanoate</b>.",
    "solution": "Công thức RCOOR′ = CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>3</sub>: tên gốc R′ = <b>methyl</b>; mạch chính acid CH<sub>3</sub>CH<sub>2</sub>COOH có 3 carbon nên gốc acid đọc là <b>propanoate</b>. Ghép lại: <b>methyl propanoate</b> (đáp án B).",
    "id": 1
  },
  {
    "topicId": 1,
    "topicNum": 2,
    "src": "A2",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Thành phần chính của xà phòng là muối sodium hoặc potassium của acid béo. Trong cấu tạo phân tử xà phòng C<sub>17</sub>H<sub>35</sub>COONa, phần đầu ưa nước là nhóm",
    "options": [
      "–COO<sup>−</sup>.",
      "–C<sub>17</sub>H<sub>35</sub>.",
      "–CH<sub>3</sub>.",
      "–CH<sub>2</sub>–."
    ],
    "answer": 0,
    "brief": "Phân tử xà phòng gồm đầu ưa nước là nhóm carboxylate <b>–COO<sup>−</sup></b> (phân cực) và đuôi kị nước là gốc hydrocarbon dài –C<sub>17</sub>H<sub>35</sub>.",
    "solution": "Trong C<sub>17</sub>H<sub>35</sub>COONa, nhóm ion <b>–COO<sup>−</sup></b> tạo tương tác tĩnh điện/hydrogen mạnh với phân tử H<sub>2</sub>O nên là <b>đầu ưa nước</b>; còn gốc –C<sub>17</sub>H<sub>35</sub> không phân cực là đuôi kị nước bám dầu mỡ.",
    "id": 2
  },
  {
    "topicId": 1,
    "topicNum": 3,
    "src": "A3",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Đun nóng 12,0 gam acetic acid (CH<sub>3</sub>COOH) với 13,8 gam ethanol (C<sub>2</sub>H<sub>5</sub>OH) có mặt H<sub>2</sub>SO<sub>4</sub> đặc làm xúc tác, thu được 11,44 gam ethyl acetate. Hiệu suất của phản ứng ester hóa là",
    "options": [
      "43,3%.",
      "75,0%.",
      "65,0%.",
      "80,0%."
    ],
    "answer": 2,
    "brief": "n<sub>CH<sub>3</sub>COOH</sub> = 0,20 mol &lt; n<sub>C<sub>2</sub>H<sub>5</sub>OH</sub> = 0,30 mol → tính H theo acid: H = (0,13 / 0,20) × 100% = <b>65,0%</b>.",
    "solution": "<ol><li>Tính số mol ban đầu:<br>• n(CH<sub>3</sub>COOH) = 12,0 / 60 = <b>0,20 mol</b>.<br>• n(C<sub>2</sub>H<sub>5</sub>OH) = 13,8 / 46 = <b>0,30 mol</b>.</li><li>Phương trình: CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH &rlhar; CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O (tỉ lệ 1 : 1).<br>Vì 0,20 &lt; 0,30 nên hiệu suất tính theo acetic acid. Lượng ester tối đa (lí thuyết): n<sub>LT</sub> = 0,20 mol.</li><li>Số mol ethyl acetate (CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>, M = 88) thực tế thu được:<br>n<sub>TT</sub> = 11,44 / 88 = <b>0,13 mol</b>.</li><li>Hiệu suất: H = (0,13 / 0,20) &times; 100% = <b>65,0%</b> → Chọn <b>C</b>.</li></ol>",
    "id": 3
  },
  {
    "topicId": 1,
    "topicNum": 4,
    "src": "D1",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Tên gọi theo danh pháp IUPAC của ester có công thức cấu tạo CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> là",
    "options": [
      "methyl acetate.",
      "ethyl acetate.",
      "ethyl formate.",
      "methyl propionate."
    ],
    "answer": 1,
    "brief": "Gốc R′ là C<sub>2</sub>H<sub>5</sub>– (ethyl) và gốc acid CH<sub>3</sub>COO– (acetate) → <b>ethyl acetate</b>.",
    "solution": "CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> có R′ = C<sub>2</sub>H<sub>5</sub>– (ethyl) và phần acid 2C CH<sub>3</sub>COO– (acetate / ethanoate) → tên thường dùng / bán hệ thống trong đáp án là <b>ethyl acetate</b> (B).",
    "id": 4
  },
  {
    "topicId": 1,
    "topicNum": 5,
    "src": "D2",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Đặc điểm cấu tạo chung của phân tử xà phòng (như sodium stearate, C<sub>17</sub>H<sub>35</sub>COONa) gồm hai phần là",
    "options": [
      "đầu ưa nước (–COO<sup>−</sup>) gắn với đuôi kị nước là mạch hydrocarbon dài.",
      "đầu kị nước (–COO<sup>−</sup>) gắn với đuôi ưa nước là mạch hydrocarbon dài.",
      "hai đầu đều ưa nước là các nhóm –OH.",
      "hai đầu đều kị nước là các vòng benzene."
    ],
    "answer": 0,
    "brief": "Phân tử xà phòng có cấu tạo lưỡng cực: <b>đầu ưa nước (–COO<sup>−</sup>)</b> gắn với <b>đuôi kị nước</b> (mạch hydrocarbon dài).",
    "solution": "Cấu tạo chất giặt rửa / xà phòng luôn có 1 đầu ưa nước phân cực (–COO<sup>−</sup>) hút nước và 1 đuôi hydrocarbon dài không phân cực (kị nước) hòa tan chất béo/dầu bẩn → Chọn <b>A</b>.",
    "id": 5
  },
  {
    "topicId": 1,
    "topicNum": 6,
    "src": "D3",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Thực hiện phản ứng ester hóa giữa 12,0 gam acetic acid và 13,8 gam ethanol (xúc tác H<sub>2</sub>SO<sub>4</sub> đặc, đun nóng): CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH &rlhar; CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O. Biết hiệu suất phản ứng ester hóa đạt 75%. Khối lượng ethyl acetate thu được là",
    "options": [
      "13,2 gam.",
      "17,6 gam.",
      "19,8 gam.",
      "26,4 gam."
    ],
    "answer": 0,
    "brief": "n<sub>acid</sub> = 0,20 mol &lt; n<sub>alcohol</sub> = 0,30 mol → m<sub>ester</sub> = 0,20 &times; 75% &times; 88 = <b>13,2 gam</b>.",
    "solution": "<ol><li>n(CH<sub>3</sub>COOH) = 12,0 / 60 = 0,20 mol; n(C<sub>2</sub>H<sub>5</sub>OH) = 13,8 / 46 = 0,30 mol.</li><li>Vì 0,20 &lt; 0,30, hiệu suất H = 75% tính theo acetic acid.</li><li>n(CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>) = 0,20 &times; 0,75 = <b>0,15 mol</b>.</li><li>m(CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>) = 0,15 &times; 88 = <b>13,2 gam</b> → Chọn <b>A</b>.</li></ol>",
    "id": 6
  },
  {
    "topicId": 2,
    "topicNum": 1,
    "src": "A4",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Carbohydrate nào sau đây vừa tham gia phản ứng tráng bạc với thuốc thử Tollens, vừa làm mất màu nước bromine?",
    "options": [
      "Fructose.",
      "Saccharose.",
      "Tinh bột.",
      "Glucose."
    ],
    "answer": 3,
    "brief": "<b>Glucose</b> có nhóm –CHO nên vừa tráng bạc với thuốc thử Tollens vừa làm mất màu nước Br<sub>2</sub> (fructose không làm mất màu nước Br<sub>2</sub>).",
    "solution": "Glucose có dạng mạch hở chứa nhóm –CHO (aldehyde) nên bị oxi hóa bởi cả AgNO<sub>3</sub>/NH<sub>3</sub> (Tollens) lẫn nước Br<sub>2</sub>. Fructose trong môi trường kiềm chuyển hóa thành glucose nên tráng bạc được, nhưng không khử được nước Br<sub>2</sub> ở điều kiện thường.",
    "id": 7
  },
  {
    "topicId": 2,
    "topicNum": 2,
    "src": "A5",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Phân tử saccharose được cấu tạo từ hai đơn vị monosaccharide nào sau đây?",
    "options": [
      "Một đơn vị α-glucose và một đơn vị β-fructose.",
      "Hai đơn vị α-glucose.",
      "Hai đơn vị β-glucose.",
      "Một đơn vị β-glucose và một đơn vị α-fructose."
    ],
    "answer": 0,
    "brief": "Saccharose gồm <b>1 đơn vị α-glucose và 1 đơn vị β-fructose</b> liên kết qua nguyên tử O giữa C1 và C2 (α-1,2-glycoside).",
    "solution": "Phân tử saccharose được tạo bởi một đơn vị α-glucose liên kết với một đơn vị β-fructose qua liên kết α-1,2-glycoside nên không còn nhóm –OH hemiacetal tự do.",
    "id": 8
  },
  {
    "topicId": 2,
    "topicNum": 3,
    "src": "A6",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Nhỏ vài giọt dung dịch iodine vào mặt cắt củ khoai lang thấy xuất hiện màu xanh tím, trong khi nhỏ vào bông nõn (cellulose) không có hiện tượng này. Nguyên nhân chính là do phân tử amylose trong tinh bột có cấu trúc",
    "options": [
      "mạch phân nhánh dày đặc tạo liên kết cộng hóa trị bền với I<sub>2</sub>.",
      "mạch không phân nhánh, xoắn lò xo tạo không gian rỗng để hấp phụ phân tử I<sub>2</sub>.",
      "các mắt xích β-glucose liên kết chặt chẽ bằng liên kết hydrogen.",
      "nhiều nhóm chức aldehyde tự do phản ứng trực tiếp với I<sub>2</sub>."
    ],
    "answer": 1,
    "brief": "Amylose gồm các gốc α-glucose tạo mạch không phân nhánh, cuộn xoắn hình lò xo giữ phân tử I<sub>2</sub> trong lòng xoắn tạo phức màu xanh tím.",
    "solution": "Amylose có cấu trúc mạch xoắn lò xo (liên kết α-1,4-glycoside) tạo khoang rỗng hấp phụ phân tử I<sub>2</sub> gây ra màu xanh tím đặc trưng; cellulose có mạch thẳng dạng sợi nên không hấp phụ được I<sub>2</sub>.",
    "id": 9
  },
  {
    "topicId": 2,
    "topicNum": 4,
    "src": "D4",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Để phân biệt dung dịch glucose và dung dịch fructose ở điều kiện thường, có thể dùng thuốc thử nào?",
    "options": [
      "Cu(OH)<sub>2</sub> trong môi trường kiềm.",
      "Thuốc thử Tollens.",
      "Nước bromine.",
      "Dung dịch iodine."
    ],
    "answer": 2,
    "brief": "<b>Nước bromine</b> bị glucose làm mất màu (oxy hóa nhóm –CHO thành acid) còn fructose thì không.",
    "solution": "Cả glucose và fructose đều hòa tan Cu(OH)<sub>2</sub> thành dung dịch xanh lam và đều tráng bạc với Tollens. Chỉ có <b>nước bromine</b> oxi hóa được nhóm aldehyde (–CHO) của glucose làm nhạt/mất màu nâu đỏ của dung dịch Br<sub>2</sub>.",
    "id": 10
  },
  {
    "topicId": 2,
    "topicNum": 5,
    "src": "D5",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Thủy phân hoàn toàn saccharose trong dung dịch acid loãng đun nóng thu được sản phẩm gồm",
    "options": [
      "chỉ có glucose.",
      "glucose và fructose.",
      "chỉ có fructose.",
      "glucose và maltose."
    ],
    "answer": 1,
    "brief": "C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> (saccharose) + H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (<b>glucose</b>) + C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (<b>fructose</b>).",
    "solution": "Saccharose là disaccharide tạo bởi α-glucose và β-fructose, khi thủy phân trong môi trường acid sinh ra hỗn hợp đồng mol <b>glucose và fructose</b>.",
    "id": 11
  },
  {
    "topicId": 2,
    "topicNum": 6,
    "src": "D6",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Nhỏ vài giọt dung dịch iodine (I<sub>2</sub>) vào ống nghiệm chứa hồ tinh bột ở nhiệt độ thường sẽ xuất hiện màu đặc trưng nào?",
    "options": [
      "Màu xanh tím.",
      "Màu đỏ gạch.",
      "Màu vàng chanh.",
      "Màu tím hồng."
    ],
    "answer": 0,
    "brief": "Phản ứng nhận biết hồ tinh bột bằng dung dịch I<sub>2</sub> cho <b>màu xanh tím</b> đặc trưng.",
    "solution": "Amylose trong hồ tinh bột hấp phụ phân tử I<sub>2</sub> vào các vòng xoắn lò xo ở nhiệt độ thường tạo hợp chất bọc có <b>màu xanh tím</b> (khi đun nóng mất màu, để nguội màu xanh tím lại hiện ra).",
    "id": 12
  },
  {
    "topicId": 3,
    "topicNum": 1,
    "src": "A7",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Amine nào sau đây là amine bậc hai?",
    "options": [
      "CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub>.",
      "(CH<sub>3</sub>)<sub>3</sub>N.",
      "CH<sub>3</sub>NHCH<sub>3</sub>.",
      "C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>."
    ],
    "answer": 2,
    "brief": "Amine bậc hai có dạng R–NH–R′ (2 nguyên tử H của NH<sub>3</sub> bị thế) → <b>CH<sub>3</sub>NHCH<sub>3</sub></b>.",
    "solution": "CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub> và C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> là amine bậc I; (CH<sub>3</sub>)<sub>3</sub>N là amine bậc III; <b>CH<sub>3</sub>NHCH<sub>3</sub></b> (dimethylamine) có nhóm –NH– nối 2 gốc CH<sub>3</sub> nên là amine bậc II.",
    "id": 13
  },
  {
    "topicId": 3,
    "topicNum": 2,
    "src": "A8",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Khi nhỏ vài giọt dung dịch HNO<sub>3</sub> đặc vào ống nghiệm chứa dung dịch lòng trắng trứng (albumin), hiện tượng quan sát được là",
    "options": [
      "dung dịch chuyển sang màu tím.",
      "xuất hiện kết tủa màu trắng không tan.",
      "sủi bọt khí không màu.",
      "xuất hiện kết tủa màu vàng."
    ],
    "answer": 3,
    "brief": "Protein (albumin) tác dụng với HNO<sub>3</sub> đặc tạo <b>kết tủa màu vàng</b> (phản ứng màu xanthoproteic + đông tụ).",
    "solution": "Nhóm benzene trong một số gốc amino acid (tyrosine, phenylalanine…) của albumin phản ứng nitro hóa với HNO<sub>3</sub> đặc, đồng thời protein bị đông tụ tạo <b>kết tủa màu vàng</b>.",
    "id": 14
  },
  {
    "topicId": 3,
    "topicNum": 3,
    "src": "A9",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Ở điều kiện thường, dung dịch aniline (C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>) không làm đổi màu quỳ tím, còn dung dịch ethylamine (C<sub>2</sub>H<sub>5</sub>NH<sub>2</sub>) làm quỳ tím hóa xanh. Giải thích nào sau đây đúng?",
    "options": [
      "Nhóm –C<sub>6</sub>H<sub>5</sub> hút electron làm giảm mật độ electron trên nguyên tử N nên tính base của aniline rất yếu.",
      "Phân tử khối của aniline lớn hơn ethylamine nên khả năng phân li tạo ion OH<sup>−</sup> kém hơn.",
      "Aniline hoàn toàn không tan trong nước nên không thể tương tác với chất chỉ thị màu.",
      "Nhóm –C<sub>2</sub>H<sub>5</sub> hút electron mạnh làm tăng khả năng nhận proton của nguyên tử N."
    ],
    "answer": 0,
    "brief": "Vòng phenyl (–C<sub>6</sub>H<sub>5</sub>) hút electron (liên hợp p–π) làm giảm mật độ electron trên N của aniline → tính base rất yếu.",
    "solution": "Cặp electron tự do trên N của C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> tham gia liên hợp với vòng benzene (hiệu ứng hút e của nhóm –C<sub>6</sub>H<sub>5</sub>) khiến N khó nhận H<sup>+</sup> nên aniline có tính base rất yếu (không đổi màu quỳ); còn –C<sub>2</sub>H<sub>5</sub> đẩy e làm tăng tính base của ethylamine.",
    "id": 15
  },
  {
    "topicId": 3,
    "topicNum": 4,
    "src": "A10",
    "type": "mcq",
    "isCalc": true,
    "isHard": true,
    "q": "Cho ba amino acid có điểm đẳng điện (pI): lysine (9,74), glycine (5,97), glutamic acid (3,22). Đặt hỗn hợp vào giữa bản điện di trong dung dịch đệm pH = 6,0 rồi nối với nguồn điện một chiều. Chiều di chuyển của các amino acid là",
    "options": [
      "lysine về cực dương, glutamic acid về cực âm, glycine hầu như không di chuyển.",
      "lysine về cực âm, glutamic acid về cực dương, glycine hầu như không di chuyển.",
      "cả lysine và glycine về cực âm, glutamic acid về cực dương.",
      "glutamic acid và glycine về cực dương, lysine về cực âm."
    ],
    "answer": 1,
    "brief": "Tại pH = 6,0: Lys (pI = 9,74 &gt; 6) tạo cation (+) → về cực âm; Glu (pI = 3,22 &lt; 6) tạo anion (−) → về cực dương; Gly (pI ≈ 6) hầu như đứng yên.",
    "solution": "<ol><li>Nguyên tắc điện di ở dung dịch đệm <b>pH = 6,0</b>:<br>• <b>pH &lt; pI</b> (môi trường tương đối acid so với pI): amino acid nhận thêm H<sup>+</sup> thành <b>cation (+)</b> → di chuyển về <b>cực âm (cathode)</b>.<br>• <b>pH &gt; pI</b> (môi trường tương đối kiềm so với pI): amino acid nhường H<sup>+</sup> thành <b>anion (−)</b> → di chuyển về <b>cực dương (anode)</b>.<br>• <b>pH &approx; pI</b>: tồn tại chủ yếu ở dạng ion lưỡng cực trung hòa điện → hầu như không di chuyển.</li><li>Áp dụng:<br>• <b>Lysine</b> (pI = 9,74 &gt; 6,0) → tích điện dương (+) → về <b>cực âm</b>.<br>• <b>Glutamic acid</b> (pI = 3,22 &lt; 6,0) → tích điện âm (−) → về <b>cực dương</b>.<br>• <b>Glycine</b> (pI = 5,97 &approx; 6,0) → hầu như <b>không di chuyển</b>. → Chọn <b>B</b>.</li></ol>",
    "id": 16
  },
  {
    "topicId": 3,
    "topicNum": 5,
    "src": "D7",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Hợp chất nào sau đây thuộc loại amine bậc hai?",
    "options": [
      "CH<sub>3</sub>NH<sub>2</sub>.",
      "C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>.",
      "CH<sub>3</sub>–NH–CH<sub>3</sub>.",
      "(CH<sub>3</sub>)<sub>3</sub>N."
    ],
    "answer": 2,
    "brief": "Amine bậc II có 2 gốc hydrocarbon nối với nguyên tử N (nhóm –NH–) → <b>CH<sub>3</sub>–NH–CH<sub>3</sub></b>.",
    "solution": "CH<sub>3</sub>NH<sub>2</sub> và C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> là amine bậc I; (CH<sub>3</sub>)<sub>3</sub>N là amine bậc III; <b>CH<sub>3</sub>–NH–CH<sub>3</sub></b> là amine bậc II.",
    "id": 17
  },
  {
    "topicId": 3,
    "topicNum": 6,
    "src": "D8",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Số liên kết peptide (–CO–NH–) có trong một phân tử tripeptide Gly–Ala–Val là",
    "options": [
      "1.",
      "2.",
      "3.",
      "4."
    ],
    "answer": 1,
    "brief": "Tripeptide tạo từ n = 3 gốc α-amino acid có số liên kết peptide = n − 1 = <b>2</b>.",
    "solution": "Peptide mạch hở tạo từ <i>n</i> gốc α-amino acid có <i>n − 1</i> liên kết peptide. Gly–Ala–Val có 3 gốc nên chứa 3 − 1 = <b>2</b> liên kết peptide (–CO–NH–).",
    "id": 18
  },
  {
    "topicId": 3,
    "topicNum": 7,
    "src": "D9",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Hiện tượng lòng trắng trứng gà đông đặc thành khối màu trắng khi đun nóng gọi là sự",
    "options": [
      "thủy phân protein.",
      "đông tụ protein.",
      "trùng ngưng protein.",
      "xà phòng hóa protein."
    ],
    "answer": 1,
    "brief": "Dưới tác dụng của nhiệt, albumin lòng trắng trứng mất cấu trúc không gian ban đầu và kết tụ lại — gọi là <b>đông tụ protein</b>.",
    "solution": "Khi đun nóng (hoặc thêm acid, base, muối kim loại nặng), protein hình cầu như albumin bị biến tính và kết tủa thành khối, gọi là <b>sự đông tụ protein</b>.",
    "id": 19
  },
  {
    "topicId": 3,
    "topicNum": 8,
    "src": "D10",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Ở điều kiện thường, dung dịch chất nào không làm đổi màu giấy quỳ tím do ảnh hưởng hút electron của vòng benzene làm giảm mạnh tính base?",
    "options": [
      "Methylamine.",
      "Ethylamine.",
      "Dimethylamine.",
      "Aniline."
    ],
    "answer": 3,
    "brief": "<b>Aniline</b> (C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>) có vòng benzene hút electron làm tính base rất yếu, không làm đổi màu quỳ tím.",
    "solution": "Methylamine, ethylamine, dimethylamine là alkylamine (nhóm alkyl đẩy electron) làm quỳ tím hóa xanh; chỉ có <b>aniline</b> chứa vòng phenyl hút e nên tính base quá yếu để đổi màu quỳ tím.",
    "id": 20
  },
  {
    "topicId": 4,
    "topicNum": 1,
    "src": "A11",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Polymer nào sau đây có cấu trúc mạch phân nhánh?",
    "options": [
      "Amylose.",
      "Poly(vinyl chloride).",
      "Amylopectin.",
      "Nhựa bakelite."
    ],
    "answer": 2,
    "brief": "<b>Amylopectin</b> (và glycogen) có cấu trúc mạch phân nhánh; amylose và PVC mạch không nhánh; bakelite mạng không gian.",
    "solution": "Phân loại cấu trúc mạch polymer: mạch không nhánh (PE, PVC, amylose, cellulose…), <b>mạch phân nhánh</b> (amylopectin, glycogen), mạng không gian (cao su lưu hóa, nhựa bakelite / PPF).",
    "id": 21
  },
  {
    "topicId": 4,
    "topicNum": 2,
    "src": "A12",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Quá trình lưu hóa cao su thiên nhiên thuộc loại phản ứng nào của polymer?",
    "options": [
      "Phản ứng cắt mạch polymer.",
      "Phản ứng giữ nguyên mạch polymer.",
      "Phản ứng trùng ngưng.",
      "Phản ứng tăng mạch polymer."
    ],
    "answer": 3,
    "brief": "Lưu hóa cao su tạo cầu nối –S–S– liên kết nhiều mạch polyisoprene thành mạng lưới → <b>phản ứng tăng mạch polymer</b>.",
    "solution": "Các phản ứng hóa học của polymer chia làm 3 loại: giữ nguyên mạch, cắt mạch và tăng mạch. Quá trình lưu hóa cao su nối các mạch riêng lẻ bằng cầu disulfide (–S–S–) làm tăng khối lượng phân tử và độ bền mạng không gian → <b>phản ứng tăng mạch polymer</b>.",
    "id": 22
  },
  {
    "topicId": 4,
    "topicNum": 3,
    "src": "A13",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Monomer được dùng để điều chế poly(methyl methacrylate) (thủy tinh hữu cơ) là",
    "options": [
      "CH<sub>2</sub>=C(CH<sub>3</sub>)COOCH<sub>3</sub>.",
      "CH<sub>2</sub>=CHCOOCH<sub>3</sub>.",
      "CH<sub>3</sub>COOCH=CH<sub>2</sub>.",
      "CH<sub>2</sub>=CH–CN."
    ],
    "answer": 0,
    "brief": "Methyl methacrylate có công thức <b>CH<sub>2</sub>=C(CH<sub>3</sub>)COOCH<sub>3</sub></b>.",
    "solution": "CH<sub>2</sub>=C(CH<sub>3</sub>)COOCH<sub>3</sub> là methyl methacrylate (trùng hợp tạo PMMA – thủy tinh hữu cơ plexiglas). B là methyl acrylate; C là vinyl acetate; D là acrylonitrile.",
    "id": 23
  },
  {
    "topicId": 4,
    "topicNum": 4,
    "src": "A14",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Khi giặt quần áo làm từ tơ tằm hoặc tơ nylon-6,6, không nên dùng xà phòng có độ kiềm cao hay ngâm lâu trong nước nóng vì",
    "options": [
      "chúng thuộc loại chất dẻo nhiệt rắn nên dễ bị giòn, gãy khi gặp nhiệt độ cao.",
      "chúng chứa các liên kết amide (–CO–NH–) dễ bị thủy phân trong môi trường kiềm.",
      "chúng chứa các liên kết ester (–COO–) dễ bị xà phòng hóa.",
      "chúng chỉ bền trong môi trường kiềm mạnh và kém bền trong nước trung tính."
    ],
    "answer": 1,
    "brief": "Tơ tằm (protein/polypeptide) và nylon-6,6 (polyamide) đều chứa liên kết <b>–CO–NH–</b> dễ bị thủy phân cắt mạch trong môi trường kiềm hoặc acid nóng.",
    "solution": "Liên kết amide/peptide (–CO–NH–) trong tơ tằm và tơ polyamide (nylon-6,6, capron) bị thủy phân mạnh trong dung dịch kiềm có pH cao đặc biệt khi ngâm nước nóng, làm sợi vải bị mục và đứt.",
    "id": 24
  },
  {
    "topicId": 4,
    "topicNum": 5,
    "src": "B1",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "PE là loại nhựa phổ biến, ứng dụng để sản xuất túi nylon, bao gói, màng bọc thực phẩm, chai lọ, đồ chơi trẻ em... Cấu tạo của một mắt xích nhựa PE là",
    "options": [
      "–CH<sub>2</sub>–CH(CH<sub>3</sub>)–.",
      "–CH<sub>2</sub>–CHCl–.",
      "–CH<sub>2</sub>–CH<sub>2</sub>–.",
      "–C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>–."
    ],
    "answer": 2,
    "brief": "Polyethylene (PE) trùng hợp từ ethylene CH<sub>2</sub>=CH<sub>2</sub> nên có mắt xích <b>–CH<sub>2</sub>–CH<sub>2</sub>–</b>.",
    "solution": "n CH<sub>2</sub>=CH<sub>2</sub> &rarr; (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub>. A là PP; B là PVC; D là tinh bột/cellulose.",
    "id": 25
  },
  {
    "topicId": 4,
    "topicNum": 6,
    "src": "B2",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Polymer nào sau đây có chứa nguyên tố nitrogen?",
    "options": [
      "Polystyrene.",
      "Polyisoprene.",
      "Nylon-6,6.",
      "Poly(vinyl chloride)."
    ],
    "answer": 2,
    "brief": "<b>Nylon-6,6</b> là polyamide [–NH(CH<sub>2</sub>)<sub>6</sub>NHCO(CH<sub>2</sub>)<sub>4</sub>CO–]<sub>n</sub> có chứa nguyên tố N.",
    "solution": "Polystyrene và polyisoprene chỉ gồm C, H; PVC gồm C, H, Cl; riêng <b>Nylon-6,6</b> chứa nhóm amide –NH–CO– nên có cả C, H, O và N.",
    "id": 26
  },
  {
    "topicId": 4,
    "topicNum": 7,
    "src": "B3",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Phản ứng của cellulose với hỗn hợp HNO<sub>3</sub> đặc và H<sub>2</sub>SO<sub>4</sub> đặc, tạo thành cellulose trinitrate thuộc loại phản ứng",
    "options": [
      "tổng hợp polymer.",
      "tăng mạch polymer.",
      "cắt mạch polymer.",
      "giữ nguyên mạch polymer."
    ],
    "answer": 3,
    "brief": "Ester hóa các nhóm –OH của mỗi mắt xích C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub> không làm đứt hay nối thêm mạch → <b>giữ nguyên mạch polymer</b>.",
    "solution": "[C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub> + 3n HNO<sub>3</sub> &rarr; [C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(ONO<sub>2</sub>)<sub>3</sub>]<sub>n</sub> + 3n H<sub>2</sub>O. Số mắt xích <i>n</i> trong mạch không đổi nên đây là phản ứng <b>giữ nguyên mạch polymer</b>.",
    "id": 27
  },
  {
    "topicId": 4,
    "topicNum": 8,
    "src": "B4",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Dựa vào nguồn gốc, các loại tơ được phân chia thành tơ tự nhiên, tơ tổng hợp và tơ bán tổng hợp (tơ nhân tạo). Tơ nào sau đây thuộc loại tơ bán tổng hợp?",
    "options": [
      "Tơ tằm.",
      "Tơ nitron.",
      "Tơ capron.",
      "Tơ visco."
    ],
    "answer": 3,
    "brief": "<b>Tơ visco</b> (và tơ cellulose acetate) chế biến hóa học từ cellulose tự nhiên → tơ bán tổng hợp.",
    "solution": "Tơ tằm là tơ tự nhiên; tơ nitron và tơ capron là tơ tổng hợp; <b>tơ visco</b> xuất phát từ cellulose thiên nhiên xử lí hóa học nên là tơ bán tổng hợp.",
    "id": 28
  },
  {
    "topicId": 4,
    "topicNum": 9,
    "src": "B5",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Qua nghiên cứu thực nghiệm cho thấy cao su thiên nhiên là polymer của monomer nào sau đây?",
    "options": [
      "Buta-1,2-diene.",
      "Buta-1,3-diene.",
      "2-methylbuta-1,3-diene.",
      "Buta-1,4-diene."
    ],
    "answer": 2,
    "brief": "Cao su thiên nhiên là polyisoprene, monomer là isoprene = <b>2-methylbuta-1,3-diene</b>.",
    "solution": "Cao su thiên nhiên có công thức [–CH<sub>2</sub>–C(CH<sub>3</sub>)=CH–CH<sub>2</sub>–]<sub>n</sub> ở dạng cis-1,4; monomer tương ứng là isoprene CH<sub>2</sub>=C(CH<sub>3</sub>)–CH=CH<sub>2</sub> (tên thay thế: <b>2-methylbuta-1,3-diene</b>).",
    "id": 29
  },
  {
    "topicId": 4,
    "topicNum": 10,
    "src": "B6",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Phát biểu nào sau đây mô tả đặc điểm của vật liệu composite?",
    "options": [
      "Trộn lẫn các loại polymer khác nhau để tạo hỗn hợp đồng nhất hoàn toàn về mặt vật lí và hóa học.",
      "Tạo ra các liên kết chéo giữa các mạch polymer nhằm hình thành cấu trúc mạng không gian bền nhiệt.",
      "Kết hợp vật liệu nền và vật liệu cốt tạo ra vật liệu mới có tính chất ưu việt hơn các vật liệu thành phần.",
      "Sử dụng hai loại vật liệu xếp xen kẽ thành nhiều lớp, tạo vật liệu mới có độ bền cơ học cao."
    ],
    "answer": 2,
    "brief": "Composite kết hợp ít nhất hai vật liệu khác nhau gồm <b>vật liệu nền</b> và <b>vật liệu cốt</b>, không hòa tan lẫn nhau, tạo tính chất vượt trội.",
    "solution": "Vật liệu composite được cấu tạo từ vật liệu nền (polymer, gốm, kim loại) liên kết vật liệu cốt (dạng sợi hoặc hạt) nhằm tạo vật liệu mới có độ bền cơ học, chịu nhiệt, nhẹ… ưu việt hơn hẳn từng thành phần riêng lẻ.",
    "id": 30
  },
  {
    "topicId": 4,
    "topicNum": 11,
    "src": "B7",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Quá trình lưu hóa cao su tự nhiên tạo ra cao su lưu hóa có tính đàn hồi, chịu ma sát và chịu nhiệt tốt hơn. Nguyên nhân là do",
    "options": [
      "sự hình thành các cầu nối disulfide (–S–S–) liên kết các mạch polymer tạo nên cấu trúc mạng lưới không gian.",
      "sự thay thế các nguyên tử hydrogen trong mạch polymer bằng sulfur, tạo khối vật liệu cứng hơn.",
      "sulfur đóng vai trò chất xúc tác, làm tăng lực tương tác van der Waals giữa các mạch polymer.",
      "sự cộng sulfur vào toàn bộ liên kết đôi C=C làm bão hòa hoàn toàn mạch hydrocarbon của cao su."
    ],
    "answer": 0,
    "brief": "Lưu hóa tạo các cầu nối disulfide <b>–S–S–</b> giữa các mạch cao su → tạo cấu trúc <b>mạng lưới không gian</b>.",
    "solution": "Khi đun nóng cao su với S (~140–150 &deg;C), tạo các cầu nối –S–S– (khoảng 1–3% S) gắn kết các mạch polyisoprene riêng rẽ thành mạng không gian 3 chiều, giữ nguyên phần lớn liên kết đôi C=C nên đàn hồi, chịu nhiệt và bền cơ học hơn.",
    "id": 31
  },
  {
    "topicId": 4,
    "topicNum": 12,
    "src": "B8",
    "type": "mcq",
    "isCalc": false,
    "isHard": true,
    "q": "Cho sơ đồ phản ứng: (a) CH&equiv;CH + HCN &rarr; X; (b) X &rarr; polymer Y; (c) X + CH<sub>2</sub>=CH–CH=CH<sub>2</sub> &rarr; polymer Z. Các chất Y và Z lần lượt dùng để chế tạo vật liệu polymer nào?",
    "options": [
      "Tơ olon và cao su buna-N.",
      "Tơ nitron và cao su buna-S.",
      "Tơ capron và cao su buna.",
      "Tơ nylon-6,6 và cao su chloroprene."
    ],
    "answer": 0,
    "brief": "X là CH<sub>2</sub>=CH–CN (acrylonitrile) → Y là PAN (<b>tơ olon / nitron</b>), Z là đồng trùng hợp với buta-1,3-diene tạo <b>cao su buna-N</b>.",
    "solution": "<ol><li>Phản ứng (a): CH&equiv;CH + HCN &rarr; CH<sub>2</sub>=CH–CN (<b>X: acrylonitrile</b>).</li><li>Phản ứng (b): Trùng hợp X tạo polyacrylonitrile (Y) dùng kéo <b>tơ nitron (olon)</b>.</li><li>Phản ứng (c): Đồng trùng hợp X với buta-1,3-diene tạo poly(buta-1,3-diene–acrylonitrile) (Z) là <b>cao su buna-N</b>.</li></ol>",
    "id": 32
  },
  {
    "topicId": 4,
    "topicNum": 13,
    "src": "B9",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho các vật liệu polymer: cao su buna-S; tơ olon; tơ nylon-6,6; poly(vinyl chloride); poly(phenol-formaldehyde) (PPF). Số polymer được điều chế bằng phương pháp trùng hợp là",
    "options": [
      "4.",
      "5.",
      "3.",
      "2."
    ],
    "answer": 2,
    "brief": "Có <b>3</b> polymer trùng hợp: cao su buna-S, tơ olon (PAN), poly(vinyl chloride). (Nylon-6,6 và PPF là trùng ngưng).",
    "solution": "• Trùng hợp (3): <b>cao su buna-S</b> (đồng trùng hợp buta-1,3-diene + styrene), <b>tơ olon</b> (trùng hợp acrylonitrile), <b>PVC</b> (trùng hợp vinyl chloride).<br>• Trùng ngưng (2): tơ nylon-6,6 và nhựa PPF. → Chọn <b>C (3)</b>.",
    "id": 33
  },
  {
    "topicId": 4,
    "topicNum": 14,
    "src": "B10",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Cao su thiên nhiên lấy từ mủ cây cao su, cấu tạo gồm nhiều mắt xích isoprene (–CH<sub>2</sub>–C(CH<sub>3</sub>)=CH–CH<sub>2</sub>–). Một đoạn mạch polyisoprene có phân tử khối 254 320 chứa bao nhiêu mắt xích?",
    "options": [
      "3179.",
      "2890.",
      "5780.",
      "3740."
    ],
    "answer": 3,
    "brief": "M<sub>mắt xích</sub>(C<sub>5</sub>H<sub>8</sub>) = 68 → n = 254 320 / 68 = <b>3740</b>.",
    "solution": "<ol><li>Công thức một mắt xích isoprene: –CH<sub>2</sub>–C(CH<sub>3</sub>)=CH–CH<sub>2</sub>– = C<sub>5</sub>H<sub>8</sub>.</li><li>Phân tử khối 1 mắt xích: M<sub>mx</sub> = 5 &times; 12 + 8 &times; 1 = <b>68 amu</b>.</li><li>Số mắt xích (hệ số trùng hợp): n = 254 320 / 68 = <b>3740</b> → Chọn <b>D</b>.</li></ol>",
    "id": 34
  },
  {
    "topicId": 4,
    "topicNum": 15,
    "src": "C2",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Xét các quá trình biến đổi hóa học của polymer:<br>(1) Đun nóng poly(vinyl acetate) với dung dịch NaOH dư thu được poly(vinyl alcohol).<br>(2) Đun nóng tơ capron với dung dịch HCl đặc thu được 6-aminohexanoic acid.<br>(3) Đun nóng cao su thiên nhiên với lưu huỳnh ở khoảng 150 &deg;C thu được cao su lưu hóa.<br>(4) Thủy phân tinh bột hoàn toàn trong môi trường acid tạo thành glucose.<br>Các quá trình thuộc loại phản ứng cắt mạch polymer là",
    "options": [
      "(1) và (2).",
      "(2) và (4).",
      "(1) và (3).",
      "(3) và (4)."
    ],
    "answer": 1,
    "brief": "(2) thủy phân amide và (4) thủy phân tinh bột cắt đứt mạch chính thành monomer → <b>(2) và (4)</b>. ((1) giữ nguyên mạch; (3) tăng mạch).",
    "solution": "• (1) Thủy phân nhánh ester của PVAc tạo PVA: <b>giữ nguyên mạch</b>.<br>• (2) Thủy phân tơ capron cắt đứt liên kết –CO–NH– mạch chính: <b>cắt mạch</b>.<br>• (3) Lưu hóa tạo cầu –S–S– nối các mạch: <b>tăng mạch</b>.<br>• (4) Thủy phân tinh bột cắt liên kết glycoside thành glucose: <b>cắt mạch</b>. → Chọn <b>B</b>.",
    "id": 35
  },
  {
    "topicId": 4,
    "topicNum": 16,
    "src": "C4",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Tơ được phân loại thành tơ thiên nhiên, tơ tổng hợp và tơ bán tổng hợp. Loại tơ nào sau đây thuộc loại tơ thiên nhiên?",
    "options": [
      "Tơ cellulose acetate.",
      "Tơ tằm.",
      "Tơ visco.",
      "Tơ nylon-6,6."
    ],
    "answer": 1,
    "brief": "<b>Tơ tằm</b> (cùng sợi bông, len lông cừu) là tơ thiên nhiên.",
    "solution": "Tơ tằm có sẵn trong tự nhiên (do con tằm nhả ra, bản chất protein). Visco và cellulose acetate là tơ bán tổng hợp; nylon-6,6 là tơ tổng hợp.",
    "id": 36
  },
  {
    "topicId": 4,
    "topicNum": 17,
    "src": "C5",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho các polymer: polyethylene (PE), polypropylene (PP), nylon-6,6 và poly(vinyl chloride) (PVC). Có bao nhiêu polymer được điều chế bằng phản ứng trùng ngưng?",
    "options": [
      "3.",
      "4.",
      "1.",
      "2."
    ],
    "answer": 2,
    "brief": "Chỉ có <b>1</b> chất là <b>nylon-6,6</b> (trùng ngưng); PE, PP, PVC đều là trùng hợp.",
    "solution": "PE, PP, PVC tổng hợp bằng phản ứng trùng hợp các monomer có liên kết đôi C=C. Chỉ có <b>nylon-6,6</b> tổng hợp bằng phản ứng trùng ngưng hexamethylenediamine và adipic acid → Chọn <b>C (1)</b>.",
    "id": 37
  },
  {
    "topicId": 4,
    "topicNum": 18,
    "src": "C6",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Để giảm thiểu ô nhiễm môi trường do rác thải nhựa gây ra, biện pháp nào sau đây không phù hợp?",
    "options": [
      "Phân loại rác thải nhựa tại nguồn để thuận lợi cho việc tái chế.",
      "Đốt toàn bộ rác thải nhựa PVC ở bãi rác lộ thiên để thu hồi nhiệt.",
      "Ưu tiên sử dụng bao bì từ vật liệu polymer phân hủy sinh học.",
      "Hạn chế sử dụng đồ nhựa dùng một lần trong sinh hoạt hằng ngày."
    ],
    "answer": 1,
    "brief": "Đốt nhựa PVC ngoài trời giải phóng khí độc HCl, dioxin gây ô nhiễm nghiêm trọng → biện pháp <b>B</b> không phù hợp.",
    "solution": "Nhựa PVC (–CH<sub>2</sub>–CHCl–)<sub>n</sub> chứa chlorine, khi đốt lộ thiên sinh ra khí HCl ăn mòn, CO, hợp chất clo hữu cơ rất độc (dioxin/furan). Vì vậy không được đốt rác thải PVC ngoài trời.",
    "id": 38
  },
  {
    "topicId": 4,
    "topicNum": 19,
    "src": "C11",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Vật liệu composite ngày càng được sử dụng rộng rãi để chế tạo thân vỏ tàu thuyền, cánh quạt tuabin gió và chi tiết máy bay nhờ độ bền cao và khối lượng nhẹ. Hai thành phần chính cấu tạo nên vật liệu composite là",
    "options": [
      "chất kết dính và dung môi hữu cơ.",
      "polymer thiên nhiên và chất độn vô cơ.",
      "vật liệu nền và vật liệu cốt.",
      "chất dẻo nhiệt rắn và chất hóa dẻo."
    ],
    "answer": 2,
    "brief": "Composite gồm 2 thành phần chính: <b>vật liệu nền</b> và <b>vật liệu cốt</b>.",
    "solution": "Vật liệu composite luôn gồm 2 thành phần cơ bản: vật liệu nền (giúp liên kết các pha cốt, bảo vệ cốt) và vật liệu cốt (sợi thủy tinh, sợi carbon, hạt… giúp tăng độ bền cơ học).",
    "id": 39
  },
  {
    "topicId": 4,
    "topicNum": 20,
    "src": "C12",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "svg": "cd4_c20",
    "q": "Cho công thức cấu tạo của hai monomer (X) và (Y) như hình.<div class='svg-box' data-svg='cd4_c20'></div>Polymer được tổng hợp trực tiếp từ monomer (X) và (Y) lần lượt có ứng dụng phổ biến để sản xuất vật liệu nào?",
    "options": [
      "Thủy tinh hữu cơ và tơ visco.",
      "Chất dẻo PS và tơ nitron.",
      "Thủy tinh hữu cơ (plexiglas) và tơ capron.",
      "Nhựa PVC và tơ nylon-6,6."
    ],
    "answer": 2,
    "brief": "(X) Methyl methacrylate → PMMA (<b>thủy tinh hữu cơ plexiglas</b>); (Y) Caprolactam → trùng hợp mở vòng tạo <b>tơ capron</b>.",
    "solution": "(X) Methyl methacrylate trùng hợp tạo poly(methyl methacrylate) (thủy tinh hữu cơ plexiglas). (Y) Caprolactam (vòng 7 cạnh chứa –NH–CO–) trùng hợp mở vòng tạo polycaproamide dùng sản xuất <b>tơ capron</b> (nylon-6).",
    "id": 40
  },
  {
    "topicId": 4,
    "topicNum": 21,
    "src": "C13",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Dựa vào nguồn gốc và quy trình chế tạo, cặp tơ nào sau đây đều thuộc loại tơ bán tổng hợp (tơ nhân tạo)?",
    "options": [
      "Tơ tằm và tơ visco.",
      "Tơ nylon-6,6 và tơ cellulose acetate.",
      "Tơ visco và tơ cellulose acetate.",
      "Tơ nitron và tơ capron."
    ],
    "answer": 2,
    "brief": "Hai loại tơ bán tổng hợp (xuất phát từ cellulose) trong SGK là <b>tơ visco và tơ cellulose acetate</b>.",
    "solution": "Tơ bán tổng hợp đi từ polymer tự nhiên (cellulose) qua chế biến hóa học: điển hình là <b>tơ visco</b> và <b>tơ cellulose acetate</b>.",
    "id": 41
  },
  {
    "topicId": 4,
    "topicNum": 22,
    "src": "C14",
    "type": "mcq",
    "isCalc": false,
    "isHard": true,
    "q": "Cho các polymer: poly(ethylene terephthalate) (PET), poly(methyl methacrylate) (PMMA), polyacrylonitrile, tơ nylon-6,6, poly(phenol-formaldehyde) (PPF), polystyrene. Số polymer trong dãy được điều chế bằng phương pháp trùng ngưng là",
    "options": [
      "2.",
      "5.",
      "4.",
      "3."
    ],
    "answer": 3,
    "brief": "Có <b>3</b> polymer trùng ngưng: <b>PET</b>, <b>tơ nylon-6,6</b>, <b>PPF</b>. (PMMA, PAN, PS là trùng hợp).",
    "solution": "<ol><li><b>Trùng ngưng (3):</b><br>• PET: terephthalic acid + ethylene glycol (tách H<sub>2</sub>O).<br>• Tơ nylon-6,6: hexamethylenediamine + adipic acid (tách H<sub>2</sub>O).<br>• Nhựa PPF: phenol + formaldehyde dư (tách H<sub>2</sub>O).</li><li><b>Trùng hợp (3):</b> PMMA, polyacrylonitrile (tơ olon), polystyrene. → Chọn <b>D (3)</b>.</li></ol>",
    "id": 42
  },
  {
    "topicId": 4,
    "topicNum": 23,
    "src": "C16",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Polymer nào sau đây có cấu trúc mạch phân nhánh?",
    "options": [
      "Poly(vinyl chloride).",
      "Amylopectin.",
      "Cellulose.",
      "Cao su lưu hóa."
    ],
    "answer": 1,
    "brief": "<b>Amylopectin</b> có cấu trúc mạch phân nhánh (do có thêm liên kết α-1,6-glycoside).",
    "solution": "PVC và cellulose có mạch không phân nhánh; cao su lưu hóa có mạng không gian; <b>amylopectin</b> có cấu trúc mạch phân nhánh.",
    "id": 43
  },
  {
    "topicId": 4,
    "topicNum": 24,
    "src": "C17",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "svg": "cd4_c24",
    "q": "Cấu tạo một mắt xích của cao su thiên nhiên được biểu diễn như hình dưới đây.<div class='svg-box' data-svg='cd4_c24'></div>Nhận định nào sau đây đúng về cao su thiên nhiên?",
    "options": [
      "Không tan trong xăng và benzene nhưng tan tốt trong nước.",
      "Mạch phân tử có các mắt xích isoprene ở cấu hình trans là chủ yếu.",
      "Có khả năng tham gia phản ứng cộng HCl, Br<sub>2</sub> vào liên kết đôi C=C.",
      "Monomer tạo nên cao su thiên nhiên là buta-1,3-diene."
    ],
    "answer": 2,
    "brief": "Trong mỗi mắt xích cao su thiên nhiên vẫn còn 1 liên kết đôi <b>C=C</b> nên tham gia phản ứng cộng HCl, Br<sub>2</sub>, H<sub>2</sub>.",
    "solution": "Cao su thiên nhiên: không tan trong nước, tan được trong xăng/benzene (A sai); các mắt xích ở cấu hình <b>cis-1,4</b> (B sai); monomer là isoprene (D sai); còn liên kết đôi C=C nên cộng được HCl, Br<sub>2</sub> (<b>C đúng</b>).",
    "id": 44
  },
  {
    "topicId": 4,
    "topicNum": 25,
    "src": "C18",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Để sản xuất một lô áo ấm mùa đông từ tơ nitron (polyacrylonitrile), một nhà máy dệt cần dùng một lượng vinyl cyanide (CH<sub>2</sub>=CH–CN). Giả thiết hiệu suất toàn bộ quá trình từ monomer đến tơ đạt 80%. Để sản xuất được 106 kg tơ nitron, khối lượng vinyl cyanide cần dùng là (C = 12, H = 1, N = 14)",
    "options": [
      "84,8 kg.",
      "165,6 kg.",
      "132,5 kg.",
      "106,0 kg."
    ],
    "answer": 2,
    "brief": "Phản ứng trùng hợp bảo toàn khối lượng lí thuyết → m<sub>monomer</sub> = 106 / 80% = <b>132,5 kg</b>.",
    "solution": "<ol><li>Phương trình trùng hợp: n CH<sub>2</sub>=CH–CN &rarr; (–CH<sub>2</sub>–CH(CN)–)<sub>n</sub>.</li><li>Khối lượng 1 mol mắt xích bằng đúng khối lượng 1 mol monomer (M = 53 g/mol).<br>Do đó m<sub>tơ (LT)</sub> = m<sub>monomer</sub>.</li><li>Với hiệu suất H = 80%, khối lượng vinyl cyanide cần dùng thực tế:<br>m = 106 / 0,80 = <b>132,5 kg</b> → Chọn <b>C</b>.</li></ol>",
    "id": 45
  },
  {
    "topicId": 4,
    "topicNum": 26,
    "src": "D11",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Polymer nào sau đây có cấu trúc mạch phân nhánh?",
    "options": [
      "Polyethylene (PE).",
      "Amylopectin.",
      "Poly(vinyl chloride) (PVC).",
      "Cao su lưu hóa."
    ],
    "answer": 1,
    "brief": "<b>Amylopectin</b> có cấu trúc mạch phân nhánh.",
    "solution": "PE và PVC là mạch không nhánh; cao su lưu hóa có cấu trúc mạng không gian; <b>amylopectin</b> có cấu trúc mạch phân nhánh.",
    "id": 46
  },
  {
    "topicId": 4,
    "topicNum": 27,
    "src": "D12",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Quá trình nào sau đây thuộc loại phản ứng giữ nguyên mạch polymer?",
    "options": [
      "Thủy phân tinh bột trong môi trường acid đun nóng tạo glucose.",
      "Lưu hóa cao su thiên nhiên bằng lưu huỳnh tạo cầu nối disulfide.",
      "Thủy phân poly(vinyl acetate) trong dung dịch NaOH đun nóng tạo poly(vinyl alcohol).",
      "Thủy phân tơ nylon-6,6 trong dung dịch HCl đặc đun nóng."
    ],
    "answer": 2,
    "brief": "Thủy phân nhóm ester bên sườn của PVAc tạo PVA không làm thay đổi chiều dài mạch carbon chính → <b>phản ứng giữ nguyên mạch</b>.",
    "solution": "(–CH<sub>2</sub>–CH(OCOCH<sub>3</sub>)–)<sub>n</sub> + nNaOH &rarr; (–CH<sub>2</sub>–CH(OH)–)<sub>n</sub> + nCH<sub>3</sub>COONa. Số mắt xích <i>n</i> giữ nguyên (A, D là cắt mạch; B là tăng mạch) → Chọn <b>C</b>.",
    "id": 47
  },
  {
    "topicId": 4,
    "topicNum": 28,
    "src": "D13",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Vật liệu composite thường được cấu tạo từ hai thành phần chính là",
    "options": [
      "vật liệu nền và vật liệu cốt.",
      "chất dẻo và cao su thiên nhiên.",
      "tơ tổng hợp và keo dán.",
      "kim loại và dung môi hữu cơ."
    ],
    "answer": 0,
    "brief": "Hai thành phần chính của vật liệu composite là <b>vật liệu nền và vật liệu cốt</b>.",
    "solution": "Composite gồm pha nền (vật liệu nền) liên tục bao bọc và gắn kết pha cốt (vật liệu cốt dạng sợi/hạt) phân bố gián đoạn bên trong.",
    "id": 48
  },
  {
    "topicId": 4,
    "topicNum": 29,
    "src": "D14",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Loại tơ nào thuộc loại tơ bán tổng hợp (tơ nhân tạo)?",
    "options": [
      "Tơ tằm.",
      "Tơ visco.",
      "Tơ nylon-6,6.",
      "Tơ nitron."
    ],
    "answer": 1,
    "brief": "<b>Tơ visco</b> chế biến từ cellulose tự nhiên → tơ bán tổng hợp.",
    "solution": "Tơ tằm (tự nhiên), tơ nylon-6,6 và tơ nitron (tổng hợp), còn <b>tơ visco</b> là tơ bán tổng hợp.",
    "id": 49
  },
  {
    "topicId": 4,
    "topicNum": 30,
    "src": "E1",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Polymer có công thức cấu tạo (–CH<sub>2</sub>–CHCl–)<sub>n</sub> được gọi tên theo danh pháp quốc tế là",
    "options": [
      "polyethylene.",
      "polypropylene.",
      "poly(vinyl chloride).",
      "polystyrene."
    ],
    "answer": 2,
    "brief": "(–CH<sub>2</sub>–CHCl–)<sub>n</sub> trùng hợp từ vinyl chloride → <b>poly(vinyl chloride)</b> (PVC).",
    "solution": "Monomer CH<sub>2</sub>=CHCl tên là vinyl chloride, polymer tương ứng thêm tiền tố <i>poly</i> và ngoặc đơn vì tên monomer gồm 2 từ: <b>poly(vinyl chloride)</b>.",
    "id": 50
  },
  {
    "topicId": 4,
    "topicNum": 31,
    "src": "E2",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trong các polymer sau, polymer nào có thành phần phân tử chỉ chứa hai nguyên tố carbon và hydrogen?",
    "options": [
      "Poly(methyl methacrylate).",
      "Polybuta-1,3-diene.",
      "Tơ capron.",
      "Poly(phenol-formaldehyde)."
    ],
    "answer": 1,
    "brief": "<b>Polybuta-1,3-diene</b> (–CH<sub>2</sub>–CH=CH–CH<sub>2</sub>–)<sub>n</sub> chỉ gồm C và H.",
    "solution": "PMMA và PPF chứa C, H, O; tơ capron chứa C, H, O, N; chỉ có <b>polybuta-1,3-diene</b> là hydrocarbon polymer (chỉ chứa C và H).",
    "id": 51
  },
  {
    "topicId": 4,
    "topicNum": 32,
    "src": "E3",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Ở các loài động vật nhai lại như trâu, bò, dê, cừu, enzyme cellulase xúc tác quá trình chuyển hóa cellulose trong cỏ thành glucose để cung cấp năng lượng. Quá trình chuyển hóa trên thuộc loại phản ứng nào của polymer?",
    "options": [
      "Phản ứng tăng mạch polymer.",
      "Phản ứng giữ nguyên mạch polymer.",
      "Phản ứng cắt mạch polymer.",
      "Phản ứng trùng ngưng polymer."
    ],
    "answer": 2,
    "brief": "Thủy phân hoàn toàn cellulose thành phân tử nhỏ glucose → <b>phản ứng cắt mạch polymer</b>.",
    "solution": "(C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> + nH<sub>2</sub>O &rarr; nC<sub>6</sub>H<sub>12</sub>O<sub>6</sub>. Liên kết β-1,4-glycoside trong mạch bị cắt đứt hoàn toàn tạo monomer glucose → <b>phản ứng cắt mạch polymer</b>.",
    "id": 52
  },
  {
    "topicId": 4,
    "topicNum": 33,
    "src": "E4",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Polymer nào được tổng hợp bằng phản ứng trùng ngưng từ các monomer tương ứng?",
    "options": [
      "Poly(ethylene terephthalate) (PET).",
      "Poly(vinyl chloride) (PVC).",
      "Polystyrene (PS).",
      "Polyacrylonitrile (tơ nitron)."
    ],
    "answer": 0,
    "brief": "<b>PET</b> được điều chế bằng phản ứng trùng ngưng terephthalic acid và ethylene glycol.",
    "solution": "PVC, PS, polyacrylonitrile đều tổng hợp bằng phản ứng trùng hợp; chỉ có <b>PET</b> tổng hợp bằng phản ứng trùng ngưng (tách nước).",
    "id": 53
  },
  {
    "topicId": 4,
    "topicNum": 34,
    "src": "E5",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Polymer X là chất dẻo trong suốt, cho ánh sáng truyền qua trên 90%, chịu va đập tốt nên được dùng sản xuất thủy tinh hữu cơ (plexiglas) làm kính chắn gió máy bay, kính xây dựng và bể cá. Tên polymer X là",
    "options": [
      "polyethylene.",
      "poly(methyl methacrylate).",
      "poly(phenol-formaldehyde).",
      "polypropylene."
    ],
    "answer": 1,
    "brief": "Thủy tinh hữu cơ (plexiglas) là <b>poly(methyl methacrylate)</b> (PMMA).",
    "solution": "Poly(methyl methacrylate) (PMMA) có tính truyền sáng tốt (&gt; 90%), nhẹ, khó vỡ → dùng chế tạo thủy tinh hữu cơ (plexiglas).",
    "id": 54
  },
  {
    "topicId": 4,
    "topicNum": 35,
    "src": "E6",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Để hạn chế tình trạng “ô nhiễm trắng” do rác thải nhựa gây ra đối với môi trường và sức khỏe con người, biện pháp nào không nên áp dụng?",
    "options": [
      "Phân loại rác thải nhựa tại nguồn để thuận lợi thu gom, tái chế.",
      "Hạn chế sử dụng túi nylon, hộp xốp dùng một lần và thay bằng túi vải, hộp bã mía.",
      "Đốt trực tiếp toàn bộ rác thải nhựa ngoài trời tại khu dân cư để tiêu hủy nhanh.",
      "Nghiên cứu và ưu tiên sử dụng vật liệu polymer có khả năng phân hủy sinh học."
    ],
    "answer": 2,
    "brief": "Đốt nhựa ngoài trời tại khu dân cư sinh ra nhiều khí độc (CO, HCl, dioxin…) → không nên áp dụng.",
    "solution": "Đốt trực tiếp rác thải nhựa ngoài trời không xử lí khí thải phát sinh khói bụi mịn, khí độc hại và các chất gây ung thư (như dioxin nếu có PVC) → chọn <b>C</b>.",
    "id": 55
  },
  {
    "topicId": 4,
    "topicNum": 36,
    "src": "E7",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trong các loại tơ sợi dưới đây, cặp tơ nào đều thuộc loại tơ tự nhiên?",
    "options": [
      "Sợi bông và tơ tằm.",
      "Tơ visco và sợi len.",
      "Tơ tằm và tơ cellulose acetate.",
      "Sợi bông và tơ nitron."
    ],
    "answer": 0,
    "brief": "<b>Sợi bông</b> (cellulose) và <b>tơ tằm</b> (protein) đều là tơ tự nhiên.",
    "solution": "Tơ tự nhiên gồm sợi bông, đay, gai, len lông cừu, tơ tằm. Visco và cellulose acetate là tơ bán tổng hợp; nitron là tơ tổng hợp.",
    "id": 56
  },
  {
    "topicId": 4,
    "topicNum": 37,
    "src": "E8",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cao su thiên nhiên lấy từ mủ cây cao su có tính đàn hồi tốt, không dẫn điện và không thấm nước. Trong mạch phân tử cao su thiên nhiên, các mắt xích cấu tạo nên polymer là",
    "options": [
      "buta-1,3-diene ở dạng trans.",
      "isoprene ở dạng cis.",
      "chloroprene ở dạng cis.",
      "styrene ở dạng trans."
    ],
    "answer": 1,
    "brief": "Cao su thiên nhiên gồm các mắt xích <b>isoprene ở dạng cis</b> (cis-1,4-polyisoprene).",
    "solution": "Mủ cao su thiên nhiên chứa polyisoprene có cấu hình không gian <b>cis-1,4</b> là chủ yếu (còn nhựa gutta-percha có dạng trans-1,4).",
    "id": 57
  },
  {
    "topicId": 4,
    "topicNum": 38,
    "src": "E9",
    "type": "mcq",
    "isCalc": false,
    "isHard": true,
    "q": "Cho dãy vật liệu polymer: polyethylene (PE), polypropylene (PP), poly(phenol-formaldehyde) (PPF), cao su buna, tơ capron, polystyrene (PS). Số polymer được sử dụng chủ yếu để chế tạo chất dẻo là",
    "options": [
      "2.",
      "3.",
      "4.",
      "5."
    ],
    "answer": 2,
    "brief": "Có <b>4</b> chất dẻo: <b>PE, PP, PPF, PS</b>. (Cao su buna là cao su; tơ capron là tơ).",
    "solution": "Phân loại vật liệu theo công dụng chính:<br>• <b>Chất dẻo (4):</b> polyethylene (PE), polypropylene (PP), poly(phenol-formaldehyde) (PPF), polystyrene (PS).<br>• Cao su: cao su buna.<br>• Tơ: tơ capron. → Chọn <b>C (4)</b>.",
    "id": 58
  },
  {
    "topicId": 4,
    "topicNum": 39,
    "src": "E10",
    "type": "mcq",
    "isCalc": true,
    "isHard": true,
    "q": "Cao su buna-N (cao su nitrile) được tổng hợp bằng đồng trùng hợp buta-1,3-diene (CH<sub>2</sub>=CH–CH=CH<sub>2</sub>) và acrylonitrile (CH<sub>2</sub>=CH–CN). Phân tích một mẫu cao su buna-N thấy hàm lượng nitrogen chiếm 8,70% về khối lượng. Tỉ lệ số mắt xích buta-1,3-diene và acrylonitrile trong mẫu là",
    "options": [
      "1 : 1.",
      "2 : 1.",
      "3 : 1.",
      "1 : 2."
    ],
    "answer": 1,
    "brief": "Đặt tỉ lệ mắt xích m : n → 14n / (54m + 53n) = 0,0870 → m/n &approx; <b>2 : 1</b>.",
    "solution": "<ol><li>Công thức đoạn mạch đồng trùng hợp: (C<sub>4</sub>H<sub>6</sub>)<sub>m</sub>(C<sub>3</sub>H<sub>3</sub>N)<sub>n</sub> với M(C<sub>4</sub>H<sub>6</sub>) = 54, M(C<sub>3</sub>H<sub>3</sub>N) = 53.</li><li>Chỉ có mắt xích acrylonitrile chứa 1 nguyên tử N (M = 14). Theo đề bài:<br>%m<sub>N</sub> = 14n / (54m + 53n) = 0,0870.</li><li>Giải phương trình:<br>14n = 0,0870 &times; (54m + 53n) = 4,698m + 4,611n<br>&rArr; 9,389n = 4,698m &rArr; m / n = 9,389 / 4,698 &approx; <b>2,00</b>.</li><li>Vậy tỉ lệ số mắt xích buta-1,3-diene : acrylonitrile = <b>2 : 1</b> → Chọn <b>B</b>.</li></ol>",
    "id": 59
  },
  {
    "topicId": 4,
    "topicNum": 40,
    "src": "F2",
    "type": "mcq",
    "isCalc": false,
    "isHard": true,
    "q": "Cho dãy vật liệu polymer: polyethylene; tơ tằm; poly(methyl methacrylate); cellulose; poly(vinyl chloride); polyisoprene. Số polymer tổng hợp trong dãy được sử dụng chủ yếu làm chất dẻo là",
    "options": [
      "2.",
      "4.",
      "3.",
      "5."
    ],
    "answer": 2,
    "brief": "Có <b>3</b> polymer tổng hợp dùng làm chất dẻo: <b>polyethylene, poly(methyl methacrylate), poly(vinyl chloride)</b>.",
    "solution": "• Polymer tổng hợp làm chất dẻo (3): <b>PE, PMMA, PVC</b>.<br>• Tơ tằm, cellulose là polymer tự nhiên; polyisoprene là cao su (nếu tự nhiên là thiên nhiên, nếu tổng hợp là cao su). → Chọn <b>C (3)</b>.",
    "id": 60
  },
  {
    "topicId": 4,
    "topicNum": 41,
    "src": "F6",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho các monomer: (1) vinyl chloride (CH<sub>2</sub>=CHCl); (2) ε-aminocaproic acid (H<sub>2</sub>N–[CH<sub>2</sub>]<sub>5</sub>–COOH); (3) styrene (C<sub>6</sub>H<sub>5</sub>–CH=CH<sub>2</sub>); (4) ethylene glycol (HO–CH<sub>2</sub>–CH<sub>2</sub>–OH). Cặp chất nào đều có khả năng tham gia trùng hợp tạo polymer?",
    "options": [
      "(1) và (3).",
      "(2) và (4).",
      "(1) và (2).",
      "(3) và (4)."
    ],
    "answer": 0,
    "brief": "Phản ứng trùng hợp cần phân tử có liên kết bội (C=C) hoặc vòng kém bền → <b>(1) và (3)</b>. ((2), (4) tham gia trùng ngưng).",
    "solution": "(1) vinyl chloride và (3) styrene đều có nối đôi C=C ở nhóm vinyl nên tham gia phản ứng trùng hợp. (2) và (4) không có nối đôi hở, chỉ có nhóm chức –NH<sub>2</sub>, –COOH, –OH để trùng ngưng.",
    "id": 61
  },
  {
    "topicId": 4,
    "topicNum": 42,
    "src": "F7",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cao su buna-N được điều chế bằng đồng trùng hợp buta-1,3-diene với monomer nào?",
    "options": [
      "Chloroprene (CH<sub>2</sub>=CCl–CH=CH<sub>2</sub>).",
      "Styrene (C<sub>6</sub>H<sub>5</sub>–CH=CH<sub>2</sub>).",
      "Acrylonitrile (CH<sub>2</sub>=CH–CN).",
      "Isoprene (CH<sub>2</sub>=C(CH<sub>3</sub>)–CH=CH<sub>2</sub>)."
    ],
    "answer": 2,
    "brief": "Cao su buna-N đồng trùng hợp buta-1,3-diene và <b>acrylonitrile</b> (CH<sub>2</sub>=CH–CN).",
    "solution": "Chữ “N” trong buna-N biểu thị nitrile (<b>acrylonitrile</b> CH<sub>2</sub>=CH–CN); còn buna-S là với styrene.",
    "id": 62
  },
  {
    "topicId": 4,
    "topicNum": 43,
    "src": "F8",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Polymer nào có thành phần cấu tạo mỗi mắt xích chứa đồng thời bốn nguyên tố carbon, hydrogen, oxygen và nitrogen?",
    "options": [
      "Poly(vinyl chloride).",
      "Poly(methyl methacrylate).",
      "Polystyrene.",
      "Tơ nylon-6,6."
    ],
    "answer": 3,
    "brief": "<b>Tơ nylon-6,6</b> có công thức mắt xích [–NH(CH<sub>2</sub>)<sub>6</sub>NHCO(CH<sub>2</sub>)<sub>4</sub>CO–] chứa đủ 4 nguyên tố C, H, O, N.",
    "solution": "PVC (C, H, Cl); PMMA (C, H, O); PS (C, H); <b>tơ nylon-6,6</b> chứa nhóm –NH–CO– nên có đủ C, H, O và N.",
    "id": 63
  },
  {
    "topicId": 4,
    "topicNum": 44,
    "src": "F10",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Dựa vào nguồn gốc và quá trình chế tạo, loại tơ nào được xếp vào nhóm tơ bán tổng hợp (tơ nhân tạo)?",
    "options": [
      "Tơ nitron (olon).",
      "Tơ cellulose acetate.",
      "Tơ tằm.",
      "Tơ nylon-6,6."
    ],
    "answer": 1,
    "brief": "<b>Tơ cellulose acetate</b> (và tơ visco) được chế biến từ cellulose thiên nhiên → tơ bán tổng hợp.",
    "solution": "Tơ nitron và nylon-6,6 là tơ tổng hợp; tơ tằm là tơ tự nhiên; <b>tơ cellulose acetate</b> là tơ bán tổng hợp.",
    "id": 64
  },
  {
    "topicId": 4,
    "topicNum": 45,
    "src": "F12",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trong cấu tạo vật liệu composite, thành phần đóng vai trò liên kết các pha cốt lại với nhau nhằm tạo tính thống nhất, bảo vệ vật liệu cốt và giữ độ dẻo dai cho khối vật liệu được gọi là",
    "options": [
      "vật liệu nền.",
      "vật liệu cốt sợi.",
      "chất đóng rắn.",
      "chất hóa dẻo."
    ],
    "answer": 0,
    "brief": "<b>Vật liệu nền</b> đóng vai trò pha liên kết, bảo vệ cốt và truyền ứng suất.",
    "solution": "Vật liệu nền là pha liên tục bao quanh các pha cốt, giúp liên kết các phần tử cốt, chống lại tác nhân môi trường và đảm bảo độ dẻo dai cho composite.",
    "id": 65
  },
  {
    "topicId": 4,
    "topicNum": 46,
    "src": "F14",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trên nhãn hướng dẫn bảo quản áo dệt từ lụa tơ tằm và áo khoác gió làm từ nylon-6,6 đều lưu ý: “Không giặt bằng xà phòng có độ kiềm cao và không giặt trong nước quá nóng”. Nguyên nhân hóa học trực tiếp là",
    "options": [
      "cả hai loại tơ đều là polymer nhiệt dẻo có nhiệt độ nóng chảy thấp dưới 60 &deg;C.",
      "liên kết glycoside trong phân tử hai loại tơ dễ đứt gãy trong môi trường kiềm nóng.",
      "môi trường kiềm làm tăng mạch tạo mạng không gian khiến sợi vải co rút.",
      "các liên kết –CO–NH– trong mạch phân tử hai loại tơ dễ bị thủy phân cắt mạch trong môi trường kiềm và nhiệt độ cao."
    ],
    "answer": 3,
    "brief": "Cả tơ tằm (polypeptide) và nylon-6,6 (polyamide) đều có liên kết <b>–CO–NH–</b> dễ bị thủy phân trong kiềm và nhiệt độ cao.",
    "solution": "Trong môi trường kiềm cao và nước nóng, phản ứng thủy phân nhóm –CO–NH– xảy ra nhanh, cắt đứt mạch polymer làm giảm độ bền cơ học và hỏng sợi vải → Chọn <b>D</b>.",
    "id": 66
  },
  {
    "topicId": 4,
    "topicNum": 47,
    "src": "F15",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trên đáy hộp xốp đựng thức ăn nhanh hoặc cốc nhựa dùng một lần thường in biểu tượng tam giác tái chế số 6 ở giữa và chữ PS phía dưới. Monomer dùng tổng hợp trực tiếp nhựa PS là",
    "options": [
      "CH<sub>2</sub>=C(CH<sub>3</sub>)COOCH<sub>3</sub>.",
      "C<sub>6</sub>H<sub>5</sub>–CH=CH<sub>2</sub>.",
      "CH<sub>2</sub>=CH–CH<sub>3</sub>.",
      "CH<sub>2</sub>=CH–Cl."
    ],
    "answer": 1,
    "brief": "Nhựa PS (polystyrene) được trùng hợp trực tiếp từ styrene: <b>C<sub>6</sub>H<sub>5</sub>–CH=CH<sub>2</sub></b>.",
    "solution": "Kí hiệu tái chế số 6 là Polystyrene (PS), điều chế bằng cách trùng hợp monomer styrene C<sub>6</sub>H<sub>5</sub>–CH=CH<sub>2</sub>.",
    "id": 67
  },
  {
    "topicId": 4,
    "topicNum": 48,
    "src": "F16",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Đun nóng poly(vinyl acetate) với dung dịch NaOH dư thu được poly(vinyl alcohol) và sodium acetate. Phản ứng này thuộc loại nào?",
    "options": [
      "Phản ứng giữ nguyên mạch polymer.",
      "Phản ứng tăng mạch polymer.",
      "Phản ứng cắt mạch polymer.",
      "Phản ứng giải trùng hợp (depolymer hóa)."
    ],
    "answer": 0,
    "brief": "Thủy phân nhóm ester nhánh của PVAc không phá vỡ mạch C–C chính → <b>phản ứng giữ nguyên mạch polymer</b>.",
    "solution": "(–CH<sub>2</sub>–CH(OCOCH<sub>3</sub>)–)<sub>n</sub> + nNaOH &rarr; (–CH<sub>2</sub>–CH(OH)–)<sub>n</sub> + nCH<sub>3</sub>COONa. Số mắt xích mạch chính không đổi → Chọn <b>A</b>.",
    "id": 68
  },
  {
    "topicId": 4,
    "topicNum": 49,
    "src": "F18",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trong phản ứng trùng hợp tạo chất dẻo polypropylene (PP) từ propylene (CH<sub>2</sub>=CH–CH<sub>3</sub>), mỗi mắt xích tạo nên mạch polypropylene có công thức",
    "options": [
      "CH<sub>2</sub>=CH–CH<sub>3</sub>.",
      "–CH(CH<sub>3</sub>)–CH(CH<sub>3</sub>)–.",
      "–CH<sub>2</sub>–CH(CH<sub>3</sub>)–.",
      "–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–."
    ],
    "answer": 2,
    "brief": "Liên kết đôi C=C mở ra để nối mạch ở 2 carbon mang nối đôi; nhóm –CH<sub>3</sub> nằm làm nhánh → <b>–CH<sub>2</sub>–CH(CH<sub>3</sub>)–</b>.",
    "solution": "n CH<sub>2</sub>=CH(CH<sub>3</sub>) &rarr; (–CH<sub>2</sub>–CH(CH<sub>3</sub>)–)<sub>n</sub>. Chú ý mắt xích PP không phải mạch 3C thẳng –CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>– mà có nhóm methyl rẽ nhánh.",
    "id": 69
  },
  {
    "topicId": 4,
    "topicNum": 50,
    "src": "AII.1",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "q": "Polystyrene (PS) là chất dẻo nhiệt dẻo phổ biến, có cấu tạo (–CH<sub>2</sub>–CH(C<sub>6</sub>H<sub>5</sub>)–)<sub>n</sub>, ứng dụng sản xuất hộp xốp đựng thức ăn, cốc dùng một lần, vật liệu cách nhiệt...",
    "statements": [
      {
        "text": "Monomer dùng để tổng hợp polystyrene là styrene (C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>).",
        "answer": true,
        "explain": "<b>Đúng.</b> Trùng hợp styrene thu được polystyrene (–CH<sub>2</sub>–CH(C<sub>6</sub>H<sub>5</sub>)–)<sub>n</sub>."
      },
      {
        "text": "Polystyrene được điều chế bằng phản ứng trùng ngưng từ styrene.",
        "answer": false,
        "explain": "<b>Sai.</b> Styrene tham gia phản ứng <b>trùng hợp</b> (mở liên kết đôi C=C), không tách phân tử nhỏ nên không phải trùng ngưng."
      },
      {
        "text": "Không nên dùng hộp xốp làm từ PS để đựng thức ăn quá nóng (trên 70 &deg;C) hoặc đồ ăn nhiều dầu mỡ vì có thể giải phóng monomer styrene độc hại vào thực phẩm.",
        "answer": true,
        "explain": "<b>Đúng.</b> Nhiệt độ cao và dầu mỡ hòa tan/thôi nhiễm styrene dư và làm biến dạng nhựa PS, gây hại cho sức khỏe."
      },
      {
        "text": "Trong công nghiệp, PS được sản xuất từ ethylbenzene theo sơ đồ: C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>CH<sub>3</sub> &rarr; (t&deg;, xt, H<sub>1</sub> = 80%) C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub> &rarr; (t&deg;, xt, p, H<sub>2</sub> = 75%) PS. Từ 1,06 tấn ethylbenzene, khối lượng PS thu được là 0,624 tấn.",
        "answer": true,
        "explain": "<b>Đúng.</b> n(C<sub>6</sub>H<sub>5</sub>C<sub>2</sub>H<sub>5</sub>) = 1,06/106 = 0,01 Mmol &rArr; m(PS) = 0,01 &times; 104 &times; 80% &times; 75% = <b>0,624 tấn</b>."
      }
    ],
    "solution": "<b>Hướng dẫn chi tiết ý d) (tính toán qua 2 giai đoạn):</b><br>• M(C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>CH<sub>3</sub>) = 106; M(C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>) = M(mắt xích PS) = 104.<br>• Sơ đồ hợp thức theo mol mắt xích (tỉ lệ 1 : 1): 106 tấn ethylbenzene &rarr; 104 tấn PS (nếu H = 100%).<br>• Hiệu suất toàn quá trình: H = H<sub>1</sub> &times; H<sub>2</sub> = 0,80 &times; 0,75 = 0,60 (60%).<br>• m<sub>PS</sub> = (1,06 / 106) &times; 104 &times; 0,80 &times; 0,75 = <b>0,624 tấn</b>.",
    "id": 70
  },
  {
    "topicId": 4,
    "topicNum": 51,
    "src": "BII.1",
    "type": "tf",
    "isCalc": false,
    "isHard": false,
    "q": "Tơ nylon-6,6 dai, bền, mềm mại, óng mượt, ít thấm nước, giặt mau khô, dùng dệt vải, dây dù, lưới. Tơ nylon-6,6 được tổng hợp theo sơ đồ: nH<sub>2</sub>N(CH<sub>2</sub>)<sub>6</sub>NH<sub>2</sub> + nHOOC(CH<sub>2</sub>)<sub>4</sub>COOH &rarr; [–NH(CH<sub>2</sub>)<sub>6</sub>NHCO(CH<sub>2</sub>)<sub>4</sub>CO–]<sub>n</sub> + 2nH<sub>2</sub>O (bỏ qua nhóm cuối mạch).",
    "statements": [
      {
        "text": "Tơ nylon-6,6 được điều chế từ hexamethylenediamine và adipic acid.",
        "answer": true,
        "explain": "<b>Đúng.</b> H<sub>2</sub>N(CH<sub>2</sub>)<sub>6</sub>NH<sub>2</sub> là hexamethylenediamine (6C) và HOOC(CH<sub>2</sub>)<sub>4</sub>COOH là adipic acid (6C)."
      },
      {
        "text": "Phản ứng tổng hợp tơ nylon-6,6 thuộc loại phản ứng trùng hợp.",
        "answer": false,
        "explain": "<b>Sai.</b> Phản ứng giải phóng phân tử nhỏ H<sub>2</sub>O nên thuộc loại phản ứng <b>trùng ngưng</b>."
      },
      {
        "text": "Tơ nylon-6,6 dùng dệt vải may mặc, bện dây dù, đan lưới do có tính dai và bền.",
        "answer": true,
        "explain": "<b>Đúng.</b> Các mạch polyamide tạo liên kết hydrogen mạnh giữa các mạch nên sợi rất dai và bền cơ học."
      },
      {
        "text": "Tơ nylon-6,6 và tơ tằm đều kém bền trong môi trường kiềm nóng.",
        "answer": true,
        "explain": "<b>Đúng.</b> Cả hai đều chứa nhóm –CO–NH– dễ bị thủy phân cắt mạch trong dung dịch kiềm nóng hoặc acid mạnh."
      }
    ],
    "solution": "<b>Lưu ý:</b> Cả 2 monomer tạo nylon-6,6 đều có 6 nguyên tử C; khi phản ứng tạo liên kết –NH–CO– đồng thời giải phóng 2n H<sub>2</sub>O nên là phản ứng <b>trùng ngưng</b> (không phải trùng hợp).",
    "id": 71
  },
  {
    "topicId": 4,
    "topicNum": 52,
    "src": "BII.2",
    "type": "tf",
    "isCalc": false,
    "isHard": false,
    "q": "Poly(vinyl alcohol) (PVA) có độ bền kéo tốt, khả năng tạo màng, không độc hại, có khả năng bị phân hủy sinh học, ứng dụng trong đời sống và công nghiệp, như lớp bọc thuốc viên dạng con nhộng giúp giải phóng thuốc kéo dài. PVA được điều chế bằng thủy phân poly(vinyl acetate) trong kiềm: (–CH<sub>2</sub>–CH(OCOCH<sub>3</sub>)–)<sub>n</sub> + nNaOH &rarr; (–CH<sub>2</sub>–CH(OH)–)<sub>n</sub> + nCH<sub>3</sub>COONa.",
    "statements": [
      {
        "text": "Phản ứng trên là phản ứng thủy phân các nhóm chức ester.",
        "answer": true,
        "explain": "<b>Đúng.</b> Các nhóm –OCOCH<sub>3</sub> bị thủy phân trong dung dịch NaOH tạo –OH và muối CH<sub>3</sub>COONa."
      },
      {
        "text": "Phản ứng trên là phản ứng cắt mạch polymer.",
        "answer": false,
        "explain": "<b>Sai.</b> Mạch carbon chính –CH<sub>2</sub>–CH– không bị đứt (hệ số <i>n</i> không đổi) nên đây là phản ứng <b>giữ nguyên mạch polymer</b>."
      },
      {
        "text": "Do có nhiều nhóm hydroxy nên PVA có khả năng tan trong nước.",
        "answer": true,
        "explain": "<b>Đúng.</b> Các nhóm –OH tạo liên kết hydrogen tốt với phân tử H<sub>2</sub>O giúp PVA tan được trong nước."
      },
      {
        "text": "PVA là polymer tổng hợp thân thiện với môi trường.",
        "answer": true,
        "explain": "<b>Đúng.</b> Như dữ kiện đã nêu, PVA tổng hợp từ poly(vinyl acetate), không độc hại và có khả năng phân hủy sinh học."
      }
    ],
    "solution": "Do vinyl alcohol (CH<sub>2</sub>=CH–OH) không bền nên PVA không điều chế bằng cách trùng hợp trực tiếp vinyl alcohol mà phải thủy phân poly(vinyl acetate) (phản ứng giữ nguyên mạch).",
    "id": 72
  },
  {
    "topicId": 4,
    "topicNum": 53,
    "src": "CII.2",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "svg": "cd4_c53",
    "q": "Cao su tổng hợp, cao su lưu hóa và vật liệu composite giữ vai trò chủ yếu trong giao thông vận tải và hàng hải. Hình minh họa hai monomer (1), (2) để tổng hợp cao su buna-S và cấu trúc (3) của cao su thiên nhiên sau khi lưu hóa.<div class='svg-box' data-svg='cd4_c53'></div>",
    "statements": [
      {
        "text": "So với cao su thiên nhiên chưa lưu hóa, cao su lưu hóa ở hình (3) có cấu trúc mạng không gian nhờ các cầu nối disulfide (–S–S–) nên đàn hồi, chịu nhiệt, chịu mài mòn tốt hơn và vẫn còn khả năng làm mất màu nước bromine.",
        "answer": true,
        "explain": "<b>Đúng.</b> Cầu nối –S–S– tạo mạng không gian làm tăng độ đàn hồi/bền nhiệt, đồng thời phần lớn nối đôi C=C vẫn còn nên vẫn làm mất màu nước Br<sub>2</sub>."
      },
      {
        "text": "Cao su buna-S được điều chế bằng đồng trùng hợp giữa monomer (1) và (2) có mặt xúc tác Na.",
        "answer": true,
        "explain": "<b>Đúng.</b> Đồng trùng hợp buta-1,3-diene (1) và styrene (2) có mặt xúc tác Na thu được cao su buna-S."
      },
      {
        "text": "Trong vật liệu composite chế tạo vỏ tàu thuyền, nhựa polyester đóng vai trò pha nền còn sợi thủy tinh là pha cốt giúp tăng độ bền cơ học.",
        "answer": true,
        "explain": "<b>Đúng.</b> Composite vỏ tàu thuyền dùng nhựa polyester không no làm pha nền và sợi thủy tinh gia cường làm pha cốt."
      },
      {
        "text": "Một xưởng đóng tàu sản xuất 50 vỏ thuyền composite, mỗi vỏ nặng 120 kg chứa 60% nhựa nền polyester và 40% sợi thủy tinh theo khối lượng. Hiệu suất gia công từ nhựa nền 96%, khối lượng nhựa nền tối thiểu cần chuẩn bị là 3456 kg.",
        "answer": false,
        "explain": "<b>Sai.</b> Khối lượng nhựa cần trong 50 vỏ = 50 &times; 120 &times; 60% = 3600 kg. Với H = 96%, phải lấy <b>3600 / 0,96 = 3750 kg</b> (3456 kg là nhân nhầm với 0,96)."
      }
    ],
    "solution": "<b>Giải thích chi tiết các ý cần chú ý:</b><br>• <b>Ý b):</b> Đồng trùng hợp CH<sub>2</sub>=CH–CH=CH<sub>2</sub> (1) và C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub> (2) có mặt xúc tác Na (theo phương pháp truyền thống ghi trong SGK Hóa học 12) tạo cao su buna-S → <b>Đúng</b>.<br>• <b>Ý d):</b><br>1. Tổng khối lượng 50 vỏ thuyền = 50 &times; 120 = 6000 kg.<br>2. Khối lượng nhựa nền có trong thành phẩm = 6000 &times; 60% = <b>3600 kg</b>.<br>3. Hiệu suất gia công 96% → lượng nhựa nền tối thiểu phải chuẩn bị: m = 3600 / 0,96 = <b>3750 kg</b> (&ne; 3456 kg) → <b>Sai</b>.",
    "id": 73
  },
  {
    "topicId": 4,
    "topicNum": 54,
    "src": "CII.4",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "q": "Kevlar là sợi aramid tổng hợp có độ bền kéo gấp khoảng 5 lần thép tính trên cùng đơn vị khối lượng, chịu nhiệt tốt, được dùng sản xuất áo giáp, dây cáp hàng hải và lốp xe chuyên dụng. Kevlar được tổng hợp từ p-phenylenediamine và terephthaloyl chloride theo sơ đồ:<br><div class='chem-eq'>p-H<sub>2</sub>N–C<sub>6</sub>H<sub>4</sub>–NH<sub>2</sub> + ClCO–C<sub>6</sub>H<sub>4</sub>–COCl &xrightarrow{trùng ngưng} [–NH–C<sub>6</sub>H<sub>4</sub>–NH–CO–C<sub>6</sub>H<sub>4</sub>–CO–]<sub>n</sub></div><div style='text-align:center;font-size:13px;color:var(--muted);'>(tách HCl; hai nhóm thế trên vòng benzene ở vị trí para)</div>",
    "statements": [
      {
        "text": "Để sản xuất 1,19 tấn sợi Kevlar với hiệu suất toàn bộ quá trình 80%, cần dùng tối thiểu 675 kg p-phenylenediamine (H = 1, C = 12, N = 14, O = 16).",
        "answer": true,
        "explain": "<b>Đúng.</b> M<sub>mx</sub>(C<sub>14</sub>H<sub>10</sub>N<sub>2</sub>O<sub>2</sub>) = 238 &rArr; n<sub>Kevlar</sub> = 1190/238 = 5 kmol &rArr; m(p-PDA) = 5 &times; 108 / 0,80 = <b>675 kg</b>."
      },
      {
        "text": "Công thức phân tử của một mắt xích Kevlar là C<sub>14</sub>H<sub>10</sub>N<sub>2</sub>O<sub>2</sub>.",
        "answer": true,
        "explain": "<b>Đúng.</b> Đếm nguyên tử trong –NH–C<sub>6</sub>H<sub>4</sub>–NH–CO–C<sub>6</sub>H<sub>4</sub>–CO–: 14 C, 10 H, 2 N, 2 O."
      },
      {
        "text": "Do có chứa liên kết amide nên sợi Kevlar hoàn toàn trơ, không bị thủy phân khi đun nóng trong dung dịch acid mạnh hoặc kiềm đặc.",
        "answer": false,
        "explain": "<b>Sai.</b> Liên kết amide (–CO–NH–) có thể bị <b>thủy phân cắt mạch</b> trong dung dịch acid mạnh hoặc kiềm đặc đun nóng."
      },
      {
        "text": "Kevlar thuộc loại polymer tổng hợp có chứa nhóm chức amide (–CO–NH–) và được điều chế bằng phản ứng trùng ngưng.",
        "answer": true,
        "explain": "<b>Đúng.</b> Phản ứng giữa diamine và diacyl chloride tách ra phân tử nhỏ HCl là phản ứng trùng ngưng tạo polyamide."
      }
    ],
    "solution": "<b>Tính toán chi tiết ý a):</b><br>1. Công thức 1 mắt xích Kevlar: C<sub>14</sub>H<sub>10</sub>N<sub>2</sub>O<sub>2</sub> → M<sub>mx</sub> = 14&times;12 + 10&times;1 + 2&times;14 + 2&times;16 = <b>238 g/mol</b>.<br>2. Đổi 1,19 tấn = 1190 kg → số kmol mắt xích Kevlar = 1190 / 238 = <b>5 kmol</b>.<br>3. Monomer p-phenylenediamine: C<sub>6</sub>H<sub>8</sub>N<sub>2</sub> → M = 6&times;12 + 8 + 28 = <b>108 g/mol</b>.<br>4. Với H = 80%: n(p-PDA cần dùng) = 5 / 0,80 = 6,25 kmol → m = 6,25 &times; 108 = <b>675 kg</b>.",
    "id": 74
  },
  {
    "topicId": 4,
    "topicNum": 55,
    "src": "DII.1",
    "type": "tf",
    "isCalc": true,
    "isHard": false,
    "q": "Poly(ethylene terephthalate) (PET, kí hiệu tái chế nhựa số 1) là polymer dùng sản xuất chai đựng nước khoáng, nước ngọt và kéo sợi dệt vải (tơ lapsan). Trong công nghiệp, PET được tổng hợp từ terephthalic acid (HOOC–C<sub>6</sub>H<sub>4</sub>–COOH) và ethylene glycol (HO–CH<sub>2</sub>–CH<sub>2</sub>–OH).",
    "statements": [
      {
        "text": "Phản ứng tổng hợp PET từ terephthalic acid và ethylene glycol thuộc loại phản ứng trùng ngưng.",
        "answer": true,
        "explain": "<b>Đúng.</b> Hai monomer hai chức phản ứng tạo polyester và giải phóng phân tử H<sub>2</sub>O → phản ứng trùng ngưng."
      },
      {
        "text": "Do chứa nhóm chức ester (–COO–) trong mạch chính, PET bị thủy phân khi đun nóng trong dung dịch kiềm mạnh.",
        "answer": true,
        "explain": "<b>Đúng.</b> Nhóm ester –COO– phản ứng với NaOH/KOH nóng bị thủy phân cắt mạch polymer."
      },
      {
        "text": "Chai nhựa PET thuộc loại nhựa nhiệt rắn, không thể nấu chảy để tái chế và an toàn khi tái sử dụng nhiều lần để đựng nước đang sôi.",
        "answer": false,
        "explain": "<b>Sai.</b> PET là <b>nhựa nhiệt dẻo</b> (tái chế được, kí hiệu số 1) và không chịu được nước sôi (biến dạng/thôi nhiễm nếu dùng nhiều lần với nước quá nóng)."
      },
      {
        "text": "Trùng ngưng 1,66 tấn terephthalic acid với lượng dư ethylene glycol, hiệu suất 85%, thu được 1,632 tấn PET nguyên chất.",
        "answer": true,
        "explain": "<b>Đúng.</b> n<sub>acid</sub> = 1,66/166 = 0,01 Mmol &rArr; m<sub>PET</sub> = 0,01 &times; 192 &times; 85% = <b>1,632 tấn</b>."
      }
    ],
    "solution": "<b>Tính toán chi tiết ý d):</b><br>• M(terephthalic acid C<sub>8</sub>H<sub>6</sub>O<sub>4</sub>) = 166; M(mắt xích PET –OC–C<sub>6</sub>H<sub>4</sub>–CO–O–CH<sub>2</sub>CH<sub>2</sub>–O– = C<sub>10</sub>H<sub>8</sub>O<sub>4</sub>) = <b>192</b>.<br>• n<sub>acid</sub> = 1,66 / 166 = 0,01 Mmol &rArr; n<sub>PET</sub> = 0,01 &times; 0,85 = 0,0085 Mmol.<br>• m<sub>PET</sub> = 0,0085 &times; 192 = <b>1,632 tấn</b>.",
    "id": 75
  },
  {
    "topicId": 4,
    "topicNum": 56,
    "src": "EII.1",
    "type": "tf",
    "isCalc": true,
    "isHard": false,
    "q": "PET là polymer dùng sản xuất chai đựng nước uống, hộp đựng thực phẩm và sợi dệt vải polyester. Trong công nghiệp, PET được điều chế bằng trùng ngưng terephthalic acid (HOOC–C<sub>6</sub>H<sub>4</sub>–COOH) và ethylene glycol (HO–CH<sub>2</sub>–CH<sub>2</sub>–OH).",
    "statements": [
      {
        "text": "Một mắt xích PET có công thức phân tử C<sub>10</sub>H<sub>8</sub>O<sub>4</sub> và chứa hai nhóm chức ester.",
        "answer": true,
        "explain": "<b>Đúng.</b> Mắt xích –OOC–C<sub>6</sub>H<sub>4</sub>–COO–CH<sub>2</sub>–CH<sub>2</sub>– có công thức C<sub>10</sub>H<sub>8</sub>O<sub>4</sub> và 2 nhóm –COO–."
      },
      {
        "text": "PET thuộc polymer nhiệt rắn nên khi đun nóng sẽ bị phân hủy hoàn toàn và không thể tái chế.",
        "answer": false,
        "explain": "<b>Sai.</b> PET là chất dẻo <b>nhiệt dẻo</b> mạch không nhánh, dễ nấu chảy tái chế."
      },
      {
        "text": "Phản ứng tổng hợp PET từ hai monomer trên là trùng ngưng; đồng thời rác thải PET có thể bị thủy phân cắt mạch khi đun nóng trong dung dịch kiềm mạnh.",
        "answer": true,
        "explain": "<b>Đúng.</b> Tạo PET là trùng ngưng tách H<sub>2</sub>O; thủy phân trong kiềm cắt đứt các nhóm ester mạch chính."
      },
      {
        "text": "Để sản xuất 3,84 tấn PET nguyên chất với hiệu suất toàn bộ 80%, khối lượng terephthalic acid tối thiểu cần sử dụng là 4,15 tấn.",
        "answer": true,
        "explain": "<b>Đúng.</b> n<sub>PET</sub> = 3,84 / 192 = 0,02 Mmol &rArr; m<sub>acid</sub> = (0,02 &times; 166) / 0,80 = <b>4,15 tấn</b>."
      }
    ],
    "solution": "<b>Tính toán chi tiết ý d):</b><br>• M(C<sub>10</sub>H<sub>8</sub>O<sub>4</sub>) = 192; M(C<sub>8</sub>H<sub>6</sub>O<sub>4</sub>) = 166.<br>• n<sub>mắt xích PET</sub> = 3,84 / 192 = <b>0,02 Mmol</b>.<br>• Do H = 80%, n<sub>acid cần dùng</sub> = 0,02 / 0,80 = 0,025 Mmol.<br>• m<sub>acid</sub> = 0,025 &times; 166 = <b>4,15 tấn</b>.",
    "id": 76
  },
  {
    "topicId": 4,
    "topicNum": 57,
    "src": "EII.2",
    "type": "tf",
    "isCalc": false,
    "isHard": false,
    "q": "Nhờ sự đa dạng về cấu tạo và tính chất cơ lí, các vật liệu polymer như composite, cao su, keo dán và nhựa sinh học ngày càng giữ vai trò thiết yếu trong công nghiệp và đời sống.",
    "statements": [
      {
        "text": "Trong sản xuất thân tàu thuyền bằng composite cốt sợi thủy tinh, sợi thủy tinh là vật liệu cốt giúp đảm bảo độ bền cơ học và độ uốn kéo.",
        "answer": true,
        "explain": "<b>Đúng.</b> Sợi thủy tinh chịu lực kéo, va đập tốt nên làm vật liệu cốt."
      },
      {
        "text": "Cao su thiên nhiên lấy từ mủ cây cao su có bản chất polyisoprene với các liên kết đôi trong mạch ở dạng cis.",
        "answer": true,
        "explain": "<b>Đúng.</b> Cao su thiên nhiên là cis-1,4-polyisoprene."
      },
      {
        "text": "Quá trình đóng rắn keo epoxy hai thành phần và lưu hóa cao su bằng sulfur đều là phản ứng tăng mạch polymer tạo cấu trúc mạng lưới không gian bền chắc.",
        "answer": true,
        "explain": "<b>Đúng.</b> Đóng rắn nhựa epoxy (với chất đóng rắn amine) và lưu hóa cao su đều liên kết chéo các mạch thành mạng không gian (tăng mạch)."
      },
      {
        "text": "Màng bọc thực phẩm từ nhựa sinh học poly(lactic acid) (PLA) hay hộp bã mía cũng khó phân hủy sinh học tương tự túi nylon làm từ PE vì đều là hợp chất cao phân tử.",
        "answer": false,
        "explain": "<b>Sai.</b> PLA có liên kết ester dễ bị vi sinh vật/nước phân hủy sinh học; bã mía bản chất cellulose tự nhiên phân hủy nhanh; khác với PE rất bền khó phân hủy."
      }
    ],
    "solution": "PLA (polyester mạch có nhóm –COO–) và bã mía (cellulose) dễ bị thủy phân/vi sinh vật phân giải trong môi trường tự nhiên, góp phần giảm ô nhiễm trắng so với PE.",
    "id": 77
  },
  {
    "topicId": 4,
    "topicNum": 58,
    "src": "FII.3",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "svg": "cd4_c58",
    "q": "Tơ capron (nylon-6) có tính dai, bền, độ bóng cao, ít thấm nước và chống mài mòn tốt, được dùng dệt vải, dây cáp, lưới đánh cá, chỉ khâu. Trong công nghiệp, tơ capron có thể được điều chế từ cyclohexanone qua caprolactam theo sơ đồ.<div class='svg-box' data-svg='cd4_c58'></div>Ngoài ra, polymer này cũng có thể tổng hợp trực tiếp khi đun nóng ε-aminocaproic acid (H<sub>2</sub>N–[CH<sub>2</sub>]<sub>5</sub>–COOH).",
    "statements": [
      {
        "text": "Nếu hiệu suất toàn bộ quá trình từ cyclohexanone đến capron đạt 75%, từ 1,96 tấn cyclohexanone sẽ sản xuất được 1,695 tấn tơ capron (làm tròn đến hàng phần nghìn).",
        "answer": true,
        "explain": "<b>Đúng.</b> n(C<sub>6</sub>H<sub>10</sub>O) = 1,96/98 = 0,02 Mmol &rArr; m(capron) = 0,02 &times; 113 &times; 75% = <b>1,695 tấn</b>."
      },
      {
        "text": "Công thức cấu tạo một mắt xích tơ capron là –NH–[CH<sub>2</sub>]<sub>5</sub>–CO–.",
        "answer": true,
        "explain": "<b>Đúng.</b> Từ caprolactam mở vòng hoặc ε-aminocaproic acid đều tạo mắt xích –NH–[CH<sub>2</sub>]<sub>5</sub>–CO–."
      },
      {
        "text": "Phản ứng (3) chuyển caprolactam thành capron là trùng hợp mở vòng, còn đun nóng ε-aminocaproic acid tạo capron là trùng ngưng.",
        "answer": true,
        "explain": "<b>Đúng.</b> Caprolactam chỉ mở vòng không tách chất nhỏ → trùng hợp mở vòng; còn ε-aminocaproic acid tách H<sub>2</sub>O → trùng ngưng."
      },
      {
        "text": "Tơ capron có bản chất hóa học thuộc loại polypeptide tương tự tơ tằm.",
        "answer": false,
        "explain": "<b>Sai.</b> Tơ capron là <b>polyamide tổng hợp</b> tạo từ ω-amino acid (nhóm –NH<sub>2</sub> ở C6, không phải α-amino acid); còn tơ tằm mới là polypeptide tự nhiên."
      }
    ],
    "solution": "<b>Tính toán chi tiết ý a):</b><br>• M(cyclohexanone C<sub>6</sub>H<sub>10</sub>O) = 6&times;12 + 10 + 16 = <b>98</b>.<br>• M(1 mắt xích capron C<sub>6</sub>H<sub>11</sub>NO) = 6&times;12 + 11 + 14 + 16 = <b>113</b>.<br>• Tỉ lệ mol bảo toàn mạch C<sub>6</sub>: 1 mol C<sub>6</sub>H<sub>10</sub>O &rarr; 1 mol mắt xích capron.<br>• m<sub>capron</sub> = (1,96 / 98) &times; 113 &times; 75% = 0,02 &times; 113 &times; 0,75 = <b>1,695 tấn</b>.<br>• <b>Lưu ý ý d):</b> Polypeptide chỉ cấu tạo từ các <i>α-amino acid</i> (tơ tằm), còn tơ capron đi từ <i>ε-amino acid</i> nên là polyamide (không gọi là polypeptide).",
    "id": 78
  },
  {
    "topicId": 4,
    "topicNum": 59,
    "src": "FII.4",
    "type": "tf",
    "isCalc": false,
    "isHard": false,
    "q": "Trùng hợp acrylonitrile thu polymer X theo phương trình: nCH<sub>2</sub>=CH–CN &rarr; (–CH<sub>2</sub>–CH(CN)–)<sub>n</sub> (t&deg;, xt, p). Trong điều kiện thích hợp, trùng hợp vinyl chloride thu polymer Y.",
    "statements": [
      {
        "text": "Số liên kết π trong một mắt xích polymer X nhiều hơn trong một phân tử acrylonitrile.",
        "answer": false,
        "explain": "<b>Sai.</b> Acrylonitrile CH<sub>2</sub>=CH–C&equiv;N có 3 liên kết π (1 ở C=C, 2 ở C&equiv;N). Khi trùng hợp mất 1 π ở C=C nên mỗi mắt xích chỉ còn <b>2 liên kết π</b> (ít hơn)."
      },
      {
        "text": "Tên gọi của polymer X là polyacrylonitrile.",
        "answer": true,
        "explain": "<b>Đúng.</b> Polymer từ acrylonitrile là polyacrylonitrile (PAN), dùng kéo tơ nitron (olon)."
      },
      {
        "text": "Tương tự acrylonitrile, vinyl chloride tham gia trùng hợp vì trong cấu tạo cùng có nhóm CH<sub>2</sub>=CH–.",
        "answer": true,
        "explain": "<b>Đúng.</b> Cả hai monomer đều chứa liên kết đôi C=C ở gốc vinyl nên tham gia phản ứng trùng hợp."
      },
      {
        "text": "Polymer X ứng dụng làm tơ tổng hợp, còn polymer Y ứng dụng làm chất dẻo.",
        "answer": true,
        "explain": "<b>Đúng.</b> X (PAN) làm tơ nitron/olon (tơ tổng hợp); Y (PVC) làm chất dẻo (ống nhựa, vỏ dây điện…)."
      }
    ],
    "solution": "Trong phân tử CH<sub>2</sub>=CH–C&equiv;N có 1 liên kết π ở C=C và 2 liên kết π ở –C&equiv;N (tổng 3 π). Khi trùng hợp, liên kết π ở C=C bị phá vỡ tạo liên kết đơn σ nối mạch, nên mỗi mắt xích –CH<sub>2</sub>–CH(C&equiv;N)– chỉ còn 2 liên kết π.",
    "id": 79
  },
  {
    "topicId": 4,
    "topicNum": 60,
    "src": "AIII.1",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Một đoạn mạch poly(vinyl chloride) (PVC) có phân tử khối trung bình 150 000 amu. Hệ số polymer hóa (số mắt xích trung bình) của đoạn mạch PVC này là bao nhiêu?",
    "answer": "2400",
    "accept": [
      "2400"
    ],
    "unit": "",
    "solution": "<ol><li>Mắt xích PVC: –CH<sub>2</sub>–CHCl– (C<sub>2</sub>H<sub>3</sub>Cl) có M<sub>mx</sub> = 24 + 3 + 35,5 = <b>62,5 amu</b>.</li><li>Hệ số polymer hóa: n = 150 000 / 62,5 = <b>2400</b>.</li></ol>",
    "id": 80
  },
  {
    "topicId": 4,
    "topicNum": 61,
    "src": "AIII.2",
    "type": "short",
    "isCalc": false,
    "isHard": false,
    "q": "Cho dãy polymer: tinh bột, tơ visco, polyethylene (PE), tơ nylon-6,6, cao su thiên nhiên, poly(vinyl chloride) (PVC), tơ cellulose acetate, poly(methyl methacrylate) (PMMA). Có bao nhiêu polymer tổng hợp trong dãy trên?",
    "answer": "4",
    "accept": [
      "4"
    ],
    "unit": "",
    "solution": "Phân loại 8 polymer theo nguồn gốc:<br>• Polymer thiên nhiên (2): tinh bột, cao su thiên nhiên.<br>• Polymer bán tổng hợp (2): tơ visco, tơ cellulose acetate.<br>• <b>Polymer tổng hợp (4): polyethylene (PE), tơ nylon-6,6, poly(vinyl chloride) (PVC), poly(methyl methacrylate) (PMMA).</b><br>&rArr; Đáp số: <b>4</b>.",
    "id": 81
  },
  {
    "topicId": 4,
    "topicNum": 62,
    "src": "AIII.3",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Cao su buna-S được điều chế bằng đồng trùng hợp buta-1,3-diene (CH<sub>2</sub>=CH–CH=CH<sub>2</sub>) và styrene (C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>). Biết 3,70 gam mẫu cao su buna-S phản ứng vừa đủ với 4,80 gam Br<sub>2</sub> trong dung môi CCl<sub>4</sub>. Tính tỉ lệ số mắt xích buta-1,3-diene so với số mắt xích styrene trong mẫu.",
    "answer": "1,5",
    "accept": [
      "1,5",
      "1.5"
    ],
    "unit": "",
    "solution": "<ol><li>Gọi số mol mắt xích buta-1,3-diene (C<sub>4</sub>H<sub>6</sub>, M = 54) là <i>x</i> và styrene (C<sub>8</sub>H<sub>8</sub>, M = 104) là <i>y</i> trong 3,70 gam mẫu.</li><li>Chỉ có mắt xích buta-1,3-diene còn liên kết đôi C=C mạch hở tác dụng với Br<sub>2</sub> theo tỉ lệ 1 : 1:<br><i>x</i> = n(Br<sub>2</sub>) = 4,80 / 160 = <b>0,03 mol</b>.</li><li>Khối lượng mắt xích C<sub>4</sub>H<sub>6</sub> = 0,03 &times; 54 = 1,62 gam<br>&rArr; m(styrene) = 3,70 − 1,62 = 2,08 gam &rArr; <i>y</i> = 2,08 / 104 = <b>0,02 mol</b>.</li><li>Tỉ lệ số mắt xích buta-1,3-diene / styrene = <i>x / y</i> = 0,03 / 0,02 = <b>1,5</b> (hay 3 : 2).</li></ol>",
    "id": 82
  },
  {
    "topicId": 4,
    "topicNum": 63,
    "src": "BIII.1",
    "type": "short",
    "isCalc": false,
    "isHard": false,
    "q": "Cho các chất: CH<sub>2</sub>=CH<sub>2</sub>, CH<sub>3</sub>COOH, CH<sub>3</sub>COOCH=CH<sub>2</sub>, CH<sub>2</sub>=CH–CN, CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>. Có bao nhiêu chất có khả năng trùng hợp tạo polymer?",
    "answer": "3",
    "accept": [
      "3"
    ],
    "unit": "",
    "solution": "Chất tham gia trùng hợp phải có liên kết đôi C=C:<br>1. <b>CH<sub>2</sub>=CH<sub>2</sub></b> (ethylene &rarr; PE)<br>2. <b>CH<sub>3</sub>COOCH=CH<sub>2</sub></b> (vinyl acetate &rarr; PVAc)<br>3. <b>CH<sub>2</sub>=CH–CN</b> (acrylonitrile &rarr; PAN)<br>(CH<sub>3</sub>COOH và CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> không có liên kết đôi C=C). &rArr; Đáp số: <b>3</b>.",
    "id": 83
  },
  {
    "topicId": 4,
    "topicNum": 64,
    "src": "BIII.2",
    "type": "short",
    "isCalc": false,
    "isHard": false,
    "q": "Cho các polymer: poly(hexamethylene adipamide), polyacrylonitrile, poly(ethylene terephthalate), poly(methyl methacrylate), poly(vinyl chloride), polyethylene. Có bao nhiêu polymer có thành phần hóa học chứa nguyên tố nitrogen?",
    "answer": "2",
    "accept": [
      "2"
    ],
    "unit": "",
    "solution": "Các polymer chứa nguyên tố N:<br>• <b>poly(hexamethylene adipamide)</b> (nylon-6,6): có nhóm –NH–CO– (chứa N).<br>• <b>polyacrylonitrile</b> (tơ nitron): có nhóm –CN (chứa N).<br>Các polymer còn lại (PET, PMMA chỉ có C, H, O; PVC có C, H, Cl; PE có C, H). &rArr; Đáp số: <b>2</b>.",
    "id": 84
  },
  {
    "topicId": 4,
    "topicNum": 65,
    "src": "CIII.2",
    "type": "short",
    "isCalc": false,
    "isHard": false,
    "q": "Cho các polymer: (1) poly(methyl methacrylate); (2) poly(vinyl chloride); (3) polyacrylonitrile; (4) polystyrene; (5) cao su buna; (6) polypropylene. Có bao nhiêu polymer trong dãy được sử dụng phổ biến làm chất dẻo?",
    "answer": "4",
    "accept": [
      "4"
    ],
    "unit": "",
    "solution": "4 chất dẻo trong dãy gồm: <b>(1) PMMA, (2) PVC, (4) PS, (6) PP</b>.<br>Còn (3) polyacrylonitrile làm tơ (nitron/olon); (5) cao su buna làm cao su. &rArr; Đáp số: <b>4</b>.",
    "id": 85
  },
  {
    "topicId": 4,
    "topicNum": 66,
    "src": "CIII.3",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Từ ethylene (C<sub>2</sub>H<sub>4</sub>), người ta sản xuất nhựa PVC qua các giai đoạn với hiệu suất toàn bộ 60%. Để sản xuất được 150 kg PVC, cần dùng bao nhiêu kg khí ethylene? (Làm tròn đến hàng đơn vị.)",
    "answer": "112",
    "accept": [
      "112"
    ],
    "unit": "kg",
    "solution": "<ol><li>Bảo toàn C: 1 mol C<sub>2</sub>H<sub>4</sub> (M = 28) &rarr; 1 mol mắt xích PVC –CH<sub>2</sub>CHCl– (M = 62,5).</li><li>n<sub>PVC</sub> = 150 / 62,5 = <b>2,4 kmol</b>.</li><li>Với hiệu suất H = 60%, khối lượng ethylene cần dùng:<br>m(C<sub>2</sub>H<sub>4</sub>) = (2,4 &times; 28) / 0,60 = <b>112 kg</b>.</li></ol>",
    "id": 86
  },
  {
    "topicId": 4,
    "topicNum": 67,
    "src": "CIII.5",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Khi lưu hóa cao su thiên nhiên (polyisoprene), giả sử mỗi cầu nối disulfide (–S–S–) hình thành bằng cách thay thế 2 nguyên tử hydrogen ở hai mạch polymer liền kề. Cao su lưu hóa có hàm lượng sulfur 2,0% về khối lượng (H = 1; C = 12; S = 32). Trung bình cứ bao nhiêu mắt xích isoprene thì có một cầu nối –S–S–? (Làm tròn đến hàng đơn vị.)",
    "answer": "46",
    "accept": [
      "46"
    ],
    "unit": "mắt xích",
    "solution": "<ol><li>Gọi <i>k</i> là số mắt xích C<sub>5</sub>H<sub>8</sub> (M = 68) ứng với 1 cầu nối –S–S– (M = 64).</li><li>Khi tạo 1 cầu nối –S–S– thay thế 2 H thì khối lượng đoạn gồm <i>k</i> mắt xích là:<br>M<sub>đoạn</sub> = 68k − 2 + 64 = <b>68k + 62</b>.</li><li>Theo đề: %m<sub>S</sub> = 64 / (68k + 62) = 2,0% = 0,02.<br>&rArr; 68k + 62 = 64 / 0,02 = 3200 &rArr; 68k = 3138 &rArr; k = 46,15 &approx; <b>46</b>.</li></ol>",
    "id": 87
  },
  {
    "topicId": 4,
    "topicNum": 68,
    "src": "CIII.6",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Thủy tinh hữu cơ (plexiglas) là poly(methyl methacrylate) (PMMA), có công thức một mắt xích –CH<sub>2</sub>–C(CH<sub>3</sub>)(COOCH<sub>3</sub>)–. Một mẫu PMMA có phân tử khối trung bình 185 000 amu (H = 1; C = 12; O = 16). Hệ số trùng hợp trung bình là bao nhiêu?",
    "answer": "1850",
    "accept": [
      "1850"
    ],
    "unit": "",
    "solution": "<ol><li>Mắt xích PMMA: C<sub>5</sub>H<sub>8</sub>O<sub>2</sub> &rArr; M<sub>mx</sub> = 5&times;12 + 8 + 32 = <b>100 amu</b>.</li><li>Hệ số trùng hợp trung bình: n = 185 000 / 100 = <b>1850</b>.</li></ol>",
    "id": 88
  },
  {
    "topicId": 4,
    "topicNum": 69,
    "src": "DIII.1",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Một đoạn mạch PVC có phân tử khối trung bình 125 000 amu. Hệ số trùng hợp (số mắt xích trung bình) là bao nhiêu?",
    "answer": "2000",
    "accept": [
      "2000"
    ],
    "unit": "",
    "solution": "<ol><li>M<sub>mx</sub>(–CH<sub>2</sub>–CHCl–) = 24 + 3 + 35,5 = <b>62,5 amu</b>.</li><li>Hệ số trùng hợp: n = 125 000 / 62,5 = <b>2000</b>.</li></ol>",
    "id": 89
  },
  {
    "topicId": 4,
    "topicNum": 70,
    "src": "DIII.2",
    "type": "short",
    "isCalc": false,
    "isHard": true,
    "q": "Cho các polymer được đánh số: (1) polyethylene; (2) poly(ethylene terephthalate); (3) tơ nylon-6,6; (4) poly(vinyl chloride); (5) tơ capron; (6) poly(phenol-formaldehyde). Liệt kê theo thứ tự tăng dần dãy số thứ tự các polymer có thể được điều chế bằng phản ứng trùng ngưng (ví dụ: 123, 2356,...).",
    "answer": "2356",
    "accept": [
      "2356"
    ],
    "unit": "",
    "solution": "Kiểm tra từng chất:<br>• (1) PE: trùng hợp ethylene.<br>• <b>(2) PET: trùng ngưng</b> terephthalic acid + ethylene glycol.<br>• <b>(3) Tơ nylon-6,6: trùng ngưng</b> hexamethylenediamine + adipic acid.<br>• (4) PVC: trùng hợp vinyl chloride.<br>• <b>(5) Tơ capron: có thể trùng ngưng</b> từ ε-aminocaproic acid (HOOC–[CH<sub>2</sub>]<sub>5</sub>–NH<sub>2</sub>).<br>• <b>(6) PPF: trùng ngưng</b> phenol + formaldehyde.<br>&rArr; Dãy số tăng dần: <b>2356</b>.",
    "id": 90
  },
  {
    "topicId": 4,
    "topicNum": 71,
    "src": "DIII.3",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Cao su buna-S được điều chế bằng đồng trùng hợp buta-1,3-diene và styrene, có đoạn mạch dạng [–CH<sub>2</sub>–CH=CH–CH<sub>2</sub>–]<sub>m</sub>[–CH<sub>2</sub>–CH(C<sub>6</sub>H<sub>5</sub>)–]<sub>n</sub>. Biết 21,2 gam mẫu cao su phản ứng tối đa với 32,0 gam Br<sub>2</sub> trong CCl<sub>4</sub>. Tính tỉ số k = m/n.",
    "answer": "2",
    "accept": [
      "2",
      "2,0",
      "2.0"
    ],
    "unit": "",
    "solution": "<ol><li>Số mol Br<sub>2</sub> phản ứng với nối đôi C=C của mắt xích buta-1,3-diene:<br>n(Br<sub>2</sub>) = 32,0 / 160 = <b>0,20 mol</b> &rArr; n(C<sub>4</sub>H<sub>6</sub>) = 0,20 mol.</li><li>m(C<sub>4</sub>H<sub>6</sub>) = 0,20 &times; 54 = 10,8 gam &rArr; m(styrene C<sub>8</sub>H<sub>8</sub>) = 21,2 − 10,8 = 10,4 gam.</li><li>n(C<sub>8</sub>H<sub>8</sub>) = 10,4 / 104 = <b>0,10 mol</b>.</li><li>Tỉ số k = m / n = 0,20 / 0,10 = <b>2</b>.</li></ol>",
    "id": 91
  },
  {
    "topicId": 4,
    "topicNum": 72,
    "src": "EIII.1",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Một mẫu chất dẻo polystyrene (PS) dùng sản xuất hộp xốp bảo quản thực phẩm có phân tử khối trung bình 260 000 amu. Hệ số trùng hợp (số mắt xích trung bình) là bao nhiêu?",
    "answer": "2500",
    "accept": [
      "2500"
    ],
    "unit": "",
    "solution": "<ol><li>Mắt xích PS: –CH<sub>2</sub>–CH(C<sub>6</sub>H<sub>5</sub>)– (C<sub>8</sub>H<sub>8</sub>) có M<sub>mx</sub> = 8&times;12 + 8 = <b>104 amu</b>.</li><li>Hệ số trùng hợp: n = 260 000 / 104 = <b>2500</b>.</li></ol>",
    "id": 92
  },
  {
    "topicId": 4,
    "topicNum": 73,
    "src": "EIII.2",
    "type": "short",
    "isCalc": false,
    "isHard": false,
    "q": "Cho các vật liệu polymer: (1) poly(methyl methacrylate); (2) cao su buna; (3) poly(vinyl chloride); (4) tơ nylon-6,6; (5) polypropylene; (6) poly(phenol-formaldehyde); (7) tơ visco. Có bao nhiêu vật liệu polymer dùng để chế tạo chất dẻo?",
    "answer": "4",
    "accept": [
      "4"
    ],
    "unit": "",
    "solution": "Các polymer chế tạo chất dẻo: <b>(1) PMMA, (3) PVC, (5) PP, (6) PPF</b> → <b>4</b> vật liệu.<br>(2) là cao su; (4) và (7) là tơ.",
    "id": 93
  },
  {
    "topicId": 4,
    "topicNum": 74,
    "src": "EIII.3",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Khi lưu hóa cao su thiên nhiên (polyisoprene) bằng lưu huỳnh thu được cao su lưu hóa có chứa 2,00% sulfur về khối lượng. Giả thiết mỗi cầu nối disulfide (–S–S–) được tạo thành đã thay thế 2 nguyên tử H ở các nhóm –CH<sub>2</sub>– trong mạch cao su. Trung bình cứ bao nhiêu mắt xích isoprene thì có một cầu nối –S–S–? (Làm tròn đến hàng đơn vị.)",
    "answer": "46",
    "accept": [
      "46"
    ],
    "unit": "mắt xích",
    "solution": "<ol><li>Gọi <i>k</i> là số mắt xích C<sub>5</sub>H<sub>8</sub> (M = 68) cho 1 cầu –S–S– (thay 2H bằng 2S nên ΔM = +64 − 2 = +62).</li><li>%m<sub>S</sub> = 64 / (68k + 62) = 0,0200 &rArr; 68k + 62 = 3200 &rArr; 68k = 3138 &rArr; k &approx; <b>46</b>.</li></ol>",
    "id": 94
  },
  {
    "topicId": 4,
    "topicNum": 75,
    "src": "EIII.4",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Một nhà máy sản xuất màng bọc thực phẩm phân hủy sinh học PLA (poly(lactic acid)), công thức mắt xích –O–CH(CH<sub>3</sub>)–CO–, từ củ khoai mì (chứa 80% tinh bột về khối lượng) theo ba giai đoạn: thủy phân tinh bột thành glucose (H<sub>1</sub> = 90%), lên men glucose thành lactic acid (H<sub>2</sub> = 80%) và trùng ngưng lactic acid thành PLA (H<sub>3</sub> = 90%). Để sản xuất 1,44 tấn PLA nguyên chất cần dùng tối thiểu bao nhiêu tấn khoai mì? (Không làm tròn trung gian, làm tròn cuối cùng đến hàng phần trăm.)",
    "answer": "3,13",
    "accept": [
      "3,13",
      "3.13"
    ],
    "unit": "tấn",
    "solution": "<ol><li>Sơ đồ bảo toàn carbon (tính trên 1 mắt xích tinh bột):<br>(C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> [M = 162] &rarr; n C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> &rarr; 2n CH<sub>3</sub>CH(OH)COOH &rarr; 2 [–O–CH(CH<sub>3</sub>)–CO–]<sub>n</sub> [2 &times; 72 = 144].</li><li>n(mắt xích PLA) = 1,44 / 72 = 0,02 Mmol &rArr; n(mắt xích tinh bột lí thuyết) = 0,01 Mmol &rArr; m(tinh bột LT) = 0,01 &times; 162 = <b>1,62 tấn</b>.</li><li>Hiệu suất toàn quá trình: H = 0,90 &times; 0,80 &times; 0,90 = <b>0,648</b> (64,8%).</li><li>Khối lượng tinh bột thực tế cần dùng = 1,62 / 0,648 = <b>2,50 tấn</b>.</li><li>Khoai mì chứa 80% tinh bột &rArr; m<sub>khoai mì</sub> = 2,50 / 0,80 = <b>3,125 &approx; 3,13 tấn</b>.</li></ol>",
    "id": 95
  },
  {
    "topicId": 4,
    "topicNum": 76,
    "src": "FIII.1",
    "type": "short",
    "isCalc": false,
    "isHard": false,
    "q": "Cho dãy vật liệu polymer: polyethylene (PE); tơ tằm; poly(vinyl chloride); cao su thiên nhiên; polystyrene; cellulose; polypropylene; tơ visco. Có bao nhiêu vật liệu chứa polymer tổng hợp?",
    "answer": "4",
    "accept": [
      "4"
    ],
    "unit": "",
    "solution": "Phân loại 8 vật liệu:<br>• <b>Polymer tổng hợp (4): PE, poly(vinyl chloride), polystyrene, polypropylene</b>.<br>• Polymer thiên nhiên (3): tơ tằm, cao su thiên nhiên, cellulose.<br>• Polymer bán tổng hợp (1): tơ visco. &rArr; Đáp số: <b>4</b>.",
    "id": 96
  },
  {
    "topicId": 4,
    "topicNum": 77,
    "src": "FIII.3",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Tơ nylon-6,6 được tổng hợp bằng trùng ngưng hexamethylenediamine (H<sub>2</sub>N–[CH<sub>2</sub>]<sub>6</sub>–NH<sub>2</sub>) và adipic acid (HOOC–[CH<sub>2</sub>]<sub>4</sub>–COOH). Một nhà máy cần sản xuất lô hàng 1,13 tấn nylon-6,6 nguyên chất. Hiệu suất trùng ngưng 80% (tính theo cả hai nguyên liệu ban đầu). Tổng khối lượng hai nguyên liệu tối thiểu cần dùng là bao nhiêu tấn? (Không làm tròn trung gian; làm tròn cuối cùng đến hàng phần trăm.)",
    "answer": "1,64",
    "accept": [
      "1,64",
      "1.64"
    ],
    "unit": "tấn",
    "solution": "<ol><li>M(hexamethylenediamine) = 116; M(adipic acid) = 146.</li><li>Phản ứng trùng ngưng 1 mol mỗi chất tách ra 2 mol H<sub>2</sub>O (36 g) tạo 1 mol mắt xích nylon-6,6: M<sub>mx</sub> = 116 + 146 − 36 = <b>226 g/mol</b>.</li><li>n(nylon-6,6) = 1,13 / 226 = <b>0,005 Mmol</b>.</li><li>Với H = 80%: n(mỗi nguyên liệu) = 0,005 / 0,80 = <b>0,00625 Mmol</b>.</li><li>Tổng khối lượng 2 nguyên liệu = 0,00625 &times; (116 + 146) = 0,00625 &times; 262 = <b>1,6375 &approx; 1,64 tấn</b>.</li></ol>",
    "id": 97
  },
  {
    "topicId": 4,
    "topicNum": 78,
    "src": "FIII.4",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Một đoạn mạch chất dẻo PE có phân tử khối trung bình 35 000 amu. Hệ số trùng hợp (số mắt xích) là bao nhiêu?",
    "answer": "1250",
    "accept": [
      "1250"
    ],
    "unit": "",
    "solution": "<ol><li>M<sub>mx</sub>(–CH<sub>2</sub>–CH<sub>2</sub>–) = 28 amu.</li><li>Hệ số trùng hợp: n = 35 000 / 28 = <b>1250</b>.</li></ol>",
    "id": 98
  },
  {
    "topicId": 4,
    "topicNum": 79,
    "src": "FIII.6",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Trong công nghiệp, PVC được sản xuất từ ethylene qua ba giai đoạn: CH<sub>2</sub>=CH<sub>2</sub> &rarr; (Cl<sub>2</sub>) CH<sub>2</sub>Cl–CH<sub>2</sub>Cl &rarr; (500 &deg;C) CH<sub>2</sub>=CHCl &rarr; (xt, t&deg;, p) PVC. Hiệu suất các giai đoạn lần lượt 90%, 80% và 90%. Để sản xuất 1,62 tấn PVC thành phẩm, khối lượng khí ethylene cần dùng tối thiểu là bao nhiêu tấn? (Không làm tròn trung gian, làm tròn cuối cùng đến hàng phần trăm.)",
    "answer": "1,12",
    "accept": [
      "1,12",
      "1.12"
    ],
    "unit": "tấn",
    "solution": "<ol><li>Hiệu suất toàn quá trình: H = 0,90 &times; 0,80 &times; 0,90 = <b>0,648</b> (64,8%).</li><li>n(mắt xích PVC, M = 62,5) = 1,62 / 62,5 = <b>0,02592 Mmol</b>.</li><li>n(C<sub>2</sub>H<sub>4</sub>) = 0,02592 / 0,648 = <b>0,04 Mmol</b>.</li><li>m(C<sub>2</sub>H<sub>4</sub>) = 0,04 &times; 28 = <b>1,12 tấn</b>.</li></ol>",
    "id": 99
  },
  {
    "topicId": 4,
    "topicNum": 80,
    "src": "AIV.1",
    "type": "essay",
    "isCalc": false,
    "isHard": true,
    "q": "Cho công thức cấu tạo các monomer: ethylene (CH<sub>2</sub>=CH<sub>2</sub>) và ε-aminocaproic acid (H<sub>2</sub>N–[CH<sub>2</sub>]<sub>5</sub>–COOH).",
    "parts": [
      {
        "label": "a)",
        "text": "Viết phương trình hóa học tổng hợp PE từ ethylene và tổng hợp tơ capron từ ε-aminocaproic acid. Xác định mỗi phản ứng thuộc loại trùng hợp hay trùng ngưng."
      },
      {
        "label": "b)",
        "text": "Giải thích độ bền của PE và tơ capron trong môi trường acid và base. Từ đó nêu lưu ý khi giặt giũ, bảo quản quần áo làm từ tơ capron."
      }
    ],
    "solution": "<b>Hướng dẫn giải &amp; Đáp án chuẩn:</b><br><b>a) Phương trình hóa học &amp; phân loại:</b><br>• Tổng hợp PE (<b>phản ứng trùng hợp</b>):<br><div class='chem-eq'>n CH<sub>2</sub>=CH<sub>2</sub> &xrightarrow{t&deg;, p, xt} (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub></div>• Tổng hợp tơ capron từ ε-aminocaproic acid (<b>phản ứng trùng ngưng</b>):<br><div class='chem-eq'>n H<sub>2</sub>N–[CH<sub>2</sub>]<sub>5</sub>–COOH &xrightarrow{t&deg;} (–NH–[CH<sub>2</sub>]<sub>5</sub>–CO–)<sub>n</sub> + n H<sub>2</sub>O</div><b>b) Độ bền hóa học &amp; lưu ý bảo quản:</b><br>• <b>PE</b> chỉ chứa các liên kết đơn C–C, C–H bền vững (tương tự alkane mạch rất dài) nên <b>trơ, bền vững</b> trong môi trường acid và base.<br>• <b>Tơ capron</b> là polyamide chứa các liên kết amide (–CO–NH–) kém bền, dễ bị <b>thủy phân cắt mạch</b> trong môi trường acid hoặc base (kiềm), đặc biệt khi có nhiệt độ.<br>• <b>Lưu ý bảo quản:</b> Không giặt quần áo bằng tơ capron với xà phòng có độ kiềm cao hay chất tẩy mạnh; không ngâm lâu trong nước quá nóng (&gt; 40–50 &deg;C); ủi/là ở nhiệt độ thấp.",
    "id": 100
  },
  {
    "topicId": 4,
    "topicNum": 81,
    "src": "DIV.1",
    "type": "essay",
    "isCalc": true,
    "isHard": true,
    "q": "PVC được dùng để sản xuất ống dẫn nước, vỏ dây điện, màng bọc công nghiệp... Trong công nghiệp, PVC được điều chế từ ethylene theo sơ đồ:<br><div class='chem-eq'>C<sub>2</sub>H<sub>4</sub> &xrightarrow{H<sub>1</sub> = 80%} C<sub>2</sub>H<sub>4</sub>Cl<sub>2</sub> &xrightarrow{H<sub>2</sub> = 90%} C<sub>2</sub>H<sub>3</sub>Cl &xrightarrow{H<sub>3</sub> = 75%} PVC</div>",
    "parts": [
      {
        "label": "a)",
        "text": "Viết các phương trình hóa học thực hiện sơ đồ (ghi rõ điều kiện) và nêu 2 biện pháp thiết thực hạn chế ô nhiễm rác thải nhựa trong đời sống."
      },
      {
        "label": "b)",
        "text": "Từ 5,6 tấn ethylene ban đầu, tính khối lượng PVC nguyên chất thu được theo sơ đồ và hiệu suất đã cho."
      }
    ],
    "solution": "<b>Hướng dẫn giải &amp; Đáp án chuẩn:</b><br><b>a) Các phương trình hóa học:</b><br>1. CH<sub>2</sub>=CH<sub>2</sub> + Cl<sub>2</sub> &rarr; CH<sub>2</sub>Cl–CH<sub>2</sub>Cl<br>2. CH<sub>2</sub>Cl–CH<sub>2</sub>Cl &xrightarrow{500 &deg;C} CH<sub>2</sub>=CHCl + HCl<br>3. n CH<sub>2</sub>=CHCl &xrightarrow{t&deg;, p, xt} (–CH<sub>2</sub>–CHCl–)<sub>n</sub> (PVC)<br><b>2 biện pháp hạn chế rác thải nhựa:</b> (1) Hạn chế đồ nhựa dùng một lần, thay bằng túi vải/hộp giấy/vật liệu phân hủy sinh học; (2) Phân loại rác thải nhựa tại nguồn để tái chế (tuyệt đối không đốt rác PVC ngoài trời).<br><b>b) Tính khối lượng PVC:</b><br>• n(C<sub>2</sub>H<sub>4</sub>) = 5,6 / 28 = <b>0,20 Mmol</b>.<br>• Hiệu suất cả quá trình: H = 0,80 &times; 0,90 &times; 0,75 = <b>0,54</b> (54%).<br>• n(mắt xích PVC, M = 62,5) = 0,20 &times; 0,54 = 0,108 Mmol.<br>• m<sub>PVC</sub> = 0,108 &times; 62,5 = <b>6,75 tấn</b>.",
    "id": 101
  },
  {
    "topicId": 5,
    "topicNum": 1,
    "src": "A15",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho thế điện cực chuẩn: E&deg;(Mg<sup>2+</sup>/Mg) = −2,356 V; E&deg;(Zn<sup>2+</sup>/Zn) = −0,762 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V. Ion kim loại có tính oxi hóa mạnh nhất là",
    "options": [
      "Mg<sup>2+</sup>.",
      "Zn<sup>2+</sup>.",
      "Ag<sup>+</sup>.",
      "Cu<sup>2+</sup>."
    ],
    "answer": 2,
    "brief": "E&deg; càng lớn thì tính oxi hóa của ion kim loại càng mạnh → E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V lớn nhất → <b>Ag<sup>+</sup></b>.",
    "solution": "So sánh: −2,356 &lt; −0,762 &lt; +0,340 &lt; +0,799. Thế điện cực chuẩn càng dương thì dạng oxi hóa càng mạnh → ion có tính oxi hóa mạnh nhất là <b>Ag<sup>+</sup></b>.",
    "id": 102
  },
  {
    "topicId": 5,
    "topicNum": 2,
    "src": "A16",
    "type": "mcq",
    "isCalc": true,
    "isHard": true,
    "q": "Nhúng thanh Zn vào 200 mL dung dịch CuSO<sub>4</sub> 0,5 M. Sau một thời gian, lấy thanh kẽm ra, rửa nhẹ, làm khô và cân lại thấy khối lượng giảm 0,08 gam (giả sử toàn bộ Cu sinh ra đều bám hết vào thanh kẽm). Nồng độ mol của ZnSO<sub>4</sub> trong dung dịch sau phản ứng là",
    "options": [
      "0,10 M.",
      "0,25 M.",
      "0,50 M.",
      "0,40 M."
    ],
    "answer": 3,
    "brief": "Zn (65) thay bằng Cu (64) nên cứ 1 mol Zn pứ thì thanh kim loại giảm 1 g → n<sub>Zn pứ</sub> = 0,08 mol → C<sub>M</sub>(ZnSO<sub>4</sub>) = 0,08/0,2 = <b>0,40 M</b>.",
    "solution": "<ol><li>Phương trình: Zn + CuSO<sub>4</sub> &rarr; ZnSO<sub>4</sub> + Cu.</li><li>Gọi <i>x</i> là số mol Zn đã phản ứng (<i>x</i> &le; n<sub>CuSO4 bđ</sub> = 0,2 &times; 0,5 = 0,10 mol).</li><li>Cứ 1 mol Zn tan (65 g) tạo 1 mol Cu bám (64 g) nên khối lượng thanh giảm: Δm<sub>giảm</sub> = 65x − 64x = <b>x</b>.</li><li>Theo đề: x = <b>0,08 mol</b> (thoả 0,08 &lt; 0,10) &rArr; n(ZnSO<sub>4</sub>) = 0,08 mol.</li><li>Nồng độ mol ZnSO<sub>4</sub> = 0,08 / 0,20 = <b>0,40 M</b> → Chọn <b>D</b>.</li></ol>",
    "id": 103
  },
  {
    "topicId": 5,
    "topicNum": 3,
    "src": "B11",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho bảng thế điện cực chuẩn E&deg; (V):<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Mg<sup>2+</sup>/Mg</td><td>−2,356</td></tr><tr><td>Zn<sup>2+</sup>/Zn</td><td>−0,762</td></tr><tr><td>Pb<sup>2+</sup>/Pb</td><td>−0,126</td></tr><tr><td>Hg<sup>2+</sup>/Hg</td><td>+0,853</td></tr></tbody></table>Trong các cation Mg<sup>2+</sup>, Zn<sup>2+</sup>, Pb<sup>2+</sup>, Hg<sup>2+</sup>, ion có tính oxi hóa yếu nhất ở điều kiện chuẩn là",
    "options": [
      "Pb<sup>2+</sup>.",
      "Zn<sup>2+</sup>.",
      "Mg<sup>2+</sup>.",
      "Hg<sup>2+</sup>."
    ],
    "answer": 2,
    "brief": "E&deg; nhỏ nhất ứng với ion có tính oxi hóa yếu nhất → E&deg;(Mg<sup>2+</sup>/Mg) = −2,356 V → <b>Mg<sup>2+</sup></b>.",
    "solution": "Chiều tăng E&deg;: Mg<sup>2+</sup>/Mg (−2,356) &lt; Zn<sup>2+</sup>/Zn (−0,762) &lt; Pb<sup>2+</sup>/Pb (−0,126) &lt; Hg<sup>2+</sup>/Hg (+0,853) nên tính oxi hóa tăng từ Mg<sup>2+</sup> đến Hg<sup>2+</sup>. Yếu nhất là <b>Mg<sup>2+</sup></b>.",
    "id": 104
  },
  {
    "topicId": 5,
    "topicNum": 4,
    "src": "B12",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Xét các cặp oxi hóa–khử:<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Mg<sup>2+</sup>/Mg</td><td>−2,356</td></tr><tr><td>Al<sup>3+</sup>/Al</td><td>−1,676</td></tr><tr><td>Fe<sup>2+</sup>/Fe</td><td>−0,440</td></tr><tr><td>2H<sup>+</sup>/H<sub>2</sub></td><td>0,000</td></tr><tr><td>Cu<sup>2+</sup>/Cu</td><td>+0,340</td></tr><tr><td>Ag<sup>+</sup>/Ag</td><td>+0,799</td></tr></tbody></table>Phát biểu nào sau đây đúng?",
    "options": [
      "Mg được điều chế bằng phương pháp nhiệt nhôm.",
      "Khi cho cùng lượng Mg và Fe lần lượt vào hai ống nghiệm đựng cùng thể tích dung dịch H<sub>2</sub>SO<sub>4</sub> 0,2 M thì tốc độ thoát khí ở ống chứa Fe nhanh hơn.",
      "Sức điện động chuẩn của pin điện hóa Fe–Cu là 0,920 V.",
      "Trong các ion kim loại trên, ion có tính oxi hóa mạnh nhất là Ag<sup>+</sup>."
    ],
    "answer": 3,
    "brief": "E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V lớn nhất → <b>Ag<sup>+</sup></b> có tính oxi hóa mạnh nhất. (Pin Fe–Cu có E&deg;<sub>pin</sub> = 0,340 − (−0,440) = 0,780 V).",
    "solution": "• A sai: Mg điều chế bằng điện phân nóng chảy MgCl<sub>2</sub>.<br>• B sai: Mg khử mạnh hơn Fe nên thoát khí H<sub>2</sub> nhanh hơn.<br>• C sai: E&deg;<sub>pin</sub>(Fe–Cu) = 0,340 − (−0,440) = <b>0,780 V</b> (&ne; 0,920 V).<br>• <b>D đúng</b>: Ag<sup>+</sup> có E&deg; = +0,799 V cao nhất trong bảng.",
    "id": 105
  },
  {
    "topicId": 5,
    "topicNum": 5,
    "src": "C1",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Ở điều kiện chuẩn (25 &deg;C, nồng độ ion 1 M, áp suất khí 1 bar), thế điện cực chuẩn của điện cực nào được quy ước bằng 0,000 V?",
    "options": [
      "Cu<sup>2+</sup>/Cu.",
      "Ag<sup>+</sup>/Ag.",
      "2H<sup>+</sup>/H<sub>2</sub>.",
      "Zn<sup>2+</sup>/Zn."
    ],
    "answer": 2,
    "brief": "Điện cực hydrogen chuẩn <b>2H<sup>+</sup>/H<sub>2</sub></b> được quy ước có E&deg; = 0,000 V.",
    "solution": "Theo quy ước IUPAC, thế điện cực chuẩn của điện cực hydrogen chuẩn E&deg;(2H<sup>+</sup>/H<sub>2</sub>) = 0,000 V ở mọi nhiệt độ (chuẩn 25 &deg;C, [H<sup>+</sup>] = 1 M, p(H<sub>2</sub>) = 1 bar).",
    "id": 106
  },
  {
    "topicId": 5,
    "topicNum": 6,
    "src": "C10",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho E&deg;(Al<sup>3+</sup>/Al) = −1,676 V; E&deg;(Fe<sup>2+</sup>/Fe) = −0,440 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V. Ở điều kiện chuẩn, kim loại có tính khử mạnh nhất là",
    "options": [
      "Ag.",
      "Al.",
      "Fe.",
      "Cu."
    ],
    "answer": 1,
    "brief": "E&deg; càng nhỏ (càng âm) thì tính khử của kim loại càng mạnh → E&deg;(Al<sup>3+</sup>/Al) = −1,676 V nhỏ nhất → <b>Al</b>.",
    "solution": "Tính khử kim loại giảm dần theo chiều tăng E&deg;: <b>Al</b> (−1,676) &gt; Fe (−0,440) &gt; Cu (+0,340) &gt; Ag (+0,799).",
    "id": 107
  },
  {
    "topicId": 5,
    "topicNum": 7,
    "src": "D15",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho bán phản ứng khử của ion kim loại đồng: Cu<sup>2+</sup> + 2e<sup>−</sup> &rlhar; Cu. Kí hiệu cặp oxi hóa–khử tương ứng là",
    "options": [
      "Cu/Cu<sup>2+</sup>.",
      "Cu<sup>2+</sup>/Cu.",
      "Cu<sup>+</sup>/Cu.",
      "Cu<sup>2+</sup>/Cu<sup>+</sup>."
    ],
    "answer": 1,
    "brief": "Quy ước viết dạng oxi hóa trước, dạng khử sau ngăn cách bằng dấu gạch chéo → <b>Cu<sup>2+</sup>/Cu</b>.",
    "solution": "Dạng oxi hóa là Cu<sup>2+</sup>, dạng khử là Cu → cặp oxi hóa–khử kí hiệu <b>Cu<sup>2+</sup>/Cu</b>.",
    "id": 108
  },
  {
    "topicId": 5,
    "topicNum": 8,
    "src": "D16",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho bảng giá trị thế điện cực chuẩn:<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Mg<sup>2+</sup>/Mg</td><td>−2,356</td></tr><tr><td>Zn<sup>2+</sup>/Zn</td><td>−0,762</td></tr><tr><td>Fe<sup>2+</sup>/Fe</td><td>−0,440</td></tr><tr><td>Cu<sup>2+</sup>/Cu</td><td>+0,340</td></tr></tbody></table>Ở điều kiện chuẩn, kim loại có tính khử mạnh nhất là",
    "options": [
      "Mg.",
      "Zn.",
      "Fe.",
      "Cu."
    ],
    "answer": 0,
    "brief": "<b>Mg</b> có E&deg; = −2,356 V nhỏ nhất nên có tính khử mạnh nhất.",
    "solution": "Trong các cặp đã cho, E&deg;(Mg<sup>2+</sup>/Mg) = −2,356 V nhỏ nhất → <b>Mg</b> có tính khử mạnh nhất.",
    "id": 109
  },
  {
    "topicId": 5,
    "topicNum": 9,
    "src": "E11",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Kí hiệu cặp oxi hóa–khử tương ứng với quá trình khử Fe<sup>3+</sup> + 1e<sup>−</sup> &rlhar; Fe<sup>2+</sup> là",
    "options": [
      "Fe<sup>2+</sup>/Fe<sup>3+</sup>.",
      "Fe<sup>3+</sup>/Fe.",
      "Fe<sup>3+</sup>/Fe<sup>2+</sup>.",
      "Fe<sup>2+</sup>/Fe."
    ],
    "answer": 2,
    "brief": "Dạng oxi hóa là Fe<sup>3+</sup>, dạng khử là Fe<sup>2+</sup> → <b>Fe<sup>3+</sup>/Fe<sup>2+</sup></b>.",
    "solution": "Trong bán phản ứng Fe<sup>3+</sup> + 1e<sup>−</sup> &rlhar; Fe<sup>2+</sup>, Fe<sup>3+</sup> nhận electron là dạng oxi hóa, Fe<sup>2+</sup> là dạng khử → cặp <b>Fe<sup>3+</sup>/Fe<sup>2+</sup></b>.",
    "id": 110
  },
  {
    "topicId": 5,
    "topicNum": 10,
    "src": "E12",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trong dung dịch nước, giá trị thế điện cực chuẩn E&deg; của cặp oxi hóa–khử kim loại M<sup>n+</sup>/M càng nhỏ thì",
    "options": [
      "tính khử của kim loại M càng mạnh và tính oxi hóa của ion M<sup>n+</sup> càng yếu.",
      "tính khử của kim loại M càng yếu và tính oxi hóa của ion M<sup>n+</sup> càng mạnh.",
      "tính khử của kim loại M càng mạnh và tính oxi hóa của ion M<sup>n+</sup> càng mạnh.",
      "tính khử của kim loại M càng yếu và tính oxi hóa của ion M<sup>n+</sup> càng yếu."
    ],
    "answer": 0,
    "brief": "E&deg; càng nhỏ: dạng khử M <b>càng mạnh</b>, dạng oxi hóa M<sup>n+</sup> <b>càng yếu</b>.",
    "solution": "Đây là quy luật cơ bản của dãy thế điện cực chuẩn: E&deg; tỉ lệ nghịch với tính khử của kim loại M và tỉ lệ thuận với tính oxi hóa của ion M<sup>n+</sup>.",
    "id": 111
  },
  {
    "topicId": 5,
    "topicNum": 11,
    "src": "E15",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho bảng thế điện cực chuẩn:<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Al<sup>3+</sup>/Al</td><td>−1,676</td></tr><tr><td>Ni<sup>2+</sup>/Ni</td><td>−0,257</td></tr><tr><td>2H<sup>+</sup>/H<sub>2</sub></td><td>0,000</td></tr><tr><td>Cu<sup>2+</sup>/Cu</td><td>+0,340</td></tr><tr><td>Fe<sup>3+</sup>/Fe<sup>2+</sup></td><td>+0,771</td></tr></tbody></table>Phát biểu nào đúng ở điều kiện chuẩn?",
    "options": [
      "Kim loại Cu có thể khử ion H<sup>+</sup> trong dung dịch HCl thành H<sub>2</sub>.",
      "Ion Al<sup>3+</sup> có tính oxi hóa mạnh hơn ion Ni<sup>2+</sup>.",
      "Cả hai kim loại Al và Ni đều khử được ion H<sup>+</sup> trong dung dịch HCl giải phóng H<sub>2</sub>.",
      "Ion Cu<sup>2+</sup> có thể oxi hóa ion Fe<sup>2+</sup> thành Fe<sup>3+</sup>."
    ],
    "answer": 2,
    "brief": "E&deg;(Al<sup>3+</sup>/Al) &lt; 0 và E&deg;(Ni<sup>2+</sup>/Ni) &lt; 0 nên cả Al và Ni đều khử được H<sup>+</sup> (HCl) thành H<sub>2</sub>.",
    "solution": "• A sai: E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 &gt; 0.<br>• B sai: −1,676 &lt; −0,257 nên Al<sup>3+</sup> oxi hóa yếu hơn Ni<sup>2+</sup>.<br>• <b>C đúng</b>: Cả Al và Ni đều có E&deg; &lt; 0,000 V.<br>• D sai: +0,340 &lt; +0,771 nên Cu<sup>2+</sup> không oxi hóa được Fe<sup>2+</sup>.",
    "id": 112
  },
  {
    "topicId": 5,
    "topicNum": 12,
    "src": "E17",
    "type": "mcq",
    "isCalc": false,
    "isHard": true,
    "q": "Cho ba kim loại X, Y, Z và dung dịch muối nitrate của chúng thực hiện các phản ứng sau ở điều kiện chuẩn:<br>(1) X + Y(NO<sub>3</sub>)<sub>2</sub> &rarr; X(NO<sub>3</sub>)<sub>2</sub> + Y.<br>(2) Y + 2Z(NO<sub>3</sub>)<sub>3</sub> &rarr; Y(NO<sub>3</sub>)<sub>2</sub> + 2Z(NO<sub>3</sub>)<sub>2</sub>.<br>(3) Z + X(NO<sub>3</sub>)<sub>2</sub> &rarr; Z(NO<sub>3</sub>)<sub>2</sub> + X.<br>Dãy các chất và ion theo chiều tăng dần tính khử ở điều kiện chuẩn là",
    "options": [
      "Z<sup>2+</sup>, Y, X, Z.",
      "Y, Z<sup>2+</sup>, X, Z.",
      "Z, X, Y, Z<sup>2+</sup>.",
      "X, Y, Z<sup>2+</sup>, Z."
    ],
    "answer": 0,
    "brief": "Từ (1): X &gt; Y; (2): Y &gt; Z<sup>2+</sup>; (3): Z &gt; X &rArr; thứ tự tính khử tăng dần: <b>Z<sup>2+</sup> &lt; Y &lt; X &lt; Z</b>.",
    "solution": "<ol><li>Phản ứng tự diễn biến theo chiều: chất khử mạnh hơn khử được chất oxi hóa mạnh hơn thành chất khử yếu hơn.</li><li>Từ (1) X đẩy được Y khỏi muối Y<sup>2+</sup> &rArr; tính khử <b>X &gt; Y</b>.</li><li>Từ (2) Y khử Z<sup>3+</sup> về Z<sup>2+</sup> &rArr; tính khử <b>Y &gt; Z<sup>2+</sup></b>.</li><li>Từ (3) Z đẩy được X khỏi muối X<sup>2+</sup> &rArr; tính khử <b>Z &gt; X</b>.</li><li>Gộp lại, chiều tăng dần tính khử: <b>Z<sup>2+</sup> &lt; Y &lt; X &lt; Z</b> → Chọn <b>A</b>.</li></ol>",
    "id": 113
  },
  {
    "topicId": 5,
    "topicNum": 13,
    "src": "F1",
    "type": "mcq",
    "isCalc": false,
    "isHard": true,
    "q": "Cho E&deg;(Fe<sup>2+</sup>/Fe) = −0,440 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V; E&deg;(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = +0,771 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V. Ở điều kiện chuẩn, kim loại hoặc ion nào khi cho vào dung dịch FeCl<sub>3</sub> chỉ khử được Fe<sup>3+</sup> về Fe<sup>2+</sup> mà không tạo Fe?",
    "options": [
      "Kim loại Ag.",
      "Ion Cu<sup>2+</sup>.",
      "Ion Ag<sup>+</sup>.",
      "Kim loại Cu."
    ],
    "answer": 3,
    "brief": "Vì E&deg;(Fe<sup>2+</sup>/Fe) = −0,440 &lt; E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 &lt; E&deg;(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = +0,771 nên <b>kim loại Cu</b> chỉ khử được Fe<sup>3+</sup> về Fe<sup>2+</sup>.",
    "solution": "Áp dụng quy tắc α theo chiều tăng E&deg;: Fe<sup>2+</sup>/Fe (−0,440) &lt; <b>Cu<sup>2+</sup>/Cu (+0,340)</b> &lt; Fe<sup>3+</sup>/Fe<sup>2+</sup> (+0,771) &lt; Ag<sup>+</sup>/Ag (+0,799).<br>• <b>Cu</b> tác dụng với Fe<sup>3+</sup>: Cu + 2Fe<sup>3+</sup> &rarr; Cu<sup>2+</sup> + 2Fe<sup>2+</sup> (dừng ở Fe<sup>2+</sup> vì Cu không khử được Fe<sup>2+</sup>).<br>• Ag không khử được Fe<sup>3+</sup>; Cu<sup>2+</sup> và Ag<sup>+</sup> là chất oxi hóa nên không khử được Fe<sup>3+</sup>. → Chọn <b>D</b>.",
    "id": 114
  },
  {
    "topicId": 5,
    "topicNum": 14,
    "src": "F3",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Khi đo thế điện cực chuẩn E&deg; của một cặp oxi hóa–khử bất kì, người ta ghép điện cực đó với điện cực chuẩn làm mốc có E&deg; được quy ước bằng 0,000 V. Điện cực chuẩn làm mốc là",
    "options": [
      "cặp Li<sup>+</sup>/Li.",
      "cặp Na<sup>+</sup>/Na.",
      "cặp Ag<sup>+</sup>/Ag.",
      "cặp 2H<sup>+</sup>/H<sub>2</sub>."
    ],
    "answer": 3,
    "brief": "Điện cực chuẩn làm mốc có E&deg; = 0,000 V là điện cực hydrogen chuẩn: <b>2H<sup>+</sup>/H<sub>2</sub></b>.",
    "solution": "Thế điện cực chuẩn của mọi cặp đều đo bằng sức điện động chuẩn của pin ghép giữa cặp đó với điện cực hydrogen chuẩn (cặp <b>2H<sup>+</sup>/H<sub>2</sub></b>, quy ước E&deg; = 0,000 V).",
    "id": 115
  },
  {
    "topicId": 5,
    "topicNum": 15,
    "src": "F11",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trong dung dịch nước, dạng oxi hóa và dạng khử của nguyên tố kim loại đồng tạo nên cặp oxi hóa–khử với quá trình khử Cu<sup>2+</sup> + 2e<sup>−</sup> &rlhar; Cu. Kí hiệu đúng của cặp này là",
    "options": [
      "Cu<sup>2+</sup>/Cu<sup>+</sup>.",
      "Cu<sup>2+</sup>/Cu.",
      "Cu/Cu<sup>2+</sup>.",
      "Cu<sup>+</sup>/Cu."
    ],
    "answer": 1,
    "brief": "Dạng oxi hóa (Cu<sup>2+</sup>) viết trước, dạng khử (Cu) viết sau → <b>Cu<sup>2+</sup>/Cu</b>.",
    "solution": "Kí hiệu cặp oxi hóa–khử là Dạng oxi hóa / Dạng khử &rArr; <b>Cu<sup>2+</sup>/Cu</b>.",
    "id": 116
  },
  {
    "topicId": 5,
    "topicNum": 16,
    "src": "F17",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Cho thế điện cực chuẩn:<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Zn<sup>2+</sup>/Zn</td><td>−0,762</td></tr><tr><td>Mg<sup>2+</sup>/Mg</td><td>−2,356</td></tr><tr><td>Cu<sup>2+</sup>/Cu</td><td>+0,340</td></tr><tr><td>Fe<sup>2+</sup>/Fe</td><td>−0,440</td></tr></tbody></table>Dãy sắp xếp các ion kim loại theo chiều tăng dần tính oxi hóa ở điều kiện chuẩn là",
    "options": [
      "Zn<sup>2+</sup> &lt; Mg<sup>2+</sup> &lt; Fe<sup>2+</sup> &lt; Cu<sup>2+</sup>.",
      "Mg &lt; Zn &lt; Fe &lt; Cu.",
      "Cu<sup>2+</sup> &lt; Fe<sup>2+</sup> &lt; Zn<sup>2+</sup> &lt; Mg<sup>2+</sup>.",
      "Mg<sup>2+</sup> &lt; Zn<sup>2+</sup> &lt; Fe<sup>2+</sup> &lt; Cu<sup>2+</sup>."
    ],
    "answer": 3,
    "brief": "Sắp xếp theo chiều tăng giá trị E&deg;: −2,356 &lt; −0,762 &lt; −0,440 &lt; +0,340 → <b>Mg<sup>2+</sup> &lt; Zn<sup>2+</sup> &lt; Fe<sup>2+</sup> &lt; Cu<sup>2+</sup></b>.",
    "solution": "E&deg; càng lớn thì tính oxi hóa của ion kim loại càng mạnh → chiều tăng dần tính oxi hóa: <b>Mg<sup>2+</sup> &lt; Zn<sup>2+</sup> &lt; Fe<sup>2+</sup> &lt; Cu<sup>2+</sup></b>.",
    "id": 117
  },
  {
    "topicId": 5,
    "topicNum": 17,
    "src": "CII.1",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "q": "Cho bảng giá trị thế điện cực chuẩn E&deg; ở 25 &deg;C:<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Mg<sup>2+</sup>/Mg</td><td>−2,356</td></tr><tr><td>Zn<sup>2+</sup>/Zn</td><td>−0,762</td></tr><tr><td>Fe<sup>2+</sup>/Fe</td><td>−0,440</td></tr><tr><td>Cu<sup>2+</sup>/Cu</td><td>+0,340</td></tr><tr><td>Fe<sup>3+</sup>/Fe<sup>2+</sup></td><td>+0,771</td></tr><tr><td>Ag<sup>+</sup>/Ag</td><td>+0,799</td></tr></tbody></table>",
    "statements": [
      {
        "text": "Khi cho lượng dư bột Fe vào dung dịch AgNO<sub>3</sub>, dung dịch sau phản ứng chỉ chứa một chất tan duy nhất là Fe(NO<sub>3</sub>)<sub>3</sub>.",
        "answer": false,
        "explain": "<b>Sai.</b> Vì bột Fe <b>dư</b> nên dù ban đầu có tạo Fe<sup>3+</sup>, Fe dư khử tiếp Fe<sup>3+</sup> về Fe<sup>2+</sup> (Fe + 2Fe<sup>3+</sup> &rarr; 3Fe<sup>2+</sup>). Chất tan duy nhất là <b>Fe(NO<sub>3</sub>)<sub>2</sub></b>."
      },
      {
        "text": "Ở điều kiện chuẩn, thứ tự tăng dần tính oxi hóa của các ion kim loại là: Mg<sup>2+</sup> &lt; Zn<sup>2+</sup> &lt; Fe<sup>2+</sup> &lt; Cu<sup>2+</sup> &lt; Ag<sup>+</sup>.",
        "answer": true,
        "explain": "<b>Đúng.</b> Thứ tự tăng dần đúng theo chiều tăng của E&deg;: −2,356 &lt; −0,762 &lt; −0,440 &lt; +0,340 &lt; +0,799."
      },
      {
        "text": "Kim loại Cu tan được trong dung dịch Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> nhưng không phản ứng với dung dịch FeSO<sub>4</sub>.",
        "answer": true,
        "explain": "<b>Đúng.</b> Vì −0,440 &lt; +0,340 &lt; +0,771 nên Cu khử được Fe<sup>3+</sup> (Cu + 2Fe<sup>3+</sup> &rarr; Cu<sup>2+</sup> + 2Fe<sup>2+</sup>), không khử được Fe<sup>2+</sup>."
      },
      {
        "text": "Nhúng thanh Fe nặng 20,0 gam vào 200 mL dung dịch CuSO<sub>4</sub> 1,0 M. Sau một thời gian, lấy thanh Fe ra, rửa sạch, làm khô, cân lại thấy 21,2 gam (toàn bộ Cu sinh ra đều bám hết lên thanh Fe; Fe = 56, Cu = 64). Nồng độ ion Cu<sup>2+</sup> còn lại là 0,25 M.",
        "answer": true,
        "explain": "<b>Đúng.</b> Δm<sub>tăng</sub> = 8x = 1,2 &rArr; x = 0,15 mol &rArr; n(Cu<sup>2+</sup> dư) = 0,20 − 0,15 = 0,05 mol &rArr; C<sub>M</sub> = 0,05/0,2 = <b>0,25 M</b>."
      }
    ],
    "solution": "<b>Tính toán chi tiết ý d):</b><br>• Phương trình: Fe + Cu<sup>2+</sup> &rarr; Fe<sup>2+</sup> + Cu.<br>• Gọi <i>x</i> là số mol Fe phản ứng. Khi 1 mol Fe (56 g) tan và 1 mol Cu (64 g) bám vào thì khối lượng thanh Fe tăng 64 − 56 = <b>8 g/mol</b>.<br>• Ta có: 8x = 21,2 − 20,0 = 1,2 &rArr; x = <b>0,15 mol</b>.<br>• n(Cu<sup>2+</sup> ban đầu) = 0,20 &times; 1,0 = 0,20 mol &rArr; n(Cu<sup>2+</sup> còn lại) = 0,20 − 0,15 = 0,05 mol.<br>• [Cu<sup>2+</sup>]<sub>còn lại</sub> = 0,05 / 0,20 = <b>0,25 M</b>.",
    "id": 118
  },
  {
    "topicId": 5,
    "topicNum": 18,
    "src": "EII.3",
    "type": "tf",
    "isCalc": true,
    "isHard": false,
    "q": "Cho bảng thế điện cực chuẩn ở điều kiện chuẩn (25 &deg;C, 1 bar):<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Zn<sup>2+</sup>/Zn</td><td>−0,762</td></tr><tr><td>Ni<sup>2+</sup>/Ni</td><td>−0,257</td></tr><tr><td>Cu<sup>2+</sup>/Cu</td><td>+0,340</td></tr><tr><td>Ag<sup>+</sup>/Ag</td><td>+0,799</td></tr></tbody></table>",
    "statements": [
      {
        "text": "Trong cặp Ni<sup>2+</sup>/Ni, dạng oxi hóa là Ni<sup>2+</sup> và dạng khử là Ni.",
        "answer": true,
        "explain": "<b>Đúng.</b> Theo quy ước viết dạng oxi hóa trước (Ni<sup>2+</sup>), dạng khử sau (Ni)."
      },
      {
        "text": "Dãy kim loại theo chiều giảm dần tính khử: Zn &gt; Ni &gt; Cu &gt; Ag.",
        "answer": true,
        "explain": "<b>Đúng.</b> E&deg; tăng dần (−0,762 &lt; −0,257 &lt; +0,340 &lt; +0,799) nên tính khử kim loại giảm dần: Zn &gt; Ni &gt; Cu &gt; Ag."
      },
      {
        "text": "Ở điều kiện chuẩn, Cu có thể khử được cả ion Ni<sup>2+</sup> và Ag<sup>+</sup> trong dung dịch muối thành kim loại tương ứng.",
        "answer": false,
        "explain": "<b>Sai.</b> E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V &gt; E&deg;(Ni<sup>2+</sup>/Ni) = −0,257 V nên Cu <b>không</b> khử được Ni<sup>2+</sup> (chỉ khử được Ag<sup>+</sup>)."
      },
      {
        "text": "Nhúng thanh Zn nặng 20,00 gam vào 200 mL AgNO<sub>3</sub> 0,20 M. Sau phản ứng hoàn toàn, giả sử toàn bộ Ag bám hết vào thanh Zn, khối lượng thanh kim loại thu được là 23,02 gam.",
        "answer": true,
        "explain": "<b>Đúng.</b> n<sub>Ag+</sub> = 0,04 mol &rArr; n<sub>Zn tan</sub> = 0,02 mol &rArr; m = 20,00 + 0,04&times;108 − 0,02&times;65 = 20,00 + 4,32 − 1,30 = <b>23,02 gam</b>."
      }
    ],
    "solution": "<b>Tính toán chi tiết ý d):</b><br>• n(AgNO<sub>3</sub>) = 0,200 &times; 0,20 = <b>0,04 mol</b>.<br>• Phương trình: Zn + 2Ag<sup>+</sup> &rarr; Zn<sup>2+</sup> + 2Ag (thanh Zn dư vì khối lượng ban đầu rất lớn 20 g).<br>• n(Ag sinh ra) = 0,04 mol &rArr; m<sub>Ag</sub> = 0,04 &times; 108 = 4,32 g.<br>• n(Zn phản ứng) = 0,02 mol &rArr; m<sub>Zn tan</sub> = 0,02 &times; 65 = 1,30 g.<br>• m<sub>thanh sau pứ</sub> = 20,00 − 1,30 + 4,32 = <b>23,02 gam</b>.",
    "id": 119
  },
  {
    "topicId": 5,
    "topicNum": 19,
    "src": "AIII.5",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Cho E&deg;(Fe<sup>2+</sup>/Fe) = −0,44 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,34 V; E&deg;(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = +0,77 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,80 V. Cho 5,6 gam bột Fe vào 250 mL dung dịch chứa đồng thời AgNO<sub>3</sub> 1,0 M và Cu(NO<sub>3</sub>)<sub>2</sub> 0,4 M. Sau khi các phản ứng xảy ra hoàn toàn, thu được bao nhiêu gam chất rắn?",
    "answer": "27",
    "accept": [
      "27",
      "27,0",
      "27.0"
    ],
    "unit": "gam",
    "solution": "<ol><li>Tính số mol các chất ban đầu:<br>• n(Fe) = 5,6 / 56 = <b>0,10 mol</b>.<br>• n(Ag<sup>+</sup>) = 0,25 &times; 1,0 = <b>0,25 mol</b>.<br>• n(Cu<sup>2+</sup>) = 0,25 &times; 0,4 = <b>0,10 mol</b>.</li><li>Thứ tự ưu tiên oxi hóa – khử (chất oxi hóa mạnh nhất phản ứng trước):<br>• <b>Giai đoạn 1:</b> Fe khử Ag<sup>+</sup>:<br>Fe + 2Ag<sup>+</sup> &rarr; Fe<sup>2+</sup> + 2Ag<br>Với 0,10 mol Fe chỉ khử được 0,20 mol Ag<sup>+</sup>, sinh ra 0,20 mol Ag và 0,10 mol Fe<sup>2+</sup>; khi đó Fe đã <b>hết</b> và Ag<sup>+</sup> còn dư 0,25 − 0,20 = 0,05 mol!<br>• <b>Giai đoạn 2:</b> Ag<sup>+</sup> dư tiếp tục oxi hóa Fe<sup>2+</sup> lên Fe<sup>3+</sup>:<br>Fe<sup>2+</sup> + Ag<sup>+</sup> &rarr; Fe<sup>3+</sup> + Ag<br>0,05 mol Ag<sup>+</sup> phản ứng với 0,05 mol Fe<sup>2+</sup> tạo thêm 0,05 mol Ag. (Cu<sup>2+</sup> không phản ứng vì không còn Fe).</li><li>Tổng lượng chất rắn (chỉ gồm Ag) = (0,20 + 0,05) &times; 108 = 0,25 &times; 108 = <b>27 gam</b>.</li></ol>",
    "id": 120
  },
  {
    "topicId": 5,
    "topicNum": 20,
    "src": "BIII.6",
    "type": "short",
    "isCalc": false,
    "isHard": true,
    "q": "Cho các cặp oxi hóa–khử và thế điện cực chuẩn:<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Cu<sup>2+</sup>/Cu</td><td>+0,340</td></tr><tr><td>Fe<sup>3+</sup>/Fe<sup>2+</sup></td><td>+0,771</td></tr><tr><td>Ag<sup>+</sup>/Ag</td><td>+0,799</td></tr></tbody></table>Xét các phát biểu ở điều kiện chuẩn:<br>(1) Ion Cu<sup>2+</sup> có tính oxi hóa mạnh hơn ion Fe<sup>3+</sup>.<br>(2) Dãy tăng dần tính khử: Ag, Cu, Fe<sup>2+</sup>.<br>(3) Ion Fe<sup>2+</sup> khử được ion Ag<sup>+</sup> thành Ag.<br>(4) Ion Fe<sup>3+</sup> và Ag<sup>+</sup> đều oxi hóa được Cu thành Cu<sup>2+</sup>.<br>Viết số thứ tự các phát biểu đúng theo thứ tự tăng dần từ trái sang phải (ví dụ: 12, 123, 23,...).",
    "answer": "34",
    "accept": [
      "34"
    ],
    "unit": "",
    "solution": "Thứ tự tăng E&deg;: Cu<sup>2+</sup>/Cu (+0,340) &lt; Fe<sup>3+</sup>/Fe<sup>2+</sup> (+0,771) &lt; Ag<sup>+</sup>/Ag (+0,799).<br>• (1) <b>Sai</b>: +0,340 &lt; +0,771 nên Cu<sup>2+</sup> yếu hơn Fe<sup>3+</sup>.<br>• (2) <b>Sai</b>: Chiều tăng dần tính khử (ngược chiều tăng E&deg;) là Ag &lt; Fe<sup>2+</sup> &lt; Cu.<br>• <b>(3) Đúng</b>: Vì E&deg;(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = 0,771 &lt; E&deg;(Ag<sup>+</sup>/Ag) = 0,799 nên Fe<sup>2+</sup> + Ag<sup>+</sup> &rarr; Fe<sup>3+</sup> + Ag.<br>• <b>(4) Đúng</b>: Cả Fe<sup>3+</sup> (+0,771) và Ag<sup>+</sup> (+0,799) đều có E&deg; &gt; +0,340 nên đều oxi hóa được Cu thành Cu<sup>2+</sup>.<br>&rArr; Đáp số: <b>34</b>.",
    "id": 121
  },
  {
    "topicId": 5,
    "topicNum": 21,
    "src": "CIII.1",
    "type": "short",
    "isCalc": false,
    "isHard": false,
    "q": "Cho các cặp oxi hóa–khử và thế điện cực chuẩn:<table class='q-table'><thead><tr><th>Cặp oxi hóa–khử</th><th>E&deg; (V)</th></tr></thead><tbody><tr><td>Na<sup>+</sup>/Na</td><td>−2,713</td></tr><tr><td>Ca<sup>2+</sup>/Ca</td><td>−2,84</td></tr><tr><td>Ni<sup>2+</sup>/Ni</td><td>−0,257</td></tr><tr><td>Au<sup>3+</sup>/Au</td><td>+1,52</td></tr></tbody></table>Trong các kim loại trên, có bao nhiêu kim loại tác dụng được với dung dịch HCl ở điều kiện chuẩn, giải phóng khí H<sub>2</sub>?",
    "answer": "3",
    "accept": [
      "3"
    ],
    "unit": "",
    "solution": "Kim loại tác dụng với dung dịch HCl giải phóng H<sub>2</sub> khi có E&deg;(M<sup>n+</sup>/M) &lt; E&deg;(2H<sup>+</sup>/H<sub>2</sub>) = 0,000 V.<br>• <b>Na (−2,713 V), Ca (−2,84 V), Ni (−0,257 V)</b> đều có E&deg; &lt; 0 nên đều phản ứng với dung dịch HCl giải phóng H<sub>2</sub> (3 kim loại).<br>• Au (+1,52 V &gt; 0) không tác dụng với dung dịch HCl. &rArr; Đáp số: <b>3</b>.",
    "id": 122
  },
  {
    "topicId": 5,
    "topicNum": 22,
    "src": "DIII.5",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Nhúng thanh Fe nặng 20,0 gam vào 200 mL dung dịch CuSO<sub>4</sub> 0,5 M. Sau khi phản ứng hoàn toàn, lấy thanh Fe ra, rửa nhẹ, làm khô, cân lại thấy m gam (toàn bộ Cu sinh ra đều bám vào thanh Fe). Tính m.",
    "answer": "20,8",
    "accept": [
      "20,8",
      "20.8"
    ],
    "unit": "gam",
    "solution": "<ol><li>n(CuSO<sub>4</sub>) = 0,20 &times; 0,5 = <b>0,10 mol</b>.</li><li>Phương trình: Fe + CuSO<sub>4</sub> &rarr; FeSO<sub>4</sub> + Cu (Fe 20,0 g rất dư so với 0,1 mol).</li><li>Khi 0,10 mol Fe tan và 0,10 mol Cu bám vào: Δm<sub>tăng</sub> = 0,10 &times; (64 − 56) = <b>+0,8 gam</b>.</li><li>Khối lượng thanh Fe sau phản ứng: m = 20,0 + 0,8 = <b>20,8 gam</b>.</li></ol>",
    "id": 123
  },
  {
    "topicId": 5,
    "topicNum": 23,
    "src": "EIII.5",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Cho 5,6 gam bột Fe vào 200 mL dung dịch hỗn hợp AgNO<sub>3</sub> 0,20 M và Cu(NO<sub>3</sub>)<sub>2</sub> 0,50 M ở điều kiện chuẩn. Biết E&deg;(Fe<sup>2+</sup>/Fe) = −0,440 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V; E&deg;(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = +0,771 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V. Sau khi phản ứng hoàn toàn, thu được m gam chất rắn. Tính m (làm tròn đến hàng phần trăm).",
    "answer": "9,44",
    "accept": [
      "9,44",
      "9.44"
    ],
    "unit": "gam",
    "solution": "<ol><li>n(Fe) = 5,6 / 56 = <b>0,10 mol</b>; n(Ag<sup>+</sup>) = 0,2 &times; 0,20 = <b>0,04 mol</b>; n(Cu<sup>2+</sup>) = 0,2 &times; 0,50 = <b>0,10 mol</b>.</li><li><b>Phản ứng 1 (ưu tiên oxi hóa mạnh nhất Ag<sup>+</sup>):</b><br>Fe + 2Ag<sup>+</sup> &rarr; Fe<sup>2+</sup> + 2Ag<br>0,02 mol &larr; 0,04 mol &rarr; 0,04 mol Ag. (Lúc này Fe còn dư 0,10 − 0,02 = <b>0,08 mol</b>).</li><li><b>Phản ứng 2 (Fe dư khử Cu<sup>2+</sup>):</b><br>Fe + Cu<sup>2+</sup> &rarr; Fe<sup>2+</sup> + Cu<br>0,08 mol &rarr; 0,08 mol &rarr; 0,08 mol Cu. (Cu<sup>2+</sup> dư 0,02 mol, Fe vừa hết).</li><li>Tổng khối lượng chất rắn = m<sub>Ag</sub> + m<sub>Cu</sub> = 0,04&times;108 + 0,08&times;64 = 4,32 + 5,12 = <b>9,44 gam</b>.</li></ol>",
    "id": 124
  },
  {
    "topicId": 5,
    "topicNum": 24,
    "src": "FIII.2",
    "type": "short",
    "isCalc": false,
    "isHard": true,
    "q": "Cho E&deg;(Mg<sup>2+</sup>/Mg) = −2,356 V; E&deg;(Zn<sup>2+</sup>/Zn) = −0,762 V; E&deg;(Fe<sup>2+</sup>/Fe) = −0,440 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V; E&deg;(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = +0,771 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V. Cho lần lượt từng kim loại (dư) vào dung dịch muối ở điều kiện chuẩn trong 6 thí nghiệm:<br>(1) Zn vào CuSO<sub>4</sub>; (2) Ag vào Fe(NO<sub>3</sub>)<sub>3</sub>; (3) Fe vào MgCl<sub>2</sub>; (4) Cu vào FeCl<sub>3</sub>; (5) Fe vào AgNO<sub>3</sub>; (6) Cu vào ZnSO<sub>4</sub>.<br>Sắp xếp số thứ tự các thí nghiệm có phản ứng hóa học thành dãy số tăng dần (ví dụ: 12, 123, 2456,...).",
    "answer": "145",
    "accept": [
      "145"
    ],
    "unit": "",
    "solution": "Kim loại M khử được ion oxi hóa X<sup>n+</sup> khi E&deg;(M<sup>m+</sup>/M) &lt; E&deg;(cặp chứa X<sup>n+</sup>):<br>• <b>(1) Zn + CuSO<sub>4</sub></b>: −0,762 &lt; +0,340 &rArr; <b>Có phản ứng</b>.<br>• (2) Ag + Fe(NO<sub>3</sub>)<sub>3</sub>: +0,799 &gt; +0,771 &rArr; Không phản ứng.<br>• (3) Fe + MgCl<sub>2</sub>: −0,440 &gt; −2,356 &rArr; Không phản ứng.<br>• <b>(4) Cu + FeCl<sub>3</sub></b>: +0,340 &lt; +0,771 &rArr; <b>Có phản ứng</b> (tạo Cu<sup>2+</sup> + Fe<sup>2+</sup>).<br>• <b>(5) Fe + AgNO<sub>3</sub></b>: −0,440 &lt; +0,799 &rArr; <b>Có phản ứng</b>.<br>• (6) Cu + ZnSO<sub>4</sub>: +0,340 &gt; −0,762 &rArr; Không phản ứng.<br>&rArr; Đáp số: <b>145</b>.",
    "id": 125
  },
  {
    "topicId": 6,
    "topicNum": 1,
    "src": "A17",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trong pin Galvani Zn–Cu hoạt động ở điều kiện chuẩn, tại điện cực âm (anode) xảy ra quá trình nào sau đây?",
    "options": [
      "Oxi hóa Zn thành Zn<sup>2+</sup>.",
      "Khử Zn<sup>2+</sup> thành Zn.",
      "Oxi hóa Cu thành Cu<sup>2+</sup>.",
      "Khử Cu<sup>2+</sup> thành Cu."
    ],
    "answer": 0,
    "brief": "Tại anode (cực âm, kim loại có E&deg; nhỏ hơn là Zn) luôn xảy ra <b>quá trình oxi hóa</b>: Zn &rarr; Zn<sup>2+</sup> + 2e<sup>−</sup>.",
    "solution": "Trong mọi pin Galvani, <b>anode (cực âm)</b> là nơi xảy ra sự <b>oxi hóa</b>. Với pin Zn–Cu, Zn có E&deg; = −0,762 V &lt; +0,340 V nên Zn là anode bị oxi hóa thành Zn<sup>2+</sup>.",
    "id": 126
  },
  {
    "topicId": 6,
    "topicNum": 2,
    "src": "B13",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Pin Cu–Ag gồm hai điện cực Cu<sup>2+</sup>/Cu và Ag<sup>+</sup>/Ag. Cho thế điện cực chuẩn lần lượt +0,340 V và +0,799 V. Nhận định nào sau đây đúng?",
    "options": [
      "Thanh Ag là cực âm (anode).",
      "Sức điện động chuẩn của pin Cu–Ag là −0,459 V.",
      "Tại điện cực Cu xảy ra sự khử Cu<sup>2+</sup>.",
      "Ag<sup>+</sup> dễ bị khử hơn Cu<sup>2+</sup>."
    ],
    "answer": 3,
    "brief": "E&deg;(Ag<sup>+</sup>/Ag) &gt; E&deg;(Cu<sup>2+</sup>/Cu) → tính oxi hóa của <b>Ag<sup>+</sup> mạnh hơn (dễ bị khử hơn) Cu<sup>2+</sup></b>.",
    "solution": "• A sai: Ag là cực dương (cathode).<br>• B sai: E&deg;<sub>pin</sub> = 0,799 − 0,340 = +0,459 V (&gt; 0).<br>• C sai: Tại Cu (anode) xảy ra sự oxi hóa Cu.<br>• <b>D đúng</b>.",
    "id": 127
  },
  {
    "topicId": 6,
    "topicNum": 3,
    "src": "B14",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Xét pin Galvani hoạt động với phương trình hóa học: Zn + HgO &rarr; ZnO + Hg. Quá trình nào sau đây xảy ra ở anode?",
    "options": [
      "Zn<sup>2+</sup> + 2e<sup>−</sup> &rarr; Zn.",
      "Hg + O<sup>2−</sup> &rarr; HgO + 2e<sup>−</sup>.",
      "Zn &rarr; Zn<sup>2+</sup> + 2e<sup>−</sup>.",
      "HgO + 2e<sup>−</sup> &rarr; Hg + O<sup>2−</sup>."
    ],
    "answer": 2,
    "brief": "Trong phản ứng, Zn tăng số oxi hóa từ 0 lên +2 nên ở anode xảy ra sự oxi hóa: <b>Zn &rarr; Zn<sup>2+</sup> + 2e<sup>−</sup></b>.",
    "solution": "Tại anode luôn xảy ra quá trình oxi hóa (nhường electron): Zn nhường 2e<sup>−</sup> thành Zn<sup>2+</sup> (trong ZnO) → Chọn <b>C</b>.",
    "id": 128
  },
  {
    "topicId": 6,
    "topicNum": 4,
    "src": "B15",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Trong pin Galvani Zn–Cu, nhận định nào sau đây không đúng?",
    "options": [
      "Thanh kẽm là cực âm, thanh đồng là cực dương.",
      "Dòng electron di chuyển từ điện cực đồng sang điện cực kẽm qua dây dẫn.",
      "Khối lượng thanh kẽm giảm dần sau một thời gian pin hoạt động.",
      "Ở thanh đồng xảy ra quá trình khử: Cu<sup>2+</sup> + 2e<sup>−</sup> &rarr; Cu."
    ],
    "answer": 1,
    "brief": "Electron sinh ra ở cực âm (Zn) chạy qua dây dẫn sang cực dương (Cu) → phát biểu <b>B</b> nói ngược chiều là sai.",
    "solution": "Ở mạch ngoài, dòng electron luôn di chuyển từ <b>cực âm (anode, Zn) sang cực dương (cathode, Cu)</b>; nhận định B nói từ đồng sang kẽm là không đúng.",
    "id": 129
  },
  {
    "topicId": 6,
    "topicNum": 5,
    "src": "B16",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Cho pin điện hóa tạo bởi hai cặp oxi hóa–khử Pb<sup>2+</sup>/Pb và Zn<sup>2+</sup>/Zn ở điều kiện chuẩn với thế điện cực chuẩn tương ứng là a V và −0,762 V. Sức điện động chuẩn của pin là 0,636 V. Giá trị a là",
    "options": [
      "−0,126.",
      "1,398.",
      "0,126.",
      "−1,398."
    ],
    "answer": 0,
    "brief": "Pb yếu khử hơn Zn (Pb<sup>2+</sup>/Pb làm cathode) nên a = −0,762 + 0,636 = <b>−0,126 V</b>.",
    "solution": "<ol><li>Trong dãy thế điện cực chuẩn, Zn đứng trước Pb (tính khử Zn &gt; Pb) nên E&deg;(Pb<sup>2+</sup>/Pb) &gt; E&deg;(Zn<sup>2+</sup>/Zn).</li><li>E&deg;<sub>pin</sub> = E&deg;<sub>cathode</sub> − E&deg;<sub>anode</sub> = a − (−0,762) = 0,636 V.</li><li>&rArr; a = 0,636 − 0,762 = <b>−0,126 V</b> → Chọn <b>A</b>.</li></ol>",
    "id": 130
  },
  {
    "topicId": 6,
    "topicNum": 6,
    "src": "B17",
    "type": "mcq",
    "isCalc": true,
    "isHard": true,
    "q": "Cho sức điện động chuẩn của các pin điện hóa: E&deg;(T–X) = 2,46 V; E&deg;(T–Y) = 2,00 V; E&deg;(Z–Y) = 0,96 V (X, Y, Z, T là bốn kim loại, kim loại bên trái trong kí hiệu pin là anode). Dãy sắp xếp theo chiều tăng dần tính khử là",
    "options": [
      "Z &lt; X &lt; Y &lt; T.",
      "X &lt; Y &lt; Z &lt; T.",
      "T &lt; Z &lt; Y &lt; X.",
      "Y &lt; T &lt; Z &lt; X."
    ],
    "answer": 1,
    "brief": "Lấy mốc E&deg;(T) = 0 &rArr; E&deg;(X) = +2,46; E&deg;(Y) = +2,00; E&deg;(Z) = 2,00 − 0,96 = +1,04 V &rArr; chiều tăng tính khử: <b>X &lt; Y &lt; Z &lt; T</b>.",
    "solution": "<ol><li>Theo đề, kim loại bên trái là anode (E&deg; nhỏ hơn, tính khử mạnh hơn):<br>• E&deg;(X) − E&deg;(T) = 2,46 V &gt; 0 &rArr; E&deg;(X) = E&deg;(T) + 2,46.<br>• E&deg;(Y) − E&deg;(T) = 2,00 V &gt; 0 &rArr; E&deg;(Y) = E&deg;(T) + 2,00.<br>• E&deg;(Y) − E&deg;(Z) = 0,96 V &gt; 0 &rArr; E&deg;(Z) = E&deg;(Y) − 0,96 = E&deg;(T) + 1,04.</li><li>Sắp xếp thế điện cực chuẩn giảm dần (tính khử <b>tăng dần</b>):<br>E&deg;(X) [+2,46] &gt; E&deg;(Y) [+2,00] &gt; E&deg;(Z) [+1,04] &gt; E&deg;(T) [+0]<br>&rArr; Chiều tăng dần tính khử: <b>X &lt; Y &lt; Z &lt; T</b> → Chọn <b>B</b>.</li></ol>",
    "id": 131
  },
  {
    "topicId": 6,
    "topicNum": 7,
    "src": "C3",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "svg": "cd6_c7",
    "q": "Xét cấu tạo của pin Galvani chuẩn Ni–Ag ở 25 &deg;C như hình dưới đây.<div class='svg-box' data-svg='cd6_c7'></div>Khi pin hoạt động, vai trò chính của cầu muối chứa dung dịch KNO<sub>3</sub> bão hòa là",
    "options": [
      "cung cấp trực tiếp electron chạy qua dung dịch từ cực âm sang cực dương.",
      "ngăn không cho kim loại Ni bị oxi hóa trong dung dịch Ni(NO<sub>3</sub>)<sub>2</sub>.",
      "tăng nồng độ ion Ag<sup>+</sup> ở cathode để sức điện động của pin luôn tăng dần.",
      "đóng kín mạch điện và duy trì tính trung hòa điện của hai dung dịch ở hai bán pin."
    ],
    "answer": 3,
    "brief": "Cầu muối giúp dẫn ion (không dẫn electron) để <b>đóng kín mạch</b> và <b>duy trì trung hòa điện tích</b> hai dung dịch bán pin.",
    "solution": "Trong cầu muối chỉ có các ion di chuyển (K<sup>+</sup> sang cathode Ag, NO<sub>3</sub><sup>−</sup> sang anode Ni), giúp <b>đóng kín mạch điện</b> và <b>trung hòa điện tích</b> ở mỗi cốc bán pin (electron chỉ chạy ở dây dẫn mạch ngoài).",
    "id": 132
  },
  {
    "topicId": 6,
    "topicNum": 8,
    "src": "C8",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Xét pin Galvani chuẩn Ni–Ag (biết E&deg;(Ni<sup>2+</sup>/Ni) = −0,257 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V; Ni = 59; Ag = 108). Khi pin hoạt động ổn định, phát biểu nào sau đây sai?",
    "options": [
      "Khối lượng thanh Ni giảm đi đúng bằng khối lượng thanh Ag tăng thêm.",
      "Tại anode xảy ra oxi hóa: Ni(s) &rarr; Ni<sup>2+</sup>(aq) + 2e<sup>−</sup>.",
      "Phản ứng tổng cộng: Ni(s) + 2Ag<sup>+</sup>(aq) &rarr; Ni<sup>2+</sup>(aq) + 2Ag(s).",
      "Nồng độ ion Ni<sup>2+</sup> trong bán pin anode tăng dần, nồng độ Ag<sup>+</sup> trong bán pin cathode giảm dần."
    ],
    "answer": 0,
    "brief": "1 mol Ni tan giảm <b>59 g</b> nhưng sinh ra 2 mol Ag bám làm cực Ag tăng <b>216 g</b> → không bằng nhau → <b>A sai</b>.",
    "solution": "Theo phương trình Ni + 2Ag<sup>+</sup> &rarr; Ni<sup>2+</sup> + 2Ag: cứ 1 mol Ni phản ứng thì thanh Ni giảm 59 g, còn thanh Ag tăng thêm 2 &times; 108 = 216 g (khác nhau hoàn toàn) → Phát biểu <b>A</b> sai.",
    "id": 133
  },
  {
    "topicId": 6,
    "topicNum": 9,
    "src": "C9",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Tiến hành thí nghiệm pin chanh (pin điện hóa tự chế gồm lá kẽm và lá đồng ghim vào quả chanh, nối với bóng đèn LED nhỏ). Phát biểu nào sau đây đúng khi giải thích nguyên lí hoạt động?",
    "options": [
      "Quả chanh đóng vai trò là nguồn phát electron chủ động đẩy dòng điện chạy qua mạch ngoài.",
      "Lá đồng đóng vai trò anode (cực âm), nơi xảy ra oxi hóa kim loại đồng.",
      "Nước cốt chanh chứa acid hữu cơ, đóng vai trò dung dịch chất điện li giúp ion di chuyển khép kín mạch điện.",
      "Lá kẽm tăng dần khối lượng do các ion trong quả chanh chạy đến nhận electron bám vào."
    ],
    "answer": 2,
    "brief": "Nước cốt chanh chứa citric acid là <b>chất điện li</b> dẫn ion khép kín mạch; lá Zn là anode (tan dần), lá Cu là cathode (khử H<sup>+</sup> tạo H<sub>2</sub>).",
    "solution": "• A sai: Zn (anode) là nguồn sinh electron.<br>• B sai: Đồng là cathode (cực dương).<br>• <b>C đúng</b>.<br>• D sai: Lá Zn bị oxi hóa tan thành Zn<sup>2+</sup> nên khối lượng giảm dần.",
    "id": 134
  },
  {
    "topicId": 6,
    "topicNum": 10,
    "src": "C15",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Sức điện động chuẩn của pin Galvani tạo bởi hai cặp oxi hóa–khử M<sup>m+</sup>/M (anode) và N<sup>n+</sup>/N (cathode) được tính theo công thức nào?",
    "options": [
      "E&deg;<sub>pin</sub> = E&deg;(N<sup>n+</sup>/N) − E&deg;(M<sup>m+</sup>/M).",
      "E&deg;<sub>pin</sub> = |E&deg;(M<sup>m+</sup>/M)| − |E&deg;(N<sup>n+</sup>/N)|.",
      "E&deg;<sub>pin</sub> = E&deg;(M<sup>m+</sup>/M) − E&deg;(N<sup>n+</sup>/N).",
      "E&deg;<sub>pin</sub> = E&deg;(N<sup>n+</sup>/N) + E&deg;(M<sup>m+</sup>/M)."
    ],
    "answer": 0,
    "brief": "Công thức chuẩn: E&deg;<sub>pin</sub> = E&deg;<sub>cathode</sub> − E&deg;<sub>anode</sub> = <b>E&deg;(N<sup>n+</sup>/N) − E&deg;(M<sup>m+</sup>/M)</b>.",
    "solution": "Luôn lấy thế điện cực chuẩn của cathode (cực dương, lớn hơn) trừ thế điện cực chuẩn của anode (cực âm, nhỏ hơn) → Chọn <b>A</b>.",
    "id": 135
  },
  {
    "topicId": 6,
    "topicNum": 11,
    "src": "D17",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Khi một pin Galvani hoạt động, quá trình hóa học xảy ra tại các điện cực là",
    "options": [
      "oxi hóa ở anode (cực âm), khử ở cathode (cực dương).",
      "khử ở anode (cực âm), oxi hóa ở cathode (cực dương).",
      "oxi hóa đồng thời ở cả hai điện cực.",
      "khử đồng thời ở cả hai điện cực."
    ],
    "answer": 0,
    "brief": "Quy tắc nhớ: <b>Anode – Oxi hóa (cực âm); Cathode – Khử (cực dương)</b>.",
    "solution": "Trong pin Galvani, anode mang dấu âm (−) xảy ra sự oxi hóa; cathode mang dấu dương (+) xảy ra sự khử → Chọn <b>A</b>.",
    "id": 136
  },
  {
    "topicId": 6,
    "topicNum": 12,
    "src": "E13",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Xét pin điện hóa Galvani Ni–Ag ở điều kiện chuẩn với phản ứng tổng quát: Ni(s) + 2Ag<sup>+</sup>(aq) &rarr; Ni<sup>2+</sup>(aq) + 2Ag(s). Bán phản ứng xảy ra tại cực dương (cathode) là",
    "options": [
      "Ni(s) &rarr; Ni<sup>2+</sup>(aq) + 2e<sup>−</sup>.",
      "Ni<sup>2+</sup>(aq) + 2e<sup>−</sup> &rarr; Ni(s).",
      "Ag<sup>+</sup>(aq) + 1e<sup>−</sup> &rarr; Ag(s).",
      "Ag(s) &rarr; Ag<sup>+</sup>(aq) + 1e<sup>−</sup>."
    ],
    "answer": 2,
    "brief": "Tại cực dương (cathode) xảy ra sự khử ion Ag<sup>+</sup>: <b>Ag<sup>+</sup>(aq) + 1e<sup>−</sup> &rarr; Ag(s)</b>.",
    "solution": "Trong pin Ni–Ag, tại anode là Ni &rarr; Ni<sup>2+</sup> + 2e<sup>−</sup>; tại cathode là quá trình khử Ag<sup>+</sup> + 1e<sup>−</sup> &rarr; Ag → Chọn <b>C</b>.",
    "id": 137
  },
  {
    "topicId": 6,
    "topicNum": 13,
    "src": "E14",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Khi pin Galvani Fe–Cu hoạt động, nhận định nào không đúng về vai trò của cầu muối?",
    "options": [
      "Giúp đóng kín mạch điện của pin.",
      "Duy trì sự trung hòa điện tích ở mỗi dung dịch điện li.",
      "Ngăn cách không cho hai dung dịch chất điện li trộn lẫn trực tiếp vào nhau.",
      "Cho dòng electron di chuyển từ cực âm sang cực dương qua cầu muối."
    ],
    "answer": 3,
    "brief": "<b>Electron không di chuyển qua cầu muối</b> (chỉ các ion dương/âm di chuyển trong cầu muối) → <b>D không đúng</b>.",
    "solution": "Dòng electron chỉ đi qua dây dẫn kim loại ở mạch ngoài. Bên trong cầu muối, các ion (cation, anion) di chuyển để dẫn điện và trung hòa điện tích.",
    "id": 138
  },
  {
    "topicId": 6,
    "topicNum": 14,
    "src": "E16",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Cho E&deg;(Al<sup>3+</sup>/Al) = −1,676 V; E&deg;(Fe<sup>2+</sup>/Fe) = −0,440 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V. Pin Galvani nào được thiết lập từ hai trong bốn cặp trên có sức điện động chuẩn bằng 1,239 V?",
    "options": [
      "Pin Al–Cu.",
      "Pin Fe–Ag.",
      "Pin Fe–Cu.",
      "Pin Al–Fe."
    ],
    "answer": 1,
    "brief": "E&deg;(Fe–Ag) = 0,799 − (−0,440) = <b>1,239 V</b> → Chọn <b>Pin Fe–Ag</b>.",
    "solution": "Tính nhanh sức điện động chuẩn các pin:<br>• Al–Cu: 0,340 − (−1,676) = 2,016 V.<br>• <b>Fe–Ag: 0,799 − (−0,440) = 1,239 V</b>.<br>• Fe–Cu: 0,340 − (−0,440) = 0,780 V.<br>• Al–Fe: −0,440 − (−1,676) = 1,236 V. → Chọn <b>B</b>.",
    "id": 139
  },
  {
    "topicId": 6,
    "topicNum": 15,
    "src": "E18",
    "type": "mcq",
    "isCalc": false,
    "isHard": true,
    "svg": "cd6_c15",
    "q": "Một nhóm học sinh lắp ráp pin quả chanh bằng cách cắm lá Zn và lá Cu không chạm nhau vào một quả chanh tươi, nối hai lá kim loại với vôn kế. Sau đó tháo vôn kế và nối hai điện cực với LED nhỏ (yêu cầu hiệu điện thế tối thiểu 1,5 V).<div class='svg-box' data-svg='cd6_c15'></div>Xét các phát biểu:<br>(a) Lá Zn là cực âm, tại đó Zn bị oxi hóa thành Zn<sup>2+</sup>.<br>(b) Tại bề mặt lá Cu (cực dương), xảy ra quá trình khử Cu<sup>2+</sup> thành Cu.<br>(c) Dịch nước chanh chứa citric acid là dung dịch chất điện li giúp ion di chuyển khép kín mạch.<br>(d) Để LED phát sáng, học sinh cần mắc nối tiếp ít nhất hai pin chanh như trên.<br>Số phát biểu đúng là",
    "options": [
      "1.",
      "2.",
      "3.",
      "4."
    ],
    "answer": 2,
    "brief": "Có <b>3</b> phát biểu đúng: (a), (c), (d). Ý (b) sai vì dịch chanh không có Cu<sup>2+</sup> — tại cực Cu xảy ra khử <b>H<sup>+</sup></b> tạo H<sub>2</sub>.",
    "solution": "• <b>(a) Đúng:</b> Zn (E&deg; âm) là cực âm, bị oxi hóa Zn &rarr; Zn<sup>2+</sup> + 2e<sup>−</sup>.<br>• (b) <b>Sai:</b> Trong dịch chanh chỉ có H<sup>+</sup> (từ acid hữu cơ), không có Cu<sup>2+</sup>; tại lá Cu xảy ra sự khử: 2H<sup>+</sup> + 2e<sup>−</sup> &rarr; H<sub>2</sub>&uarr;.<br>• <b>(c) Đúng:</b> Citric acid phân li thành ion dẫn điện.<br>• <b>(d) Đúng:</b> 1 pin đạt 0,85 V &lt; 1,5 V; 2 pin mắc nối tiếp cho 2 &times; 0,85 = 1,70 V &ge; 1,5 V → Đáp án <b>C (3)</b>.",
    "id": 140
  },
  {
    "topicId": 6,
    "topicNum": 16,
    "src": "F5",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Khi một pin điện hóa Galvani hoạt động, nhận định nào đúng về quá trình xảy ra tại các điện cực?",
    "options": [
      "Tại anode (cực âm) xảy ra oxi hóa, tại cathode (cực dương) xảy ra khử.",
      "Dòng electron ở mạch ngoài di chuyển từ cathode sang anode.",
      "Electron di chuyển xuyên qua cầu muối để trung hòa điện tích hai dung dịch.",
      "Tại anode (cực dương) xảy ra oxi hóa, tại cathode (cực âm) xảy ra khử."
    ],
    "answer": 0,
    "brief": "Ở pin Galvani: anode là cực âm (xảy ra oxi hóa), cathode là cực dương (xảy ra khử).",
    "solution": "Trong pin điện hóa Galvani tự phát: cực âm (−) là anode (oxi hóa), cực dương (+) là cathode (khử); electron đi từ anode sang cathode qua dây dẫn ngoài → Chọn <b>A</b>.",
    "id": 141
  },
  {
    "topicId": 6,
    "topicNum": 17,
    "src": "F9",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "svg": "cd6_c17",
    "q": "Dụng cụ nào cần bổ sung vào hệ được mô tả như sơ đồ để tạo thành pin Galvani hoạt động?<div class='svg-box' data-svg='cd6_c17'></div>",
    "options": [
      "Vôn kế.",
      "Nhiệt kế.",
      "Ampe kế.",
      "Cầu muối."
    ],
    "answer": 3,
    "brief": "Hai bình điện cực Zn/ZnSO<sub>4</sub> và Cu/CuSO<sub>4</sub> đang hở mạch bên trong dung dịch → cần bổ sung <b>cầu muối</b>.",
    "solution": "Hình vẽ thiếu cầu nối ion giữa hai cốc dung dịch ZnSO<sub>4</sub> và CuSO<sub>4</sub>. Cần lắp thêm <b>cầu muối</b> để khép kín mạch điện và trung hòa điện tích → Chọn <b>D</b>.",
    "id": 142
  },
  {
    "topicId": 6,
    "topicNum": 18,
    "src": "F13",
    "type": "mcq",
    "isCalc": true,
    "isHard": false,
    "q": "Thiết lập pin Galvani chuẩn từ hai cặp oxi hóa–khử Sn<sup>2+</sup>/Sn (E&deg; = −0,137 V) và Ag<sup>+</sup>/Ag (E&deg; = +0,799 V). Sức điện động chuẩn của pin có giá trị",
    "options": [
      "+1,461 V.",
      "−0,936 V.",
      "+0,662 V.",
      "+0,936 V."
    ],
    "answer": 3,
    "brief": "E&deg;<sub>pin</sub> = 0,799 − (−0,137) = <b>+0,936 V</b>.",
    "solution": "<ol><li>Vì −0,137 &lt; +0,799 nên Sn là anode (cực âm), Ag là cathode (cực dương).</li><li>E&deg;<sub>pin</sub> = E&deg;(Ag<sup>+</sup>/Ag) − E&deg;(Sn<sup>2+</sup>/Sn) = 0,799 − (−0,137) = <b>+0,936 V</b> → Chọn <b>D</b>.</li></ol>",
    "id": 143
  },
  {
    "topicId": 6,
    "topicNum": 19,
    "src": "AII.2",
    "type": "tf",
    "isCalc": true,
    "isHard": false,
    "q": "Xét pin Galvani Fe–Ag hoạt động ở điều kiện chuẩn, thiết lập từ hai điện cực chuẩn Fe<sup>2+</sup>/Fe (E&deg; = −0,440 V) và Ag<sup>+</sup>/Ag (E&deg; = +0,799 V), nối với nhau bằng cầu muối chứa dung dịch KNO<sub>3</sub> bão hòa.",
    "statements": [
      {
        "text": "Thanh Fe là cực âm (anode), thanh Ag là cực dương (cathode).",
        "answer": true,
        "explain": "<b>Đúng.</b> Vì E&deg;(Fe<sup>2+</sup>/Fe) = −0,440 V &lt; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V."
      },
      {
        "text": "Khi pin hoạt động, dòng electron ở mạch ngoài di chuyển từ thanh Ag sang thanh Fe.",
        "answer": false,
        "explain": "<b>Sai.</b> Electron di chuyển từ cực âm (<b>thanh Fe</b>) sang cực dương (<b>thanh Ag</b>)."
      },
      {
        "text": "Ion NO<sub>3</sub><sup>−</sup> từ cầu muối di chuyển vào dung dịch chứa điện cực Fe để trung hòa điện tích dương tăng thêm.",
        "answer": true,
        "explain": "<b>Đúng.</b> Ở cốc Fe sinh thêm ion dương Fe<sup>2+</sup> nên anion NO<sub>3</sub><sup>−</sup> đi vào cốc Fe."
      },
      {
        "text": "Sức điện động chuẩn của pin Galvani Fe–Ag là 0,359 V.",
        "answer": false,
        "explain": "<b>Sai.</b> E&deg;<sub>pin</sub> = 0,799 − (−0,440) = <b>1,239 V</b> (0,359 V là trừ nhầm dấu)."
      }
    ],
    "solution": "<b>Lưu ý phép trừ E&deg;<sub>pin</sub>:</b> E&deg;<sub>pin</sub> = E&deg;<sub>cathode</sub> − E&deg;<sub>anode</sub> = (+0,799) − (−0,440) = <b>1,239 V</b>.",
    "id": 144
  },
  {
    "topicId": 6,
    "topicNum": 20,
    "src": "BII.3",
    "type": "tf",
    "isCalc": true,
    "isHard": false,
    "q": "Biết thế điện cực chuẩn Cu<sup>2+</sup>/Cu và Sn<sup>2+</sup>/Sn lần lượt +0,340 V và −0,138 V. Sức điện động chuẩn của pin điện hóa được xác định từ giá trị thế điện cực chuẩn của hai cặp oxi hóa–khử tạo nên pin.",
    "statements": [
      {
        "text": "Ở điều kiện chuẩn, Cu<sup>2+</sup> có tính oxi hóa yếu hơn Sn<sup>2+</sup>.",
        "answer": false,
        "explain": "<b>Sai.</b> Vì +0,340 &gt; −0,138 nên Cu<sup>2+</sup> có tính oxi hóa <b>mạnh hơn</b> Sn<sup>2+</sup>."
      },
      {
        "text": "Sức điện động chuẩn của pin Galvani tạo bởi Cu<sup>2+</sup>/Cu và Sn<sup>2+</sup>/Sn là 0,202 V.",
        "answer": false,
        "explain": "<b>Sai.</b> E&deg;<sub>pin</sub> = 0,340 − (−0,138) = <b>0,478 V</b> (&ne; 0,202 V)."
      },
      {
        "text": "Khi Cu và Sn tiếp xúc nhau và cùng tiếp xúc môi trường có chất điện li, xảy ra ăn mòn điện hóa, Sn là anode nên bị ăn mòn trước Cu.",
        "answer": true,
        "explain": "<b>Đúng.</b> Sn có E&deg; âm hơn đóng vai trò anode (cực âm) bị oxi hóa và ăn mòn trước."
      },
      {
        "text": "Khi pin Sn–Cu hoạt động, khối lượng điện cực Sn giảm dần còn khối lượng điện cực Cu tăng dần.",
        "answer": true,
        "explain": "<b>Đúng.</b> Sn tan thành Sn<sup>2+</sup> (giảm khối lượng), còn Cu<sup>2+</sup> bị khử thành Cu bám lên cực Cu (tăng khối lượng)."
      }
    ],
    "solution": "E&deg;<sub>pin</sub>(Sn–Cu) = E&deg;(Cu<sup>2+</sup>/Cu) − E&deg;(Sn<sup>2+</sup>/Sn) = 0,340 − (−0,138) = <b>0,478 V</b>.",
    "id": 145
  },
  {
    "topicId": 6,
    "topicNum": 21,
    "src": "DII.2",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "svg": "cd6_c21",
    "q": "Một pin Galvani Fe–Ag hoạt động ở điều kiện chuẩn (25 &deg;C, 1 bar) được thiết lập như sơ đồ.<div class='svg-box' data-svg='cd6_c21'></div>Cho E&deg;(Fe<sup>2+</sup>/Fe) = −0,440 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V.",
    "statements": [
      {
        "text": "Trong pin, thanh Fe là cực âm (anode), Ag là cực dương (cathode); phản ứng tổng quát: Fe(s) + 2Ag<sup>+</sup>(aq) &rarr; Fe<sup>2+</sup>(aq) + 2Ag(s).",
        "answer": true,
        "explain": "<b>Đúng.</b> Fe bị oxi hóa ở anode, Ag<sup>+</sup> bị khử ở cathode."
      },
      {
        "text": "Khi pin hoạt động, electron ở mạch ngoài di chuyển từ Fe sang Ag, đồng thời K<sup>+</sup> từ cầu muối di chuyển sang cốc dung dịch AgNO<sub>3</sub>.",
        "answer": true,
        "explain": "<b>Đúng.</b> Electron đi Fe &rarr; Ag; ion Ag<sup>+</sup> bị tiêu thụ tại cốc AgNO<sub>3</sub> nên cation K<sup>+</sup> di chuyển sang cốc AgNO<sub>3</sub> để bù điện tích dương."
      },
      {
        "text": "Nếu thả trực tiếp một mẩu kim loại K (E&deg;(K<sup>+</sup>/K) = −2,924 V) vào dung dịch CuSO<sub>4</sub> dư thì K đẩy ngay ion Cu<sup>2+</sup> khỏi dung dịch muối tạo Cu màu đỏ.",
        "answer": false,
        "explain": "<b>Sai.</b> Kim loại kiềm K tác dụng mãnh liệt với H<sub>2</sub>O trước tạo KOH + H<sub>2</sub>&uarr;, sau đó KOH kết tủa Cu<sup>2+</sup> thành Cu(OH)<sub>2</sub> màu xanh lam (không tạo Cu)."
      },
      {
        "text": "Khi pin Fe–Ag phóng điện làm khối lượng thanh Fe giảm 2,8 gam thì thanh Ag tăng thêm 10,8 gam (toàn bộ Ag sinh ra đều bám hết vào thanh Ag).",
        "answer": true,
        "explain": "<b>Đúng.</b> n(Fe tan) = 2,8/56 = 0,05 mol &rArr; n(Ag bám) = 2 &times; 0,05 = 0,10 mol &rArr; m<sub>Ag</sub> = 0,10 &times; 108 = <b>10,8 gam</b>."
      }
    ],
    "solution": "<b>Giải thích ý c) và d):</b><br>• <b>Ý c):</b> Các kim loại kiềm/kiềm thổ mạnh như Na, K, Ca khi cho vào dung dịch muối sẽ khử H<sub>2</sub>O trước (2K + 2H<sub>2</sub>O &rarr; 2KOH + H<sub>2</sub>&uarr;), rồi OH<sup>−</sup> tạo kết tủa Cu(OH)<sub>2</sub> màu xanh, không đẩy ra Cu kim loại.<br>• <b>Ý d):</b> Fe &rarr; Fe<sup>2+</sup> + 2e<sup>−</sup> (n<sub>Fe</sub> = 2,8 / 56 = 0,05 mol &rArr; n<sub>e</sub> = 0,10 mol) &rArr; n<sub>Ag</sub> = 0,10 mol &rArr; m<sub>Ag tăng</sub> = 0,10 &times; 108 = <b>10,8 gam</b>.",
    "id": 146
  },
  {
    "topicId": 6,
    "topicNum": 22,
    "src": "FII.1",
    "type": "tf",
    "isCalc": false,
    "isHard": false,
    "svg": "cd6_c22",
    "q": "Pin Galvani Zn–Cu được biểu diễn ở hình dưới đây.<div class='svg-box' data-svg='cd6_c22'></div>",
    "statements": [
      {
        "text": "Khi pin hoạt động, khối lượng thanh Zn giảm dần, khối lượng thanh Cu tăng dần.",
        "answer": true,
        "explain": "<b>Đúng.</b> Zn tan thành Zn<sup>2+</sup> còn Cu<sup>2+</sup> bám thành Cu."
      },
      {
        "text": "Khi pin hoạt động, dòng electron di chuyển từ thanh Zn qua dây dẫn đến thanh Cu.",
        "answer": true,
        "explain": "<b>Đúng.</b> Electron đi từ cực âm (Zn) sang cực dương (Cu) qua mạch ngoài."
      },
      {
        "text": "Phản ứng hóa học xảy ra: Zn(s) + Cu<sup>2+</sup>(aq) &rarr; Zn<sup>2+</sup>(aq) + Cu(s).",
        "answer": true,
        "explain": "<b>Đúng.</b> Đây là phản ứng tổng cộng trong pin Galvani Zn–Cu."
      },
      {
        "text": "Cầu muối đóng vai trò khép kín mạch và trung hòa điện tích của dung dịch ở hai điện cực.",
        "answer": true,
        "explain": "<b>Đúng.</b> Các ion trong cầu muối di chuyển bù đắp chênh lệch điện tích ở hai bán pin."
      }
    ],
    "solution": "Cả 4 phát biểu đều mô tả đúng bản chất hoạt động của pin Galvani Zn–Cu chuẩn (E&deg;<sub>pin</sub> = 1,102 V).",
    "id": 147
  },
  {
    "topicId": 6,
    "topicNum": 23,
    "src": "FII.2",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "q": "Cho E&deg;(Fe<sup>2+</sup>/Fe) = −0,44 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,34 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,80 V. Xét hai pin điện hóa ở điều kiện chuẩn: pin (I) gồm Fe<sup>2+</sup>/Fe và Cu<sup>2+</sup>/Cu; pin (II) gồm Cu<sup>2+</sup>/Cu và Ag<sup>+</sup>/Ag.",
    "statements": [
      {
        "text": "Khi hai pin hoạt động, nồng độ ion Cu<sup>2+</sup> trong dung dịch ở cả hai pin đều giảm dần.",
        "answer": false,
        "explain": "<b>Sai.</b> Ở pin (I), Cu là cathode nên [Cu<sup>2+</sup>] <b>giảm</b>; nhưng ở pin (II), Cu là <b>anode</b> (Cu &rarr; Cu<sup>2+</sup> + 2e<sup>−</sup>) nên [Cu<sup>2+</sup>] <b>tăng dần</b>."
      },
      {
        "text": "Ở điều kiện chuẩn, kim loại Fe có thể khử ion Cu<sup>2+</sup> và ion Ag<sup>+</sup> trong dung dịch muối.",
        "answer": true,
        "explain": "<b>Đúng.</b> E&deg;(Fe<sup>2+</sup>/Fe) = −0,44 V nhỏ hơn cả +0,34 V và +0,80 V."
      },
      {
        "text": "Nối cực âm của pin (I) với cực dương của pin (II), sức điện động chuẩn của pin điện thu được là 1,24 V.",
        "answer": true,
        "explain": "<b>Đúng.</b> Cực âm pin (I) là Fe<sup>2+</sup>/Fe (−0,44 V), cực dương pin (II) là Ag<sup>+</sup>/Ag (+0,80 V) &rArr; E&deg; = 0,80 − (−0,44) = <b>1,24 V</b>."
      },
      {
        "text": "Tính oxi hóa của các ion tăng dần theo thứ tự Fe<sup>2+</sup>, Cu<sup>2+</sup>, Ag<sup>+</sup>.",
        "answer": true,
        "explain": "<b>Đúng.</b> −0,44 V &lt; +0,34 V &lt; +0,80 V."
      }
    ],
    "solution": "<b>Điểm bẫy ý a) &amp; ý c):</b><br>• Ở pin (I) Fe–Cu: phản ứng Fe + Cu<sup>2+</sup> &rarr; Fe<sup>2+</sup> + Cu &rArr; [Cu<sup>2+</sup>] giảm.<br>• Ở pin (II) Cu–Ag: phản ứng Cu + 2Ag<sup>+</sup> &rarr; Cu<sup>2+</sup> + 2Ag &rArr; [Cu<sup>2+</sup>] <b>tăng</b>.<br>• Khi ghép cực âm pin (I) [Fe] với cực dương pin (II) [Ag] thành pin Fe–Ag: E&deg; = +0,80 − (−0,44) = <b>1,24 V</b>.",
    "id": 148
  },
  {
    "topicId": 6,
    "topicNum": 24,
    "src": "AIII.4",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Cho E&deg;(Al<sup>3+</sup>/Al) = −1,676 V; E&deg;(Zn<sup>2+</sup>/Zn) = −0,762 V; E&deg;(Ni<sup>2+</sup>/Ni) = −0,257 V; E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V. Từ các cặp oxi hóa–khử trên, ghép thành pin Galvani có sức điện động chuẩn lớn nhất. Giá trị lớn nhất là bao nhiêu volt? (Làm tròn đến hàng phần trăm.)",
    "answer": "2,02",
    "accept": [
      "2,02",
      "2.02"
    ],
    "unit": "V",
    "solution": "<ol><li>Để sức điện động chuẩn lớn nhất, chọn cặp có E&deg; lớn nhất làm cathode (<b>Cu<sup>2+</sup>/Cu: +0,340 V</b>) và cặp có E&deg; nhỏ nhất làm anode (<b>Al<sup>3+</sup>/Al: −1,676 V</b>).</li><li>E&deg;<sub>max</sub> = 0,340 − (−1,676) = <b>2,016 V &approx; 2,02 V</b>.</li></ol>",
    "id": 149
  },
  {
    "topicId": 6,
    "topicNum": 25,
    "src": "BIII.3",
    "type": "short",
    "isCalc": false,
    "isHard": true,
    "svg": "cd6_c25",
    "q": "Một nhóm học sinh chế tạo pin chanh bằng cách cắm một thanh Zn và một thanh Cu vào quả chanh (không chạm nhau), nối hai thanh với vôn kế. Khi dùng hệ pin này thắp sáng LED hoạt động ở hiệu điện thế tối thiểu 1,5 V, đèn không sáng do sức điện động một pin chanh chỉ khoảng 0,9 V.<div class='svg-box' data-svg='cd6_c25'></div>Cho các phát biểu:<br>(a) Zn là cực âm (anode), bị oxi hóa thành Zn<sup>2+</sup> tan vào dịch quả chanh.<br>(b) Tại bề mặt Cu (cực dương), xảy ra khử Cu<sup>2+</sup> thành Cu bám vào điện cực.<br>(c) Có thể mắc nối tiếp hai hoặc ba pin chanh để LED phát sáng.<br>(d) Dịch nước chanh (chứa citric acid, ascorbic acid...) là chất điện li, cho ion di chuyển khép kín mạch điện.<br>(e) Nếu thay Zn bằng đinh Fe và giữ Cu, sức điện động pin chanh sẽ lớn hơn 0,9 V.<br>Số phát biểu đúng là bao nhiêu?",
    "answer": "3",
    "accept": [
      "3"
    ],
    "unit": "",
    "solution": "Xét 5 phát biểu:<br>• <b>(a) Đúng:</b> Zn là anode bị oxi hóa thành Zn<sup>2+</sup>.<br>• (b) <b>Sai:</b> Dịch chanh không chứa Cu<sup>2+</sup>; tại cực Cu xảy ra khử H<sup>+</sup> tạo khí H<sub>2</sub>.<br>• <b>(c) Đúng:</b> 2 pin mắc nối tiếp đạt ~1,8 V (&ge; 1,5 V) làm sáng đèn LED.<br>• <b>(d) Đúng:</b> Acid trong nước chanh là chất điện li dẫn ion.<br>• (e) <b>Sai:</b> Fe có tính khử yếu hơn Zn (E&deg;(Fe<sup>2+</sup>/Fe) = −0,44 V &gt; −0,76 V) nên hiệu điện thế pin Fe–Cu <b>nhỏ hơn</b> pin Zn–Cu.<br>&rArr; Có <b>3</b> phát biểu đúng: (a), (c), (d).",
    "id": 150
  },
  {
    "topicId": 6,
    "topicNum": 26,
    "src": "BIII.4",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Ở điều kiện chuẩn, pin Zn–Fe có sức điện động 0,323 V; pin Fe–Pb có sức điện động 0,321 V; pin Pb–Cu có sức điện động 0,459 V. Sức điện động chuẩn của pin Zn–Cu bằng bao nhiêu volt? (Không làm tròn trung gian; làm tròn kết quả đến hàng phần mười.)",
    "answer": "1,1",
    "accept": [
      "1,1",
      "1.1"
    ],
    "unit": "V",
    "solution": "<ol><li>Áp dụng tính chất cộng hiệu thế điện cực chuẩn (theo chiều giảm dần tính khử Zn &rarr; Fe &rarr; Pb &rarr; Cu):<br>E&deg;(Zn–Cu) = E&deg;(Cu<sup>2+</sup>/Cu) − E&deg;(Zn<sup>2+</sup>/Zn)<br>= [E&deg;(Fe) − E&deg;(Zn)] + [E&deg;(Pb) − E&deg;(Fe)] + [E&deg;(Cu) − E&deg;(Pb)]</li><li>E&deg;(Zn–Cu) = 0,323 + 0,321 + 0,459 = <b>1,103 V</b>.</li><li>Làm tròn đến hàng phần mười: <b>1,1</b>.</li></ol>",
    "id": 151
  },
  {
    "topicId": 6,
    "topicNum": 27,
    "src": "CIII.4",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Pin Galvani chuẩn Zn–Cu hoạt động và phóng dòng điện không đổi I = 0,5 A trong 193 phút. Hiệu suất phóng điện 100% (Zn = 65; q = I&middot;t = n<sub>e</sub>&middot;F; F = 96 500 C/mol). Sau thời gian trên, khối lượng điện cực anode (Zn) giảm bao nhiêu gam? (Làm tròn đến hàng phần trăm.)",
    "answer": "1,95",
    "accept": [
      "1,95",
      "1.95"
    ],
    "unit": "gam",
    "solution": "<ol><li>Đổi thời gian sang giây: t = 193 &times; 60 = <b>11 580 giây</b>.</li><li>Điện lượng truyền qua mạch: q = I&middot;t = 0,5 &times; 11 580 = <b>5790 C</b>.</li><li>Số mol electron nhường ở anode: n<sub>e</sub> = q / F = 5790 / 96 500 = <b>0,06 mol</b>.</li><li>Bán phản ứng tại anode: Zn &rarr; Zn<sup>2+</sup> + 2e<sup>−</sup> &rArr; n(Zn bị oxi hóa) = n<sub>e</sub> / 2 = <b>0,03 mol</b>.</li><li>Khối lượng thanh Zn giảm: m = 0,03 &times; 65 = <b>1,95 gam</b>.</li></ol>",
    "id": 152
  },
  {
    "topicId": 6,
    "topicNum": 28,
    "src": "DIII.4",
    "type": "short",
    "isCalc": true,
    "isHard": false,
    "q": "Cho E&deg;(Zn<sup>2+</sup>/Zn) = −0,76 V và E&deg;(Ag<sup>+</sup>/Ag) = +0,80 V. Tính sức điện động chuẩn (volt) của pin Galvani Zn–Ag.",
    "answer": "1,56",
    "accept": [
      "1,56",
      "1.56"
    ],
    "unit": "V",
    "solution": "<ol><li>Zn có E&deg; nhỏ hơn nên làm anode, Ag làm cathode.</li><li>E&deg;<sub>pin</sub> = E&deg;(Ag<sup>+</sup>/Ag) − E&deg;(Zn<sup>2+</sup>/Zn) = 0,80 − (−0,76) = <b>1,56 V</b>.</li></ol>",
    "id": 153
  },
  {
    "topicId": 6,
    "topicNum": 29,
    "src": "AIV.2",
    "type": "essay",
    "isCalc": true,
    "isHard": true,
    "q": "Xét pin Galvani Cu–Ag hoạt động ở điều kiện chuẩn. Biết E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V.",
    "parts": [
      {
        "label": "a)",
        "text": "Xác định cực âm (anode), cực dương (cathode); viết các quá trình xảy ra tại hai điện cực và phương trình hóa học của phản ứng xảy ra trong pin."
      },
      {
        "label": "b)",
        "text": "Sau một thời gian pin hoạt động, khối lượng thanh Cu giảm 1,28 gam. Tính khối lượng Ag bám thêm lên thanh Ag (giả sử toàn bộ Ag sinh ra đều bám hết vào điện cực)."
      }
    ],
    "solution": "<b>Hướng dẫn giải &amp; Đáp án chuẩn:</b><br><b>a) Điện cực &amp; các quá trình:</b><br>• Vì E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V &lt; E&deg;(Ag<sup>+</sup>/Ag) = +0,799 V nên:<br>&nbsp;&nbsp;– <b>Cực âm (anode):</b> thanh đồng (Cu). Quá trình oxi hóa: Cu(s) &rarr; Cu<sup>2+</sup>(aq) + 2e<sup>−</sup>.<br>&nbsp;&nbsp;– <b>Cực dương (cathode):</b> thanh bạc (Ag). Quá trình khử: Ag<sup>+</sup>(aq) + 1e<sup>−</sup> &rarr; Ag(s).<br>• Phương trình hóa học tổng quát: <b>Cu(s) + 2Ag<sup>+</sup>(aq) &rarr; Cu<sup>2+</sup>(aq) + 2Ag(s)</b>.<br><b>b) Tính khối lượng Ag bám thêm:</b><br>• n(Cu bị oxi hóa) = 1,28 / 64 = <b>0,02 mol</b>.<br>• Theo phương trình: n(Ag sinh ra) = 2 &times; n(Cu) = <b>0,04 mol</b>.<br>• Khối lượng Ag bám thêm lên thanh Ag: m<sub>Ag</sub> = 0,04 &times; 108 = <b>4,32 gam</b>.",
    "id": 154
  },
  {
    "topicId": 6,
    "topicNum": 30,
    "src": "DIV.2",
    "type": "essay",
    "isCalc": true,
    "isHard": true,
    "q": "Thiết lập một pin Galvani Zn–Cu ở điều kiện chuẩn (25 &deg;C, 1 bar) gồm thanh Zn nhúng trong ZnSO<sub>4</sub> 1 M và thanh Cu nhúng trong CuSO<sub>4</sub> 1 M, nối với cầu muối KCl bão hòa. Cho E&deg;(Zn<sup>2+</sup>/Zn) = −0,762 V và E&deg;(Cu<sup>2+</sup>/Cu) = +0,340 V.",
    "parts": [
      {
        "label": "a)",
        "text": "Xác định cực âm (anode), cực dương (cathode); viết quá trình oxi hóa ở anode, quá trình khử ở cathode và phương trình hóa học tổng quát của phản ứng xảy ra trong pin."
      },
      {
        "label": "b)",
        "text": "Tính sức điện động chuẩn của pin; nêu chiều di chuyển electron ở mạch ngoài và chiều di chuyển ion K<sup>+</sup>, Cl<sup>−</sup> từ cầu muối vào hai cốc dung dịch khi pin hoạt động."
      }
    ],
    "solution": "<b>Hướng dẫn giải &amp; Đáp án chuẩn:</b><br><b>a) Cấu tạo &amp; phản ứng:</b><br>• Vì −0,762 V &lt; +0,340 V:<br>&nbsp;&nbsp;– <b>Cực âm (anode): thanh Zn.</b> Quá trình oxi hóa: Zn(s) &rarr; Zn<sup>2+</sup>(aq) + 2e<sup>−</sup>.<br>&nbsp;&nbsp;– <b>Cực dương (cathode): thanh Cu.</b> Quá trình khử: Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> &rarr; Cu(s).<br>• Phương trình tổng quát: <b>Zn(s) + Cu<sup>2+</sup>(aq) &rarr; Zn<sup>2+</sup>(aq) + Cu(s)</b>.<br><b>b) Sức điện động chuẩn &amp; chiều chuyển dời:</b><br>• E&deg;<sub>pin</sub> = E&deg;(Cu<sup>2+</sup>/Cu) − E&deg;(Zn<sup>2+</sup>/Zn) = 0,340 − (−0,762) = <b>1,102 V</b>.<br>• Ở mạch ngoài: <b>electron</b> di chuyển từ cực âm (thanh Zn) qua dây dẫn sang cực dương (thanh Cu).<br>• Trong cầu muối KCl: ion <b>K<sup>+</sup></b> di chuyển vào cốc dung dịch <b>CuSO<sub>4</sub></b> (cathode); ion <b>Cl<sup>−</sup></b> di chuyển vào cốc dung dịch <b>ZnSO<sub>4</sub></b> (anode) để duy trì tính trung hòa điện.",
    "id": 155
  },
  {
    "topicId": 7,
    "topicNum": 1,
    "src": "A18",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Loại nguồn điện nào có ưu điểm thân thiện với môi trường do sản phẩm tạo thành chủ yếu là nước, thường dùng trong các tàu vũ trụ và ô tô điện thế hệ mới?",
    "options": [
      "Acquy chì.",
      "Pin nhiên liệu hydrogen–oxygen.",
      "Pin khô Zn–MnO<sub>2</sub>.",
      "Pin Mặt Trời."
    ],
    "answer": 1,
    "brief": "<b>Pin nhiên liệu hydrogen–oxygen</b> phản ứng tạo sản phẩm duy nhất là nước (2H<sub>2</sub> + O<sub>2</sub> &rarr; 2H<sub>2</sub>O), rất thân thiện môi trường.",
    "solution": "Pin nhiên liệu hydrogen–oxygen chuyển hóa trực tiếp hóa năng từ H<sub>2</sub> và O<sub>2</sub> thành điện năng, sản phẩm thải chỉ là H<sub>2</sub>O sạch, được dùng trong tàu vũ trụ và xe điện thế hệ mới.",
    "id": 156
  },
  {
    "topicId": 7,
    "topicNum": 2,
    "src": "B18",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Nhận định nào sau đây về pin nhiên liệu là không đúng?",
    "options": [
      "Pin nhiên liệu tạo ra điện năng nhờ năng lượng mặt trời.",
      "Khác với acquy, chất phản ứng của pin nhiên liệu phải được cung cấp liên tục từ nguồn bên ngoài.",
      "Một trong những hạn chế của pin nhiên liệu là sự lưu trữ nhiên liệu.",
      "Pin nhiên liệu biến đổi trực tiếp năng lượng hóa học thành điện năng."
    ],
    "answer": 0,
    "brief": "Pin nhiên liệu chuyển hóa <b>hóa năng</b> từ nhiên liệu (H<sub>2</sub>, ethanol…), không phải quang năng mặt trời → <b>A không đúng</b>.",
    "solution": "Pin Mặt Trời mới chuyển hóa quang năng thành điện năng; còn pin nhiên liệu là nguồn điện hóa học chuyển hóa trực tiếp hóa năng thành điện năng nhờ nhiên liệu và chất oxi hóa cấp liên tục từ ngoài.",
    "id": 157
  },
  {
    "topicId": 7,
    "topicNum": 3,
    "src": "C7",
    "type": "mcq",
    "isCalc": false,
    "isHard": true,
    "q": "Xét các nguồn điện phổ biến trong đời sống hiện đại (acquy chì, pin lithium-ion, pin nhiên liệu, pin Mặt Trời). Cho các nhận định:<br>(a) Acquy chì có ưu điểm giá thành rẻ, dòng phóng lớn nhưng nhược điểm là khối lượng nặng và chì độc hại.<br>(b) Pin lithium-ion có mật độ năng lượng cao, sạc lại được nhiều lần nên được dùng phổ biến trong điện thoại, xe điện.<br>(c) Pin Mặt Trời chuyển hóa trực tiếp quang năng thành điện năng và hoạt động dựa trên phản ứng oxi hóa–khử tự diễn biến.<br>(d) Khi cắm thanh Zn và Cu vào quả chanh, tại thanh Cu xảy ra quá trình khử ion H<sup>+</sup> (từ acid trong dịch chanh) tạo khí H<sub>2</sub>.<br>Số nhận định đúng là",
    "options": [
      "3.",
      "2.",
      "1.",
      "4."
    ],
    "answer": 0,
    "brief": "Có <b>3</b> nhận định đúng: (a), (b), (d). Ý (c) sai vì pin Mặt Trời hoạt động theo hiệu ứng quang điện bán dẫn, <b>không</b> dựa trên phản ứng oxi hóa–khử.",
    "solution": "• <b>(a) Đúng:</b> Acquy chì giá rẻ, cung cấp dòng khởi động lớn nhưng nặng và Pb độc hại.<br>• <b>(b) Đúng:</b> Pin Li-ion nhẹ, mật độ năng lượng cao, nạp xả nhiều chu kì.<br>• (c) <b>Sai:</b> Pin Mặt Trời dựa vào hiệu ứng quang điện ở tế bào bán dẫn (không có phản ứng hóa học).<br>• <b>(d) Đúng:</b> Tại cathode (Cu): 2H<sup>+</sup> + 2e<sup>−</sup> &rarr; H<sub>2</sub>. → Chọn <b>A (3)</b>.",
    "id": 158
  },
  {
    "topicId": 7,
    "topicNum": 4,
    "src": "D18",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Ưu điểm nổi bật của pin nhiên liệu hydrogen–oxygen so với động cơ đốt trong sử dụng xăng, dầu là",
    "options": [
      "sản phẩm thải ra chỉ là nước nên rất thân thiện với môi trường.",
      "không cần cung cấp nhiên liệu từ bên ngoài mà vẫn phát điện mãi mãi.",
      "không xảy ra phản ứng oxi hóa–khử trong quá trình phát điện.",
      "sinh ra lượng lớn khí CO<sub>2</sub> giúp tăng hiệu suất phát điện."
    ],
    "answer": 0,
    "brief": "Sản phẩm của phản ứng H<sub>2</sub> + O<sub>2</sub> trong pin nhiên liệu chỉ là <b>nước (H<sub>2</sub>O)</b>, không phát thải CO<sub>2</sub> hay khí độc.",
    "solution": "Động cơ đốt trong thải CO<sub>2</sub>, CO, NO<sub>x</sub>; pin nhiên liệu hydrogen–oxygen chỉ tạo H<sub>2</sub>O nên sạch với môi trường (nhưng vẫn cần cấp liên tục H<sub>2</sub>, O<sub>2</sub> và dựa vào phản ứng oxi hóa–khử).",
    "id": 159
  },
  {
    "topicId": 7,
    "topicNum": 5,
    "src": "F4",
    "type": "mcq",
    "isCalc": false,
    "isHard": false,
    "q": "Pin nhiên liệu hydrogen–oxygen đang được ứng dụng trên một số dòng xe ô tô thân thiện với môi trường. Khi so sánh đặc điểm hoạt động với các nguồn điện khác (acquy chì, pin Mặt Trời), phát biểu nào đúng?",
    "options": [
      "Khác với acquy chì phải nạp điện định kì, pin nhiên liệu có thể phát điện liên tục nếu được cung cấp H<sub>2</sub> và O<sub>2</sub> không ngừng từ bên ngoài.",
      "Trong pin nhiên liệu hydrogen, H<sub>2</sub> là chất oxi hóa và bị khử tại cực dương.",
      "Khi xả điện, sản phẩm thải ra của pin nhiên liệu hydrogen và acquy chì đều gây ô nhiễm kim loại nặng nghiêm trọng.",
      "Giống pin Mặt Trời, pin nhiên liệu không xảy ra phản ứng hóa học mà chuyển hóa trực tiếp quang năng thành điện năng."
    ],
    "answer": 0,
    "brief": "Pin nhiên liệu phát điện liên tục khi được nạp/cấp dòng nhiên liệu H<sub>2</sub> và O<sub>2</sub> từ bên ngoài.",
    "solution": "• <b>A đúng</b>.<br>• B sai: H<sub>2</sub> là chất khử bị oxi hóa tại cực âm (anode).<br>• C sai: Pin H<sub>2</sub>–O<sub>2</sub> chỉ tạo H<sub>2</sub>O, không gây ô nhiễm kim loại nặng.<br>• D sai: Pin nhiên liệu dựa vào phản ứng oxi hóa–khử chuyển hóa hóa năng thành điện năng.",
    "id": 160
  },
  {
    "topicId": 7,
    "topicNum": 6,
    "src": "BII.4",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "q": "Một loại pin cúc áo dùng trong đồng hồ và thiết bị nhỏ có phản ứng:<br>Zn(s) + Ag<sub>2</sub>O(s) + 2OH<sup>−</sup>(aq) &rarr; ZnO<sub>2</sub><sup>2−</sup>(aq) + 2Ag(s) + H<sub>2</sub>O(l).<br>Cho các bán phản ứng khử: ZnO<sub>2</sub><sup>2−</sup> + 2H<sub>2</sub>O + 2e<sup>−</sup> &rlhar; Zn + 4OH<sup>−</sup>, E&deg; = −1,216 V; Ag<sub>2</sub>O + H<sub>2</sub>O + 2e<sup>−</sup> &rlhar; 2Ag + 2OH<sup>−</sup>, E&deg; = +0,342 V. Pin chứa 0,49 gam kẽm, hoạt động đến khi 80% lượng kẽm bị tiêu thụ, ở cường độ 0,03 mA. Biết q = I&middot;t = n<sub>e</sub>&middot;F; F = 96 500 C/mol.",
    "statements": [
      {
        "text": "Sức điện động chuẩn của pin là 1,558 V.",
        "answer": true,
        "explain": "<b>Đúng.</b> E&deg;<sub>pin</sub> = E&deg;<sub>cathode</sub> − E&deg;<sub>anode</sub> = 0,342 − (−1,216) = <b>1,558 V</b>."
      },
      {
        "text": "Zn là điện cực âm, Ag<sub>2</sub>O là điện cực dương.",
        "answer": true,
        "explain": "<b>Đúng.</b> Zn có E&deg; nhỏ hơn bị oxi hóa (anode, cực âm); Ag<sub>2</sub>O có E&deg; lớn hơn bị khử (cathode, cực dương)."
      },
      {
        "text": "Khi pin hoạt động, tại cathode xảy ra quá trình: Zn + 4OH<sup>−</sup> &rarr; ZnO<sub>2</sub><sup>2−</sup> + 2H<sub>2</sub>O + 2e<sup>−</sup>.",
        "answer": false,
        "explain": "<b>Sai.</b> Đây là quá trình oxi hóa Zn nên xảy ra tại <b>anode</b> (cực âm), không phải cathode."
      },
      {
        "text": "Thời gian pin có thể hoạt động tối đa là 446,76 ngày (làm tròn đến hàng phần trăm).",
        "answer": true,
        "explain": "<b>Đúng theo bước làm tròn n<sub>Zn</sub> = 0,006 mol</b> (0,49&times;0,8/65 &approx; 0,006 &rArr; n<sub>e</sub> = 0,012 mol &rArr; t = 0,012&times;96500 / (0,03&times;10<sup>−3</sup> &times; 86400) = <b>446,76 ngày</b>)."
      }
    ],
    "solution": "<b>Hướng dẫn tính chi tiết ý d):</b><br>1. Khối lượng kẽm bị tiêu thụ: m<sub>Zn</sub> = 0,49 &times; 80% = <b>0,392 gam</b>.<br>2. Số mol kẽm tiêu thụ: n<sub>Zn</sub> = 0,392 / 65 = 0,00603 mol &approx; <b>0,006 mol</b>.<br>3. Số mol electron trao đổi: n<sub>e</sub> = 2 &times; 0,006 = <b>0,012 mol</b>.<br>4. Đổi I = 0,03 mA = 3 &times; 10<sup>−5</sup> A.<br>5. Thời gian hoạt động:<br>t = (n<sub>e</sub> &times; F) / I = (0,012 &times; 96 500) / (3 &times; 10<sup>−5</sup>) = 38 600 000 giây<br>Đổi sang ngày (chia cho 86 400 s/ngày): 38 600 000 / 86 400 = <b>446,76 ngày</b>.<br><i>(Ghi chú: Nếu không làm tròn n<sub>Zn</sub> ở bước 2 mà giữ nguyên 0,392/65 thì ra 449,05 ngày; đáp án chuẩn của đề làm tròn n<sub>Zn</sub> ≈ 0,006 mol.)</i>",
    "id": 161
  },
  {
    "topicId": 7,
    "topicNum": 7,
    "src": "CII.3",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "svg": "cd7_c7",
    "q": "Pin nhiên liệu hydrogen–oxygen sử dụng màng trao đổi proton (PEMFC) đang được phát triển cho các dòng xe điện thân thiện với môi trường. Cấu tạo và nguyên lí hoạt động minh họa ở hình.<div class='svg-box' data-svg='cd7_c7'></div>Phản ứng tổng cộng: 2H<sub>2</sub>(g) + O<sub>2</sub>(g) &rarr; 2H<sub>2</sub>O(l), &Delta;<sub>r</sub>H&deg;<sub>298</sub> = −571,6 kJ.",
    "statements": [
      {
        "text": "Bán phản ứng tại cathode: O<sub>2</sub>(g) + 4H<sup>+</sup>(aq) + 4e<sup>−</sup> &rarr; 2H<sub>2</sub>O(l); khi pin hoạt động, ion H<sup>+</sup> di chuyển qua màng PEM từ anode sang cathode.",
        "answer": true,
        "explain": "<b>Đúng.</b> H<sup>+</sup> sinh ra ở anode (2H<sub>2</sub> &rarr; 4H<sup>+</sup> + 4e<sup>−</sup>) xuyên qua màng PEM sang cathode kết hợp với O<sub>2</sub> và e<sup>−</sup> tạo H<sub>2</sub>O."
      },
      {
        "text": "Tại anode xảy ra oxi hóa khí H<sub>2</sub>, tại cathode xảy ra khử khí O<sub>2</sub>.",
        "answer": true,
        "explain": "<b>Đúng.</b> Anode oxi hóa H<sub>2</sub> (0 lên +1), cathode khử O<sub>2</sub> (0 xuống −2)."
      },
      {
        "text": "Một xe điện dùng PEMFC mang bình chứa 2,0 kg H<sub>2</sub> (H = 1), pin cung cấp công suất điện không đổi 20 kW (1 W = 1 J/s), hiệu suất chuyển hóa nhiệt lượng phản ứng thành điện năng 60%. Thời gian tối đa xe có thể chạy liên tục là 2,38 giờ (làm tròn đến hàng phần trăm).",
        "answer": true,
        "explain": "<b>Đúng.</b> n(H<sub>2</sub>) = 1000 mol &rArr; Q = 1000&times;285,8 = 285 800 kJ &rArr; E<sub>điện</sub> = 171 480 kJ &rArr; t = 171 480 / (20&times;3600) = <b>2,38 giờ</b>."
      },
      {
        "text": "Pin nhiên liệu PEMFC không phát thải khí nhà kính CO<sub>2</sub> khi vận hành và đạt hiệu suất chuyển hóa năng lượng cao hơn động cơ đốt trong, nhưng có hạn chế về chi phí xúc tác kim loại quý (Pt) và hạ tầng lưu trữ H<sub>2</sub>.",
        "answer": true,
        "explain": "<b>Đúng.</b> Đây là ưu – nhược điểm thực tế của công nghệ pin PEMFC."
      }
    ],
    "solution": "<b>Tính toán chi tiết ý c):</b><br>1. Số mol H<sub>2</sub> trong bình 2,0 kg (= 2000 g): n(H<sub>2</sub>) = 2000 / 2 = <b>1000 mol</b>.<br>2. Theo phản ứng 2H<sub>2</sub> + O<sub>2</sub> &rarr; 2H<sub>2</sub>O tỏa 571,6 kJ → đốt/oxi hóa 1 mol H<sub>2</sub> tỏa 571,6 / 2 = <b>285,8 kJ</b>.<br>3. Tổng nhiệt lượng lí thuyết: Q = 1000 &times; 285,8 = <b>285 800 kJ</b>.<br>4. Điện năng hữu ích tạo ra (H = 60%): A = 285 800 &times; 0,60 = <b>171 480 kJ</b>.<br>5. Công suất P = 20 kW = 20 kJ/s &rArr; thời gian t = 171 480 / 20 = 8574 giây = 8574 / 3600 = <b>2,3817 &approx; 2,38 giờ</b>.",
    "id": 162
  },
  {
    "topicId": 7,
    "topicNum": 8,
    "src": "EII.4",
    "type": "tf",
    "isCalc": true,
    "isHard": true,
    "svg": "cd7_c8",
    "q": "Acquy chì là nguồn điện hóa học thứ cấp dùng phổ biến trên xe máy và ô tô. Cấu tạo và nguyên lí hoạt động khi acquy chì phóng điện như hình.<div class='svg-box' data-svg='cd7_c8'></div>Phản ứng tổng quát: Pb(s) + PbO<sub>2</sub>(s) + 2H<sub>2</sub>SO<sub>4</sub>(aq) &rarr; 2PbSO<sub>4</sub>(s) + 2H<sub>2</sub>O(l). Biết PbSO<sub>4</sub> sinh ra ở điện cực nào đều bám chặt vào điện cực đó; khi nạp điện, phản ứng xảy ra theo chiều ngược lại.",
    "statements": [
      {
        "text": "Khi acquy chì phóng điện, cực âm là bản cực Pb xảy ra quá trình oxi hóa, cực dương là bản cực phủ PbO<sub>2</sub> xảy ra quá trình khử.",
        "answer": true,
        "explain": "<b>Đúng.</b> Pb (0 lên +2) bị oxi hóa ở cực âm; PbO<sub>2</sub> (+4 xuống +2) bị khử ở cực dương."
      },
      {
        "text": "Trong quá trình phóng điện, nồng độ H<sub>2</sub>SO<sub>4</sub> tăng dần và khối lượng cả hai bản cực đều giảm dần.",
        "answer": false,
        "explain": "<b>Sai.</b> Khi phóng điện, H<sub>2</sub>SO<sub>4</sub> bị tiêu thụ và sinh thêm H<sub>2</sub>O nên nồng độ H<sub>2</sub>SO<sub>4</sub> <b>giảm dần</b>; đồng thời Pb, PbO<sub>2</sub> chuyển thành PbSO<sub>4</sub> bám chặt nên khối lượng cả 2 bản cực đều <b>tăng dần</b>."
      },
      {
        "text": "Acquy chì có thể nạp lại điện nhiều lần, nhưng nếu thải bỏ bừa bãi không xử lí đúng quy định sẽ gây ô nhiễm môi trường và nguy cơ ngộ độc chì.",
        "answer": true,
        "explain": "<b>Đúng.</b> Chì là kim loại nặng rất độc, cần thu gom tái chế đúng quy trình."
      },
      {
        "text": "Khi nạp điện cho bình acquy bằng dòng điện không đổi I = 5,0 A trong 1,0 giờ (hiệu suất nạp điện 100%), khối lượng PbSO<sub>4</sub> bị tiêu thụ ở mỗi bản điện cực là 28,3 gam. (q = I&middot;t = n<sub>e</sub>&middot;F; t tính bằng giây, F = 96 500 C/mol; làm tròn đến hàng phần mười.)",
        "answer": true,
        "explain": "<b>Đúng.</b> q = 5&times;3600 = 18 000 C &rArr; n<sub>e</sub> = 18000/96500 &approx; 0,18653 mol &rArr; n(PbSO<sub>4</sub> mỗi cực) = n<sub>e</sub>/2 = 0,09326 mol &rArr; m = 0,09326 &times; 303 = <b>28,26 &approx; 28,3 gam</b>."
      }
    ],
    "solution": "<b>Tính toán chi tiết ý d):</b><br>1. Điện lượng nạp: q = I&middot;t = 5,0 &times; 3600 = <b>18 000 C</b>.<br>2. Số mol electron: n<sub>e</sub> = 18 000 / 96 500 = <b>0,18653 mol</b>.<br>3. Khi nạp điện, tại mỗi bản cực xảy ra sự chuyển hóa 1 mol PbSO<sub>4</sub> trao đổi 2 mol e:<br>• Cực âm: PbSO<sub>4</sub> + 2e<sup>−</sup> &rarr; Pb + SO<sub>4</sub><sup>2−</sup>.<br>• Cực dương: PbSO<sub>4</sub> + 2H<sub>2</sub>O &rarr; PbO<sub>2</sub> + 4H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup> + 2e<sup>−</sup>.<br>4. Vậy số mol PbSO<sub>4</sub> bị tiêu thụ ở <b>mỗi</b> bản cực: n = n<sub>e</sub> / 2 = 0,093264 mol.<br>5. M(PbSO<sub>4</sub>) = 207 + 32 + 64 = <b>303 g/mol</b> &rArr; m = 0,093264 &times; 303 = <b>28,26 &approx; 28,3 gam</b>.",
    "id": 163
  },
  {
    "topicId": 7,
    "topicNum": 9,
    "src": "AIII.6",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Một pin nhiên liệu hydrogen–oxygen cung cấp dòng điện không đổi có cường độ I = 20 A liên tục trong thời gian 96,5 phút. Biết hiệu suất sử dụng khí H<sub>2</sub> của pin đạt 80%. Khối lượng khí H<sub>2</sub> (tính theo gam) đã tiêu thụ trong khoảng thời gian trên là bao nhiêu?",
    "answer": "1,5",
    "accept": [
      "1,5",
      "1.5"
    ],
    "unit": "gam",
    "solution": "<ol><li>Đổi t = 96,5 &times; 60 = 5790 giây &rArr; q = I&middot;t = 20 &times; 5790 = <b>115 800 C</b>.</li><li>Số mol electron: n<sub>e</sub> = 115 800 / 96 500 = <b>1,2 mol</b>.</li><li>Tại anode (H<sub>2</sub> &rarr; 2H<sup>+</sup> + 2e<sup>−</sup>): n(H<sub>2</sub> phản ứng) = 1,2 / 2 = <b>0,6 mol</b>.</li><li>Vì hiệu suất sử dụng nhiên liệu đạt 80%: n(H<sub>2</sub> tiêu thụ) = 0,6 / 0,80 = <b>0,75 mol</b>.</li><li>Khối lượng H<sub>2</sub> tiêu thụ: m = 0,75 &times; 2 = <b>1,5 gam</b>.</li></ol>",
    "id": 164
  },
  {
    "topicId": 7,
    "topicNum": 10,
    "src": "BIII.5",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Pin nhiên liệu hydrogen tạo sản phẩm thân thiện với môi trường. Phản ứng khi pin hydrogen–oxygen phóng điện ở 25 &deg;C: 2H<sub>2</sub>(g) + O<sub>2</sub>(g) &rarr; 2H<sub>2</sub>O(l). Để tạo điện năng 1 kWh (3600 kJ) cần tiêu thụ m gam hydrogen với hiệu suất quá trình oxi hóa hydrogen 80%. Cho nhiệt tạo thành chuẩn của H<sub>2</sub>O(l) bằng −285,8 kJ/mol và giả thiết công sinh ra của pin theo đề bằng độ lớn biến thiên enthalpy phản ứng. Tính m (làm tròn đến hàng phần mười).",
    "answer": "31,5",
    "accept": [
      "31,5",
      "31.5"
    ],
    "unit": "gam",
    "solution": "<ol><li>1 mol H<sub>2</sub> tạo 1 mol H<sub>2</sub>O(l) giải phóng nhiệt lượng bằng <b>285,8 kJ</b>.</li><li>Theo giả thiết hiệu suất 80%, để thu được 3600 kJ điện năng cần nhiệt lượng phản ứng lí thuyết:<br>Q<sub>LT</sub> = 3600 / 0,80 = <b>4500 kJ</b>.</li><li>Số mol H<sub>2</sub> cần tiêu thụ: n(H<sub>2</sub>) = 4500 / 285,8 = <b>15,7453 mol</b>.</li><li>Khối lượng H<sub>2</sub>: m = 15,7453 &times; 2 = <b>31,49 &approx; 31,5 gam</b>.</li></ol>",
    "id": 165
  },
  {
    "topicId": 7,
    "topicNum": 11,
    "src": "DIII.6",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "q": "Một pin nhiên liệu hydrogen–oxygen cung cấp dòng điện không đổi I = 9,65 A liên tục trong 2,5 giờ với hiệu suất sử dụng nhiên liệu 75%. Tại anode: H<sub>2</sub> &rarr; 2H<sup>+</sup> + 2e<sup>−</sup>. Tính khối lượng hydrogen (gam) đã tiêu thụ (q = I&middot;t = n<sub>e</sub>&middot;F, t tính bằng giây, F = 96 500 C/mol).",
    "answer": "1,2",
    "accept": [
      "1,2",
      "1.2"
    ],
    "unit": "gam",
    "solution": "<ol><li>Đổi t = 2,5 &times; 3600 = <b>9000 giây</b>.</li><li>n<sub>e</sub> = (I&middot;t) / F = (9,65 &times; 9000) / 96 500 = <b>0,9 mol</b>.</li><li>n(H<sub>2</sub> phản ứng) = 0,9 / 2 = <b>0,45 mol</b>.</li><li>Với hiệu suất H = 75%: n(H<sub>2</sub> tiêu thụ) = 0,45 / 0,75 = <b>0,6 mol</b>.</li><li>m(H<sub>2</sub>) = 0,6 &times; 2 = <b>1,2 gam</b>.</li></ol>",
    "id": 166
  },
  {
    "topicId": 7,
    "topicNum": 12,
    "src": "EIII.6",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "svg": "cd7_c12",
    "q": "Pin nhiên liệu ethanol–oxygen hoạt động theo sơ đồ.<div class='svg-box' data-svg='cd7_c12'></div>Phản ứng tổng quát ở điều kiện chuẩn: C<sub>2</sub>H<sub>5</sub>OH(l) + 3O<sub>2</sub>(g) &rarr; 2CO<sub>2</sub>(g) + 3H<sub>2</sub>O(l), &Delta;<sub>r</sub>H&deg;<sub>298</sub> = −1366,8 kJ. Một pin nhiên liệu ethanol–oxygen dùng thắp sáng liên tục 6 bóng đèn LED (mỗi bóng công suất 5 W; 1 W = 1 J/s), tiêu thụ hết 92 gam ethanol. Biết 60% lượng nhiệt tỏa ra được chuyển thành điện năng cung cấp cho các bóng đèn. Thời gian thắp sáng liên tục là bao nhiêu giờ? (Không làm tròn trung gian; làm tròn cuối cùng đến hàng phần mười.)",
    "answer": "15,2",
    "accept": [
      "15,2",
      "15.2"
    ],
    "unit": "giờ",
    "solution": "<ol><li>Số mol ethanol (C<sub>2</sub>H<sub>5</sub>OH, M = 46): n = 92 / 46 = <b>2,0 mol</b>.</li><li>Tổng nhiệt lượng tỏa ra: Q = 2,0 &times; 1366,8 = <b>2733,6 kJ</b>.</li><li>Điện năng cung cấp cho 6 bóng LED (H = 60%):<br>A = 2733,6 &times; 0,60 = <b>1640,16 kJ = 1 640 160 J</b>.</li><li>Tổng công suất 6 bóng LED: P = 6 &times; 5 = <b>30 W = 30 J/s</b>.</li><li>Thời gian thắp sáng: t = 1 640 160 / 30 = 54 672 giây = 54 672 / 3600 = <b>15,187 &approx; 15,2 giờ</b>.</li></ol>",
    "id": 167
  },
  {
    "topicId": 7,
    "topicNum": 13,
    "src": "FIII.5",
    "type": "short",
    "isCalc": true,
    "isHard": true,
    "svg": "cd7_c13",
    "q": "Pin nhiên liệu hydrogen–oxygen sử dụng màng trao đổi proton được mô tả trong hình.<div class='svg-box' data-svg='cd7_c13'></div>Khi pin hoạt động ở điều kiện chuẩn (25 &deg;C, 1 bar), phản ứng tổng quát: 2H<sub>2</sub>(g) + O<sub>2</sub>(g) &rarr; 2H<sub>2</sub>O(l). Hệ pin cung cấp điện cho thiết bị hoạt động liên tục 5,0 giờ với cường độ dòng điện không đổi I = 19,3 A. Hiệu suất sử dụng nhiên liệu 80%. Khối lượng H<sub>2</sub> cần cung cấp là bao nhiêu gam? (q = I&middot;t = n<sub>e</sub>&middot;F; t tính bằng giây; F = 96 500 C/mol; không làm tròn trung gian, làm tròn cuối cùng đến hàng phần mười.)",
    "answer": "4,5",
    "accept": [
      "4,5",
      "4.5"
    ],
    "unit": "gam",
    "solution": "<ol><li>Đổi t = 5,0 &times; 3600 = <b>18 000 giây</b>.</li><li>n<sub>e</sub> = (I&middot;t) / F = (19,3 &times; 18 000) / 96 500 = <b>3,6 mol</b>.</li><li>Theo bán phản ứng 2H<sub>2</sub> &rarr; 4H<sup>+</sup> + 4e<sup>−</sup>: n(H<sub>2</sub> phản ứng) = 3,6 / 2 = <b>1,8 mol</b>.</li><li>Hiệu suất sử dụng nhiên liệu 80% &rArr; n(H<sub>2</sub> cần cung cấp) = 1,8 / 0,80 = <b>2,25 mol</b>.</li><li>Khối lượng H<sub>2</sub> cần cung cấp: m = 2,25 &times; 2 = <b>4,5 gam</b>.</li></ol>",
    "id": 168
  }
];
