const questions = [
  {
    text: "วิชาไหนที่เรียนแล้วสนุกและทำคะแนนได้ดีที่สุด?",
    options: [
      { text: "การงานอาชีพ", value: "manage" },
      { text: "คอมพิวเตอร์", value: "sci" },
      { text: "ฟิสิกส์/คณิตศาสตร์", value: "eng" },
      { text: "สังคมศึกษา/เศรษฐศาสตร์", value: "econ" },
      { text: "ภูมิศาสตร์", value: "marine" },
    ]
  },
  {
    text: "คุณคิดว่าตัวเองเป็นคนแบบไหน?",
    options: [
      { text: "ชอบเข้าสังคม/พูดเก่ง", value: "manage" },
      { text: "ชอบคิดอย่างเป็นระบบ/ขี้สงสัย", value: "sci" },
      { text: "ชอบลงมือทำ/สร้างสิ่งของ", value: "eng" },
      { text: "ชอบติดตามข่าวสาร/วางแผนการใช้เงินเสมอ", value: "econ" },
      { text: "ชอบความท้าทาย/ผจญภัย", value: "marine" },
    ]
  },
  {
    text: "คุณมักใช้วิธีไหนแก้ปัญหา?",
    options: [
      { text: "หารือกับทีมและแบ่งงาน", value: "manage" },
      { text: "ค้นหาข้อมูลทางอินเทอร์เน็ต/ใช้เทคโนโลยี", value: "sci" },
      { text: "ทดลองทำด้วยตัวเองจนกว่าจะสำเร็จ", value: "eng" },
      { text: "วิเคราะห์ต้นเหตุและหาวิธีที่คุ้มค่า", value: "econ" },
      { text: "ตั้งสติและทำตามขั้นตอนอย่างระมัดระวัง", value: "marine" }
    ]
  },
  {
    text: "คุณรู้สึกมั่นใจที่สุดเมื่อทำอะไร?",
    options: [
      { text: "นำเสนอหน้าชั้นเรียนหรือทำงานเป็นทีม", value: "manage" },
      { text: "ใช้โปรแกรมหรืออุปกรณ์เทคโนโลยีใหม่ๆ", value: "sci" },
      { text: "สร้างหรือแก้ไขสิ่งของด้วยมือ", value: "eng" },
      { text: "คำนวณงบประมาณหรือวิเคราะห์ข้อมูล", value: "econ" },
      { text: "ทำงานที่ต้องใช้ความแม่นยำและระเบียบวินัย", value: "marine" }
    ]
  },
  {
    text: "ความสามารถพิเศษที่คิดว่าตัวเองมีคืออะไร?",
    options: [
      { text: "การเจรจา/ประสานงาน", value: "manage" },
      { text: "การเขียนโปรแกรม/แก้ปัญหาด้วยเทคโนโลยี", value: "sci" },
      { text: "การคำนวณ/ออกแบบสร้างสิ่งประดิษฐ์", value: "eng" },
      { text: "การวิเคราะห์ข้อมูล/บริหารการเงิน", value: "econ" },
      { text: "การแก้ปัญหาเฉพาะหน้า/มีระเบียบวินัย", value: "marine" }
    ]
  },
  {
    text: "งานอดิเรกที่ชอบทำในเวลาว่างคืออะไร?",
    options: [
      { text: "จับกลุ่มพูดคุยกับเพื่อนๆ", value: "manage" },
      { text: "เล่นคอมพิวเตอร์/ทดลองทำสิ่งใหม่ๆ", value: "sci" },
      { text: "ประดิษฐ์สิ่งของ/ซ่อมแซมอุปกรณ์", value: "eng" },
      { text: "ติดตามข่าวเศรษฐกิจ", value: "econ" },
      { text: "ว่ายน้ำ/ออกกำลังกาย", value: "marine" },
    ]
  },
  {
    text: "คุณชอบเล่นเกมประเภทไหนมากที่สุด?",
    options: [
      { text: "เกมบริหาร/จำลองธุรกิจ (เช่น SimCity, Restaurant Empire)", value: "manage" },
      { text: "เกมปริศนาหรือเกมที่ต้องใช้ตรรกะ (เช่น Sudoku, Portal)", value: "sci" },
      { text: "เกมก่อสร้าง/ออกแบบ (เช่น Minecraft, Factorio)", value: "eng" },
      { text: "เกมซื้อขาย/ลงทุน (เช่น Monopoly, Stock Market Simulator)", value: "econ" },
      { text: "เกมผจญภัย/สำรวจ (เช่น Sea of Thieves, Subnautica)", value: "marine" }
    ]
  },
  {
    text: "คุณถ้าต้องเลือกอ่านหนังสือสักเรื่องนึงจะเลือกอ่านเกี่ยวกับเรื่องอะไร?",
    options: [
      { text: "หนังสือธุรกิจ/การบริหาร", value: "manage" },
      { text: "เทคโนโลยี/การทดลอง", value: "sci" },
      { text: "การประดิษฐ์/นวัตกรรมผลิตภัณฑ์", value: "eng" },
      { text: "การลงทุน/เศรษฐกิจโลก", value: "econ" },
      { text: "การผจญภัย/การเดินเรือ", value: "marine" },
    ]
  },
  {
    text: "อาชีพไหนที่ดูน่าสนใจที่สุด?",
    options: [
      { text: "ผู้จัดการ/นักการตลาด", value: "manage" },
      { text: "โปรแกรมเมอร์/นักพัฒนาเกม", value: "sci" },
      { text: "วิศวกร/นักออกแบบผลิตภัณฑ์", value: "eng" },
      { text: "นักวิเคราะห์การเงิน/เจ้าหน้าที่บริหารกองทุน", value: "econ" },
      { text: "นายเรือ/วิศวกรทางทะเล", value: "marine" },
    ]
  },
  {
    text: "สภาพแวดล้อมการทำงานในฝันเป็นแบบไหน?",
    options: [
      { text: "ออฟฟิศ/บริษัท", value: "manage" },
      { text: "สามารถทำงานทางไกลได้/ห้องทดลอง", value: "sci" },
      { text: "โรงงาน/สถานที่ก่อสร้าง", value: "eng" },
      { text: "สถาบันการเงิน", value: "econ" },
      { text: "เรือ/ท่าเรือ", value: "marine" },
    ]
  },
  {
    text: "คุณชอบทำงานแบบไหนมากที่สุด?",
    options: [
      { text: "งานที่ต้องสื่อสารกับคนเยอะๆ", value: "manage" },
      { text: "งานที่ใช้ความคิดสร้างสรรค์และเทคโนโลยี", value: "sci" },
      { text: "งานที่ต้องลงมือทำจริง", value: "eng" },
      { text: "งานที่ต้องคำนวณ/วางแผนอย่างมีระบบ", value: "econ" },
      { text: "งานที่ท้าทายและมีกฎระเบียบชัดเจน", value: "marine" }
    ]
  },
  {
    text: "ถ้ามีโอกาสไปดูงาน จะเลือกไปที่ไหน?",
    options: [
      { text: "บริษัทชั้นนำ/องค์กรธุรกิจ", value: "manage" },
      { text: "บริษัทเทคโนโลยี/สตาร์ทอัพ", value: "sci" },
      { text: "โรงงานอุตสาหกรรม", value: "eng" },
      { text: "ตลาดหลักทรัพย์/สถาบันการเงิน", value: "econ" },
      { text: "ท่าเรือ/สถานที่ทางทะเล", value: "marine" },
    ]
  },
  {
    text: "จบแล้วอยากเรียนเกี่ยวกับอะไร?",
    options: [
      { text: "การบริหารองค์กร การตลาดดิจิทัล และการเป็นผู้ประกอบการ", value: "manage" },
      { text: "วิทยาการข้อมูล ปัญญาประดิษฐ์ และนวัตกรรมเทคโนโลยี", value: "sci" },
      { text: "การออกแบบวิศวกรรม และระบบอัตโนมัติ", value: "eng" },
      { text: "การเงินการลงทุน เศรษฐกิจโลก และการวิเคราะห์ตลาด", value: "econ" },
      { text: "การขนส่งทางทะเล วิศวกรรมเรือ และการจัดการโลจิสติกส์", value: "marine" },
    ]
  },
  {
    text: "ทักษะไหนที่อยากเรียนรู้เพิ่มไหม?",
    options: [
      { text: "การเป็นผู้นำ/การเจรจา", value: "manage" },
      { text: "การเขียนโปรแกรม/AI", value: "sci" },
      { text: "การออกแบบ/ใช้เครื่องมือช่าง", value: "eng" },
      { text: "การวิเคราะห์การลงทุน", value: "econ" },
      { text: "ความรู้ทางทะเล/ระบบเครื่องกลเรือ", value: "marine" },
    ]
  },
  {
    text: "ปัจจัยสำคัญในการเลือกคณะคืออะไร?",
    options: [
      { text: "โอกาสในการทำงานและรายได้", value: "manage" },
      { text: "ความทันสมัยของสาขาวิชา", value: "sci" },
      { text: "การได้ลงมือปฏิบัติจริง", value: "eng" },
      { text: "ความมั่นคงของอาชีพ", value: "econ" },
      { text: "ความพิเศษของสาขาวิชา", value: "marine" },
    ]
  },
  {
    text: "หากพบอุปกรณ์ที่ไม่รู้จักในห้อง คุณจะทำอย่างไร?",
    options: [
      { text: "ถ่ายรูปและสอบถามผู้อื่น", value: "manage" },
      { text: "ศึกษาด้วยตนเองโดยค้นหาข้อมูลทางอินเทอร์เน็ตหรือคู่มือ", value: "sci" },
      { text: "ลองใช้งานด้วยตัวเอง", value: "eng" },
      { text: "ประเมินมูลค่าและความเป็นไปได้ในการใช้งาน", value: "econ" },
      { text: "ตรวจสอบความปลอดภัยก่อนแล้วปฏิบัติตามคู่มือขั้นตอน", value: "marine" }
    ]
  },
  {
    text: "หากพบว่าของใช้ในบ้านชำรุด (เช่น พัดลมไม่ทำงาน) คุณจะทำอย่างไร?",
    options: [
      { text: "โทรหาช่างหรือหาบริการซ่อมที่คุ้มค่า", value: "manage" },
      { text: "ค้นหาวิธีแก้ไขในอินเทอร์เน็ตหรือยูทูป", value: "sci" },
      { text: "ลองแกะดูและซ่อมเองด้วยเครื่องมือที่มี", value: "eng" },
      { text: "คำนวณว่าซ่อมหรือซื้อใหม่ดีกว่ากัน", value: "econ" },
      { text: "ตรวจสอบคู่มือและทำตามขั้นตอนการซ่อมอย่างระมัดระวัง", value: "marine" }
    ]
  },
  {
    text: "สมมติคุณชนะการแข่งขันได้เงินรางวัล 100,000 บาท คุณจะจัดการอย่างไร?",
    options: [
      { text: "วางแผนใช้เงินเพื่อสร้างเครือข่ายธุรกิจ", value: "manage" },
      { text: "ซื้ออุปกรณ์เทคโนโลยีเพื่อพัฒนาทักษะ", value: "sci" },
      { text: "ลงทุนสร้างสิ่งประดิษฐ์หรือนวัตกรรม", value: "eng" },
      { text: "ศึกษาการลงทุนที่ให้ผลตอบแทนดีที่สุด", value: "econ" },
      { text: "เก็บออมเพื่อใช้ในโอกาสพิเศษหรือการเดินทาง", value: "marine" }
    ]
  },
  {
    text: "ในการทำงานกลุ่ม คุณและเพื่อนต้องรีบงานเพื่อส่งให้ทัน 1 สัปดาห์ แต่มีปัญหาความคิดเห็นไม่ตรงกันและงานไม่คืบหน้า คุณจะจัดการอย่างไร?",
    options: [
      { text: "เรียกประชุมทีมเพื่อฟังทุกความเห็น แล้วแบ่งบทบาทตามความถนัดของแต่ละคน", value: "manage" },
      { text: "สร้างระบบออนไลน์สำหรับแชร์ไฟล์งานและติดตามความคืบหน้า", value: "sci" },
      { text: "รับหน้าที่ส่วนที่ยากที่สุดมาทำเอง และให้เพื่อนช่วยส่วนที่เหลือ", value: "eng" },
      { text: "คิดว่าส่วนไหนสำคัญที่สุดและโฟกัสที่ส่วนนั้นก่อน", value: "econ" },
      { text: "จัดตารางทำงานแบบชัดเจนและย้ำให้ทุกคนปฏิบัติตาม", value: "marine" }
    ]
  },
  {
    text: "ถ้าคุณต้องเสนอหัวข้อโปรเจคจบคุณจะเสนอหัวข้ออะไร",
    options: [
      { text: "แพลตฟอร์มบริหารธุรกิจ SME แบบอัตโนมัติ", value: "manage" },
      { text: "ระบบแนะนำเส้นทางสู่อนาคตระบบแนะนำคณะสาขา", value: "sci" },
      { text: "หุ่นยนต์เก็บขยะอัจฉริยะ", value: "eng" },
      { text: "ทฤษฎีและหลักฐานเชิง ประจักษ์ของประเทศในกลุ่ม ASEAN-4", value: "econ" },
      { text: "ระบบนำทางเรืออัจฉริยะประหยัดพลังงาน", value: "marine" }
    ]
  },
];

let current = 0;
let scores = { sci: 0, manage: 0, eng: 0, econ: 0, marine: 0 };

// ระบบคีย์เวิร์ดสำหรับแยกสาขาย่อย
const majorKeywords = {
  sci: {
    "วิทยาการคอมพิวเตอร์": ["เขียนโปรแกรม", "อัลกอริทึม", "ซอฟต์แวร์", "พัฒนาแอป", "คอมพิวเตอร์"],
    "เทคโนโลยีสารสนเทศ": ["ระบบเครือข่าย", "ฐานข้อมูล", "คลาวด์", "ไซเบอร์", "เทคโนโลยี"],
    "วิทยาการวิเคราะห์ข้อมูลและคณิตศาสตร์ประกันภัย": ["ข้อมูลใหญ่", "Data", "วิเคราะห์", "Machine Learning", "AI"],
    "วิทยาการและเทคโนโลยีดิจิทัล": ["นวัตกรรม", "เทคโนโลยีใหม่", "ดิจิทัล", "IoT", "บล็อกเชน"],
    "ฟิสิกส์": ["ฟิสิกส์", "ควอนตัม", "พลังงาน", "แสง", "คลื่น"],
    "วิทยาศาสตร์และเทคโนโลยีเคมีประยุกต์": ["เคมี", "วัสดุ", "พอลิเมอร์", "นาโน", "สารเคมี"],
    "วิทยาศาสตร์และเทคโนโลยีสิ่งแวดล้อม": ["สิ่งแวดล้อม", "พลังงานสะอาด", "นิเวศ", "อนุรักษ์", "มลพิษ"]
  },
  manage: {
    "การจัดการ": ["บริหาร", "องค์กร", "กลยุทธ์", "ผู้นำ", "การตัดสินใจ"],
    "การเงินและการลงทุน": ["การลงทุน", "หุ้น", "กองทุน", "การเงิน", "Portfolio"],
    "การตลาดดิจิทัลและการสร้างตรา": ["แบรนด์", "โซเชียล", "ดิจิทัล", "โฆษณา", "ลูกค้า"],
    "ธุรกิจระหว่างประเทศ": ["ส่งออก", "นำเข้า", "ต่างประเทศ", "Global", "วัฒนธรรม"],
    "การจัดการโลจิสติกส์": ["ซัพพลาย", "โซ่อุปทาน", "ขนส่ง", "คลังสินค้า", "กระจายสินค้า"],
    "การจัดการอุตสาหกรรมการบริการ": ["บริการ", "โรงแรม", "ท่องเที่ยว", "บริการอาหาร", "Hospitality"]
  },
  eng: {
    "วิศวกรรมอุตสาหการ": ["โรงงาน", "ผลิต", "ประสิทธิภาพ", "กระบวนการ", "Quality"],
    "วิศวกรรมไฟฟ้าและอิเล็กทรอนิกส์": ["ไฟฟ้า", "อิเล็กทรอนิกส์", "วงจร", "พลังงาน", "มอเตอร์"],
  },
  econ: {
    "เศรษฐศาสตร์บัณฑิต": ["เศรษฐศาสตร์", "มหภาค", "จุลภาค", "นโยบาย", "การคลัง"],
  },
  marine: {
    "วิศวกรรมต่อเรือและวิศวกรรมสมุทรศาสตร์": ["ออกแบบเรือ", "โครงสร้างเรือ", "Hydrodynamics", "เรือเดินสมุทร"],
    "วิศวกรรมเครื่องกลเรือ": ["เครื่องยนต์เรือ", "ระบบขับเคลื่อน", "พลังงานเรือ", "ห้องเครื่อง"],
    "วิทยาศาสตร์การเดินเรือ": ["เดินเรือ", "GPS", "แผนที่", "เรดาร์", "การนำทาง"],
    "การขนส่งทางทะเล": ["โลจิสติกส์", "ท่าเรือ", "Container", "Shipping", "Supply Chain"]
  }
};

function analyzeMajor(selectedOptions, faculty) {
  const majorScores = {};
  const majors = Object.keys(majorKeywords[faculty] || {});
  
  majors.forEach(major => {
    majorScores[major] = 0;
  });

  selectedOptions.forEach(option => {
    majors.forEach(major => {
      majorKeywords[faculty][major].forEach(keyword => {
        if (option.text.includes(keyword)) {
          majorScores[major]++;
        }
      });
    });
  });

  const sortedMajors = Object.entries(majorScores).sort((a, b) => b[1] - a[1]);
  return sortedMajors.length > 0 ? sortedMajors[0][0] : null;
}

function showQuestion() {
  const q = questions[current];
  document.getElementById("question").innerText = q.text;
  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";
  q.options.forEach(opt => {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="radio" name="opt" value="${opt.value}">
      ${opt.text}
    `;
    choicesDiv.appendChild(label);
  });
  const progress = ((current + 1) / questions.length) * 100;
  document.getElementById("progress").style.width = `${progress}%`;
}

function nextQuestion() {
  const selected = document.querySelector('input[name="opt"]:checked');
  if (!selected) return alert("กรุณาเลือกตัวเลือกก่อน");
  scores[selected.value]++;
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("progress").classList.add("hidden");
  document.getElementById("questionBox").classList.add("hidden");
  document.getElementById("resultBox").classList.remove("hidden");

  // เก็บตัวเลือกที่ผู้ใช้เลือกทั้งหมด
  const selectedOptions = [];
  const radioInputs = document.querySelectorAll('input[name="opt"]:checked');
  radioInputs.forEach(input => {
    const question = questions.find(q => q.options.some(opt => opt.value === input.value));
    const selectedOption = question.options.find(opt => opt.value === input.value);
    selectedOptions.push(selectedOption);
  });

  // หาคณะที่ได้คะแนนสูงสุด
  const topFaculty = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  
  // วิเคราะห์สาขาย่อย
  const recommendedMajor = analyzeMajor(selectedOptions, topFaculty);
  
  const map = {
    sci: "คณะวิทยาศาสตร์",
    manage: "คณะวิทยาการจัดการ",
    eng: "คณะวิศวกรรมศาสตร์",
    econ: "คณะเศรษฐศาสตร์",
    marine: "คณะพาณิชยนาวีนานาชาติ"
  };

  const facultyMap = {
    sci: [
      { name: "วิทยาการคอมพิวเตอร์", score: 10, link:"https://sci.src.ku.ac.th/program/computer-science/" }, 
      { name: "เทคโนโลยีสารสนเทศ", score: 9, link:"https://sci.src.ku.ac.th/program/information-technology/"  },
      { name: "วิทยาการวิเคราะห์ข้อมูลและคณิตศาสตร์ประกันภัย", score: 8, link:"https://sci.src.ku.ac.th/program/data-analytics-and-actuarial-science/" },
      { name: "วิทยาการและเทคโนโลยีดิจิทัล", score: 7, link:"https://sci.src.ku.ac.th/program/digital-science-and-technology/" },
      { name: "ฟิสิกส์", score: 6, link:"https://sci.src.ku.ac.th/program/physics/" },
      { name: "วิทยาศาสตร์และเทคโนโลยีเคมีประยุกต์", score: 5, link:"https://sci.src.ku.ac.th/program/applied-chemical-science-and-technology/" },
      { name: "วิทยาศาสตร์และเทคโนโลยีสิ่งแวดล้อม", score: 4, link:"https://sci.src.ku.ac.th/program/environmental-science-and-technology/" }
    ],
    manage: [
      { name: "การจัดการ", score: 10, link:"https://ms.src.ku.ac.th/course-bachelor/" },
      { name: "การเงินและการลงทุน", score: 9, link:"https://ms.src.ku.ac.th/course-bachelor/" }, 
      { name: "การตลาดดิจิทัลและการสร้างตรา", score: 8, link:"https://ms.src.ku.ac.th/course-bachelor/" },
      { name: "ธุรกิจระหว่างประเทศ", score: 7, link:"https://ms.src.ku.ac.th/course-bachelor/" },
      { name: "การจัดการโลจิสติกส์", score: 6, link:"https://ms.src.ku.ac.th/course-bachelor/" },
      { name: "การจัดการอุตสาหกรรมการบริการ", score: 5, link:"https://ms.src.ku.ac.th/course-bachelor/" }
    ],
    eng: [
      { name: "วิศวกรรมอุตสาหการ", score: 9, link:"https://www.eng.src.ku.ac.th/th/วิศวกรรมอุตสาหการและระ/" },
      { name: "วิศวกรรมไฟฟ้าและอิเล็กทรอนิกส์", score: 8, link:"https://www.eng.src.ku.ac.th/th/วิศวกรรมไฟฟ้า/" },
      { name: "วิศวกรรมเครื่องกล", score: 7, link:"https://www.eng.src.ku.ac.th/th/วิศวกรรมเครื่องกล/" },
      { name: "วิศวกรรมโยธา", score: 6, link:"https://www.eng.src.ku.ac.th/th/วิศวกรรมโยธา/" },
      { name: "วิศวกรรมคอมพิวเตอร์", score: 5, link:"https://www.eng.src.ku.ac.th/th/วิศวกรรมคอมพิวเตอร์/" }
    ],
    econ: [
      { name: "เศรษฐศาสตร์บัณฑิต", score: 9, link:"https://econ.src.ku.ac.th/economics/course.php?id=3" },
      { name: "การเงินการลงทุน", score: 8, link:"https://econ.src.ku.ac.th/finance/course.php?id=3" },
      { name: "เศรษฐกิจระหว่างประเทศ", score: 7, link:"https://econ.src.ku.ac.th/international/course.php?id=3" }
    ],
    marine: [
      { name: "วิศวกรรมต่อเรือและวิศวกรรมสมุทรศาสตร์", score: 9, link:"https://ims.src.ku.ac.th/2020/th/หลักสูตร/หลักสูตรปริญญาตรี/วศ-บ-วิศวกรรมต่อเรือและวิศวกรรมสมุทรศาสตร์/" },
      { name: "วิศวกรรมเครื่องกลเรือ", score: 8, link:"https://ims.src.ku.ac.th/2020/th/หลักสูตร/หลักสูตรปริญญาตรี/วศ-บ-วิศวกรรมเครื่องกลเรือ/" },
      { name: "วิทยาศาสตร์การเดินเรือ", score: 7, link:"https://ims.src.ku.ac.th/2020/th/หลักสูตร/หลักสูตรปริญญาตรี/วท-บ-วิทยาศาสตร์การเดินเรือ/" },
      { name: "การขนส่งทางทะเล", score: 6, link:"https://ims.src.ku.ac.th/2020/th/หลักสูตร/หลักสูตรปริญญาตรี/วท-บ-การขนส่งทางทะเล/" }
    ]
  };

  // หาข้อมูลสาขาที่แนะนำ
  let bestMajor;
  if (recommendedMajor) {
    bestMajor = facultyMap[topFaculty].find(m => m.name === recommendedMajor) || facultyMap[topFaculty][0];
  } else {
    bestMajor = facultyMap[topFaculty].sort((a, b) => b.score - a.score)[0];
  }

  // แสดงผลลัพธ์แบบกระชับ
  document.getElementById("result").innerHTML = `
    <div class="result-container">
      <p>คณะ: ${map[topFaculty]}</p>
      <p>สาขาที่แนะนำ: ${bestMajor.name}</p>
    </div>
  `;

  // ตั้งค่าให้ปุ่มลิงก์ไปยังหน้าสาขาที่เกี่ยวข้อง
  const facultyBtn = document.getElementById("goToFacultyBtn");
  facultyBtn.onclick = () => {
    window.location.href = bestMajor.link;
  };
}

function restartQuiz() {
  current = 0;
  scores = { sci: 0, manage: 0, eng: 0, econ: 0, marine: 0 };
  document.getElementById("resultBox").classList.add("hidden");
  document.getElementById("questionBox").classList.remove("hidden");
  showQuestion();
}

// เริ่มต้นแสดงคำถามแรก
showQuestion();
  
  