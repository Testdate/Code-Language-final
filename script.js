/* script.js — เนื้อหาและการทำงานของเว็บ
   NAV      = เมนูด้านบน
   COURSES  = ชื่อบทเรียนของแต่ละภาษา
   LESSONS  = เนื้อหาและโค้ดตัวอย่างในแต่ละบท
   QBANK/GEN = ข้อสอบ (คลังข้อสอบตายตัว + ตัวสร้างโจทย์ใหม่ทุกครั้ง) ดูรายละเอียดที่ส่วนแบบทดสอบ
   FIGS     = รูปตัวอย่างประกอบบทเรียน (SVG)   LVIDEOS = คลิปสอนท้ายบทเรียนแต่ละภาษา
   VIDEOS   = คลิปสอนเครื่องมือในหน้าหลัก (ใส่รหัสวิดีโอ YouTube)
   P.about  = หน้าเกี่ยวกับเว็บไซต์ (ใส่ชื่อผู้จัดทำที่นี่) */
var NAV=[["home","หน้าหลัก"],["intro","แนะนำเว็บไซต์"],["html","HTML"],["css","CSS"],["js","JavaScript"],["py","Python"],["playground","ทดลองเขียนโค้ด"],["quiz","แบบทดสอบ"],["about","เกี่ยวกับเว็บไซต์"]];
var COURSES={
html:{n:"2. ภาษา HTML",c:2,t:[["ความรู้เบื้องต้นเกี่ยวกับ HTML","HTML คือภาษามาร์กอัปสำหรับสร้างโครงสร้างหน้าเว็บ"],["โครงสร้างเอกสาร HTML","doctype, html, head และ body"],["แท็กและองค์ประกอบ","แท็กเปิด แท็กปิด และแอตทริบิวต์"],["การจัดรูปแบบข้อความ","หัวข้อ ย่อหน้า ตัวหนา ตัวเอียง รายการ"],["การสร้างลิงก์และแทรกรูปภาพ","แท็ก a และ img"],["ตัวอย่างการสร้างหน้าเว็บไซต์","รวมความรู้สร้างหน้าเว็บแรกของคุณ"]],
 code:'<!DOCTYPE html>\n<html>\n<head><title>หน้าแรก</title></head>\n<body>\n  <h1>สวัสดี HTML</h1>\n  <p>นี่คือ <b>ย่อหน้า</b> แรก</p>\n  <a href="#">ลิงก์</a>\n</body>\n</html>'},
css:{n:"3. ภาษา CSS",c:3,t:[["ความรู้เบื้องต้นเกี่ยวกับ CSS","CSS ใช้ตกแต่งหน้าตาของเว็บ"],["รูปแบบคำสั่งและคุณสมบัติ","selector { property: value; }"],["การกำหนดสีและขนาดตัวอักษร","color, background, font-size"],["การจัดวางองค์ประกอบเว็บไซต์","box model, flexbox, grid"],["ตัวอย่างการใช้งาน CSS","ตกแต่งหน้าเว็บให้สวยงาม"]],
 code:'h1 {\n  color: #5b3fa8;\n  font-size: 32px;\n}\n.box {\n  display: flex;\n  gap: 12px;\n  background: #e4dbff;\n}'},
js:{n:"4. ภาษา JavaScript",c:4,t:[["ความรู้เบื้องต้นเกี่ยวกับ JavaScript","ภาษาที่ทำให้หน้าเว็บโต้ตอบได้"],["ตัวแปรและเงื่อนไข","let, const, if / else"],["คำสั่งพื้นฐาน","ฟังก์ชัน ลูป อาร์เรย์"],["การรับข้อมูลและแสดงผล","prompt, console.log, DOM"],["ตัวอย่างการใช้งาน JavaScript","สร้างปุ่มที่คลิกแล้วมีปฏิกิริยา"]],
 code:'let name = "Code";\nfunction hello(n) {\n  return "สวัสดี " + n;\n}\nconsole.log(hello(name));\n\nfor (let i = 1; i <= 3; i++) {\n  console.log(i);\n}'},
py:{n:"5. ภาษา Python",c:5,t:[["ความรู้เบื้องต้นเกี่ยวกับ Python","ภาษาอ่านง่าย เหมาะสำหรับผู้เริ่มต้น"],["ตัวแปรและชนิดข้อมูล","int, float, str, list, dict"],["ตัวดำเนินการ","+ - * / == and or"],["คำสั่งพื้นฐาน","if, for, while, def"],["การรับข้อมูลและแสดงผล","input() และ print()"],["ตัวอย่างการใช้งาน Python","โปรแกรมคำนวณง่าย ๆ"]],
 code:'name = input("ชื่อของคุณ: ")\nprint("สวัสดี", name)\n\nfor i in range(1, 4):\n    print(i * 2)'}
};
var LESSONS={
html:[
[`<p><b>HTML</b> (HyperText Markup Language) คือภาษาที่ใช้สร้าง <b>โครงสร้าง</b>ของหน้าเว็บ เปรียบเหมือนโครงกระดูกของบ้าน คอยบอกเบราว์เซอร์ว่าส่วนไหนเป็นหัวข้อ ข้อความ รูปภาพ หรือลิงก์</p><p>วิธีลอง: เปิด Notepad พิมพ์โค้ดด้านล่าง บันทึกเป็น <code>index.html</code> แล้วดับเบิลคลิกเปิดใน Chrome</p>`,`<h1>สวัสดีชาวโลก</h1>\n<p>นี่คือหน้าเว็บแรกของฉัน</p>`],
[`<p>เอกสาร HTML ทุกไฟล์มีโครงสร้างหลักเหมือนกัน</p><ul><li><code>&lt;!DOCTYPE html&gt;</code> บอกว่าเป็น HTML5</li><li><code>&lt;html&gt;</code> ครอบทุกอย่าง</li><li><code>&lt;head&gt;</code> เก็บข้อมูลของหน้า เช่น ชื่อบนแท็บ และการเข้ารหัสภาษา</li><li><code>&lt;body&gt;</code> เก็บเนื้อหาที่ผู้ใช้มองเห็น</li></ul><p>อย่าลืม <code>charset=UTF-8</code> เพื่อให้ภาษาไทยแสดงผลถูกต้อง</p>`,`<!DOCTYPE html>\n<html lang='th'>\n<head>\n  <meta charset='UTF-8'>\n  <title>ชื่อหน้าเว็บ</title>\n</head>\n<body>\n  เนื้อหาอยู่ตรงนี้\n</body>\n</html>`],
[`<p><b>แท็ก (tag)</b> ส่วนใหญ่มีคู่ เปิด-ปิด เช่น <code>&lt;p&gt;...&lt;/p&gt;</code> ของที่อยู่ในแท็กรวมกันเรียกว่า <b>องค์ประกอบ (element)</b></p><p><b>แอตทริบิวต์</b> คือข้อมูลเสริมที่ใส่ในแท็กเปิด รูปแบบ <code>ชื่อ='ค่า'</code> เช่น <code>id</code>, <code>class</code>, <code>href</code> ส่วนแท็กเดี่ยว เช่น <code>&lt;br&gt;</code> (ขึ้นบรรทัดใหม่) และ <code>&lt;hr&gt;</code> (เส้นคั่น) ไม่ต้องมีแท็กปิด</p>`,`<p id='intro' class='note'>ข้อความย่อหน้า</p>\n<br>\n<hr>`],
[`<p>หัวข้อมีระดับ <code>h1</code> (ใหญ่สุด) ถึง <code>h6</code> ย่อหน้าใช้ <code>p</code> ตัวหนาใช้ <code>b</code> ตัวเอียงใช้ <code>i</code> รายการแบบจุดใช้ <code>ul</code> แบบตัวเลขใช้ <code>ol</code> โดยแต่ละข้อเขียนใน <code>li</code></p>`,`<h1>หัวข้อใหญ่</h1>\n<h2>หัวข้อรอง</h2>\n<p>ข้อความ <b>ตัวหนา</b> และ <i>ตัวเอียง</i></p>\n<ul>\n  <li>ข้อที่ 1</li>\n  <li>ข้อที่ 2</li>\n</ul>`],
[`<p><b>ลิงก์</b> ใช้แท็ก <code>a</code> โดย <code>href</code> คือปลายทาง ส่วน <b>รูปภาพ</b> ใช้แท็ก <code>img</code> โดย <code>src</code> คือที่อยู่ไฟล์ภาพ และ <code>alt</code> คือข้อความอธิบายภาพ (สำคัญต่อผู้พิการทางสายตา และแสดงเมื่อภาพโหลดไม่ได้)</p>`,`<a href='https://www.google.com'>ไปที่ Google</a>\n<img src='cat.jpg' alt='รูปแมว' width='200'>`],
[`<p>ลองนำทุกอย่างมารวมกันเป็นหน้าแนะนำตัว: มีหัวข้อ ย่อหน้า รายการ และลิงก์ ลองคัดลอกไปวางใน <b>ทดลองเขียนโค้ด</b> แล้วแก้ไขเป็นข้อมูลของคุณเองได้เลย</p>`,`<!DOCTYPE html>\n<html lang='th'>\n<head><meta charset='UTF-8'><title>แนะนำตัว</title></head>\n<body>\n  <h1>สวัสดี ฉันชื่อ...</h1>\n  <p>ฉันกำลังเรียนเขียนเว็บ</p>\n  <h2>งานอดิเรก</h2>\n  <ul><li>อ่านหนังสือ</li><li>เล่นเกม</li></ul>\n  <a href='#'>ติดต่อฉัน</a>\n</body>\n</html>`]
],
css:[
[`<p><b>CSS</b> (Cascading Style Sheets) ใช้ตกแต่งหน้าตา เช่น สี ขนาดตัวอักษร ระยะห่าง และการจัดวาง หาก HTML คือโครงบ้าน CSS ก็คือสีและการตกแต่ง</p><p>เขียนได้ 3 แบบ: <b>Inline</b> (ใน style='' ของแท็ก), <b>Internal</b> (ในแท็ก <code>&lt;style&gt;</code>) และ <b>External</b> (ไฟล์ .css แยกแล้วเชื่อมด้วย <code>&lt;link&gt;</code>) แบบ External เหมาะกับงานจริงที่สุด</p>`,`<style>\n  p { color: red; }\n</style>\n<p>ข้อความสีแดง</p>`],
[`<p>รูปแบบคำสั่ง CSS คือ <code>ตัวเลือก { คุณสมบัติ: ค่า; }</code></p><ul><li><b>ตัวเลือกแท็ก</b> เช่น <code>p</code> เลือกทุกย่อหน้า</li><li><b>ตัวเลือกคลาส</b> <code>.note</code> เลือกทุกอย่างที่มี class='note'</li><li><b>ตัวเลือก id</b> <code>#title</code> เลือกอันเดียวที่มี id='title'</li></ul>`,`p { color: blue; }\n.note { font-weight: bold; }\n#title { text-align: center; }`],
[`<p><code>color</code> เปลี่ยนสีตัวอักษร <code>background-color</code> เปลี่ยนสีพื้นหลัง <code>font-size</code> กำหนดขนาด (เช่น 18px) <code>font-family</code> กำหนดฟอนต์ <code>text-align</code> จัดแนวข้อความ ส่วนสีเขียนได้เป็นชื่อ (red) หรือรหัส HEX (#5b3fa8)</p>`,`h1 {\n  color: #5b3fa8;\n  background-color: #e4dbff;\n  font-size: 32px;\n  font-family: sans-serif;\n  text-align: center;\n}`],
[`<p><b>Box Model:</b> ทุกองค์ประกอบเป็นกล่อง ประกอบด้วย <code>content</code> (เนื้อหา), <code>padding</code> (ระยะในกรอบ), <code>border</code> (เส้นขอบ) และ <code>margin</code> (ระยะนอกกรอบ)</p><p><b>Flexbox:</b> ใส่ <code>display: flex</code> ให้กล่องแม่ ลูกๆ จะเรียงแนวนอน แล้วใช้ <code>justify-content</code> และ <code>gap</code> จัดระยะได้ง่าย</p>`,`.box {\n  padding: 16px;\n  border: 2px solid purple;\n  margin: 10px;\n}\n.row {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n}`],
[`<p>ตัวอย่างการตกแต่งการ์ดข้อความให้สวยงาม ใช้ทั้งสี ขอบมน เงา และระยะห่าง ลองนำไปปรับใน <b>ทดลองเขียนโค้ด</b> ได้</p>`,`.card {\n  width: 260px;\n  padding: 20px;\n  background: white;\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgba(0,0,0,.2);\n  text-align: center;\n}`]
],
js:[
[`<p><b>JavaScript</b> คือภาษาที่ทำให้หน้าเว็บ <b>โต้ตอบได้</b> เช่น กดปุ่มแล้วมีอะไรเปลี่ยน คำนวณเลข หรือตรวจสอบแบบฟอร์ม เขียนในแท็ก <code>&lt;script&gt;</code> และใช้ <code>console.log()</code> เพื่อแสดงค่าในหน้าต่าง Console (กด F12)</p>`,`<script>\n  console.log('สวัสดี JavaScript');\n<\/script>`],
[`<p><b>ตัวแปร</b> คือกล่องเก็บค่า ประกาศด้วย <code>let</code> (เปลี่ยนค่าได้) หรือ <code>const</code> (ค่าคงที่) ชนิดข้อมูลหลักคือ ตัวเลข ข้อความ และ true/false</p><p><b>เงื่อนไข</b> ใช้ <code>if / else</code> เพื่อเลือกทำตามผลการเปรียบเทียบ เช่น <code>&gt;</code> <code>&lt;</code> <code>===</code> (เท่ากับ)</p>`,`let score = 75;\nconst name = 'สมชาย';\nif (score >= 50) {\n  console.log(name + ' ผ่าน');\n} else {\n  console.log(name + ' ไม่ผ่าน');\n}`],
[`<p><b>ฟังก์ชัน</b> คือชุดคำสั่งที่ตั้งชื่อไว้ เรียกใช้ซ้ำได้ <b>ลูป</b> <code>for</code> ทำซ้ำตามจำนวนรอบ <b>อาร์เรย์</b> คือรายการข้อมูลหลายตัว เข้าถึงด้วยลำดับที่เริ่มจาก 0</p>`,`function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));\n\nlet fruits = ['กล้วย', 'ส้ม', 'องุ่น'];\nfor (let i = 0; i < fruits.length; i++) {\n  console.log(fruits[i]);\n}`],
[`<p>ในเว็บ เรามักรับข้อมูลจากผู้ใช้ด้วย <code>prompt()</code> หรือช่อง input แสดงผลด้วย <code>alert()</code> หรือเปลี่ยนข้อความในหน้าเว็บผ่าน <b>DOM</b> เช่น <code>document.getElementById('id').textContent</code></p>`,`<p id='msg'>รอข้อความ...</p>\n<script>\n  let n = prompt('ชื่อของคุณ?');\n  document.getElementById('msg').textContent = 'สวัสดี ' + n;\n<\/script>`],
[`<p>ตัวอย่างปุ่มนับเลข: เมื่อคลิกปุ่ม ฟังก์ชันจะเพิ่มค่าตัวนับแล้วอัปเดตข้อความ ลองวางโค้ดนี้ใน <b>ทดลองเขียนโค้ด</b> แล้วกดรัน</p>`,`<button onclick='add()'>กดเลย</button>\n<p>นับได้: <span id='c'>0</span></p>\n<script>\n  let count = 0;\n  function add() {\n    count++;\n    document.getElementById('c').textContent = count;\n  }\n<\/script>`]
],
py:[
[`<p><b>Python</b> เป็นภาษาที่อ่านง่าย ใกล้เคียงภาษาอังกฤษ นิยมใช้ในงานวิเคราะห์ข้อมูล AI และเว็บ จุดสำคัญคือต้อง <b>เยื้องบรรทัด (indent)</b> ให้ถูกต้อง เพราะ Python ใช้การเยื้องแทนวงเล็บปีกกา บันทึกไฟล์เป็น <code>.py</code> แล้วรันด้วย <code>python ชื่อไฟล์.py</code></p>`,`print('สวัสดี Python')\n# ข้อความหลังเครื่องหมาย # คือคอมเมนต์`],
[`<p>ตัวแปรสร้างได้เลยโดยไม่ต้องประกาศชนิด ชนิดข้อมูลพื้นฐาน: <code>int</code> (จำนวนเต็ม), <code>float</code> (ทศนิยม), <code>str</code> (ข้อความ), <code>bool</code> (True/False), <code>list</code> (รายการ), <code>dict</code> (คู่ key-value) ตรวจชนิดด้วย <code>type()</code></p>`,`age = 16\nheight = 165.5\nname = 'มินท์'\nok = True\nfruits = ['กล้วย', 'ส้ม']\nstudent = {'name': 'มินท์', 'age': 16}\nprint(type(age))`],
[`<p><b>เลขคณิต:</b> <code>+ - * /</code>, <code>//</code> (หารเอาจำนวนเต็ม), <code>%</code> (เศษ), <code>**</code> (ยกกำลัง) <b>เปรียบเทียบ:</b> <code>== != &gt; &lt;</code> <b>ตรรกะ:</b> <code>and or not</code></p>`,`print(7 // 2)    # 3\nprint(7 % 2)     # 1\nprint(2 ** 3)    # 8\nprint(5 > 3 and 2 == 2)  # True`],
[`<p><code>if</code> ตัดสินใจตามเงื่อนไข, <code>for</code> วนตามจำนวนรอบหรือสมาชิก, <code>while</code> วนตราบที่เงื่อนไขเป็นจริง, <code>def</code> สร้างฟังก์ชัน อย่าลืมเครื่องหมาย <code>:</code> ท้ายบรรทัดและเยื้องโค้ดด้านใน</p>`,`score = 70\nif score >= 50:\n    print('ผ่าน')\nelse:\n    print('ไม่ผ่าน')\n\nfor i in range(1, 4):\n    print(i)\n\ndef hello(n):\n    return 'สวัสดี ' + n`],
[`<p><code>print()</code> แสดงผล ส่วน <code>input()</code> รับข้อมูลจากคีย์บอร์ด โดย <b>ค่าที่ได้เป็นข้อความเสมอ</b> หากต้องการคำนวณต้องแปลงด้วย <code>int()</code> หรือ <code>float()</code> และใช้ f-string เพื่อแทรกตัวแปรในข้อความ</p>`,`name = input('ชื่อของคุณ: ')\nage = int(input('อายุ: '))\nprint(f'สวัสดี {name} ปีหน้าคุณอายุ {age + 1}')`],
[`<p>ตัวอย่างโปรแกรมคำนวณดัชนีมวลกาย (BMI) รวมการรับค่า การคำนวณ และเงื่อนไขเข้าด้วยกัน</p>`,`w = float(input('น้ำหนัก (กก.): '))\nh = float(input('ส่วนสูง (ม.): '))\nbmi = w / (h ** 2)\nprint(f'BMI = {bmi:.2f}')\nif bmi < 18.5:\n    print('ผอม')\nelif bmi < 25:\n    print('สมส่วน')\nelse:\n    print('น้ำหนักเกิน')`]
]
};
/* ===== แบบทดสอบ: คลังข้อสอบ + โจทย์ที่ระบบคิดใหม่ให้ทุกครั้ง =====
   SQ(หมวด, โจทย์, [ตัวเลือก], ลำดับข้อที่ถูก เริ่มที่ 0, โค้ดประกอบ (ไม่ใส่ก็ได้))  = ข้อสอบที่เขียนไว้ตายตัว
   GEN = ฟังก์ชันคิดโจทย์ใหม่ ทุกครั้งที่เรียกจะสุ่มตัวเลข/คำ/ตัวเลือกให้ต่างกัน
   ทุกครั้งที่เริ่มชุดใหม่ ระบบจะสุ่มข้อ และสลับลำดับตัวเลือกเสมอ */
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[rnd(0,a.length-1)]}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a}
function SQ(t,q,o,ci,k){return {t:t,q:q,k:k||"",o:o,c:o[ci]}}
function MK(t,q,c,w,k){c=String(c);var o=[c],seen={};seen[c]=1;shuf(w).forEach(function(x){x=String(x);if(!seen[x]&&o.length<4){seen[x]=1;o.push(x)}});return {t:t,q:q,k:k||"",o:o,c:c}}
var QLBL={html:"HTML",css:"CSS",js:"JavaScript",py:"Python"};
var QBANK=[
SQ("html","HTML ย่อมาจากอะไร",["HyperText Markup Language","High Tech Modern Language","Home Tool Markup Language"],0),
SQ("html","แท็กใดใช้สร้างลิงก์",["<img>","<a>","<p>"],1),
SQ("html","แอตทริบิวต์ใดบอกปลายทางของลิงก์",["src","href","alt"],1),
SQ("html","แอตทริบิวต์ alt ในแท็ก img ใช้ทำอะไร",["อธิบายภาพ (แสดงเมื่อภาพโหลดไม่ได้)","กำหนดขนาดภาพ","ใส่ลิงก์ให้ภาพ"],0),
SQ("html","ส่วนใดของเอกสาร HTML เก็บเนื้อหาที่ผู้ใช้มองเห็น",["<head>","<body>","<title>"],1),
SQ("html","แท็กใดไม่ต้องมีแท็กปิด",["<p>","<h1>","<br>"],2),
SQ("html","charset=UTF-8 ใส่ไว้เพื่ออะไร",["ให้ภาษาไทยแสดงผลได้ถูกต้อง","เปลี่ยนสีพื้นหลังหน้าเว็บ","ทำให้เว็บโหลดเร็วขึ้น"],0),
SQ("css","ภาษาใดใช้ตกแต่งสีและการจัดวางของหน้าเว็บ",["Python","CSS","HTML"],1),
SQ("css","ตัวเลือก .note ใน CSS หมายถึงอะไร",["องค์ประกอบที่มี class='note'","องค์ประกอบที่มี id='note'","แท็กที่ชื่อ note"],0),
SQ("css","Box Model เรียงจากชั้นในสุดไปนอกสุดอย่างไร",["content → padding → border → margin","margin → border → padding → content","content → border → margin → padding"],0),
SQ("css","CSS แบบใดเหมาะกับงานจริงที่สุด",["External (ไฟล์ .css แยก)","Inline ใส่ทุกแท็ก","เขียนปนในแท็ก body"],0),
SQ("css","display: flex ที่กล่องแม่ทำให้องค์ประกอบลูกเป็นอย่างไร",["เรียงแนวนอนแบบยืดหยุ่น","ถูกซ่อนไว้","กลายเป็นตัวเอียง"],0),
SQ("js","ข้อใดใช้ประกาศตัวแปรใน JavaScript",["let","var x:=","dim"],0),
SQ("js","คำสั่งใดใช้แสดงค่าใน Console ของ JavaScript",["console.log()","print()","echo()"],0),
SQ("js","เครื่องหมาย === ใน JavaScript ใช้ทำอะไร",["เปรียบเทียบว่าเท่ากัน (รวมชนิดข้อมูล)","กำหนดค่าให้ตัวแปร","ต่อข้อความ"],0),
SQ("js","อาร์เรย์ใน JavaScript ช่องแรกมีลำดับเท่าใด",["0","1","-1"],0),
SQ("js","const ต่างจาก let อย่างไร",["const กำหนดค่าใหม่ซ้ำไม่ได้","const ใช้ได้เฉพาะตัวเลข","const เร็วกว่า let เสมอ"],0),
SQ("js","DOM ใช้ทำอะไร",["อ่านและเปลี่ยนองค์ประกอบในหน้าเว็บด้วยโค้ด","ติดตั้งภาษา Python","บีบอัดรูปภาพ"],0),
SQ("py","คำสั่งใดใช้แสดงผลใน Python",["echo()","console.log()","print()"],2),
SQ("py","input() ใน Python ให้ค่าเป็นชนิดข้อมูลใดเสมอ",["str (ข้อความ)","int (จำนวนเต็ม)","float (ทศนิยม)"],0),
SQ("py","เครื่องหมาย // ใน Python ทำอะไร",["หารเอาเฉพาะจำนวนเต็ม","ยกกำลัง","หาเศษจากการหาร"],0),
SQ("py","Python ใช้อะไรบอกขอบเขตของบล็อกโค้ด",["การเยื้องบรรทัด","วงเล็บปีกกา { }","คำว่า end"],0),
SQ("py","f-string ใน Python ใช้ทำอะไร",["แทรกค่าตัวแปรลงในข้อความ","สร้างฟังก์ชัน","วนซ้ำตามจำนวนรอบ"],0),
SQ("py","คำสั่งใดใช้ตรวจชนิดของข้อมูลใน Python",["type()","kind()","class()"],0)
];
var TAGS=[["ย่อหน้า","p"],["ลิงก์","a"],["รูปภาพ","img"],["รายการแบบจุด","ul"],["รายการแบบตัวเลข","ol"],["ข้อความตัวหนา","b"],["การขึ้นบรรทัดใหม่","br"],["เส้นคั่นแนวนอน","hr"],["หัวข้อที่ใหญ่ที่สุด","h1"],["แต่ละข้อในรายการ","li"]];
var ATTRS=[["ปลายทางของลิงก์","href"],["ที่อยู่ไฟล์ภาพ","src"],["ข้อความอธิบายภาพ","alt"],["ชื่อเฉพาะขององค์ประกอบหนึ่งอัน","id"],["ชื่อกลุ่มที่ให้ CSS เลือกได้หลายองค์ประกอบ","class"],["ความกว้างของภาพ","width"]];
var PROPS=[["สีตัวอักษร","color"],["สีพื้นหลัง","background-color"],["ขนาดตัวอักษร","font-size"],["ชนิดตัวอักษร (ฟอนต์)","font-family"],["แนวการจัดข้อความ","text-align"],["ระยะห่างภายในกรอบ","padding"],["ระยะห่างนอกกรอบ","margin"],["ความโค้งมนของมุม","border-radius"],["เงาของกล่อง","box-shadow"],["ระยะห่างระหว่างลูกใน flex","gap"]];
var SELS=[["ทุกแท็ก p","p"],["ทุกอย่างที่มี class='note'",".note"],["องค์ประกอบที่มี id='title'","#title"],["ทุกแท็ก h1","h1"],["ทุกอย่างที่มี class='box'",".box"],["องค์ประกอบที่มี id='menu'","#menu"]];
var FRUITS=["กล้วย","ส้ม","องุ่น","มะม่วง","แตงโม","ลำไย"],PETS=["แมว","หมา","นก","ปลา","กระต่าย","หนู"];
function others(list,a,i){return list.filter(function(x){return x!==a}).map(function(x){return x[i]})}
function arrCode(a){return a.map(function(s){return "'"+s+"'"}).join(", ")}
var GEN={
html:[
 function(){var a=pick(TAGS);return MK("html","แท็กใดใช้สร้าง"+a[0],"<"+a[1]+">",others(TAGS,a,1).map(function(x){return "<"+x+">"}))},
 function(){var a=pick(ATTRS);return MK("html","แอตทริบิวต์ใดใช้กำหนด"+a[0],a[1],others(ATTRS,a,1))},
 function(){var n=rnd(1,6);return MK("html","แท็ก <h"+n+"> เป็นหัวข้อระดับที่เท่าใด",n,[1,2,3,4,5,6])}
],
css:[
 function(){var a=pick(PROPS);return MK("css","คุณสมบัติใดใช้กำหนด"+a[0],a[1],others(PROPS,a,1))},
 function(){var a=pick(SELS);return MK("css","ตัวเลือก (selector) ใดใช้เลือก"+a[0],a[1],others(SELS,a,1))},
 function(){var w=pick([100,150,200,250,300]),p=rnd(5,20),b=rnd(1,5);return MK("css","กล่องหนึ่งมี width: "+w+"px, padding: "+p+"px และ border: "+b+"px solid (ใช้ box-sizing ค่าเริ่มต้น content-box) กล่องนี้กว้างรวมเส้นขอบกี่ px (ไม่นับ margin)",(w+2*p+2*b)+" px",[w+p+b,w+2*p,w+2*b,w+p,w+b].map(function(x){return x+" px"}))}
],
js:[
 function(){var x=rnd(2,9),y=rnd(2,9),z=rnd(2,5);return MK("js","โค้ดนี้แสดงค่าอะไรใน Console",(x+y)*z,[x+y*z,x*z,x+y,x+y+z,x*y*z],"let x = "+x+";\nx += "+y+";\nconsole.log(x * "+z+");")},
 function(){var n=rnd(3,6),t=n*(n+1)/2;return MK("js","โค้ดนี้แสดงค่าอะไรใน Console",t,[t+n,t-n,n*n,n,t+1],"let total = 0;\nfor (let i = 1; i <= "+n+"; i++) {\n  total += i;\n}\nconsole.log(total);")},
 function(){var a=shuf(FRUITS).slice(0,4),i=rnd(0,3);return MK("js","โค้ดนี้แสดงค่าอะไรใน Console",a[i],a.filter(function(x,j){return j!==i}).concat(["undefined"]),"let a = ["+arrCode(a)+"];\nconsole.log(a["+i+"]);")},
 function(){var e=pick([["5 === 5","true"],["5 === '5'","false"],["3 > 7","false"],["10 >= 10","true"],["'a' === 'a'","true"],["2 + 3 === 6","false"],["4 !== 4","false"],["7 !== 8","true"]]);return MK("js","ผลลัพธ์ของ console.log("+e[0]+") คืออะไร",e[1],["true","false","undefined","เกิดข้อผิดพลาด"])},
 function(){var a=rnd(2,6),b=rnd(2,6);return MK("js","เมื่อเรียก calc("+a+", "+b+") จะได้ค่าอะไร",a*b+b,[a*b+a,a+b,a*b,a*b+1,(a+b)*b],"function calc(a, b) {\n  return a * b + b;\n}")}
],
py:[
 function(){var op=pick(["+","-","*","//","%"]),a=rnd(12,50),b=rnd(3,9),v={"+":a+b,"-":a-b,"*":a*b,"//":Math.floor(a/b),"%":a%b};return MK("py","โค้ด Python นี้แสดงผลลัพธ์อะไร",v[op],[a+b,a-b,a*b,Math.floor(a/b),a%b,(a/b).toFixed(2)],"print("+a+" "+op+" "+b+")")},
 function(){var a=rnd(1,5),b=a+rnd(3,6),code="for i in range("+a+", "+b+"):\n    print(i)";return pick([0,1])?MK("py","โค้ดนี้พิมพ์เลขตัวสุดท้ายเป็นเลขอะไร",b-1,[b,b-2,a,b+1],code):MK("py","โค้ดนี้วนลูปกี่รอบ",b-a,[b-a+1,b-a-1,b,a],code)},
 function(){var w=pick(["Hi","go","ab","py"]),n=rnd(2,4),rep=function(k){return new Array(k+1).join(w)};return MK("py","โค้ดนี้แสดงผลลัพธ์อะไร",rep(n),[rep(n+1),rep(n-1),w+n,n+w,w+" "+n],"print('"+w+"' * "+n+")")},
 function(){var a=shuf(PETS).slice(0,4),i=rnd(0,3);return MK("py","โค้ดนี้แสดงผลลัพธ์อะไร",a[i],a.filter(function(x,j){return j!==i}).concat(["IndexError"]),"pets = ["+arrCode(a)+"]\nprint(pets["+i+"])")},
 function(){var x=rnd(1,20),t=rnd(5,15);return MK("py","โค้ดนี้แสดงผลลัพธ์อะไร",x>=t?"ใหญ่":"เล็ก",["ใหญ่","เล็ก","เกิดข้อผิดพลาด","ไม่แสดงอะไรเลย"],"x = "+x+"\nif x >= "+t+":\n    print('ใหญ่')\nelse:\n    print('เล็ก')")}
]
};
var QS={topic:"all",n:5,items:null};
function newQuiz(){
  var tp=QS.topic==="all"?["html","css","js","py"]:[QS.topic];
  var pools=tp.map(function(t){var seen={},p=[],add=function(x){var k=x.q+"|"+x.k;if(!seen[k]){seen[k]=1;p.push(x)}};
    QBANK.filter(function(x){return x.t===t}).forEach(add);
    GEN[t].forEach(function(g){for(var r=0;r<3;r++)add(g())});
    return shuf(p)});
  var out=[],i=0;
  while(out.length<QS.n&&pools.some(function(p){return p.length})){var p=pools[i%pools.length];if(p.length)out.push(p.shift());i++}
  QS.items=shuf(out).map(function(x){return {t:x.t,q:x.q,k:x.k,o:shuf(x.o),c:x.c}});
  qa=[];qdone=false}
function reshuffleOptions(){
  QS.items.forEach(function(q,i){var chosen=qa[i]!==undefined?q.o[qa[i]]:null,old=q.o.join("|"),o=q.o,tries=0;
    do{o=shuf(q.o);tries++}while(o.join("|")===old&&tries<8&&o.length>1);
    q.o=o;if(chosen!==null)qa[i]=o.indexOf(chosen)})}

var cur="html",qa=[],qdone=false,pgCode='<h1 style="color:#238636">สวัสดี Code Language</h1>\n<button onclick="this.textContent=\'คลิกแล้ว!\'">กดฉันสิ</button>\n<style>body{font-family:sans-serif}</style>\n<script>console.log("ready")<\/script>';
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function $(i){return document.getElementById(i)}

function render(){
  var h=(location.hash||"").slice(1)||"index";
  if(!P[h])h="home";
  document.body.className=h==="index"?"splash":"";
  $("nav").innerHTML=NAV.map(function(n){
    var k=n[0],isC=!!COURSES[k];
    var on=(k===h||(isC&&h.indexOf(k+"-")===0))?"on":"";
    if(!isC)return '<a href="#'+k+'" class="'+on+'">'+n[1]+'</a>';
    var C=COURSES[k];
    return '<div class="dd"><a href="#'+k+'-1" class="'+on+'">'+n[1]+'</a><button type="button" class="ddb" aria-label="เปิดรายการหน้าของ '+n[1]+'" aria-expanded="false">\u25BE</button><div class="ddm one"><div class="ddg"><span class="ddh" style="padding:4px 10px">'+C.n+'</span>'+C.t.map(function(t,i){return '<a href="#'+k+'-'+(i+1)+'">'+C.c+'.'+(i+1)+' '+t[0]+'</a>'}).join("")+'</div></div></div>'}).join("");
  document.querySelectorAll("#nav .ddb").forEach(function(ddb){ddb.onclick=function(e){e.stopPropagation();var d=ddb.parentNode;document.querySelectorAll("#nav .dd.open").forEach(function(o){if(o!==d)o.classList.remove("open")});var o=d.classList.toggle("open");ddb.setAttribute("aria-expanded",o)}});
  $("view").innerHTML=P[h]();
  if(P[h+"Init"])P[h+"Init"]();
  window.scrollTo(0,0);
}
var VIDEOS=[
{id:"f8_uF_IDV50",i:"🧑‍💻",t:"สอนใช้ VS Code",d:"ติดตั้ง เปิดโฟลเดอร์ เขียนและรันโค้ดด้วย Visual Studio Code"},
{id:"iv8rSLsi1xo",i:"🐙",t:"สอนใช้ GitHub",d:"สร้างบัญชี สร้าง repository และอัปโหลดโค้ดขึ้น GitHub"}
];
function VIDS(){return '<section class="vids"><h2>🎬 คลิปสอนการใช้งาน</h2><p>เครื่องมือที่ใช้เขียนโค้ดและเก็บโค้ด เรียนรู้ก่อนเริ่มบทเรียน · กดที่ภาพเพื่อเล่นในหน้านี้</p><div class="vgrid">'+VIDEOS.map(function(v){return '<div class="vcard"><button type="button" class="vthumb" data-id="'+v.id+'" aria-label="เล่นคลิป '+v.t+'"><span class="vi">'+v.i+'</span><span class="vt">'+v.t+'</span><span class="play">▶</span></button><h3>'+v.t+'</h3><p>'+v.d+'</p><a href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener">เปิดบน YouTube ↗</a></div>'}).join("")+'</div></section>'}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".vthumb[data-id]");if(!b)return;var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+b.dataset.id+"?autoplay=1&rel=0"+(b.dataset.start?"&start="+b.dataset.start:"");f.title=b.getAttribute("aria-label");f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.setAttribute("allowfullscreen","");b.replaceWith(f)});
function SITEMAP(){
  var main=NAV.filter(function(n){return !COURSES[n[0]]});
  return '<section class="sitemap"><h2>แผนผังเว็บไซต์</h2><p>รวมทุกหน้าของเว็บไซต์ \u2013 กดเข้าไปได้เลย</p><div class="smgrid">'+
   '<div class="smg"><b>หน้าหลัก ('+main.length+' หน้า)</b>'+main.map(function(n){return '<a href="#'+n[0]+'">'+n[1]+'</a>'}).join("")+'</div>'+
   Object.keys(COURSES).map(function(k){var C=COURSES[k];return '<div class="smg"><b>'+C.n+' ('+C.t.length+' หน้า)</b>'+C.t.map(function(t,i){return '<a href="#'+k+'-'+(i+1)+'">'+C.c+'.'+(i+1)+' '+t[0]+'</a>'}).join("")+'</div>'}).join("")+
   '</div></section>'}
var P={
index:function(){return '<div class="splash-w"><div class="term"><div class="dots"><i></i><i></i><i></i></div><div class="tb"><span class="ln"><span class="pp">$</span> cd code-language</span><span class="ln"><span class="pp">$</span> learn --lang html,css,js,python</span><span class="ln">\u2714 4 ภาษา · '+(MAINPAGES.length+LESSONPAGES)+' หน้า · พร้อมเรียน</span></div><div class="tc"><h1>Code Language</h1><p>เว็บไซต์สื่อการเรียนรู้ออนไลน์ เรื่องภาษาคอมพิวเตอร์</p><a class="btn" href="#home">เข้าสู่เว็บไซต์ \u203A</a></div></div></div>'},
home:function(){return '<div class="hero"><span class="badge">Code Language</span><h1>เรียนรู้ภาษาคอมพิวเตอร์ ง่ายและสนุก</h1><p style="color:var(--mu)">เรียน HTML, CSS, JavaScript และ Python พร้อมทดลองเขียนโค้ดและทำแบบทดสอบ</p><a class="btn" href="#html-1">เริ่มเรียนเลย</a> <a class="btn alt" href="#playground">ทดลองเขียนโค้ด</a><div class="codewin" aria-hidden="true"><div class="dots"><i></i><i></i><i></i></div><pre><span class="ln"><span class="t">&lt;h1&gt;</span>Hello, World!<span class="t">&lt;/h1&gt;</span></span><span class="ln"><span class="k">console</span>.<span class="c">log</span>(<span class="s">"Hi!"</span>)</span><span class="ln"><span class="c">print</span>(<span class="s">"Hello"</span>)</span></pre></div></div><div class="menu">'+
 [["intro","แนะนำเว็บไซต์","ทำความรู้จักเว็บไซต์ Code Language ว่าคืออะไร มีเนื้อหาอะไรบ้าง และสร้างขึ้นเพื่อช่วยให้ผู้เรียนทำอะไรได้"],["html-1","ภาษา HTML","เรียนพื้นฐาน HTML 6 หน้า พร้อมตัวอย่างโค้ดให้อ่านและทำตามได้"],["css-1","ภาษา CSS","เรียนพื้นฐาน CSS 5 หน้า ตกแต่งหน้าเว็บให้สวยงาม"],["js-1","ภาษา JavaScript","เรียนพื้นฐาน JavaScript 5 หน้า ทำให้หน้าเว็บโต้ตอบได้"],["py-1","ภาษา Python","เรียนพื้นฐาน Python 6 หน้า ภาษาอ่านง่ายสำหรับผู้เริ่มต้น"],["playground","ทดลองเขียนโค้ด","พื้นที่ให้พิมพ์โค้ดด้วยตัวเอง แล้วกดรันเพื่อดูผลลัพธ์ของหน้าเว็บได้ทันที ไม่ต้องติดตั้งโปรแกรมเพิ่ม"],["quiz","แบบทดสอบ","ทำแบบทดสอบ 5 หรือ 10 ข้อ ที่สุ่มโจทย์และสลับตัวเลือกใหม่ทุกครั้ง แล้วกดตรวจดูคะแนนและเฉลยได้ทันที"],["about","เกี่ยวกับเว็บไซต์","ข้อมูลของเว็บไซต์ ผู้จัดทำโครงงาน และแหล่งเรียนรู้เพิ่มเติมสำหรับผู้ที่อยากเรียนต่อ"]].map(function(x){return '<a class="tile" href="#'+x[0]+'"><div><b>'+x[1]+'</b><span>'+x[2]+'</span></div></a>'}).join("")+'</div>'+VIDS()+SITEMAP()},
intro:function(){return '<p class="bc">หน้าหลัก › แนะนำเว็บไซต์</p><h1>1. หน้าแนะนำเว็บไซต์</h1>'+
 '<div class="card"><h2>แนะนำเว็บไซต์ Code Language</h2><p>Code Language เป็นเว็บไซต์สื่อการเรียนรู้ออนไลน์ที่รวบรวมเนื้อหาภาษาคอมพิวเตอร์พื้นฐาน พร้อมตัวอย่าง แบบฝึกหัด และพื้นที่ทดลองเขียนโค้ดได้จริง</p></div>'+
 '<div class="card"><h2>จุดประสงค์ของเว็บไซต์</h2><ul><li>เพื่อให้ผู้เรียนเข้าใจพื้นฐานของภาษา HTML, CSS, JavaScript และ Python</li><li>เพื่อให้ผู้เรียนได้ฝึกเขียนโค้ดด้วยตนเอง</li><li>เพื่อวัดผลความเข้าใจด้วยแบบทดสอบ</li></ul></div>'+
 '<div class="card"><h2>แนะนำภาษาคอมพิวเตอร์</h2><div class="grid">'+Object.keys(COURSES).map(function(k){return '<a class="tile" href="#'+k+'-1"><b>'+COURSES[k].n.slice(3)+'</b><span>'+COURSES[k].t[0][1]+'</span></a>'}).join("")+'</div></div>'},
playground:function(){return '<p class="bc">หน้าหลัก › ทดลองเขียนโค้ด</p><h1>6. ทดลองเขียนโค้ด (Playground)</h1><p style="color:var(--mu)">เขียน HTML / CSS / JavaScript แล้วกดรันเพื่อดูผลลัพธ์</p><div class="pg"><div><h3>พื้นที่เขียนโค้ด</h3><textarea id="code" spellcheck="false"></textarea><p><button class="btn" id="run">▶ รันโค้ด</button> <button class="btn alt" id="clr">ล้าง</button></p></div><div><h3>พื้นที่แสดงผลลัพธ์</h3><iframe id="out" sandbox="allow-scripts" title="ผลลัพธ์"></iframe></div></div>'},
playgroundInit:function(){var c=$("code");c.value=pgCode;var run=function(){pgCode=c.value;$("out").srcdoc=c.value};
 $("run").onclick=run;$("clr").onclick=function(){c.value="";pgCode="";run()};run()},
quiz:function(){if(!QS.items)newQuiz();var TOP=[["all","ทุกภาษา"],["html","HTML"],["css","CSS"],["js","JavaScript"],["py","Python"]];
 var h='<p class="bc">หน้าหลัก › แบบทดสอบ</p><h1>7. แบบทดสอบ (Quiz)</h1><div class="card"><h2>แบบทดสอบความรู้</h2><p style="color:var(--mu)">โจทย์และตัวเลือกจะถูกสุ่มใหม่ทุกครั้ง บางข้อเป็นโจทย์ที่ระบบคิดตัวเลขและคำตอบใหม่ให้ ทำซ้ำได้เรื่อย ๆ</p>'+
 '<div class="qopt"><span>หัวข้อ:</span>'+TOP.map(function(t){return '<button type="button" class="chip'+(QS.topic===t[0]?' on':'')+'" data-topic="'+t[0]+'">'+t[1]+'</button>'}).join("")+'</div>'+
 '<div class="qopt"><span>จำนวนข้อ:</span>'+[5,10].map(function(n){return '<button type="button" class="chip'+(QS.n===n?' on':'')+'" data-n="'+n+'">'+n+' ข้อ</button>'}).join("")+'</div>';
 QS.items.forEach(function(q,i){h+='<div class="qq"><b>'+(i+1)+'. '+esc(q.q)+'</b><span class="qtag t-'+q.t+'">'+QLBL[q.t]+'</span>'+(q.k?'<pre>'+esc(q.k)+'</pre>':'')+q.o.map(function(o,j){var c="opt";if(qa[i]===j)c+=" sel";if(qdone){if(o===q.c)c+=" ok";else if(qa[i]===j)c+=" no"}return '<button class="'+c+'" data-q="'+i+'" data-o="'+j+'">'+esc(o)+'</button>'}).join("")+'</div>'});
 h+='<div class="qbtns"><button class="btn" id="chk">ตรวจสอบผลคะแนน</button><button class="btn alt" id="shf">🔀 สลับตัวเลือก</button><button class="btn alt" id="nw">🎲 ชุดข้อสอบใหม่</button></div></div>';
 if(qdone){var s=0;QS.items.forEach(function(q,i){if(q.o[qa[i]]===q.c)s++});var N=QS.items.length;h+='<div class="card" style="text-align:center"><div>ผลคะแนนของคุณ</div><div class="score">'+s+' / '+N+'</div><div>'+(s===N?"เยี่ยมมาก! 🎉":s>=N*0.6?"ดีมาก ทบทวนอีกนิดนะ":"ลองกลับไปทบทวนบทเรียนอีกครั้ง")+'</div><p><button class="btn" id="nw2">🎲 ลองชุดข้อสอบใหม่</button></p></div>'}
 return h},
quizInit:function(){document.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){if(qdone)return;qa[+b.dataset.q]=+b.dataset.o;var y=scrollY;render();scrollTo(0,y)}});
 document.querySelectorAll("[data-topic]").forEach(function(b){b.onclick=function(){QS.topic=b.dataset.topic;newQuiz();render()}});
 document.querySelectorAll("[data-n]").forEach(function(b){b.onclick=function(){QS.n=+b.dataset.n;newQuiz();render()}});
 $("chk").onclick=function(){if(qa.filter(function(x){return x!==undefined}).length<QS.items.length){alert("กรุณาตอบให้ครบทุกข้อ");return}qdone=true;render()};
 $("shf").onclick=function(){reshuffleOptions();var y=scrollY;render();scrollTo(0,y)};
 $("nw").onclick=function(){newQuiz();render()};
 var n2=$("nw2");if(n2)n2.onclick=function(){newQuiz();render()}},
about:function(){return '<p class="bc">หน้าหลัก › เกี่ยวกับเว็บไซต์</p><h1>8. เกี่ยวกับเว็บไซต์ (About)</h1>'+
 '<div class="card"><h2>ข้อมูลเว็บไซต์</h2><p>Code Language เป็นเว็บไซต์สื่อการเรียนรู้ออนไลน์ เรื่อง Code Language สำหรับผู้เริ่มต้น ประกอบด้วยบทเรียน พื้นที่ทดลองเขียนโค้ด และแบบทดสอบ</p></div>'+
 '<div class="card"><h2>โครงสร้างเว็บไซต์</h2><p>เว็บไซต์มีทั้งหมด <b>'+(MAINPAGES.length+LESSONPAGES)+' หน้า</b> ได้แก่ หน้าเนื้อหาหลัก '+MAINPAGES.length+' หน้า และหน้าบทเรียนย่อย '+LESSONPAGES+' หน้า (HTML '+COURSES.html.t.length+' / CSS '+COURSES.css.t.length+' / JavaScript '+COURSES.js.t.length+' / Python '+COURSES.py.t.length+')</p></div>'+
 '<div class="card"><h2>ผู้จัดทำโครงงาน</h2><p>ชื่อผู้จัดทำ: ........................<br>ครูที่ปรึกษา: ........................<br>สถานศึกษา: ........................</p></div>'+
 '<div class="card"><h2>แหล่งเรียนรู้เพิ่มเติม</h2><ul><li>MDN Web Docs – developer.mozilla.org</li><li>W3Schools – w3schools.com</li><li>Python.org – python.org</li><li>freeCodeCamp – freecodecamp.org</li></ul></div>'}
};

/* ===== รูปตัวอย่างประกอบบทเรียน: วาดเป็น SVG ด้วยโค้ด ไม่ต้องมีไฟล์ภาพ =====
   FIGS[ภาษา][ลำดับบท] = [คำบรรยายภาพ, ฟังก์ชันวาดภาพ]
   อยากเพิ่ม/แก้รูป ให้แก้ที่ FIGS ด้านล่าง
   LVIDEOS = คลิปสอนของแต่ละภาษา (ใส่รหัสวิดีโอ YouTube ที่ id) แสดงท้ายทุกบทเรียน */
var FC={bg:"#010409",pn:"#0d1117",bd:"#30363d",tx:"#e6edf3",mu:"#9aa0a6",g:"#3ddc97",c:"#39c5cf",p:"#c792ea",o:"#ff7a59",y:"#f5b72e",b:"#82aaff",r:"#ff7a8a"};
var MONO="JetBrains Mono,ui-monospace,Menlo,Consolas,monospace";
function sx(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function sT(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" fill="'+(o.f||FC.tx)+'" font-size="'+(o.s||14)+'" font-weight="'+(o.w||400)+'" text-anchor="'+(o.a||"start")+'" font-family="'+(o.m?MONO:"Prompt,sans-serif")+'"'+(o.i?' font-style="italic"':"")+(o.u?' text-decoration="underline"':"")+'>'+sx(s)+'</text>'}
function sR(x,y,w,h,f,s,r,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+(f||"none")+'"'+(s?' stroke="'+s+'" stroke-width="'+(sw||1.5)+'"':"")+'/>'}
function sL(x1,y1,x2,y2,c,w,arrow,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||FC.mu)+'" stroke-width="'+(w||1.5)+'"'+(dash?' stroke-dasharray="'+dash+'"':"")+(arrow?' marker-end="url(#ah)"':"")+'/>'}
function sSVG(w,h,inner,label){return '<svg class="fig" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+sx(label)+'" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+FC.g+'"/></marker></defs>'+sR(0,0,w,h,FC.pn)+inner+'</svg>'}
function sDots(x,y){return '<circle cx="'+(x+16)+'" cy="'+(y+15)+'" r="4.5" fill="#ff5f57"/><circle cx="'+(x+32)+'" cy="'+(y+15)+'" r="4.5" fill="#febc2e"/><circle cx="'+(x+48)+'" cy="'+(y+15)+'" r="4.5" fill="#28c840"/>'}
/* หน้าต่างเบราว์เซอร์ (พื้นที่เนื้อหาเริ่มที่ y+30) */
function sBR(x,y,w,h,url,inner){return sR(x,y,w,h,"#fff",FC.bd,10)+sR(x+1,y+1,w-2,29,"#e5e7eb",null,9)+sR(x+1,y+16,w-2,14,"#e5e7eb")+sDots(x,y)+sR(x+64,y+7,w-80,16,"#fff",null,8)+sT(x+74,y+19,url,{f:"#555",s:10,m:1})+inner}
/* หน้าต่างเทอร์มินัล: lines = [ [ [ข้อความ,สี], ... ], ... ] หนึ่งชุดต่อหนึ่งบรรทัด */
function sTM(x,y,w,h,title,lines){var s=sR(x,y,w,h,FC.bg,FC.bd,10)+sR(x+1,y+1,w-2,29,"#141414",null,9)+sR(x+1,y+16,w-2,14,"#141414")+sDots(x,y)+sT(x+w/2,y+19,title,{a:"middle",f:FC.mu,s:11,m:1});
  lines.forEach(function(ln,i){s+='<text xml:space="preserve" x="'+(x+16)+'" y="'+(y+56+i*24)+'" font-size="14" font-family="'+MONO+'">'+ln.map(function(p){return '<tspan fill="'+p[1]+'">'+sx(p[0])+'</tspan>'}).join("")+'</text>'});return s}
/* กล่องโหนดในแผนภาพต้นไม้ */
function sN(cx,cy,s,c){return sR(cx-45,cy-17,90,34,FC.bg,c,8,2)+sT(cx,cy+5,s,{a:"middle",m:1,f:c,s:14})}
/* เส้นวงเล็บบอกส่วนประกอบ d=-1 ขีดชี้ขึ้น (วางใต้ข้อความ) d=1 ขีดชี้ลง (วางเหนือข้อความ) */
function sBK(x1,x2,y,lab,c,ly,d){return sL(x1,y,x2,y,c,2)+sL(x1,y,x1,y+d*6,c,2)+sL(x2,y,x2,y+d*6,c,2)+sT((x1+x2)/2,ly,lab,{a:"middle",s:13,f:c})}

var FIGS={
html:[
["ผลลัพธ์ที่เห็นในเบราว์เซอร์เมื่อเปิดโค้ดตัวอย่าง",function(){return sSVG(600,230,sBR(110,12,380,206,"index.html",sT(140,92,"สวัสดีชาวโลก",{f:"#111",s:32,w:600})+sT(140,130,"นี่คือหน้าเว็บแรกของฉัน",{f:"#333",s:16})),"หน้าเว็บในเบราว์เซอร์แสดงหัวข้อสวัสดีชาวโลกและย่อหน้าข้อความ")}],
["แผนผังต้นไม้ของเอกสาร HTML: html ครอบ head และ body",function(){return sSVG(600,205,
  sL(300,52,170,88)+sL(300,52,430,88)+sL(170,122,170,158)+sL(430,122,385,158)+sL(430,122,490,158)+
  sN(300,35,"<html>",FC.g)+sN(170,105,"<head>",FC.c)+sN(430,105,"<body>",FC.o)+sN(170,175,"<title>",FC.c)+sN(385,175,"<h1>",FC.o)+sN(490,175,"<p>",FC.o)+
  sT(115,110,"ข้อมูลของหน้า",{a:"end",f:FC.mu,s:12})+sT(485,110,"เนื้อหาที่มองเห็น",{f:FC.mu,s:12}),"แผนภาพต้นไม้ของเอกสาร HTML")}],
["ส่วนประกอบของแท็ก: แท็กเปิด แอตทริบิวต์ เนื้อหา และแท็กปิด",function(){var o=100,sg=function(x,s,c,m){return sT(o+x,78,s,{m:m,s:26,f:c})};
  return sSVG(600,175,sg(0,"<p",FC.o,1)+sg(47,'id="intro"',FC.c,1)+sg(203,">",FC.o,1)+sg(228,"ข้อความ",FC.tx,0)+sg(340,"</p>",FC.o,1)+
  sBK(o+47,o+203,42,"แอตทริบิวต์",FC.c,32,1)+sBK(o,o+219,98,"แท็กเปิด",FC.o,118,-1)+sBK(o+228,o+328,98,"เนื้อหา",FC.tx,118,-1)+sBK(o+340,o+402,98,"แท็กปิด",FC.o,118,-1)+sBK(o,o+402,134,"องค์ประกอบ (element) = ทั้งหมดรวมกัน",FC.g,156,-1),"ส่วนประกอบของแท็ก HTML")}],
["หน้าเว็บที่มีหัวข้อ ตัวหนา ตัวเอียง และรายการแบบจุด",function(){return sSVG(600,245,sBR(110,10,380,225,"format.html",
  sT(135,80,"หัวข้อใหญ่",{f:"#111",s:26,w:700})+sT(135,110,"หัวข้อรอง",{f:"#111",s:18,w:600})+
  '<text x="135" y="140" font-size="15" fill="#222" font-family="Prompt,sans-serif">ข้อความ <tspan font-weight="700">ตัวหนา</tspan> และ <tspan font-style="italic">ตัวเอียง</tspan></text>'+
  '<circle cx="142" cy="165" r="3" fill="#222"/><circle cx="142" cy="192" r="3" fill="#222"/>'+sT(155,170,"ข้อที่ 1",{f:"#222",s:15})+sT(155,197,"ข้อที่ 2",{f:"#222",s:15})),"หน้าเว็บที่แสดงหัวข้อ ข้อความตัวหนาตัวเอียง และรายการ")}],
["ลิงก์ (ขีดเส้นใต้สีน้ำเงิน) และรูปภาพที่แทรกด้วยแท็ก img",function(){return sSVG(600,235,sBR(110,10,380,215,"link-image.html",
  sT(135,80,"ไปที่ Google",{f:"#1a56db",s:17,u:1})+sT(265,80,"← แท็ก a (href = ปลายทาง)",{f:"#666",s:12})+
  sR(135,100,140,95,"#cbd5e1","#94a3b8",8)+'<circle cx="170" cy="128" r="9" fill="#fbbf24"/><polygon points="135,195 190,140 225,175 245,155 275,195" fill="#64748b"/>'+
  sT(290,140,"← แท็ก img",{f:"#666",s:12})+sT(290,160,"alt = รูปแมว",{f:"#666",s:12,m:1})),"หน้าเว็บที่มีลิงก์และรูปภาพ")}],
["ตัวอย่างหน้าแนะนำตัวที่รวมหัวข้อ ย่อหน้า รายการ และลิงก์",function(){return sSVG(600,245,sBR(110,10,380,225,"แนะนำตัว",
  sT(135,76,"สวัสดี ฉันชื่อ...",{f:"#111",s:24,w:700})+sT(135,102,"ฉันกำลังเรียนเขียนเว็บ",{f:"#333",s:14})+sT(135,134,"งานอดิเรก",{f:"#111",s:17,w:600})+
  '<circle cx="142" cy="153" r="3" fill="#222"/><circle cx="142" cy="175" r="3" fill="#222"/>'+sT(155,158,"อ่านหนังสือ",{f:"#222",s:14})+sT(155,180,"เล่นเกม",{f:"#222",s:14})+sT(135,212,"ติดต่อฉัน",{f:"#1a56db",s:14,u:1})),"หน้าเว็บแนะนำตัวที่เสร็จสมบูรณ์")}]
],
css:[
["เปรียบเทียบหน้าเว็บก่อนและหลังใส่ CSS",function(){return sSVG(600,215,
  sBR(25,12,250,172,"ไม่มี CSS",sT(45,80,"หัวข้อ",{f:"#000",s:20,w:700})+sT(45,110,"ข้อความธรรมดา ไม่มีสี",{f:"#000",s:14}))+
  sL(285,98,315,98,FC.g,3,1)+
  sBR(325,12,250,172,"มี CSS",sR(327,44,246,130,"#e4dbff")+sR(345,66,210,96,"#fff",null,14)+sT(450,100,"หัวข้อ",{a:"middle",f:"#5b3fa8",s:22,w:700})+sT(450,132,"ข้อความสีแดง",{a:"middle",f:"#d62828",s:15}))+
  sT(150,206,"ก่อน",{a:"middle",f:FC.mu,s:13})+sT(450,206,"หลัง",{a:"middle",f:FC.g,s:13}),"เปรียบเทียบหน้าเว็บก่อนและหลังใส่ CSS")}],
["รูปแบบคำสั่ง CSS: ตัวเลือก คุณสมบัติ และค่า",function(){var b=150,sg=function(x,s,c){return sT(b+x,62,s,{m:1,s:28,f:c})};
  return sSVG(600,185,sg(0,"p",FC.g)+sg(34,"{",FC.mu)+sg(68,"color",FC.c)+sg(152,":",FC.mu)+sg(185,"blue",FC.o)+sg(252,";",FC.mu)+sg(286,"}",FC.mu)+
  sBK(b,b+17,84,"ตัวเลือก",FC.g,104,-1)+sBK(b+68,b+152,84,"คุณสมบัติ",FC.c,104,-1)+sBK(b+185,b+252,84,"ค่า",FC.o,104,-1)+sBK(b+68,b+269,124,"การประกาศ (declaration) = คุณสมบัติ + ค่า",FC.y,146,-1),"รูปแบบคำสั่ง CSS")}],
["หัวข้อที่ใส่สีตัวอักษร สีพื้นหลัง และชุดสีรหัส HEX",function(){var sw=function(x,y,c){return sR(x,y,80,46,c,null,8)+sT(x+40,y+64,c,{a:"middle",m:1,s:11,f:FC.mu})};
  return sSVG(600,235,sBR(30,12,320,160,"style.html",sR(31,44,318,118,"#e4dbff")+sT(190,118,"หัวข้อ CSS",{a:"middle",f:"#5b3fa8",s:28,w:700}))+
  sw(395,22,"#5b3fa8")+sw(490,22,"#3ddc97")+sw(395,102,"#ff7a59")+sw(490,102,"#f5b72e")+
  sT(30,214,"font-size:",{m:1,s:12,f:FC.mu})+sT(115,214,"Aa",{s:16})+sT(150,214,"Aa",{s:24})+sT(200,214,"Aa",{s:32})+sT(255,214,"16 / 24 / 32 px",{m:1,s:12,f:FC.mu}),"หัวข้อที่ตกแต่งด้วยสีและชุดสี HEX")}],
["Box Model: content อยู่ในสุด ล้อมด้วย padding, border และ margin",function(){var lb=function(x,y,s,c){return sT(x,y,s,{a:"middle",m:1,s:12,f:c})};
  return sSVG(600,250,sR(130,12,340,226,"rgba(255,122,89,.15)",FC.o,6,1.5)+sR(160,44,280,162,"rgba(245,183,46,.15)",FC.y,4,3)+sR(190,76,220,98,"rgba(57,197,207,.18)",FC.c,4,1.5)+sR(225,100,150,50,"rgba(61,220,151,.3)",FC.g,4,1.5)+
  lb(300,33,"margin",FC.o)+lb(300,65,"border",FC.y)+lb(300,93,"padding",FC.c)+lb(300,122,"content",FC.g)+sT(300,142,"เนื้อหา",{a:"middle",s:11,f:FC.tx}),"แผนภาพ Box Model")}],
["การ์ดที่มีขอบมนและเงา กับกล่อง 3 ใบที่เรียงด้วย Flexbox",function(){var bx=function(x,n){return sR(x,92,70,60,"#7c5cd6",null,10)+sT(x+35,130,n,{a:"middle",f:"#fff",s:20,w:700})};
  return sSVG(600,235,sBR(30,10,540,215,"card.html",sR(31,41,538,168,"#e4dbff")+sR(66,70,200,130,"rgba(0,0,0,.14)",null,16)+sR(60,62,200,130,"#fff",null,16)+sT(160,108,"การ์ดสวยๆ",{a:"middle",f:"#5b3fa8",s:20,w:700})+sT(160,138,"ขอบมน + เงา + ระยะห่าง",{a:"middle",f:"#444",s:13})+
  bx(300,"1")+bx(382,"2")+bx(464,"3")+sT(420,180,"display: flex; gap: 12px;",{a:"middle",m:1,s:11,f:"#444"})),"การ์ดตกแต่งด้วย CSS และกล่อง flex")}]
],
js:[
["หน้าต่าง Console (กด F12) แสดงข้อความจาก console.log",function(){return sSVG(600,175,sTM(100,15,400,140,"Console · กด F12",[[["›",FC.mu],[" console.log('สวัสดี JavaScript')",FC.mu]],[["สวัสดี JavaScript",FC.tx]],[["›",FC.mu]]])+sT(480,127,"script:2",{a:"end",m:1,s:11,f:FC.mu}),"หน้าต่าง Console แสดงข้อความสวัสดี JavaScript")}],
["แผนผังลำดับขั้นตอนของ if / else เมื่อ score = 75",function(){return sSVG(600,190,
  sR(240,12,120,34,FC.bg,FC.c,17,2)+sT(300,34,"score = 75",{a:"middle",m:1,s:13,f:FC.c})+sL(300,46,300,68,FC.g,2,1)+
  '<polygon points="300,70 385,102 300,134 215,102" fill="'+FC.bg+'" stroke="'+FC.y+'" stroke-width="2"/>'+sT(300,107,"score >= 50 ?",{a:"middle",m:1,s:12,f:FC.y})+
  sL(385,102,430,102,FC.g,2,1)+sL(215,102,170,102,FC.g,2,1)+
  sR(432,85,110,34,FC.bg,FC.g,8,2)+sT(487,107,"สมชาย ผ่าน",{a:"middle",f:FC.g,s:14})+sR(58,85,110,34,FC.bg,FC.r,8,2)+sT(113,107,"สมชาย ไม่ผ่าน",{a:"middle",f:FC.r,s:13})+
  sT(408,92,"จริง",{a:"middle",s:11,f:FC.mu})+sT(192,92,"เท็จ",{a:"middle",s:11,f:FC.mu})+sT(300,170,"75 >= 50 เป็นจริง จึงแสดง “สมชาย ผ่าน”",{a:"middle",s:13,f:FC.mu}),"แผนผังลำดับขั้นตอนของ if else")}],
["อาร์เรย์เก็บข้อมูลหลายตัวโดยนับลำดับจาก 0 และฟังก์ชันที่รับค่าแล้วคืนผลลัพธ์",function(){var cell=function(x,i,s){return sR(x,48,88,48,FC.bg,FC.c,6,2)+sT(x+44,38,"["+i+"]",{a:"middle",m:1,s:12,f:FC.mu})+sT(x+44,78,s,{a:"middle",s:15})};
  return sSVG(600,185,sT(14,78,"fruits",{m:1,s:13,f:FC.c})+cell(70,0,"กล้วย")+cell(165,1,"ส้ม")+cell(260,2,"องุ่น")+
  sR(420,30,150,40,FC.bg,FC.p,8,2)+sT(495,55,"add(2, 3)",{a:"middle",m:1,s:13,f:FC.p})+sL(495,70,495,104,FC.g,2,1)+sR(455,106,80,36,FC.bg,FC.g,8,2)+sT(495,130,"5",{a:"middle",m:1,s:16,f:FC.g,w:700})+
  sT(70,140,"for วนอ่านทีละช่อง:  กล้วย  →  ส้ม  →  องุ่น",{s:13,f:FC.mu})+sT(70,164,"ฟังก์ชัน add รับ 2 ค่า แล้วคืนผลบวก",{s:12,f:FC.mu}),"อาร์เรย์และฟังก์ชันใน JavaScript")}],
["prompt() รับชื่อจากผู้ใช้ แล้วใช้ DOM เปลี่ยนข้อความในหน้าเว็บ",function(){return sSVG(600,175,
  sR(20,22,180,108,"#f3f4f6","#9ca3af",10)+sT(36,48,"ชื่อของคุณ?",{f:"#111",s:13})+sR(36,58,148,24,"#fff","#9ca3af",4)+sT(43,75,"สมชาย",{f:"#111",s:13})+sR(130,94,54,24,"#2563eb",null,5)+sT(157,111,"OK",{a:"middle",f:"#fff",s:12})+
  sT(110,150,"prompt()",{a:"middle",m:1,s:12,f:FC.mu})+
  sL(212,76,262,76,FC.g,2.5,1)+sT(237,60,"ส่งค่า",{a:"middle",s:11,f:FC.mu})+
  sBR(275,22,300,108,"index.html",sT(295,92,"สวัสดี สมชาย",{f:"#111",s:20,w:600}))+sT(425,150,"textContent เปลี่ยนข้อความ",{a:"middle",m:1,s:11,f:FC.mu}),"prompt รับชื่อแล้วแสดงข้อความทักทายบนหน้าเว็บ")}],
["ปุ่มนับเลข: ทุกครั้งที่คลิก ตัวเลขจะเพิ่มขึ้น",function(){return sSVG(600,205,sBR(120,12,300,178,"counter.html",
  sR(160,60,120,40,FC.g,null,8)+sT(220,86,"กดเลย",{a:"middle",f:"#04130c",s:16,w:600})+sT(160,142,"นับได้: 3",{f:"#111",s:20,w:600})+
  '<path d="M262 82 L262 110 L269 104 L274 116 L279 114 L274 102 L283 102 Z" fill="#111" stroke="#fff" stroke-width="1.5"/>')+
  sT(436,66,"onclick",{m:1,s:12,f:FC.g})+sT(436,100,"→ add()",{m:1,s:12,f:FC.g})+sT(436,122,"count++",{m:1,s:12,f:FC.mu}),"ปุ่มนับเลขที่เพิ่มค่าทุกครั้งที่คลิก")}]
],
py:[
["รันไฟล์ hello.py ในเทอร์มินัลแล้วได้ข้อความ สวัสดี Python",function(){return sSVG(600,165,sTM(100,15,400,130,"Terminal",[[["$ ",FC.g],["python hello.py",FC.tx]],[["สวัสดี Python",FC.c]],[["$ ",FC.g]]]),"เทอร์มินัลแสดงผลสวัสดี Python")}],
["ชนิดข้อมูลพื้นฐานของ Python พร้อมตัวอย่างค่า",function(){var cd=function(x,y,v,t,c){return sR(x,y,170,62,FC.bg,c,10,2)+sT(x+85,y+27,v,{a:"middle",m:1,s:13,f:FC.tx})+sT(x+85,y+49,t,{a:"middle",s:12,f:c})};
  return sSVG(600,172,cd(20,14,"age = 16","int จำนวนเต็ม",FC.c)+cd(215,14,"height = 165.5","float ทศนิยม",FC.y)+cd(410,14,"name = 'มินท์'","str ข้อความ",FC.g)+
  cd(20,94,"ok = True","bool จริง/เท็จ",FC.o)+cd(215,94,"['กล้วย', 'ส้ม']","list รายการ",FC.p)+cd(410,94,"{'name': 'มินท์'}","dict คู่ key-value",FC.b),"การ์ดแสดงชนิดข้อมูลของ Python")}],
["ผลลัพธ์ของตัวดำเนินการ // % ** และตรรกะ and",function(){var r=function(a,b,c){return [[a,FC.tx],["  →  ",FC.mu],[b,FC.c],["   "+c,FC.mu]]};
  return sSVG(600,185,sTM(40,15,520,152,"Python",[r("7 // 2","3","หารเอาจำนวนเต็ม"),r("7 % 2","1","เศษที่เหลือ"),r("2 ** 3","8","ยกกำลัง"),r("5 > 3 and 2 == 2","True","ตรรกะ")]),"ตารางผลลัพธ์ของตัวดำเนินการใน Python")}],
["Python ใช้การเยื้องบรรทัดบอกว่าคำสั่งไหนอยู่ในบล็อก if หรือ else",function(){var ln=function(i,s,ind){return sT(36+(ind?34:0),52+i*26,s,{m:1,s:14,f:ind?FC.c:FC.tx})};
  return sSVG(600,195,sR(20,14,340,164,FC.bg,FC.bd,10)+sR(26,92,326,24,"rgba(57,197,207,.14)")+sR(26,144,326,24,"rgba(57,197,207,.14)")+
  ln(0,"score = 70")+ln(1,"if score >= 50:")+ln(2,"print('ผ่าน')",1)+ln(3,"else:")+ln(4,"print('ไม่ผ่าน')",1)+
  sTM(390,12,190,80,"Output",[[["ผ่าน",FC.tx]]])+sT(372,120,"← เยื้อง 4 ช่อง = อยู่ในบล็อก",{s:12,f:FC.c})+sT(390,150,"score มากกว่า 50",{s:12,f:FC.mu})+sT(390,170,"จึงเข้าบล็อก if",{s:12,f:FC.mu}),"โค้ด Python ที่เยื้องบรรทัดและผลลัพธ์")}],
["input() รับค่าจากคีย์บอร์ด (ตัวสีเหลืองคือสิ่งที่ผู้ใช้พิมพ์)",function(){return sSVG(600,185,sTM(60,12,480,152,"Terminal",[[["$ ",FC.g],["python app.py",FC.tx]],[["ชื่อของคุณ: ",FC.tx],["มินท์",FC.y]],[["อายุ: ",FC.tx],["16",FC.y]],[["สวัสดี มินท์ ปีหน้าคุณอายุ 17",FC.c]]]),"เทอร์มินัลที่รับชื่อและอายุแล้วแสดงข้อความ")}],
["โปรแกรมคำนวณ BMI: รับน้ำหนักและส่วนสูง แล้วบอกผลการประเมิน",function(){return sSVG(600,205,sTM(60,12,480,178,"Terminal",[[["$ ",FC.g],["python bmi.py",FC.tx]],[["น้ำหนัก (กก.): ",FC.tx],["55",FC.y]],[["ส่วนสูง (ม.): ",FC.tx],["1.65",FC.y]],[["BMI = 20.20",FC.c]],[["สมส่วน",FC.g]]]),"เทอร์มินัลแสดงผลการคำนวณ BMI")}]
]
};
function FIGURE(k,i){var f=(FIGS[k]||[])[i];if(!f)return"";return '<figure class="figure">'+f[1]()+'<figcaption>🖼️ ภาพตัวอย่าง: '+f[0]+'</figcaption></figure>'}

/* ===== คลิปสอนท้ายบทเรียน (เลือกตามหัวข้อของแต่ละบท) =====
   LVID[ภาษา][ลำดับบท] = รายการคลิปที่ตรงหัวข้อ { id: รหัสวิดีโอ YouTube, s: วินาทีที่เริ่มเล่น (ไม่ใส่ก็ได้), n: คำอธิบายสั้น ๆ }
   VCAND[ภาษา] = คลิปภาพรวมของภาษา ใช้เสริมเมื่อคลิปเฉพาะบทฝังเล่นไม่ได้
   เว็บจะถาม YouTube ว่าคลิปไหนอนุญาตให้ฝังเล่นได้ แล้วแสดงเฉพาะคลิปที่เล่นได้ (สูงสุด 2 คลิปต่อบท) */
var LVID={
html:[
 [{id:"r0nIxlRGx_o",n:"พื้นฐาน HTML ใน 15 นาที"},{id:"ZGk11nhAJOU",n:"บทที่ 1 HTML คืออะไร"},{id:"jwguwUiY-CQ",s:28,n:"HTML คืออะไร (เริ่มนาทีที่ 0:28)"}],
 [{id:"8agWstXcqD4",n:"โครงสร้างไฟล์ HTML: DOCTYPE, html, head, title, body"}],
 [{id:"jwguwUiY-CQ",s:69,n:"Tags, Attributes และ Elements คืออะไร (เริ่ม 1:09)"}],
 [{id:"r0nIxlRGx_o",n:"พื้นฐาน HTML ใน 15 นาที"},{id:"_bsBErfPzVo",n:"คอร์ส HTML & CSS สำหรับมือใหม่"}],
 [{id:"3bqq6sc7Z_E",n:"ใส่รูปภาพและทำลิงก์"},{id:"v-k7oi5hv5s",n:"การใส่รูปภาพด้วยคำสั่ง img"},{id:"1B0j0gvDCM0",n:"ลิงก์ไปยังหน้าอื่นด้วยแท็ก a"}],
 [{id:"_bsBErfPzVo",n:"สร้างหน้าเว็บเพจสำหรับมือใหม่"},{id:"ZDEvyqAWKzs",n:"สร้างเว็บด้วย HTML ร่วมกับ CSS"}]
],
css:[
 [{id:"HcInSUzhaUc",s:0,n:"CSS และ Selectors คืออะไร (เริ่มต้นคลิป)"}],
 [{id:"HcInSUzhaUc",s:1188,n:"การประกาศ Selectors และรูปแบบการเขียน CSS (เริ่ม 19:48)"}],
 [{id:"HcInSUzhaUc",s:6252,n:"ขนาดฟอนต์ ความหนา และการกำหนดสี (เริ่ม 1:44:12)"}],
 [{id:"HcInSUzhaUc",s:8743,n:"ความกว้าง ความสูง เส้นขอบ และ Box Model (เริ่ม 2:25:43)"},{id:"SuUzO3Q5AcA",n:"จัดวางหน้าเว็บด้วย Flexbox"}],
 [{id:"SuUzO3Q5AcA",n:"สร้างหน้าเว็บ Responsive ด้วย Flexbox"},{id:"ZDEvyqAWKzs",n:"สร้างฟอร์มสมัครสมาชิกด้วย HTML และ CSS"}]
],
js:[
 [{id:"FfOjFYw1GLM",s:31,n:"JavaScript คืออะไร (เริ่ม 0:31)"},{id:"PGZ7QiKdumo",n:"พื้นฐาน JavaScript จบในคลิปเดียว"}],
 [{id:"FfOjFYw1GLM",s:103,n:"var, const, let (เริ่ม 1:43)"},{id:"PGZ7QiKdumo",n:"พื้นฐาน JavaScript จบในคลิปเดียว"}],
 [{id:"PGZ7QiKdumo",n:"พื้นฐาน JavaScript จบในคลิปเดียว"},{id:"hDbVPuUYWN4",n:"เริ่มเขียน JavaScript ใน 10 นาที"}],
 [{id:"WruLw0uOWOw",n:"DOM และ addEventListener"},{id:"PGZ7QiKdumo",n:"พื้นฐาน JavaScript จบในคลิปเดียว"}],
 [{id:"WruLw0uOWOw",n:"จับเหตุการณ์ด้วย addEventListener"},{id:"wCUCBEMoqJI",n:"ทำเว็บให้โต้ตอบกับผู้ใช้"}]
],
py:[
 [{id:"d-CMQlhjn2c",n:"Python เบื้องต้นตั้งแต่ 0"},{id:"HEqxgFyK77I",s:0,n:"คอร์ส Python เต็ม (เริ่มต้นคลิป)"}],
 [{id:"HEqxgFyK77I",s:3101,n:"การสร้างตัวแปร (เริ่ม 51:41)"},{id:"xTSI8U8lPrM",n:"การแปลงชนิดข้อมูล type(), int(), float(), str()"}],
 [{id:"HEqxgFyK77I",s:6128,n:"ตัวดำเนินการทางคณิตศาสตร์ (เริ่ม 1:42:08)"}],
 [{id:"HEqxgFyK77I",s:7578,n:"คำสั่งเงื่อนไข if..else (เริ่ม 2:06:18)"},{id:"HEqxgFyK77I",s:13660,n:"For Loop (เริ่ม 3:47:40)"}],
 [{id:"HEqxgFyK77I",s:4896,n:"รับข้อมูลจากผู้ใช้ด้วย input (เริ่ม 1:21:36)"},{id:"xTSI8U8lPrM",n:"การแปลงชนิดข้อมูล"}],
 [{id:"HEqxgFyK77I",s:11484,n:"ตัวอย่างโปรแกรมตัดเกรด (เริ่ม 3:11:24)"},{id:"d-CMQlhjn2c",n:"Python เบื้องต้นตั้งแต่ 0"}]
]
};
var VCAND={
html:["_bsBErfPzVo","_JaUeIPFkUg","SuUzO3Q5AcA","ZDEvyqAWKzs"],
css:["SuUzO3Q5AcA","ZDEvyqAWKzs","_bsBErfPzVo","_JaUeIPFkUg"],
js:["PGZ7QiKdumo","wCUCBEMoqJI","hDbVPuUYWN4"],
py:["d-CMQlhjn2c","dZ9xm2-5gSg","fMKSzZWMf70","WQ3eEIwvkrc","a5jrVFboTqw","hu7MqVNU4QI"]
};
var VICON={html:"🌐",css:"🎨",js:"⚡",py:"🐍"},VQ={html:"สอน HTML เบื้องต้น",css:"สอน CSS เบื้องต้น",js:"สอน JavaScript เบื้องต้น",py:"สอน Python เบื้องต้น"},VCHK={};
function vq(t){return String(t).replace(/"/g,"&quot;")}
function VCARD(v){return '<div class="vcard"><button type="button" class="vthumb" data-id="'+v.id+'"'+(v.s?' data-start="'+v.s+'"':'')+' aria-label="เล่นคลิป '+vq(v.t)+'"><span class="vi">'+v.i+'</span><span class="vt">'+v.t+'</span><span class="play">▶</span></button><h3>'+v.t+'</h3><p>'+v.d+'</p><a href="https://www.youtube.com/watch?v='+v.id+(v.s?'&t='+v.s+'s':'')+'" target="_blank" rel="noopener">เปิดบน YouTube ↗</a></div>'}
function VLESSON(k,i){if(!VCAND[k])return"";return '<details class="vids lv" id="vld"><summary>📺 คลิปเสริมจาก YouTube (ต้องต่ออินเทอร์เน็ต · กดเพื่อเปิดดู)</summary><p id="vlmsg">กำลังตรวจสอบคลิปที่เล่นในเว็บได้...</p><div class="vgrid" id="vlg"></div></details>'}
function VINIT(k,i){var d=$("vld");if(d)d.addEventListener("toggle",function(){if(d.open&&!d.dataset.f){d.dataset.f="1";VFILL(k,i)}})}
function VFILL(k,i){var g=$("vlg"),m=$("vlmsg");if(!g||!VCAND[k])return;
  var own=((LVID[k]||[])[i]||[]).map(function(x){return {id:x.id,s:x.s,n:x.n,own:1}});
  var have={};own.forEach(function(x){have[x.id]=1});
  var gen=VCAND[k].filter(function(id){return !have[id]}).map(function(id){return {id:id,n:"",own:0}});
  var all=own.concat(gen);
  var show=function(list){if(list.length){g.innerHTML=list.map(function(x){return VCARD(x)}).join("");m.textContent="กดที่ภาพเพื่อเล่นในหน้านี้ (เริ่มที่หัวข้อที่ตรงกับบทนี้) · ถ้าเล่นไม่ได้ให้กด “เปิดบน YouTube”"}
    else{m.innerHTML='ตอนนี้ยังไม่พบคลิปที่ฝังเล่นในเว็บได้ · <a href="https://www.youtube.com/results?search_query='+encodeURIComponent(VQ[k])+'" target="_blank" rel="noopener">ค้นหาคลิปบน YouTube ↗</a>'}};
  var q=function(id){if(id in VCHK)return Promise.resolve(VCHK[id]);return fetch("https://www.youtube.com/oembed?format=json&url="+encodeURIComponent("https://www.youtube.com/watch?v="+id)).then(function(r){return r.ok?r.json():null}).then(function(j){VCHK[id]=j;return j}).catch(function(){return "err"})};
  var ids=[];all.forEach(function(x){if(ids.indexOf(x.id)<0)ids.push(x.id)});
  Promise.all(ids.map(q)).then(function(rs){var info={};ids.forEach(function(id,j){info[id]=rs[j]});
    if(rs.every(function(r){return r==="err"})){show(all.slice(0,2).map(function(x){return {id:x.id,s:x.s,i:VICON[k],t:esc(x.n||("คลิปสอน "+VQ[k])),d:"ตรวจสอบสถานะการฝังคลิปไม่ได้ ถ้าเล่นไม่ได้ให้กดเปิดบน YouTube"}}));return}
    var ok=[];all.forEach(function(x){var r=info[x.id];if(r&&r!=="err"&&ok.length<2){ok.push({id:x.id,s:x.s,i:VICON[k],t:esc(r.title||"คลิปสอน"),d:(x.own?"ตรงกับบทนี้: "+esc(x.n):"คลิปภาพรวมของภาษา")+" · ช่อง "+esc(r.author_name||"YouTube")})}});
    show(ok)})}
/* ===== คลิปสอนในตัวเว็บ (ไม่ต้องใช้อินเทอร์เน็ตหรือไฟล์วิดีโอ) =====
   CLIPS[ภาษา][ลำดับบท] = { t: ชื่อคลิป, code: [บรรทัดโค้ด], html: (เฉพาะ CSS) โครงหน้าเว็บที่ใช้ตกแต่ง,
                            sc: [ [จำนวนบรรทัดโค้ดที่แสดงถึงตอนนี้, คำบรรยาย, ผลลัพธ์ (ไม่ใส่ก็ได้)], ... ] }
   ผลลัพธ์ของ HTML/CSS เรนเดอร์จากโค้ดจริงอัตโนมัติ  ส่วน JavaScript/Python ใส่ผลลัพธ์เป็นอาร์เรย์ของบรรทัดข้อความ
   ใน {{...}} คือข้อความที่ผู้ใช้พิมพ์ (แสดงเป็นสีเหลือง)  หรือใส่ {h:"<html>"} เพื่อแสดงเป็นหน้าเว็บ
   ผลลัพธ์ที่ไม่ได้ระบุในฉากใด จะใช้ต่อจากฉากก่อนหน้า */
var CPS=26;
var CIMG='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100" viewBox="0 0 160 100"><rect width="160" height="100" fill="#cbd5e1"/><circle cx="36" cy="26" r="11" fill="#fbbf24"/><polygon points="0,100 56,38 92,76 114,56 160,100" fill="#64748b"/></svg>');
var CLIPS={
html:[
{t:"HTML คืออะไร",code:['<h1>สวัสดีชาวโลก</h1>','<p>นี่คือหน้าเว็บแรกของฉัน</p>'],sc:[
 [0,"HTML คือภาษาที่ใช้สร้างโครงสร้างของหน้าเว็บ ลองดูตัวอย่างสั้น ๆ กัน"],
 [1,"บรรทัดแรกใช้แท็ก h1 สร้างหัวข้อใหญ่ ข้อความอยู่ระหว่างแท็กเปิดและแท็กปิด"],
 [2,"บรรทัดที่สองใช้แท็ก p สร้างย่อหน้า เบราว์เซอร์อ่านโค้ดแล้วแสดงผลทางขวามือ"],
 [2,"สรุป HTML บอกว่าส่วนนี้คืออะไร ส่วนสีสันและการตกแต่งเป็นหน้าที่ของ CSS"]]},
{t:"โครงสร้างเอกสาร HTML",code:['<!DOCTYPE html>','<html>','<head>','  <title>หน้าแรก</title>','</head>','<body>','  <h1>สวัสดี</h1>','</body>','</html>'],sc:[
 [1,"บรรทัดแรก DOCTYPE บอกเบราว์เซอร์ว่านี่คือเอกสาร HTML5"],
 [2,"แท็ก html ครอบเนื้อหาทั้งหมดของหน้าเว็บ"],
 [5,"head เก็บข้อมูลของหน้า เช่น title ซึ่งเป็นชื่อบนแท็บของเบราว์เซอร์ ไม่ได้แสดงในหน้าเว็บ"],
 [8,"body เก็บเนื้อหาที่ผู้ใช้มองเห็น เช่น หัวข้อและข้อความ"],
 [9,"ปิดแท็ก html เป็นอันครบ สังเกตว่าแท็กทุกคู่ซ้อนกันอย่างเป็นระเบียบ"]]},
{t:"แท็กและองค์ประกอบ",code:['<p>ข้อความธรรมดา</p>','<p id="intro">ข้อความที่มี id</p>','<a href="#">ลิงก์ที่มี href</a>','<br>','<b>ตัวหนา</b>'],sc:[
 [1,"แท็กส่วนใหญ่มีคู่ คือแท็กเปิดและแท็กปิดที่มีเครื่องหมายทับ ข้อความอยู่ตรงกลาง"],
 [2,"แอตทริบิวต์คือข้อมูลเพิ่มเติมในแท็กเปิด เช่น id ที่ตั้งชื่อเฉพาะให้องค์ประกอบ"],
 [3,"แท็ก a ใช้แอตทริบิวต์ href เพื่อบอกปลายทางของลิงก์"],
 [4,"บางแท็ก เช่น br ซึ่งขึ้นบรรทัดใหม่ ไม่ต้องมีแท็กปิด"],
 [5,"แท็กเปิด เนื้อหา และแท็กปิด รวมกันเรียกว่าองค์ประกอบ หรือ element"]]},
{t:"การจัดรูปแบบข้อความ",code:['<h1>หัวข้อใหญ่</h1>','<h2>หัวข้อรอง</h2>','<p>ข้อความ <b>ตัวหนา</b> และ <i>ตัวเอียง</i></p>','<ul>','  <li>ข้อที่ 1</li>','  <li>ข้อที่ 2</li>','</ul>'],sc:[
 [2,"หัวข้อมีระดับ h1 ถึง h6 ยิ่งเลขน้อย ยิ่งใหญ่และสำคัญ"],
 [3,"p สร้างย่อหน้า ส่วน b ทำตัวหนา และ i ทำตัวเอียง"],
 [7,"ul สร้างรายการแบบจุด แต่ละข้อเขียนด้วย li ถ้าอยากได้ตัวเลขให้เปลี่ยนเป็น ol"]]},
{t:"การสร้างลิงก์และแทรกรูปภาพ",code:['<a href="https://www.google.com">ไปที่ Google</a>','<br>','<img src="mountain.svg" alt="ภูเขา" width="160">'],sc:[
 [1,"ลิงก์ใช้แท็ก a โดย href คือที่อยู่ปลายทาง ข้อความระหว่างแท็กคือสิ่งที่ผู้ใช้เห็นและกด"],
 [3,"รูปภาพใช้แท็ก img โดย src คือที่อยู่ไฟล์ภาพ ไม่ต้องมีแท็กปิด"],
 [3,"alt คือข้อความอธิบายภาพ ช่วยผู้พิการทางสายตาและแสดงเมื่อโหลดภาพไม่ได้ ส่วน width กำหนดความกว้าง"]]},
{t:"สร้างหน้าเว็บแนะนำตัว",code:['<h1>สวัสดี ฉันชื่อมินท์</h1>','<p>ฉันกำลังเรียนเขียนเว็บ</p>','<h2>งานอดิเรก</h2>','<ul>','  <li>อ่านหนังสือ</li>','  <li>เล่นเกม</li>','</ul>','<a href="#">ติดต่อฉัน</a>'],sc:[
 [2,"เริ่มจากหัวข้อและย่อหน้าแนะนำตัว"],
 [7,"เพิ่มหัวข้อรอง และรายการงานอดิเรกด้วย ul กับ li"],
 [8,"ปิดท้ายด้วยลิงก์สำหรับติดต่อ"],
 [8,"ลองคัดลอกโค้ดไปวางในเมนู ลองเขียน แล้วเปลี่ยนเป็นข้อมูลของคุณเองได้เลย"]]}
],
css:[
{t:"CSS คืออะไร",html:'<h1>หัวข้อ</h1><p>ข้อความธรรมดา</p>',code:['h1 {','  color: #5b3fa8;','}','p {','  color: crimson;','  font-size: 20px;','}'],sc:[
 [0,"หน้าเว็บที่มีแต่ HTML จะดูธรรมดา ไม่มีสีสัน"],
 [3,"CSS คือภาษาที่ใช้ตกแต่ง เช่น กำหนดให้หัวข้อ h1 เป็นสีม่วง"],
 [7,"กำหนดให้ย่อหน้าเป็นสีแดง และเพิ่มขนาดตัวอักษรเป็น 20 พิกเซล"],
 [7,"HTML สร้างโครงสร้าง ส่วน CSS ตกแต่งหน้าตา ทั้งสองทำงานร่วมกัน"]]},
{t:"รูปแบบคำสั่งและตัวเลือก",html:'<h1 id="main">หัวข้อ</h1><p>ย่อหน้าทั่วไป</p><p class="note">ย่อหน้า note</p>',code:['p {','  color: #2a6fdb;','}','.note {','  color: #d62828;','}','#main {','  font-size: 40px;','}'],sc:[
 [3,"รูปแบบคือ ตัวเลือก ปีกกา คุณสมบัติ โคลอน ค่า และเซมิโคลอน ตัวเลือก p เลือกทุกแท็ก p"],
 [6,"ตัวเลือกที่ขึ้นต้นด้วยจุด เลือกตามชื่อ class จึงเปลี่ยนเฉพาะย่อหน้าที่มี class note"],
 [9,"ตัวเลือกที่ขึ้นต้นด้วยชาร์ป เลือกตาม id ซึ่งใช้ได้กับองค์ประกอบเดียว"]]},
{t:"สีและขนาดตัวอักษร",html:'<h1>หัวข้อ</h1><p>ตัวอย่างข้อความในหน้าเว็บ</p>',code:['body {','  background-color: #e4dbff;','}','h1 {','  color: #5b3fa8;','  font-size: 40px;','}','p {','  font-size: 18px;','  color: #333;','}'],sc:[
 [3,"background-color เปลี่ยนสีพื้นหลัง โดยใช้รหัสสีแบบ HEX ที่ขึ้นต้นด้วยชาร์ป"],
 [7,"color เปลี่ยนสีตัวอักษร และ font-size กำหนดขนาด หน่วยพิกเซลคือ px"],
 [11,"ย่อหน้าใช้ขนาด 18 พิกเซลและสีเทาเข้ม เพื่อให้อ่านง่าย"]]},
{t:"Box Model และ Flexbox",html:'<div class="box">กล่องของฉัน</div><div class="row"><span>1</span><span>2</span><span>3</span></div>',code:['.box {','  width: 200px;','  padding: 20px;','  border: 4px solid #5b3fa8;','  margin: 30px;','  background: #e4dbff;','}','.row {','  display: flex;','  gap: 12px;','}','.row span {','  background: #7c5cd6;','  color: #fff;','  padding: 10px 16px;','}'],sc:[
 [2,"ทุกองค์ประกอบเป็นกล่อง เริ่มจากเนื้อหา หรือ content ซึ่งกำหนดความกว้าง 200 พิกเซล"],
 [3,"padding คือระยะห่างระหว่างเนื้อหากับขอบ"],
 [4,"border คือเส้นขอบของกล่อง"],
 [5,"margin คือระยะห่างระหว่างกล่องนี้กับสิ่งอื่นรอบข้าง"],
 [7,"ใส่สีพื้นหลัง จะเห็นว่าสีอยู่ภายในเส้นขอบ"],
 [11,"display flex ทำให้องค์ประกอบลูกเรียงแนวนอน และ gap กำหนดช่องว่างระหว่างกัน"],
 [16,"ตกแต่งกล่องเลข 1 2 3 ด้วยสีและ padding เท่านี้ก็ได้แถวปุ่มที่เรียงสวย"]]},
{t:"ตกแต่งการ์ดให้สวยงาม",html:'<div class="card"><h2>การ์ดสวย ๆ</h2><p>ขอบมน เงา และระยะห่าง</p></div>',code:['body {','  background: #e4dbff;','  font-family: sans-serif;','}','.card {','  background: white;','  padding: 20px;','  border-radius: 16px;','  box-shadow: 0 6px 16px rgba(0,0,0,.2);','  max-width: 260px;','}'],sc:[
 [4,"เริ่มจากกำหนดสีพื้นหลังของทั้งหน้า"],
 [7,"สร้างการ์ดสีขาว พร้อมระยะห่างภายใน"],
 [8,"border-radius ทำให้มุมโค้งมน"],
 [9,"box-shadow เพิ่มเงา ทำให้การ์ดดูลอยขึ้นมา"],
 [11,"จำกัดความกว้างสูงสุด แล้วลองปรับค่าต่าง ๆ ในเมนู ลองเขียน ได้เลย"]]}
],
js:[
{t:"JavaScript คืออะไร",code:['console.log("สวัสดี JavaScript");','let x = 5 + 3;','console.log(x);'],sc:[
 [0,"JavaScript คือภาษาที่ทำให้หน้าเว็บโต้ตอบได้ เช่น กดปุ่มแล้วมีอะไรเปลี่ยน"],
 [1,"console.log ใช้แสดงข้อความในหน้าต่าง Console ซึ่งเปิดได้ด้วยปุ่ม F12",["สวัสดี JavaScript"]],
 [2,"let สร้างตัวแปร เก็บผลบวกของ 5 กับ 3"],
 [3,"แสดงค่าตัวแปรออกมา จะได้ 8",["สวัสดี JavaScript","8"]]]},
{t:"ตัวแปรและเงื่อนไข",code:['let score = 75;','const name = "สมชาย";','if (score >= 50) {','  console.log(name + " ผ่าน");','} else {','  console.log(name + " ไม่ผ่าน");','}'],sc:[
 [1,"let ประกาศตัวแปรที่เปลี่ยนค่าได้"],
 [2,"const ใช้กับค่าที่ไม่ต้องเปลี่ยน เช่น ชื่อ"],
 [7,"if ตรวจเงื่อนไข ถ้า score มากกว่าหรือเท่ากับ 50 ให้ทำบล็อกแรก ไม่เช่นนั้นทำบล็อก else",["สมชาย ผ่าน"]],
 [7,"ลองเปลี่ยน score เป็น 30 แล้วรันดู จะได้ข้อความไม่ผ่านแทน"]]},
{t:"ฟังก์ชัน ลูป และอาร์เรย์",code:['function add(a, b) {','  return a + b;','}','console.log(add(2, 3));','let fruits = ["กล้วย", "ส้ม", "องุ่น"];','for (let i = 0; i < fruits.length; i++) {','  console.log(fruits[i]);','}'],sc:[
 [3,"ฟังก์ชันคือชุดคำสั่งที่ตั้งชื่อไว้ รับค่า a และ b แล้วคืนผลบวก"],
 [4,"เรียกใช้ฟังก์ชันด้วยชื่อ ส่งค่า 2 กับ 3 เข้าไป ได้ผลลัพธ์ 5",["5"]],
 [5,"อาร์เรย์เก็บข้อมูลหลายตัวไว้ด้วยกัน และนับลำดับเริ่มจาก 0"],
 [8,"ลูป for วนอ่านทีละช่อง ตั้งแต่ลำดับ 0 จนครบความยาวของอาร์เรย์",["5","กล้วย","ส้ม","องุ่น"]]]},
{t:"การรับข้อมูลและแสดงผล (DOM)",code:['let name = "สมชาย";','document.getElementById("msg").textContent = "สวัสดี " + name;','console.log("แสดงข้อความแล้ว");'],sc:[
 [0,"ในหน้าเว็บ เรามักรับข้อมูลจากผู้ใช้ แล้วแสดงผลบนหน้า ตอนนี้ข้อความยังเป็น รอข้อความ",{h:'<p id="msg" style="font-size:22px">รอข้อความ...</p>'}],
 [1,"เก็บชื่อไว้ในตัวแปร ปกติจะรับจาก prompt() หรือช่อง input ที่ผู้ใช้พิมพ์"],
 [2,"getElementById หาองค์ประกอบที่มี id เป็น msg แล้วใช้ textContent เปลี่ยนข้อความ นี่คือ DOM",{h:'<p id="msg" style="font-size:22px"><b>สวัสดี สมชาย</b></p>'}],
 [3,"console.log ช่วยตรวจดูค่าขณะเขียนโปรแกรม ซึ่งจะไม่แสดงในหน้าเว็บของผู้ใช้"]]},
{t:"สร้างปุ่มนับเลข",code:['let count = 0;','function add() {','  count++;','  document.getElementById("n").textContent = count;','}','document.getElementById("btn").onclick = add;'],sc:[
 [1,"ตัวแปร count เก็บจำนวนครั้งที่กด เริ่มที่ 0",{h:'<button id="btn" style="font-size:18px;padding:8px 18px">กดเลย</button><p style="font-size:22px">นับได้: <b id="n">0</b></p>'}],
 [5,"ฟังก์ชัน add เพิ่มค่า count ทีละ 1 แล้วอัปเดตตัวเลขบนหน้าเว็บ"],
 [6,"ผูกฟังก์ชันกับปุ่มด้วย onclick เมื่อคลิกปุ่ม add จะทำงาน ลองกดปุ่มทางขวาดูได้เลย",{h:'<button id="btn" style="font-size:18px;padding:8px 18px">กดเลย</button><p style="font-size:22px">นับได้: <b id="n">0</b></p><script>var count=0;function add(){count++;document.getElementById("n").textContent=count}document.getElementById("btn").onclick=add<\/script>'}]]}
],
py:[
{t:"Python คืออะไร",code:['print("สวัสดี Python")','name = "มินท์"','print("ฉันชื่อ", name)'],sc:[
 [0,"Python เป็นภาษาที่อ่านง่าย ใกล้เคียงภาษาอังกฤษ นิยมใช้ทั้งงานข้อมูล AI และเว็บ"],
 [1,"print ใช้แสดงข้อความ ไม่ต้องมีเครื่องหมายปิดท้ายบรรทัด",["สวัสดี Python"]],
 [2,"สร้างตัวแปรได้ทันทีโดยไม่ต้องประกาศชนิดข้อมูล"],
 [3,"print รับได้หลายค่า คั่นด้วยจุลภาค และจะเว้นวรรคให้เอง",["สวัสดี Python","ฉันชื่อ มินท์"]]]},
{t:"ตัวแปรและชนิดข้อมูล",code:['age = 16','height = 165.5','name = "มินท์"','ok = True','fruits = ["กล้วย", "ส้ม"]','print(type(age), type(height))','print(type(name), type(ok))','print(fruits[0])'],sc:[
 [1,"int คือจำนวนเต็ม"],
 [2,"float คือเลขทศนิยม"],
 [3,"str คือข้อความ ต้องอยู่ในเครื่องหมายคำพูด"],
 [4,"bool มีค่าได้สองแบบ คือ True หรือ False"],
 [5,"list เก็บหลายค่าไว้ในวงเล็บเหลี่ยม"],
 [7,"type บอกชนิดของข้อมูล",["<class 'int'> <class 'float'>","<class 'str'> <class 'bool'>"]],
 [8,"ลำดับในลิสต์เริ่มที่ 0 จึงได้กล้วย",["<class 'int'> <class 'float'>","<class 'str'> <class 'bool'>","กล้วย"]]]},
{t:"ตัวดำเนินการ",code:['print(7 + 2)','print(7 // 2)','print(7 % 2)','print(2 ** 3)','print(5 > 3 and 2 == 2)'],sc:[
 [1,"เครื่องหมายบวก ลบ คูณ ใช้เหมือนในคณิตศาสตร์",["9"]],
 [2,"สองสแลช คือหารเอาเฉพาะจำนวนเต็ม 7 หาร 2 ได้ 3",["9","3"]],
 [3,"เปอร์เซ็นต์ คือหาเศษที่เหลือจากการหาร ได้ 1",["9","3","1"]],
 [4,"สองดอกจัน คือยกกำลัง 2 ยกกำลัง 3 ได้ 8",["9","3","1","8"]],
 [5,"เปรียบเทียบด้วย มากกว่า และเท่ากับ แล้วรวมด้วย and ได้ผลเป็น True หรือ False",["9","3","1","8","True"]]]},
{t:"if, for และการเยื้องบรรทัด",code:['score = 70','if score >= 50:','    print("ผ่าน")','else:','    print("ไม่ผ่าน")','for i in range(1, 4):','    print(i * 2)'],sc:[
 [1,"สร้างตัวแปร score เก็บคะแนน"],
 [5,"if ตรวจเงื่อนไข สังเกตเครื่องหมายโคลอนและการเยื้องบรรทัด 4 ช่อง ซึ่งบอกว่าคำสั่งอยู่ในบล็อกนี้",["ผ่าน"]],
 [7,"for กับ range 1 ถึง 4 จะวนตั้งแต่ 1 ถึง 3 แต่ละรอบพิมพ์ค่า i คูณ 2",["ผ่าน","2","4","6"]]]},
{t:"รับข้อมูลด้วย input() และแสดงด้วย print()",code:['name = input("ชื่อของคุณ: ")','age = int(input("อายุ: "))','print("สวัสดี", name)','print("ปีหน้าคุณอายุ", age + 1)'],sc:[
 [1,"input รับข้อความจากคีย์บอร์ด ตัวหนังสือสีเหลืองคือสิ่งที่ผู้ใช้พิมพ์",["ชื่อของคุณ: {{มินท์}}"]],
 [2,"input ให้ค่าเป็น str เสมอ ต้องแปลงด้วย int ก่อนนำไปคำนวณ",["ชื่อของคุณ: {{มินท์}}","อายุ: {{16}}"]],
 [4,"แล้วใช้ print แสดงผล เลขอายุบวกหนึ่งได้เพราะแปลงเป็นตัวเลขแล้ว",["ชื่อของคุณ: {{มินท์}}","อายุ: {{16}}","สวัสดี มินท์","ปีหน้าคุณอายุ 17"]]]},
{t:"โปรแกรมคำนวณ BMI",code:['w = float(input("น้ำหนัก (กก.): "))','h = float(input("ส่วนสูง (ม.): "))','bmi = w / (h ** 2)','print(f"BMI = {bmi:.2f}")','if bmi < 18.5:','    print("ผอม")','elif bmi < 23:','    print("สมส่วน")','else:','    print("น้ำหนักเกิน")'],sc:[
 [2,"รับน้ำหนักและส่วนสูงเป็นทศนิยมด้วย float",["น้ำหนัก (กก.): {{55}}","ส่วนสูง (ม.): {{1.65}}"]],
 [4,"คำนวณ BMI ด้วยน้ำหนักหารส่วนสูงยกกำลังสอง และแสดงทศนิยม 2 ตำแหน่งด้วย f-string",["น้ำหนัก (กก.): {{55}}","ส่วนสูง (ม.): {{1.65}}","BMI = 20.20"]],
 [10,"ใช้ if elif else แบ่งช่วงค่า BMI ค่า 20.20 อยู่ในช่วงสมส่วน",["น้ำหนัก (กก.): {{55}}","ส่วนสูง (ม.): {{1.65}}","BMI = 20.20","สมส่วน"]]]}
]
};
/* ===== ตัวเล่นคลิปสอนในตัวเว็บ: พิมพ์โค้ดทีละขั้น + คำบรรยาย + ผลลัพธ์จริง ===== */
function CHL(s,l){
  var RE={html:/(<!?\/?[A-Za-z]+|\/?>)|("[^"]*")/g,
   css:/(\/\*.*?\*\/)|("[^"]*")|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|%)?)|([.#]?[A-Za-z][\w-]*(?=\s*\{))|([A-Za-z-]+(?=\s*:))/g,
   js:/(\b(?:let|const|var|function|return|if|else|for|while)\b)|("[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*(?=\())/g,
   py:/(#.*$)|(\bf?"[^"]*"|\bf?'[^']*')|(\b(?:if|elif|else|for|in|while|def|return|and|or|not|True|False)\b)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*(?=\())/g}[l];
  var CL={html:["k1","s"],css:["c","s","n","k","p"],js:["k","s","n","f"],py:["c","s","k","n","f"]}[l];
  var out="",last=0,m;RE.lastIndex=0;
  while((m=RE.exec(s))){out+=esc(s.slice(last,m.index));var g=1;while(g<m.length&&m[g]===undefined)g++;out+='<span class="h-'+CL[g-1]+'">'+esc(m[0])+'</span>';last=m.index+m[0].length;if(m[0].length===0)RE.lastIndex++}
  return out+esc(s.slice(last))}
function CWRAP(body,css){return '<!DOCTYPE html><meta charset="utf-8"><style>body{font-family:Prompt,"Noto Sans Thai",system-ui,sans-serif;margin:12px;color:#111;background:#fff;line-height:1.6}</style>'+(css?'<style>'+css+'</style>':'')+body+'<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(a)e.preventDefault()})<\/script>'}
function CPREP(c){if(c.P)return c;var t=0,prev=0;
  c.P=c.sc.map(function(s){var ln=Math.max(prev,s[0]),nc=c.code.slice(prev,ln).join("\n").length+(ln>prev?1:0);
    var d=Math.max(3.4,1.2+s[1].length*0.085,nc/CPS+1.8),r={ln:ln,pl:prev,cap:s[1],o:s[2],nc:nc,t0:t,d:d};t+=d;prev=ln;return r});
  c.T=t;return c}
function CDUR(k,i){var c=(CLIPS[k]||[])[i];if(!c)return"";CPREP(c);var s=Math.round(c.T);return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function CVIEW(c,j,n){var S=c.P[j],rows=[],rem=n,x;
  for(x=0;x<S.pl;x++)rows.push([c.code[x],0]);
  for(x=S.pl;x<S.ln;x++){var ln=c.code[x];rows.push([ln.slice(0,Math.max(0,Math.min(ln.length,rem))),0]);rem-=ln.length+1;if(rem<0)break}
  return rows}
function CMMSS(t){t=Math.floor(t);return Math.floor(t/60)+":"+("0"+t%60).slice(-2)}
function CLIPBOX(k,i){var c=(CLIPS[k]||[])[i];if(!c)return"";
  return '<section class="clipbox"><h2>🎬 คลิปสอน: '+c.t+' <small>(ยาว '+CDUR(k,i)+' นาที)</small></h2><div class="clip" id="clip">'+
  '<div class="cl-stage"><div class="cl-pane"><div class="cl-h">โค้ด</div><div class="cl-code" id="cl-code"></div></div>'+
  '<div class="cl-pane"><div class="cl-h" id="cl-oh">ผลลัพธ์</div><div class="cl-out" id="cl-out"></div></div></div>'+
  '<div class="cl-cap" id="cl-cap" aria-live="polite"></div>'+
  '<div class="cl-ctl"><button type="button" id="cl-play" aria-label="เล่นหรือหยุดคลิป">▶</button><input id="cl-seek" type="range" min="0" max="1000" value="0" aria-label="เลื่อนดูตำแหน่งคลิป"><span id="cl-time">0:00</span>'+
  '<select id="cl-spd" aria-label="ความเร็ว"><option value="0.75">0.75x</option><option value="1" selected>1x</option><option value="1.5">1.5x</option><option value="2">2x</option></select>'+
  '<button type="button" id="cl-nar" aria-label="เปิดปิดเสียงบรรยาย" title="เสียงบรรยายภาษาไทย (ถ้าเครื่องรองรับ)">🔇</button></div></div>'+
  '<p class="cl-tip">กด ▶ เพื่อเริ่มดูคลิป · เลื่อนแถบเพื่อข้ามไปตอนที่ต้องการ · ผลลัพธ์ทางขวาเรนเดอร์จากโค้ดจริง</p></section>'}
function CLIPINIT(k,i){var c=(CLIPS[k]||[])[i],root=$("clip");if(!c||!root)return;CPREP(c);
  var code=$("cl-code"),out=$("cl-out"),oh=$("cl-oh"),cap=$("cl-cap"),btn=$("cl-play"),seek=$("cl-seek"),tm=$("cl-time"),spd=$("cl-spd"),nar=$("cl-nar");
  var st={t:0,play:false,last:0,key:"",sc:-1,spd:1,nar:false},T=c.T;
  var canSpeak=typeof window!=="undefined"&&"speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";if(!canSpeak)nar.style.display="none";
  function locate(t){var j=0;for(var x=0;x<c.P.length;x++)if(t>=c.P[x].t0)j=x;return j}
  function conHTML(lines,title){return '<div class="cl-con"><div class="cl-con-h">'+title+'</div>'+lines.map(function(l){return '<div>'+esc(l).replace(/\{\{(.*?)\}\}/g,'<span class="in">$1</span>')+'</div>'}).join("")+'<div class="cur">▌</div></div>'}
  function page(h){out.innerHTML='<iframe class="cl-if" sandbox="allow-scripts" title="ผลลัพธ์ของโค้ด"></iframe>';out.firstChild.srcdoc=h}
  function renderOut(oi){var lnOut=oi>=0?c.P[oi].ln:0,txt=c.code.slice(0,lnOut).join("\n"),o,x=oi;
    for(;x>=0;x--)if(c.P[x].o!==undefined){o=c.P[x].o;break}
    if(Array.isArray(o)){oh.textContent=k==="py"?"Terminal":"Console";out.innerHTML=conHTML(o,k==="py"?"$ python app.py":"Console · กด F12")}
    else if(o&&o.h){oh.textContent="ผลลัพธ์ในเบราว์เซอร์";page(CWRAP(o.h))}
    else if(k==="html"){oh.textContent="ผลลัพธ์ในเบราว์เซอร์";page(CWRAP(txt.replace(/mountain\.svg/g,CIMG)))}
    else if(k==="css"){oh.textContent="ผลลัพธ์ในเบราว์เซอร์";page(CWRAP(c.html,txt))}
    else{oh.textContent=k==="py"?"Terminal":"Console";out.innerHTML=conHTML([],k==="py"?"$ python app.py":"Console · กด F12")}}
  function draw(){var t=st.t,j=locate(t),S=c.P[j],lt=t-S.t0,n=Math.min(S.nc,Math.floor(lt*CPS)),done=n>=S.nc;
    var rows=CVIEW(c,j,n),h="";
    rows.forEach(function(r,x){h+='<div class="cl-l'+(x>=S.pl?' act':'')+'"><span class="no">'+(x+1)+'</span>'+CHL(r[0],k)+((!done&&x===rows.length-1)?'<span class="cur">▌</span>':'')+'</div>'});
    code.innerHTML=h||'<div class="cl-empty">กด ▶ เพื่อเริ่มดูคลิป</div>';
    cap.textContent=S.cap;
    var oi=done?j:j-1,key=k+oi;if(key!==st.key){st.key=key;renderOut(oi)}
    seek.value=Math.round(t/T*1000);tm.textContent=CMMSS(t)+" / "+CMMSS(T);
    if(j!==st.sc){st.sc=j;if(st.play&&st.nar)speak(S.cap)}}
  function speak(s){if(!canSpeak)return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(s),v=speechSynthesis.getVoices().filter(function(x){return /^th/i.test(x.lang)})[0];if(v)u.voice=v;u.lang="th-TH";u.rate=Math.min(2,st.spd);speechSynthesis.speak(u)}catch(e){}}
  function stopSpeak(){if(canSpeak){try{speechSynthesis.cancel()}catch(e){}}}
  function tick(ts){if(!root.isConnected){stopSpeak();return}if(!st.play)return;var dt=(ts-st.last)/1000;st.last=ts;st.t=Math.min(T,st.t+dt*st.spd);draw();
    if(st.t>=T){st.play=false;btn.textContent="↻";return}requestAnimationFrame(tick)}
  function play(){if(st.t>=T-0.01){st.t=0;st.key="";st.sc=-1}st.play=true;btn.textContent="⏸";st.last=performance.now();draw();if(st.nar)speak(c.P[locate(st.t)].cap);requestAnimationFrame(tick)}
  function pause(){st.play=false;btn.textContent="▶";stopSpeak()}
  btn.onclick=function(){st.play?pause():play()};
  root.querySelector(".cl-stage").onclick=function(e){if(e.target.closest&&e.target.closest("iframe"))return;st.play?pause():play()};
  seek.oninput=function(){st.t=seek.value/1000*T;st.sc=-1;draw()};
  spd.onchange=function(){st.spd=+spd.value};
  nar.onclick=function(){if(!st.nar){var v=speechSynthesis.getVoices().filter(function(x){return /^th/i.test(x.lang)});if(!v.length&&!confirm("เครื่องนี้ไม่พบเสียงภาษาไทย อาจอ่านออกเสียงไม่ถูกต้อง ต้องการเปิดต่อหรือไม่? (มีคำบรรยายตัวหนังสือให้อ่านเสมอ)"))return}
    st.nar=!st.nar;nar.textContent=st.nar?"🔊":"🔇";if(!st.nar)stopSpeak();else if(st.play)speak(c.P[locate(st.t)].cap)};
  draw()}
function LESSON(k,i){
  var C=COURSES[k],t=C.t[i],L=(LESSONS[k]||[])[i]||['',''],n=C.t.length;
  var prev=i>0?'<a class="btn alt" href="#'+k+'-'+i+'">\u2039 บทก่อนหน้า</a>':'<a class="btn alt" href="#home">\u2039 หน้าหลัก</a>';
  var next=i<n-1?'<a class="btn" href="#'+k+'-'+(i+2)+'">บทถัดไป \u203A</a>':'<a class="btn" href="#home">หน้าหลัก \u203A</a>';
  var tryBtn=(k==="html"&&L[1])?'<p><a class="btn alt" href="#playground" id="try">ลองในพื้นที่ทดลอง</a></p>':'';
  return '<p class="bc"><a href="#home">หน้าหลัก</a> \u203A '+C.n+'</p>'+
   '<h1>'+C.c+'.'+(i+1)+' '+t[0]+'</h1><p style="color:var(--mu)">'+t[1]+'</p>'+
   '<div class="card">'+L[0]+FIGURE(k,i)+(L[1]?'<pre>'+esc(L[1])+'</pre>':'')+tryBtn+'</div>'+CLIPBOX(k,i)+VLESSON(k,i)+
   '<div class="lnav">'+prev+'<span class="pgno">'+(i+1)+' / '+n+'</span>'+next+'</div>';
}
Object.keys(COURSES).forEach(function(k){COURSES[k].t.forEach(function(t,i){
  var id=k+"-"+(i+1);
  P[id]=function(){return LESSON(k,i)};
  P[id+"Init"]=function(){var b=$("try");if(b)b.onclick=function(){pgCode=LESSONS[k][i][1]};CLIPINIT(k,i);VINIT(k,i)};
})});
var MAINPAGES=["home","intro","playground","quiz","about"];
var LESSONPAGES=Object.keys(P).filter(function(x){return /^(html|css|js|py)-\d+$/.test(x)}).length;
document.addEventListener("click",function(e){document.querySelectorAll("#nav .dd.open").forEach(function(d){if(!d.contains(e.target))d.classList.remove("open")})});
window.addEventListener("hashchange",render);render();
