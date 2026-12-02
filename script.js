/* script.js — เนื้อหาและการทำงานของเว็บ
   NAV      = เมนูด้านบน
   COURSES  = ชื่อบทเรียนของแต่ละภาษา
   LESSONS  = เนื้อหาและโค้ดตัวอย่างในแต่ละบท
   QUIZ     = ข้อสอบ [คำถาม, [ตัวเลือก], ลำดับข้อที่ถูก เริ่มที่ 0]
   VIDEOS   = คลิปสอน (ใส่รหัสวิดีโอ YouTube)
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
var QUIZ=[
["HTML ย่อมาจากอะไร",["HyperText Markup Language","High Tech Modern Language","Home Tool Markup Language"],0],
["ภาษาใดใช้ตกแต่งสีและการจัดวางของหน้าเว็บ",["Python","CSS","HTML"],1],
["คำสั่งใดใช้แสดงผลใน Python",["echo()","console.log()","print()"],2],
["ข้อใดใช้ประกาศตัวแปรใน JavaScript",["let","var x:=","dim"],0],
["แท็กใดใช้สร้างลิงก์",["<img>","<a>","<p>"],1]
];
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
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".vthumb[data-id]");if(!b)return;var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+b.dataset.id+"?autoplay=1&rel=0";f.title=b.getAttribute("aria-label");f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.setAttribute("allowfullscreen","");b.replaceWith(f)});
function SITEMAP(){
  var main=NAV.filter(function(n){return !COURSES[n[0]]});
  return '<section class="sitemap"><h2>แผนผังเว็บไซต์</h2><p>รวมทุกหน้าของเว็บไซต์ \u2013 กดเข้าไปได้เลย</p><div class="smgrid">'+
   '<div class="smg"><b>หน้าหลัก ('+main.length+' หน้า)</b>'+main.map(function(n){return '<a href="#'+n[0]+'">'+n[1]+'</a>'}).join("")+'</div>'+
   Object.keys(COURSES).map(function(k){var C=COURSES[k];return '<div class="smg"><b>'+C.n+' ('+C.t.length+' หน้า)</b>'+C.t.map(function(t,i){return '<a href="#'+k+'-'+(i+1)+'">'+C.c+'.'+(i+1)+' '+t[0]+'</a>'}).join("")+'</div>'}).join("")+
   '</div></section>'}
var P={
index:function(){return '<div class="splash-w"><div class="term"><div class="dots"><i></i><i></i><i></i></div><div class="tb"><span class="ln"><span class="pp">$</span> cd code-language</span><span class="ln"><span class="pp">$</span> learn --lang html,css,js,python</span><span class="ln">\u2714 4 ภาษา · '+(MAINPAGES.length+LESSONPAGES)+' หน้า · พร้อมเรียน</span></div><div class="tc"><h1>Code Language</h1><p>เว็บไซต์สื่อการเรียนรู้ออนไลน์ เรื่องภาษาคอมพิวเตอร์</p><a class="btn" href="#home">เข้าสู่เว็บไซต์ \u203A</a></div></div></div>'},
home:function(){return '<div class="hero"><span class="badge">Code Language</span><h1>เรียนรู้ภาษาคอมพิวเตอร์ ง่ายและสนุก</h1><p style="color:var(--mu)">เรียน HTML, CSS, JavaScript และ Python พร้อมทดลองเขียนโค้ดและทำแบบทดสอบ</p><a class="btn" href="#html-1">เริ่มเรียนเลย</a> <a class="btn alt" href="#playground">ทดลองเขียนโค้ด</a><div class="codewin" aria-hidden="true"><div class="dots"><i></i><i></i><i></i></div><pre><span class="ln"><span class="t">&lt;h1&gt;</span>Hello, World!<span class="t">&lt;/h1&gt;</span></span><span class="ln"><span class="k">console</span>.<span class="c">log</span>(<span class="s">"Hi!"</span>)</span><span class="ln"><span class="c">print</span>(<span class="s">"Hello"</span>)</span></pre></div></div><div class="menu">'+
 [["intro","แนะนำเว็บไซต์","ทำความรู้จักเว็บไซต์ Code Language ว่าคืออะไร มีเนื้อหาอะไรบ้าง และสร้างขึ้นเพื่อช่วยให้ผู้เรียนทำอะไรได้"],["html-1","ภาษา HTML","เรียนพื้นฐาน HTML 6 หน้า พร้อมตัวอย่างโค้ดให้อ่านและทำตามได้"],["css-1","ภาษา CSS","เรียนพื้นฐาน CSS 5 หน้า ตกแต่งหน้าเว็บให้สวยงาม"],["js-1","ภาษา JavaScript","เรียนพื้นฐาน JavaScript 5 หน้า ทำให้หน้าเว็บโต้ตอบได้"],["py-1","ภาษา Python","เรียนพื้นฐาน Python 6 หน้า ภาษาอ่านง่ายสำหรับผู้เริ่มต้น"],["playground","ทดลองเขียนโค้ด","พื้นที่ให้พิมพ์โค้ดด้วยตัวเอง แล้วกดรันเพื่อดูผลลัพธ์ของหน้าเว็บได้ทันที ไม่ต้องติดตั้งโปรแกรมเพิ่ม"],["quiz","แบบทดสอบ","ทำแบบทดสอบ 5 ข้อเพื่อวัดความเข้าใจ แล้วกดตรวจดูคะแนนและเฉลยได้ทันที"],["about","เกี่ยวกับเว็บไซต์","ข้อมูลของเว็บไซต์ ผู้จัดทำโครงงาน และแหล่งเรียนรู้เพิ่มเติมสำหรับผู้ที่อยากเรียนต่อ"]].map(function(x){return '<a class="tile" href="#'+x[0]+'"><div><b>'+x[1]+'</b><span>'+x[2]+'</span></div></a>'}).join("")+'</div>'+VIDS()+SITEMAP()},
intro:function(){return '<p class="bc">หน้าหลัก › แนะนำเว็บไซต์</p><h1>1. หน้าแนะนำเว็บไซต์</h1>'+
 '<div class="card"><h2>แนะนำเว็บไซต์ Code Language</h2><p>Code Language เป็นเว็บไซต์สื่อการเรียนรู้ออนไลน์ที่รวบรวมเนื้อหาภาษาคอมพิวเตอร์พื้นฐาน พร้อมตัวอย่าง แบบฝึกหัด และพื้นที่ทดลองเขียนโค้ดได้จริง</p></div>'+
 '<div class="card"><h2>จุดประสงค์ของเว็บไซต์</h2><ul><li>เพื่อให้ผู้เรียนเข้าใจพื้นฐานของภาษา HTML, CSS, JavaScript และ Python</li><li>เพื่อให้ผู้เรียนได้ฝึกเขียนโค้ดด้วยตนเอง</li><li>เพื่อวัดผลความเข้าใจด้วยแบบทดสอบ</li></ul></div>'+
 '<div class="card"><h2>แนะนำภาษาคอมพิวเตอร์</h2><div class="grid">'+Object.keys(COURSES).map(function(k){return '<a class="tile" href="#'+k+'-1"><b>'+COURSES[k].n.slice(3)+'</b><span>'+COURSES[k].t[0][1]+'</span></a>'}).join("")+'</div></div>'},
playground:function(){return '<p class="bc">หน้าหลัก › ทดลองเขียนโค้ด</p><h1>6. ทดลองเขียนโค้ด (Playground)</h1><p style="color:var(--mu)">เขียน HTML / CSS / JavaScript แล้วกดรันเพื่อดูผลลัพธ์</p><div class="pg"><div><h3>พื้นที่เขียนโค้ด</h3><textarea id="code" spellcheck="false"></textarea><p><button class="btn" id="run">▶ รันโค้ด</button> <button class="btn alt" id="clr">ล้าง</button></p></div><div><h3>พื้นที่แสดงผลลัพธ์</h3><iframe id="out" sandbox="allow-scripts" title="ผลลัพธ์"></iframe></div></div>'},
playgroundInit:function(){var c=$("code");c.value=pgCode;var run=function(){pgCode=c.value;$("out").srcdoc=c.value};
 $("run").onclick=run;$("clr").onclick=function(){c.value="";pgCode="";run()};run()},
quiz:function(){var h='<p class="bc">หน้าหลัก › แบบทดสอบ</p><h1>7. แบบทดสอบ (Quiz)</h1><div class="card"><h2>แบบทดสอบความรู้</h2>';
 QUIZ.forEach(function(q,i){h+='<div style="margin-bottom:14px"><b>'+(i+1)+'. '+esc(q[0])+'</b>'+q[1].map(function(o,j){var c="opt";if(qa[i]===j)c+=" sel";if(qdone){if(j===q[2])c+=" ok";else if(qa[i]===j)c+=" no"}return '<button class="'+c+'" data-q="'+i+'" data-o="'+j+'">'+esc(o)+'</button>'}).join("")+'</div>'});
 h+='<button class="btn" id="chk">ตรวจสอบผลคะแนน</button> <button class="btn alt" id="rst">เริ่มใหม่</button></div>';
 if(qdone){var s=0;QUIZ.forEach(function(q,i){if(qa[i]===q[2])s++});h+='<div class="card" style="text-align:center"><div>ผลคะแนนของคุณ</div><div class="score">'+s+' / '+QUIZ.length+'</div><div>'+(s===QUIZ.length?"เยี่ยมมาก! 🎉":s>=3?"ดีมาก ทบทวนอีกนิดนะ":"ลองกลับไปทบทวนบทเรียนอีกครั้ง")+'</div></div>'}
 return h},
quizInit:function(){document.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){if(qdone)return;qa[+b.dataset.q]=+b.dataset.o;var y=scrollY;render();scrollTo(0,y)}});
 $("chk").onclick=function(){if(qa.filter(function(x){return x!==undefined}).length<QUIZ.length){alert("กรุณาตอบให้ครบทุกข้อ");return}qdone=true;render()};
 $("rst").onclick=function(){qa=[];qdone=false;render()}},
about:function(){return '<p class="bc">หน้าหลัก › เกี่ยวกับเว็บไซต์</p><h1>8. เกี่ยวกับเว็บไซต์ (About)</h1>'+
 '<div class="card"><h2>ข้อมูลเว็บไซต์</h2><p>Code Language เป็นเว็บไซต์สื่อการเรียนรู้ออนไลน์ เรื่อง Code Language สำหรับผู้เริ่มต้น ประกอบด้วยบทเรียน พื้นที่ทดลองเขียนโค้ด และแบบทดสอบ</p></div>'+
 '<div class="card"><h2>โครงสร้างเว็บไซต์</h2><p>เว็บไซต์มีทั้งหมด <b>'+(MAINPAGES.length+LESSONPAGES)+' หน้า</b> ได้แก่ หน้าเนื้อหาหลัก '+MAINPAGES.length+' หน้า และหน้าบทเรียนย่อย '+LESSONPAGES+' หน้า (HTML '+COURSES.html.t.length+' / CSS '+COURSES.css.t.length+' / JavaScript '+COURSES.js.t.length+' / Python '+COURSES.py.t.length+')</p></div>'+
 '<div class="card"><h2>ผู้จัดทำโครงงาน</h2><p>ชื่อผู้จัดทำ: ........................<br>ครูที่ปรึกษา: ........................<br>สถานศึกษา: ........................</p></div>'+
 '<div class="card"><h2>แหล่งเรียนรู้เพิ่มเติม</h2><ul><li>MDN Web Docs – developer.mozilla.org</li><li>W3Schools – w3schools.com</li><li>Python.org – python.org</li><li>freeCodeCamp – freecodecamp.org</li></ul></div>'}
};

function LESSON(k,i){
  var C=COURSES[k],t=C.t[i],L=(LESSONS[k]||[])[i]||['',''],n=C.t.length;
  var prev=i>0?'<a class="btn alt" href="#'+k+'-'+i+'">\u2039 บทก่อนหน้า</a>':'<a class="btn alt" href="#home">\u2039 หน้าหลัก</a>';
  var next=i<n-1?'<a class="btn" href="#'+k+'-'+(i+2)+'">บทถัดไป \u203A</a>':'<a class="btn" href="#home">หน้าหลัก \u203A</a>';
  var tryBtn=(k==="html"&&L[1])?'<p><a class="btn alt" href="#playground" id="try">ลองในพื้นที่ทดลอง</a></p>':'';
  return '<p class="bc"><a href="#home">หน้าหลัก</a> \u203A '+C.n+'</p>'+
   '<h1>'+C.c+'.'+(i+1)+' '+t[0]+'</h1><p style="color:var(--mu)">'+t[1]+'</p>'+
   '<div class="card">'+L[0]+(L[1]?'<pre>'+esc(L[1])+'</pre>':'')+tryBtn+'</div>'+
   '<div class="lnav">'+prev+'<span class="pgno">'+(i+1)+' / '+n+'</span>'+next+'</div>';
}
Object.keys(COURSES).forEach(function(k){COURSES[k].t.forEach(function(t,i){
  var id=k+"-"+(i+1);
  P[id]=function(){return LESSON(k,i)};
  P[id+"Init"]=function(){var b=$("try");if(b)b.onclick=function(){pgCode=LESSONS[k][i][1]}};
})});
var MAINPAGES=["home","intro","playground","quiz","about"];
var LESSONPAGES=Object.keys(P).filter(function(x){return /^(html|css|js|py)-\d+$/.test(x)}).length;
document.addEventListener("click",function(e){document.querySelectorAll("#nav .dd.open").forEach(function(d){if(!d.contains(e.target))d.classList.remove("open")})});
window.addEventListener("hashchange",render);render();
