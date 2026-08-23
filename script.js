// ข้อมูลเนื้อหาของทั้ง 7 ฟังก์ชันหลัก
// ข้อมูลเนื้อหาของทั้ง 7 ฟังก์ชันหลัก (พร้อมระบบสีแยกหมวดหมู่)
const appData = [
    {
        title: "1. แนะนำแผนกวิชา",
        icon: '<i class="fa-solid fa-building-columns"></i>',
        color: "#00e5ff", // สีฟ้าไซเบอร์
        content: "<b>แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล วิทยาลัยเทคนิคตรัง</b><br><br>มุ่งเน้นการพัฒนานวัตกรรมและเทคโนโลยีโดยตรง สร้างผู้เรียนให้เป็นผู้นำด้านเทคโนโลยี พร้อมทักษะการเขียนโปรแกรม การตลาดดิจิทัล และการออกแบบสื่อมัลติมีเดีย เพื่อตอบโจทย์ตลาดแรงงานในยุคดิจิทัล"
    },
    {
        title: "2. ข้อมูลหลักสูตร",
        icon: '<i class="fa-solid fa-book-bookmark"></i>',
        color: "#00ff55", // สีเขียวเมทริกซ์
        content: `<b>ระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)</b>
        <p>หลักสูตรที่เน้นปฏิบัติจริง สร้างนักพัฒนาดิจิทัลยุคใหม่:</p>
        <ul class="course-list">
            <li><b>กลุ่มวิชาการเขียนโปรแกรม:</b> พัฒนา Web & Mobile Application</li>
            <li><b>กลุ่มวิชาสื่อมัลติมีเดีย:</b> การออกแบบกราฟิก 2D/3D และตัดต่อวิดีโอ</li>
            <li><b>กลุ่มวิชาธุรกิจดิจิทัล:</b> การตลาดออนไลน์ (E-Commerce) และวิเคราะห์ข้อมูล (Data Analytics)</li>
            <li><b>กลุ่มวิชาเครือข่าย:</b> การจัดการระบบฐานข้อมูลและคลาวด์คอมพิวติ้ง</li>
        </ul>`
    },
    {
        title: "3. ข้อมูลบุคลากร",
        icon: '<i class="fa-solid fa-users-viewfinder"></i>',
        color: "#b533ff", // สีม่วงนีออน
        content: `<div class="personnel-wrapper">
            <!-- ข้อมูลคุณครูเหมือนเดิมเป๊ะๆ ที่เราทำไว้จ้า -->
            <div class="personnel-grid head-grid">
                <div class="personnel-card">
                    <img src="t1.png" alt="นายชูเกียรติ คันฉ่อง" class="personnel-img">
                    <div class="personnel-name">นายชูเกียรติ คันฉ่อง</div>
                    <div class="personnel-title">
                        หัวหน้าแผนก แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล<br>
                        ข้าราชการครู แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล<br>
                        ครู ชำนาญการพิเศษ
                    </div>
                    <div class="personnel-contact">
                        อีเมล์ : chukiat_kunchong@technictrang.ac.th<br>ไลน์ไอดี : fahsaitrang
                    </div>
                </div>
            </div>

            <div class="personnel-section-title">ข้าราชการครู</div>
            <div class="personnel-grid">
                <div class="personnel-card">
                    <img src="t2.png" alt="นางทิพย์วดี พัฒนา" class="personnel-img">
                    <div class="personnel-name">นางทิพย์วดี พัฒนา</div>
                    <div class="personnel-title">
                        ข้าราชการครู แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล<br>ครู ชำนาญการพิเศษ
                    </div>
                    <div class="personnel-contact">
                        อีเมล์ : tipwadeep@hotmail.com<br>ไลน์ไอดี : Tipwadee Pattana
                    </div>
                </div>
                <div class="personnel-card">
                    <img src="t3.png" alt="นางอัษฎาพร บุญเมือง" class="personnel-img">
                    <div class="personnel-name">นางอัษฎาพร บุญเมือง</div>
                    <div class="personnel-title">
                        ข้าราชการครู แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล<br>ครู ชำนาญการพิเศษ
                    </div>
                    <div class="personnel-contact">อีเมล์ : asdaporn.bg@technictrang.ac.th</div>
                </div>
                <div class="personnel-card">
                    <img src="t4.png" alt="นางจุฑามาศ คันฉ่อง" class="personnel-img">
                    <div class="personnel-name">นางจุฑามาศ คันฉ่อง</div>
                    <div class="personnel-title">
                        ข้าราชการครู แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล<br>ครู ชำนาญการพิเศษ
                    </div>
                    <div class="personnel-contact">อีเมล์ : juthamas.pim@technictrang.ac.th</div>
                </div>
                <div class="personnel-card">
                    <img src="t5.png" alt="นางสาววิมลวรรณ ซ้ายเสน" class="personnel-img">
                    <div class="personnel-name">นางสาววิมลวรรณ ซ้ายเสน</div>
                    <div class="personnel-title">
                        ข้าราชการครู แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล<br>ครู ชำนาญการ
                    </div>
                    <div class="personnel-contact">
                        อีเมล์ : wimolwan2301@gmail.com<br>ไลน์ไอดี : 0878831922
                    </div>
                </div>
                <div class="personnel-card">
                    <img src="t6.png" alt="นายนภัทร สุขสวัสดิ์" class="personnel-img">
                    <div class="personnel-name">นายนภัทร สุขสวัสดิ์</div>
                    <div class="personnel-title">
                        ข้าราชการครู แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล<br>ครูผู้ช่วย
                    </div>
                    <div class="personnel-contact">
                        อีเมล์ : Naphat.s@technictrang.ac.th<br>ไลน์ไอดี : 3838406
                    </div>
                </div>
            </div>

            <div class="personnel-section-title">ครูอัตราจ้าง</div>
            <div class="personnel-grid head-grid">
                <div class="personnel-card">
                    <img src="t7.png" alt="นายอภิสิทธิ์ บุรินทรวรวิทย์" class="personnel-img">
                    <div class="personnel-name">นายอภิสิทธิ์ บุรินทรวรวิทย์</div>
                    <div class="personnel-title">ครูอัตราจ้าง แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล</div>
                    <div class="personnel-contact">อีเมล์ : aphisit.b@technictrang.ac.th</div>
                </div>
            </div>
        </div>`
    },
    {
        title: "4. ข้อมูลห้องเรียน",
        icon: '<i class="fa-solid fa-network-wired"></i>',
        color: "#ff003c", // สีแดงเลเซอร์
        content: "<b>ห้องปฏิบัติการคอมพิวเตอร์</b><br><br>ประกอบไปด้วยเครื่องคอมพิวเตอร์สเปคสูง อินเทอร์เน็ตความเร็วสูง และโปรแกรมลิขสิทธิ์แท้ที่พร้อมสำหรับการพัฒนาแอปพลิเคชันและงานกราฟิกทุกรูปแบบ"
    },
    {
        title: "5. ข่าวสารและกิจกรรม",
        icon: '<i class="fa-regular fa-newspaper"></i>',
        color: "#ff7300", // สีส้มโฮโลแกรม
        content: "📢 <b>อัปเดตล่าสุด:</b><br><br>- โครงการพัฒนาแอปพลิเคชัน DBT Pulse โดย นาย ทิโมธี ศิริรัตน์ และ นางสาว จิรนันท์ เนียมรัตน์<br>- กิจกรรมรับน้องแผนก และการอบรมเสริมทักษะ AI ประจำปีการศึกษา"
    },
    {
        title: "6. ผลงานที่โดดเด่น",
        icon: '<i class="fa-solid fa-trophy"></i>',
        color: "#ffd500", // สีเหลืองทอง
        content: "🏆 <b>ผลงานของนักศึกษา</b><br><br>- การประกวดโครงงานนวัตกรรมสิ่งประดิษฐ์ประเภทสื่อการเรียนการสอน<br>- การพัฒนาซอฟต์แวร์และแอปพลิเคชันที่นำไปใช้งานได้จริงในระดับวิทยาลัย"
    },
    {
        title: "7. ช่องทางการติดต่อ",
        icon: '<i class="fa-solid fa-headset"></i>',
        color: "#ff00a0", // สีชมพูฮอตพิงก์
        content: "<b>ติดต่อแผนกวิชาเทคโนโลยีธุรกิจดิจิทัล</b><br><br>📍 วิทยาลัยเทคนิคตรัง<br>📞 โทรศัพท์: 075-XXX-XXX<br>🌐 Facebook: เพจแผนกวิชาเทคโนโลยีธุรกิจดิจิทัล<br><br><a href='#' class='contact-btn'><i class='fa-brands fa-facebook'></i> ไปที่ Facebook Page</a>"
    }
];

// โค้ดส่วนการทำงานของปุ่ม Modal (อัปเดตเรื่องสี)
const cards = document.querySelectorAll('.glass-card');
const modal = document.getElementById('contentModal');
const modalTitle = document.getElementById('modalTitle');
const modalIcon = document.getElementById('modalIcon');
const modalText = document.getElementById('modalText');

cards.forEach((card, index) => {
    // 1. ใส่สีสแตนด์บายไว้ที่กล่องเมนูหน้าแรก (เวลาเมาส์ชี้จะเรืองแสงสีนั้น)
    if(appData[index]) {
        card.style.setProperty('--card-neon', appData[index].color);
    }

    // 2. เวลากดคลิก ให้เปลี่ยนสีของหน้าต่าง Pop-up ให้ตรงกัน
    card.addEventListener('click', (e) => {
        e.preventDefault();
        if(appData[index]) {
            const data = appData[index];
            modalTitle.innerHTML = data.title;
            modalIcon.innerHTML = data.icon;
            modalText.innerHTML = data.content;
            
            // ส่งต่อรหัสสีเข้าไปในหน้าต่าง Pop-up
            modal.style.setProperty('--modal-neon', data.color);
            
            modal.classList.add('active');
        }
    });
});

function closeModal() {
    modal.classList.remove('active');
}

modal.addEventListener('click', (e) => {
    if(e.target === modal) {
        closeModal();
    }
});// =========================================
// ระบบ Loading Screen สไตล์ Cyberpunk
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    let percent = 0;
    const percentText = document.getElementById('loading-percent');
    const loadingBar = document.querySelector('.loading-bar');
    const loaderWrapper = document.getElementById('loader');

    // สร้างระบบจำลองการโหลดข้อมูล
    const loadingInterval = setInterval(() => {
        // สุ่มตัวเลขเปอร์เซ็นต์ให้วิ่งแบบเนียนๆ
        percent += Math.floor(Math.random() * 15) + 5; 
        
        if (percent > 100) percent = 100;
        
        percentText.innerText = percent;
        loadingBar.style.width = percent + '%';

        // เมื่อโหลดเต็ม 100%
        if (percent === 100) {
            clearInterval(loadingInterval);
            // หน่วงเวลาให้เห็น 100% แป๊บนึง แล้วค่อยเฟดหน้าจอออก
            setTimeout(() => {
                loaderWrapper.classList.add('hidden');
            }, 600); 
        }
    }, 150); // ความเร็วในการรันตัวเลข (ยิ่งน้อยยิ่งโหลดไว)
});