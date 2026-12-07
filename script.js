// ==========================================
// 1. คลังข้อมูลเริ่มต้น (Initial Data State)
// ==========================================

// รายชื่อพนักงานเริ่มต้น (รวม "นาย อนุกาล มิลา")
let staffList = [
  "นาย ธีระภัทร ทรัพย์ทับมา",
  "นาย วัชรพล แสงทับทิม",
  "นาย เกียรติอนันต์ ซอนิมิตรเกิดลาภ",
  "นาย สหัสวรรษ ลิ้มสุวรรณมณี",
  "นาย อภิเทพ หงษ์ทอง",
  "นาย เกรียงไกร บุญเรือง",
  "นาย อนุกาล มิลา",
  "นาย ธีรพงษ์  วงค์อ้าย",
  "นาย ชัชชานนท์ บุญอาจ",
  "นาย ศิริศักดิ์  จิตต์ประสาท",
  "นาย ศิวณัฐ    จิตต์ประสาท",
  "นาย ชัยมงคล จับจิตร์"
];

// ตารางตำแหน่งรายบุคคล ใช้เมื่อติ๊กเลือกผู้ปฏิบัติงานตั้งแต่ 2 คนขึ้นไปตอนพิมพ์ใบ OTPAPER.jpg
// (ใช้คีย์ที่ตัดช่องว่างซ้ำออก เพื่อให้จับคู่ชื่อได้ตรงแน่นอนแม้มีช่องว่างหลายเคาะ)
const STAFF_POSITION_MAP = {
  "นาย ธีระภัทร ทรัพย์ทับมา": "Project Engineer",
  "นาย วัชรพล แสงทับทิม": "Ass.Engineer",
  "นาย เกียรติอนันต์ ซอนิมิตรเกิดลาภ": "Ass.Engineer",
  "นาย สหัสวรรษ ลิ้มสุวรรณมณี": "Ass.Engineer",
  "นาย อภิเทพ หงษ์ทอง": "Technician",
  "นาย เกรียงไกร บุญเรือง": "Project Engineer",
  "นาย อนุกาล มิลา": "Ass.Engineer",
  "นาย ธีรพงษ์ วงค์อ้าย": "Technician",
  "นาย ชัชชานนท์ บุญอาจ": "Project Engineer",
  "นาย ศิริศักดิ์ จิตต์ประสาท": "Project Engineer",
  "นาย ศิวณัฐ จิตต์ประสาท": "Technician",
  "นาย ชัยมงคล จับจิตร์": "Ass.Engineer"
};

// ข้อความต่อท้ายรายการงานอัตโนมัติทั้งในสรุปข้อความและใบ OTPAPER.jpg
const TRAILING_TASK_TEXT = "เดินทางกลับ Office";

// โหลดรายละเอียดงานล่าสุดจาก LocalStorage (ถ้าไม่มีให้เริ่มต้นด้วยค่าว่าง 1 บรรทัด)
let tasks = JSON.parse(localStorage.getItem('lastTasks')) || [""];

// โหลดประวัติการทำงานย้อนหลังทั้งหมดจาก LocalStorage
let otHistory = JSON.parse(localStorage.getItem('otHistoryRecords')) || [];

// ตัวแปรเก็บ Instance ของกราฟรายปี
let yearlyChart = null;

// ตัวแปรเก็บ ID ของรายการที่กำลังแก้ไข (ถ้าเป็น null แปลว่าสร้างใหม่)
let editingRecordId = null;

// ตัวแปรเก็บลำดับรายการที่กำลังถูกลากในประวัติ
let draggedIndex = null;

// ==========================================
// 2. ฟังก์ชันเริ่มต้นทำงานเมื่อโหลดหน้าเว็บ (DOM Content Loaded)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // ดึงวันที่ปัจจุบันในรูปแบบ YYYY-MM-DD
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  // โหลดสถานะติ๊กใช้วันนี้
  const savedUseToday = localStorage.getItem('useTodayDate') === 'true';
  const useTodayCheck = document.getElementById('useTodayDateCheck');
  useTodayCheck.checked = savedUseToday;

  // กำหนดค่าวันที่ปฏิบัติงาน (ถ้าติ๊กใช้วันนี้ หรือยังไม่มีค่าบันทึก ให้ใช้วันที่ปัจจุบัน)
  const savedWorkDate = localStorage.getItem('lastWorkDate');
  document.getElementById('workDate').value = savedUseToday ? todayStr : (savedWorkDate || todayStr);

  // กำหนดค่าเริ่มต้นของเดือนในส่วนสรุปสถิติ (YYYY-MM)
  document.getElementById('filterMonth').value = today.toISOString().slice(0, 7);

  // โหลดค่าชื่อโครงการล่าสุด
  const savedProject = localStorage.getItem('lastProjectName');
  document.getElementById('projectName').value = savedProject !== null ? savedProject : "OS LV";

  // โหลดค่าสถานที่ปฏิบัติงานล่าสุด
  const savedLocation = localStorage.getItem('lastLocationName');
  document.getElementById('locationName').value = savedLocation !== null ? savedLocation : "AOT (เช้า)";

  // โหลดค่าปัญหาและอุปสรรคล่าสุด
  const savedObstacle = localStorage.getItem('lastObstacleText');
  document.getElementById('obstacleText').value = savedObstacle !== null ? savedObstacle : "-";

  // โหลดสถานะติ๊ก "ไม่พักเบรก" (ปกติ = ทำงาน 9 ชม. รวมพัก 1 ชม., ติ๊ก = ทำงาน 8 ชม.)
  const noBreakCheck = document.getElementById('noBreakCheck');
  noBreakCheck.checked = localStorage.getItem('lastNoBreak') === 'true';

  // โหลดเวลาเริ่มงาน (ค่าเริ่มต้น 05:00)
  const startTimeInput = document.getElementById('startTime');
  startTimeInput.value = localStorage.getItem('lastStartTime') || "05:00";

  // คำนวณและตั้งค่าเวลาเลิกงานอัตโนมัตินับจากเวลาเริ่มงาน (+9 ชม. หรือ +8 ชม. เมื่อไม่พัก)
  const autoEndTime = computeAutoEndTime(startTimeInput.value, noBreakCheck.checked);
  const endTimeInput = document.getElementById('endTime');
  endTimeInput.value = autoEndTime;
  localStorage.setItem('lastEndTime', autoEndTime);

  // โหลดเวลาเริ่มและสิ้นสุดการปฏิบัติงานล่วงเวลาล่าสุด (เริ่มต้นเวลาเริ่ม OT ให้ตรงกับเวลาเลิกงานอัตโนมัติ)
  const otStartInput = document.getElementById('otStartTime');
  otStartInput.value = localStorage.getItem('lastOtStartTime') || autoEndTime;
  document.getElementById('otEndTime').value = localStorage.getItem('lastOtEndTime') || "19:00";

  // โหลดค่าตำแหน่งและหัวหน้างานที่ติ๊กไว้ล่าสุด
  restoreSavedOptions();

  // แสดงผลตารางงาน, รายชื่อพนักงาน, คำนวณเวลา, และประวัติ
  renderTasks();
  renderStaffCheckboxes();
  calculateTime();
  renderHistory();
  updateMonthlySummary();
  initYearlyChart();

  // ผูกเหตุการณ์บันทึกวันที่ปฏิบัติงาน
  document.getElementById('workDate').addEventListener('change', (e) => {
    localStorage.setItem('lastWorkDate', e.target.value);
  });

  // ผูกเหตุการณ์ติ๊กใช้วันนี้
  useTodayCheck.addEventListener('change', (e) => {
    localStorage.setItem('useTodayDate', e.target.checked);
    if (e.target.checked) {
      const nowStr = new Date().toISOString().split('T')[0];
      document.getElementById('workDate').value = nowStr;
      localStorage.setItem('lastWorkDate', nowStr);
    }
  });

  // ผูกเหตุการณ์บันทึกข้อมูลชื่อโครงการอัตโนมัติเมื่อพิมพ์
  document.getElementById('projectName').addEventListener('input', (e) => {
    localStorage.setItem('lastProjectName', e.target.value);
  });

  // ผูกเหตุการณ์บันทึกสถานที่ปฏิบัติงานอัตโนมัติเมื่อพิมพ์
  document.getElementById('locationName').addEventListener('input', (e) => {
    localStorage.setItem('lastLocationName', e.target.value);
  });

  // ผูกเหตุการณ์บันทึกปัญหาและอุปสรรคอัตโนมัติเมื่อพิมพ์
  document.getElementById('obstacleText').addEventListener('input', (e) => {
    localStorage.setItem('lastObstacleText', e.target.value);
  });

  // ผูกเหตุการณ์บันทึกตำแหน่งเมื่อติ๊กเลือก
  document.querySelectorAll('.position-check').forEach((cb) => {
    cb.addEventListener('change', savePositionSelection);
  });

  // ผูกเหตุการณ์บันทึกหัวหน้างานเมื่อติ๊กเลือก
  document.querySelectorAll('.supervisor-check').forEach((cb) => {
    cb.addEventListener('change', saveSupervisorSelection);
  });

  // เมื่อเปลี่ยนเวลาเริ่มงาน ให้เลือกเวลาเลิกงานอัตโนมัติ (+9 ชม. หรือ +8 ชม. ถ้าไม่พัก)
  startTimeInput.addEventListener('change', (e) => {
    localStorage.setItem('lastStartTime', e.target.value);
    applyAutoEndTimeFromStart();
    calculateTime();
  });

  // ผูกเหตุการณ์บันทึกเวลาเลิกงานเมื่อผู้ใช้เลือกหรือปรับเอง
  endTimeInput.addEventListener('change', (e) => {
    localStorage.setItem('lastEndTime', e.target.value);
    calculateTime();
  });

  // ผูกเหตุการณ์บันทึกเวลาเริ่ม OT / สิ้นสุด OT
  document.getElementById('otStartTime').addEventListener('change', (e) => {
    localStorage.setItem('lastOtStartTime', e.target.value);
    calculateTime();
  });
  document.getElementById('otEndTime').addEventListener('change', (e) => {
    localStorage.setItem('lastOtEndTime', e.target.value);
    calculateTime();
  });

  // เมื่อติ๊กหรือเอาติ๊กออกที่ "ไม่พักเบรก" ให้คำนวณเวลาเลิกงานอัตโนมัติใหม่ (+8 ชม. หรือ +9 ชม.)
  noBreakCheck.addEventListener('change', (e) => {
    localStorage.setItem('lastNoBreak', e.target.checked);
    applyAutoEndTimeFromStart();
    calculateTime();
  });

  // ผูกปุ่มติ๊กเลือกเวลาด่วนทั้งหมด
  document.querySelectorAll('.quick-time-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parentGroup = btn.closest('.quick-time-group');
      const targetId = parentGroup.dataset.target;
      const chosenTime = btn.dataset.time;
      const inputEl = document.getElementById(targetId);

      // กำหนดค่าเวลาลง input ที่สัมพันธ์กันและบันทึกลง LocalStorage
      inputEl.value = chosenTime;
      if (targetId === 'startTime') {
        localStorage.setItem('lastStartTime', chosenTime);
        applyAutoEndTimeFromStart();
      }
      if (targetId === 'endTime') localStorage.setItem('lastEndTime', chosenTime);
      if (targetId === 'otStartTime') localStorage.setItem('lastOtStartTime', chosenTime);
      if (targetId === 'otEndTime') localStorage.setItem('lastOtEndTime', chosenTime);

      calculateTime();
    });
  });

  // ผูกฟังก์ชันปุ่มกดต่างๆ ภายในฟอร์ม
  document.getElementById('addTaskBtn').addEventListener('click', addNewTaskField);
  document.getElementById('refreshTaskBtn').addEventListener('click', refreshTasksData);
  document.getElementById('refreshStaffBtn').addEventListener('click', refreshStaffData);
  document.getElementById('addNewStaffBtn').addEventListener('click', addNewStaffPrompt);
  document.getElementById('generateTextBtn').addEventListener('click', generateOutputText);
  document.getElementById('saveRecordBtn').addEventListener('click', saveOTRecord);
  document.getElementById('printOtPaperBtn').addEventListener('click', () => printOtPaperFromCurrentForm());
  document.getElementById('cancelEditBtn').addEventListener('click', cancelEditMode);
  document.getElementById('copyTextBtn').addEventListener('click', copyToClipboard);
  document.getElementById('filterMonth').addEventListener('change', updateMonthlySummary);
  document.getElementById('resetFormBtn').addEventListener('click', resetFormInputs);
});

// ==========================================
// 2.1 ฟังก์ชันคำนวณเวลาเลิกงานอัตโนมัตินับจากเวลาเริ่มงาน (9 ชม. หรือ 8 ชม.)
// ==========================================
function computeAutoEndTime(startStr, noBreak) {
  if (!startStr) return "14:00";
  const [sH, sM] = startStr.split(':').map(Number);
  const workHours = noBreak ? 8 : 9;
  const totalMins = (sH * 60 + sM + workHours * 60) % (24 * 60);
  const endH = Math.floor(totalMins / 60);
  const endM = totalMins % 60;
  return `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;
}

function applyAutoEndTimeFromStart() {
  const startVal = document.getElementById('startTime').value;
  const noBreak = document.getElementById('noBreakCheck').checked;
  const newEndTime = computeAutoEndTime(startVal, noBreak);

  const endInput = document.getElementById('endTime');
  endInput.value = newEndTime;
  localStorage.setItem('lastEndTime', newEndTime);

  // อัปเดตเวลาเริ่มปฏิบัติงานล่วงเวลาเริ่มต้นให้ตรงกับเวลาเลิกงานอัตโนมัติด้วย
  const otStartInput = document.getElementById('otStartTime');
  otStartInput.value = newEndTime;
  localStorage.setItem('lastOtStartTime', newEndTime);
}

// ==========================================
// 2.2 ฟังก์ชันบันทึกและกู้คืนค่า Checkbox ตำแหน่ง & หัวหน้างาน
// ==========================================
function savePositionSelection() {
  const selected = Array.from(document.querySelectorAll('.position-check:checked')).map((cb) => cb.value);
  localStorage.setItem('lastPositions', JSON.stringify(selected));
}

function saveSupervisorSelection() {
  const selected = Array.from(document.querySelectorAll('.supervisor-check:checked')).map((cb) => cb.value);
  localStorage.setItem('lastSupervisors', JSON.stringify(selected));
}

function restoreSavedOptions() {
  const savedPositions = JSON.parse(localStorage.getItem('lastPositions')) || [];
  document.querySelectorAll('.position-check').forEach((cb) => {
    cb.checked = savedPositions.includes(cb.value);
  });

  const savedSupervisors = JSON.parse(localStorage.getItem('lastSupervisors')) || [];
  document.querySelectorAll('.supervisor-check').forEach((cb) => {
    cb.checked = savedSupervisors.includes(cb.value);
  });
}

// ==========================================
// 3. ฟังก์ชันคำนวณเวลาและชั่วโมงโอที (Time & OT Calculation)
// ==========================================
function calcDiffMinutes(startStr, endStr) {
  if (!startStr || !endStr) return 0;
  const [sH, sM] = startStr.split(':').map(Number);
  const [eH, eM] = endStr.split(':').map(Number);
  let sMins = sH * 60 + sM;
  let eMins = eH * 60 + eM;
  if (eMins < sMins) eMins += 24 * 60;
  return eMins - sMins;
}

function formatMinutesToText(totalMins) {
  const safeMins = Math.max(0, totalMins);
  const h = Math.floor(safeMins / 60);
  const m = safeMins % 60;
  if (m > 0) return `${h} ชั่วโมง ${m} นาที`;
  return `${h} ชั่วโมง`;
}

function calculateTime() {
  const startVal = document.getElementById('startTime').value;
  const endVal = document.getElementById('endTime').value;
  const otStartVal = document.getElementById('otStartTime').value;
  const otEndVal = document.getElementById('otEndTime').value;
  const noBreak = document.getElementById('noBreakCheck').checked;

  if (!startVal || !endVal) return;

  // เกณฑ์ชั่วโมงทำงานปกติ: ปกติ = 9 ชม. (รวมพัก 1 ชม.), ถ้าติ๊ก "ไม่พักเบรก" = 8 ชม.
  const regularHours = noBreak ? 8 : 9;
  const regularLimitMins = regularHours * 60;

  const [sH, sM] = startVal.split(':').map(Number);
  const startTotalMins = sH * 60 + sM;
  const regularEndTotalMins = startTotalMins + regularLimitMins;
  const regularEndH = Math.floor((regularEndTotalMins % (24 * 60)) / 60);
  const regularEndM = regularEndTotalMins % 60;
  const regularEndTimeStr = `${String(regularEndH).padStart(2, '0')}:${String(regularEndM).padStart(2, '0')}`;

  const rawOtSpanMins = calcDiffMinutes(otStartVal, otEndVal);
  let otEndFromStartMins = 0;
  if (otEndVal) {
    const [oeH, oeM] = otEndVal.split(':').map(Number);
    let oeTotal = oeH * 60 + oeM;
    if (oeTotal < startTotalMins) oeTotal += 24 * 60;
    otEndFromStartMins = oeTotal - startTotalMins;
  }

  let effectiveOtStartStr = otStartVal;
  let otMins = 0;
  if (otStartVal && otEndVal) {
    const [osH, osM] = otStartVal.split(':').map(Number);
    let osTotal = osH * 60 + osM;
    if (osTotal < startTotalMins) osTotal += 24 * 60;

    let oeTotal = calcDiffMinutes('00:00', otEndVal);
    if (oeTotal < startTotalMins) oeTotal += 24 * 60;

    const minOtStartTotal = startTotalMins + regularLimitMins;
    const actualOtStartTotal = Math.max(osTotal, minOtStartTotal);
    otMins = Math.max(0, oeTotal - actualOtStartTotal);

    const aH = Math.floor((actualOtStartTotal % (24 * 60)) / 60);
    const aM = actualOtStartTotal % 60;
    effectiveOtStartStr = `${String(aH).padStart(2, '0')}:${String(aM).padStart(2, '0')}`;
  }

  const otTextDisplay = formatMinutesToText(otMins);
  const regularNoteText = noBreak
    ? 'ทำงาน 8 ชม. (ไม่พักเบรก)'
    : 'ทำงาน 9 ชม. (รวมพัก 1 ชม.)';

  const summaryBox = document.getElementById('timeSummaryBox');
  summaryBox.innerHTML = `
    <strong>🕑 เวลาเริ่มงาน - ครบเกณฑ์ปกติ :</strong> ${startVal} - ${regularEndTimeStr} น. (${regularNoteText})<br>
    <strong>🕔 เวลาเลิกงาน :</strong> ${endVal} น.<br>
    <strong>⏱️ เวลาเริ่ม - สิ้นสุด OT :</strong> ${effectiveOtStartStr || '-'} - ${otEndVal || '-'} น.<br>
    <strong>📌 รวมระยะเวลา OT สุทธิ :</strong> ${otTextDisplay} ${rawOtSpanMins > 0 && otEndFromStartMins <= regularLimitMins ? '<em>(ยังไม่เกินเกณฑ์ ' + regularHours + ' ชม.)</em>' : ''}
  `;

  summaryBox.dataset.otMins = otMins;
  summaryBox.dataset.otText = otTextDisplay;
  summaryBox.dataset.otStartStr = effectiveOtStartStr;
  summaryBox.dataset.otEndStr = otEndVal;
  summaryBox.dataset.regularHours = regularHours;
  summaryBox.dataset.regularEndTime = regularEndTimeStr;
  summaryBox.dataset.noBreak = noBreak ? '1' : '0';
}

// ==========================================
// 4. ฟังก์ชันรีเซ็ตข้อมูลฟอร์มทั้งหมด (Reset Form)
// ==========================================
function resetFormInputs() {
  if (confirm("คุณต้องการล้างข้อมูลในฟอร์มทั้งหมดให้ว่างใช่หรือไม่?")) {
    cancelEditMode();
    const todayStr = new Date().toISOString().split('T')[0];
    document.getElementById('workDate').value = todayStr;
    document.getElementById('useTodayDateCheck').checked = false;

    document.getElementById('startTime').value = "05:00";
    document.getElementById('noBreakCheck').checked = false;
    const defaultEndTime = computeAutoEndTime("05:00", false);
    document.getElementById('endTime').value = defaultEndTime;
    document.getElementById('otStartTime').value = defaultEndTime;
    document.getElementById('otEndTime').value = "19:00";
    document.getElementById('projectName').value = "";
    document.getElementById('locationName').value = "";
    document.getElementById('obstacleText').value = "-";

    document.querySelectorAll('.position-check').forEach((cb) => (cb.checked = false));
    document.querySelectorAll('.supervisor-check').forEach((cb) => (cb.checked = false));

    localStorage.removeItem('lastWorkDate');
    localStorage.removeItem('useTodayDate');
    localStorage.removeItem('lastStartTime');
    localStorage.removeItem('lastEndTime');
    localStorage.removeItem('lastOtStartTime');
    localStorage.removeItem('lastOtEndTime');
    localStorage.removeItem('lastNoBreak');
    localStorage.removeItem('lastProjectName');
    localStorage.removeItem('lastLocationName');
    localStorage.removeItem('lastObstacleText');
    localStorage.removeItem('lastTasks');
    localStorage.removeItem('lastSelectedStaff');
    localStorage.removeItem('lastPositions');
    localStorage.removeItem('lastSupervisors');

    tasks = [""];
    renderTasks();

    document.querySelectorAll('.staff-check').forEach((cb) => (cb.checked = false));
    document.getElementById('outputResult').value = "";

    calculateTime();
    alert("🔄 รีเซ็ตข้อมูลฟอร์มเรียบร้อยแล้ว!");
  }
}

// ==========================================
// 5. ฟังก์ชันจัดการรายการงาน (Tasks & Refresh Tasks)
// ==========================================

// สร้างรายการงานพร้อมต่อท้าย "เดินทางกลับ Office" อัตโนมัติ (ไม่ซ้ำหากมีอยู่แล้ว)
function getFinalTaskItems(rawTaskList) {
  const cleaned = (rawTaskList || [])
    .map((t) => String(t || '').trim())
    .filter((t) => t !== '');

  // กรองรายการที่ตรงกับข้อความต่อท้ายออกก่อน เพื่อป้องกันการซ้ำกัน
  const withoutTrailing = cleaned.filter((t) => t !== TRAILING_TASK_TEXT);
  return [...withoutTrailing, TRAILING_TASK_TEXT];
}

function renderTasks() {
  const container = document.getElementById('taskList');
  container.innerHTML = '';

  tasks.forEach((task, index) => {
    const div = document.createElement('div');
    div.className = 'task-item-row';
    div.innerHTML = `
      <input type="text" class="mac-input" value="${escapeHtml(task)}" placeholder="กรอกรายละเอียดงาน..." oninput="updateTaskValue(${index}, this.value)">
      <button type="button" class="btn btn-danger" onclick="removeTask(${index})">✕</button>
    `;
    container.appendChild(div);
  });
}

function updateTaskValue(index, value) {
  tasks[index] = value;
  localStorage.setItem('lastTasks', JSON.stringify(tasks));
}

function addNewTaskField() {
  tasks.push('');
  renderTasks();
  localStorage.setItem('lastTasks', JSON.stringify(tasks));
}

function removeTask(index) {
  tasks.splice(index, 1);
  if (tasks.length === 0) tasks = [""];
  renderTasks();
  localStorage.setItem('lastTasks', JSON.stringify(tasks));
}

function refreshTasksData() {
  tasks = [""];
  localStorage.setItem('lastTasks', JSON.stringify(tasks));
  renderTasks();
  alert("🔄 รีเฟรชช่องรายละเอียดงานให้ว่างเปล่าเรียบร้อยแล้ว!");
}

// ==========================================
// 6. ฟังก์ชันจัดการรายชื่อพนักงาน (Staff Checkboxes)
// ==========================================
function renderStaffCheckboxes() {
  const container = document.getElementById('staffCheckboxContainer');
  container.innerHTML = '';

  const savedSelectedStaff = JSON.parse(localStorage.getItem('lastSelectedStaff'));

  staffList.forEach((name) => {
    const label = document.createElement('label');
    label.className = 'staff-checkbox-item';

    const isChecked = savedSelectedStaff !== null ? savedSelectedStaff.includes(name) : false;

    label.innerHTML = `
      <input type="checkbox" value="${escapeHtml(name)}" class="staff-check" ${isChecked ? 'checked' : ''} onchange="saveStaffSelection()">
      <span>${escapeHtml(name)}</span>
    `;
    container.appendChild(label);
  });
}

function saveStaffSelection() {
  const selectedStaff = Array.from(document.querySelectorAll('.staff-check:checked')).map((cb) => cb.value);
  localStorage.setItem('lastSelectedStaff', JSON.stringify(selectedStaff));
}

function refreshStaffData() {
  document.querySelectorAll('.staff-check').forEach((cb) => (cb.checked = false));
  localStorage.setItem('lastSelectedStaff', JSON.stringify([]));
  alert("🔄 เคลียร์รายชื่อผู้ปฏิบัติงานทั้งหมดเรียบร้อยแล้ว!");
}

function addNewStaffPrompt() {
  const newName = prompt("กรุณากรอกชื่อ-นามสกุล พนักงานใหม่:");
  if (newName && newName.trim() !== "") {
    staffList.push(newName.trim());
    renderStaffCheckboxes();
  }
}

// ==========================================
// 7. ฟังก์ชันแปลงวันที่เป็นรูปแบบภาษาไทย
// ==========================================
function formatThaiDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const dayNames = ["วันอาทิตย์", "วันจันทร์", "วันอังคาร", "วันพุธ", "วันพฤหัสบดี", "วันศุกร์", "วันเสาร์"];
  const dayName = dayNames[dateObj.getDay()];
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear() + 543;
  return `${dayName} ที่ ${day}/${month}/${year}`;
}

function formatShortThaiDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const day = String(d).padStart(2, '0');
  const month = String(m).padStart(2, '0');
  const yearBE = y + 543;
  return `${day}/${month}/${yearBE}`;
}

// แยก วัน / เดือน / ปี เป็น span เพื่อให้ปรับระยะห่างรอบเครื่องหมาย "/" ได้อิสระ
function formatDateSlashHtml(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const day = String(d).padStart(2, '0');
  const month = String(m).padStart(2, '0');
  const yearBE = y + 543;
  return `<span>${day}</span><span class="date-slash">/</span><span>${month}</span><span class="date-slash">/</span><span>${yearBE}</span>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==========================================
// 8. ฟังก์ชันสร้างข้อความสรุปขออนุมัติ OT
// ==========================================
function generateOutputText() {
  const rawDate = document.getElementById('workDate').value;
  const project = document.getElementById('projectName').value;
  const location = document.getElementById('locationName').value;
  const startVal = document.getElementById('startTime').value;
  const endVal = document.getElementById('endTime').value;
  const obstacle = document.getElementById('obstacleText').value;

  const positions = Array.from(document.querySelectorAll('.position-check:checked')).map((cb) => cb.value);
  const supervisors = Array.from(document.querySelectorAll('.supervisor-check:checked')).map((cb) => cb.value);

  const summaryBox = document.getElementById('timeSummaryBox');
  const otText = summaryBox.dataset.otText || '0 ชั่วโมง';
  const otStartStr = summaryBox.dataset.otStartStr || '';
  const otEndStr = summaryBox.dataset.otEndStr || '';
  const regularHours = summaryBox.dataset.regularHours || '9';
  const noBreak = summaryBox.dataset.noBreak === '1';

  const selectedStaff = Array.from(document.querySelectorAll('.staff-check:checked')).map((cb) => cb.value);

  // ต่อท้าย "เดินทางกลับ Office" ให้รายการงานในข้อความสรุปเสมอ
  const finalTaskList = getFinalTaskItems(tasks);
  const taskTextLines = finalTaskList.map((t, i) => `${i + 1}. ${t}`);
  const staffTextLines = selectedStaff.map((s, i) => `${i + 1}. ${s}`);

  let result = `ขออนุมัติโอที
****${formatThaiDate(rawDate)}****
โครงการ : ${project}
สถานที่ : ${location}`;

  if (positions.length > 0) result += `\nตำแหน่ง : ${positions.join(', ')}`;
  if (supervisors.length > 0) result += `\nหัวหน้างาน : ${supervisors.join(', ')}`;

  result += `\n🕑เวลาปฏิบัติงาน : ${startVal}-${endVal} น.`;
  result += `\n📌เกณฑ์ชั่วโมงทำงานปกติ : ${regularHours} ชม.${noBreak ? ' (ไม่พักเบรก)' : ' (รวมพัก 1 ชม.)'}`;
  result += `\n⏱️เวลาเริ่ม-สิ้นสุด OT : ${otStartStr || '-'}-${otEndStr || '-'} น.`;
  result += `\n📌รวมระยะเวลา OT : ${otText}`;

  result += `\n——————————————
📝 รายละเอียดงาน :
${taskTextLines.join('\n')}

‼️ปัญหาและอุปสรรค : ${obstacle}
———————————————
👷‍♂️ชื่อผู้ปฏิบัติงาน จำนวน ${selectedStaff.length} คน
${staffTextLines.join('\n')}
@`;

  document.getElementById('outputResult').value = result;
  return result;
}

// ==========================================
// 9. ฟังก์ชันคัดลอกข้อความไปยังคลิปบอร์ด
// ==========================================
function copyToClipboard() {
  const txtArea = document.getElementById('outputResult');
  if (!txtArea.value) generateOutputText();

  txtArea.select();
  navigator.clipboard.writeText(txtArea.value).then(() => {
    alert('📋 คัดลอกข้อความเรียบร้อยแล้ว!');
  });
}

// ==========================================
// 10. ฟังก์ชันบันทึกประวัติ หรือ บันทึกการแก้ไข (Save / Update Record)
// ==========================================
function saveOTRecord() {
  const rawDate = document.getElementById('workDate').value;
  const summaryBox = document.getElementById('timeSummaryBox');
  const otMins = Number(summaryBox.dataset.otMins || 0);
  const fullText = generateOutputText();

  if (!rawDate) {
    alert('กรุณาเลือกวันที่ปฏิบัติงาน');
    return;
  }

  const selectedStaff = Array.from(document.querySelectorAll('.staff-check:checked')).map((cb) => cb.value);
  const positions = Array.from(document.querySelectorAll('.position-check:checked')).map((cb) => cb.value);
  const supervisors = Array.from(document.querySelectorAll('.supervisor-check:checked')).map((cb) => cb.value);

  if (editingRecordId !== null) {
    const rec = otHistory.find((r) => String(r.id) === String(editingRecordId));
    if (rec) {
      rec.date = rawDate;
      rec.project = document.getElementById('projectName').value;
      rec.location = document.getElementById('locationName').value;
      rec.startTime = document.getElementById('startTime').value;
      rec.endTime = document.getElementById('endTime').value;
      rec.otStartTime = document.getElementById('otStartTime').value;
      rec.otEndTime = document.getElementById('otEndTime').value;
      rec.noBreak = document.getElementById('noBreakCheck').checked;
      rec.positions = positions;
      rec.supervisors = supervisors;
      rec.tasks = [...tasks];
      rec.obstacle = document.getElementById('obstacleText').value;
      rec.selectedStaff = selectedStaff;
      rec.otMins = otMins;
      rec.fullText = fullText;
    }
    alert('💾 บันทึกการแก้ไขเรียบร้อยแล้ว!');
    cancelEditMode();
  } else {
    const newRecord = {
      id: Date.now(),
      date: rawDate,
      project: document.getElementById('projectName').value,
      location: document.getElementById('locationName').value,
      startTime: document.getElementById('startTime').value,
      endTime: document.getElementById('endTime').value,
      otStartTime: document.getElementById('otStartTime').value,
      otEndTime: document.getElementById('otEndTime').value,
      noBreak: document.getElementById('noBreakCheck').checked,
      positions: positions,
      supervisors: supervisors,
      tasks: [...tasks],
      obstacle: document.getElementById('obstacleText').value,
      selectedStaff: selectedStaff,
      otMins: otMins,
      fullText: fullText
    };

    otHistory.unshift(newRecord);
    alert('💾 บันทึกประวัติลงเครื่องเรียบร้อยแล้ว!');
  }

  localStorage.setItem('otHistoryRecords', JSON.stringify(otHistory));
  renderHistory();
  updateMonthlySummary();
  initYearlyChart();
}

// ==========================================
// 11. ฟังก์ชันแสดงรายการประวัติย้อนหลัง พร้อมระบบลากสลับตำแหน่ง
// ==========================================
function renderHistory() {
  const container = document.getElementById('historyListContainer');
  container.innerHTML = '';

  if (otHistory.length === 0) {
    container.innerHTML = '<p style="color:#888; text-align:center;">ยังไม่มีประวัติการบันทึกโอที</p>';
    return;
  }

  otHistory.forEach((rec, index) => {
    const otH = Math.floor((rec.otMins || 0) / 60);
    const otM = (rec.otMins || 0) % 60;

    const div = document.createElement('div');
    div.className = 'history-item';
    div.setAttribute('draggable', 'true');
    div.dataset.index = index;

    div.innerHTML = `
      <div class="history-left">
        <span class="drag-handle" title="คลิกค้างเพื่อลากสลับตำแหน่ง">☰</span>
        <div class="reorder-btns">
          <button type="button" onclick="moveHistory(${index}, -1)" title="เลื่อนขึ้น">▲</button>
          <button type="button" onclick="moveHistory(${index}, 1)" title="เลื่อนลง">▼</button>
        </div>
        <div class="history-info">
          <h4>${formatThaiDate(rec.date)} (${escapeHtml(rec.project || '-')})</h4>
          <p>⏱️ OT: ${otH} ชั่วโมง ${otM} นาที | ผู้ปฏิบัติงาน: ${(rec.selectedStaff || []).length} คน</p>
        </div>
      </div>
      <div class="history-actions">
        <button type="button" class="btn btn-secondary btn-sm" onclick="loadHistoryToText('${rec.id}')">ดูข้อความ</button>
        <button type="button" class="btn btn-warning btn-sm" onclick="editHistory('${rec.id}')">✏️ แก้ไข</button>
        <button type="button" class="btn btn-accent btn-sm" onclick="printOtPaperFromRecord('${rec.id}')" title="พิมพ์ใบ OTPAPER.jpg รายการนี้">🖨️ OTPAPER</button>
        <button type="button" class="btn btn-danger btn-sm" onclick="deleteHistory('${rec.id}')">ลบ</button>
      </div>
    `;

    div.addEventListener('dragstart', handleDragStart);
    div.addEventListener('dragover', handleDragOver);
    div.addEventListener('drop', handleDrop);
    div.addEventListener('dragend', handleDragEnd);

    container.appendChild(div);
  });
}

function handleDragStart(e) {
  draggedIndex = Number(this.dataset.index);
  this.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
  e.preventDefault();
  const targetIndex = Number(this.dataset.index);
  if (draggedIndex === null || draggedIndex === targetIndex) return;

  const [movedItem] = otHistory.splice(draggedIndex, 1);
  otHistory.splice(targetIndex, 0, movedItem);

  localStorage.setItem('otHistoryRecords', JSON.stringify(otHistory));
  renderHistory();
}

function handleDragEnd() {
  this.classList.remove('dragging');
  draggedIndex = null;
}

function moveHistory(index, direction) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= otHistory.length) return;

  const [movedItem] = otHistory.splice(index, 1);
  otHistory.splice(newIndex, 0, movedItem);

  localStorage.setItem('otHistoryRecords', JSON.stringify(otHistory));
  renderHistory();
}

// ==========================================
// 12. ฟังก์ชันจัดการประวัติ (ดูข้อความ / แก้ไข / ยกเลิกแก้ไข / ลบ)
// ==========================================
function loadHistoryToText(id) {
  const rec = otHistory.find((r) => String(r.id) === String(id));
  if (!rec) return;
  document.getElementById('outputResult').value = rec.fullText || '';
  document.getElementById('outputResult').scrollIntoView({ behavior: 'smooth' });
}

function editHistory(id) {
  const rec = otHistory.find((r) => String(r.id) === String(id));
  if (!rec) return;

  editingRecordId = rec.id;

  document.getElementById('workDate').value = rec.date || '';
  document.getElementById('projectName').value = rec.project || '';
  document.getElementById('locationName').value = rec.location || '';
  document.getElementById('startTime').value = rec.startTime || '05:00';
  document.getElementById('noBreakCheck').checked = Boolean(rec.noBreak);
  document.getElementById('endTime').value = rec.endTime || computeAutoEndTime(rec.startTime || '05:00', Boolean(rec.noBreak));
  document.getElementById('otStartTime').value = rec.otStartTime || '14:00';
  document.getElementById('otEndTime').value = rec.otEndTime || '19:00';
  document.getElementById('obstacleText').value = rec.obstacle || '-';

  const recPositions = rec.positions || [];
  document.querySelectorAll('.position-check').forEach((cb) => {
    cb.checked = recPositions.includes(cb.value);
  });

  const recSupervisors = rec.supervisors || [];
  document.querySelectorAll('.supervisor-check').forEach((cb) => {
    cb.checked = recSupervisors.includes(cb.value);
  });

  tasks = Array.isArray(rec.tasks) && rec.tasks.length > 0 ? [...rec.tasks] : [""];
  renderTasks();

  const recStaff = rec.selectedStaff || [];
  document.querySelectorAll('.staff-check').forEach((cb) => {
    cb.checked = recStaff.includes(cb.value);
  });

  calculateTime();

  document.getElementById('saveRecordBtn').textContent = '💾 บันทึกการแก้ไข';
  document.getElementById('cancelEditBtn').style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEditMode() {
  editingRecordId = null;
  document.getElementById('saveRecordBtn').textContent = '💾 บันทึกประวัติลงเครื่อง';
  document.getElementById('cancelEditBtn').style.display = 'none';
}

function deleteHistory(id) {
  if (!confirm('คุณต้องการลบประวัติดังกล่าวใช่หรือไม่?')) return;
  otHistory = otHistory.filter((r) => String(r.id) !== String(id));
  localStorage.setItem('otHistoryRecords', JSON.stringify(otHistory));
  if (String(editingRecordId) === String(id)) cancelEditMode();
  renderHistory();
  updateMonthlySummary();
  initYearlyChart();
}

// ==========================================
// 13. ฟังก์ชันสรุปสถิติรายเดือนและกราฟรายปี
// ==========================================
function updateMonthlySummary() {
  const monthVal = document.getElementById('filterMonth').value;
  if (!monthVal) return;

  const totalMins = otHistory
    .filter((rec) => rec.date && rec.date.startsWith(monthVal))
    .reduce((sum, rec) => sum + Number(rec.otMins || 0), 0);

  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  document.getElementById('monthlyOtTotal').textContent = `${h} ชั่วโมง ${m} นาที`;
}

function initYearlyChart() {
  const canvas = document.getElementById('yearlyOtChart');
  if (!canvas || typeof Chart === 'undefined') return;

  const selectedYear = (document.getElementById('filterMonth').value || new Date().toISOString().slice(0, 7)).split('-')[0];
  const monthLabels = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const monthlyHours = new Array(12).fill(0);

  otHistory.forEach((rec) => {
    if (!rec.date || !rec.date.startsWith(`${selectedYear}-`)) return;
    const monthIndex = Number(rec.date.split('-')[1]) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      monthlyHours[monthIndex] += Number(rec.otMins || 0) / 60;
    }
  });

  if (yearlyChart) yearlyChart.destroy();

  yearlyChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: monthLabels,
      datasets: [{
        label: `ชั่วโมง OT ปี ${Number(selectedYear) + 543} (ชม.)`,
        data: monthlyHours.map((val) => Number(val.toFixed(2))),
        backgroundColor: 'rgba(0, 113, 227, 0.7)',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

// ==========================================
// 14. ฟังก์ชันสร้าง Template และพิมพ์ลงใบ OTPAPER.jpg
// ==========================================

// แปลงชื่อให้ตัดช่องว่างซ้ำออกเพื่อเทียบกับ STAFF_POSITION_MAP ได้ตรง
function normalizeStaffKey(name) {
  return String(name || '').trim().replace(/\s+/g, ' ');
}

// คืนค่าตำแหน่งของพนักงานแต่ละคนตอนพิมพ์:
// - ถ้าติ๊กผู้ปฏิบัติงานแค่ 1 คน -> เลือกตามช่อง "ตำแหน่ง (ติ๊กเลือกได้)" ที่ติ๊กไว้
// - ถ้าติ๊กผู้ปฏิบัติงานตั้งแต่ 2 คนขึ้นไป -> อิงตาม STAFF_POSITION_MAP ของแต่ละคน
function resolveStaffPositionForPrint(staffName, selectedStaffCount, formPositions) {
  const checkedFormPos = (formPositions && formPositions.length > 0) ? formPositions.join(' / ') : "";

  if (selectedStaffCount <= 1) {
    return checkedFormPos;
  }

  const mapped = STAFF_POSITION_MAP[normalizeStaffKey(staffName)];
  return mapped || checkedFormPos;
}

function buildOtPaperHtml(data) {
  const rawSelected = Array.isArray(data.selectedStaff) ? data.selectedStaff : [];
  const selectedStaffCount = rawSelected.length;
  const staffTargets = selectedStaffCount > 0 ? rawSelected : [""];

  const supervisorText = (data.supervisors && data.supervisors.length > 0) ? data.supervisors.join(' / ') : "";
  const shortDateText = formatShortThaiDate(data.date);
  const requesterDateSlashHtml = formatDateSlashHtml(data.date);

  // แยกแต่ละรายการงานเป็นบรรทัดย่อย พร้อมต่อท้าย "เดินทางกลับ Office" เสมอ
  const cleanTasks = getFinalTaskItems(data.tasks).map((t, idx) => `${idx + 1}. ${t}`);

  const taskRowsHtml = cleanTasks
    .map((line, idx) => `<div class="ot-field field-task-line task-line-${idx}">${escapeHtml(line)}</div>`)
    .join('');

  // พิมพ์แยกใบตามรายชื่อที่ติ๊กเลือก โดยใช้ชื่อผู้ปฏิบัติงานที่ติ๊กเลือกเป็น "ผู้ขออนุมัติ" พร้อมวัน/เดือน/ปี
  return staffTargets.map((staffName) => {
    const positionText = resolveStaffPositionForPrint(staffName, selectedStaffCount, data.positions);

    return `
      <div class="ot-paper-page">
        <img src="OTPAPER.jpg" alt="OTPAPER" class="ot-paper-bg">

        <div class="ot-field field-staff-name">${escapeHtml(staffName)}</div>
        <div class="ot-field field-position">${escapeHtml(positionText)}</div>
        <div class="ot-field field-supervisor">${escapeHtml(supervisorText)}</div>
        <div class="ot-field field-work-date">${escapeHtml(shortDateText)}</div>
        <div class="ot-field field-project">${escapeHtml(data.project || '')}</div>
        <div class="ot-field field-start-time">${escapeHtml(data.startTime || '')}</div>
        <div class="ot-field field-end-time">${escapeHtml(data.endTime || '')}</div>
        <div class="ot-field field-ot-start">${escapeHtml(data.otStartTime || '')}</div>
        <div class="ot-field field-ot-end">${escapeHtml(data.otEndTime || '')}</div>
        <div class="ot-field field-total-duration">${escapeHtml(data.otText || '')}</div>
        ${taskRowsHtml}
        <div class="ot-field field-requester-sign">${escapeHtml(staffName)}</div>
        <div class="ot-field field-requester-date">${requesterDateSlashHtml}</div>
      </div>
    `;
  }).join('');
}

function triggerPrintAfterImageLoad() {
  const imgs = document.querySelectorAll('#printArea img');
  if (imgs.length === 0) {
    window.print();
    return;
  }

  const promises = Array.from(imgs).map((img) => {
    if (img.complete && img.naturalWidth > 0) return Promise.resolve();
    return new Promise((resolve) => {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
    });
  });

  Promise.all(promises).then(() => {
    setTimeout(() => window.print(), 80);
  });
}

function printOtPaperFromCurrentForm() {
  calculateTime();
  const summaryBox = document.getElementById('timeSummaryBox');

  const currentData = {
    date: document.getElementById('workDate').value,
    project: document.getElementById('projectName').value,
    startTime: document.getElementById('startTime').value,
    endTime: document.getElementById('endTime').value,
    otStartTime: summaryBox.dataset.otStartStr || document.getElementById('otStartTime').value,
    otEndTime: summaryBox.dataset.otEndStr || document.getElementById('otEndTime').value,
    otText: summaryBox.dataset.otText || '',
    positions: Array.from(document.querySelectorAll('.position-check:checked')).map((cb) => cb.value),
    supervisors: Array.from(document.querySelectorAll('.supervisor-check:checked')).map((cb) => cb.value),
    tasks: [...tasks],
    selectedStaff: Array.from(document.querySelectorAll('.staff-check:checked')).map((cb) => cb.value)
  };

  document.getElementById('printArea').innerHTML = buildOtPaperHtml(currentData);
  triggerPrintAfterImageLoad();
}

function printOtPaperFromRecord(id) {
  const rec = otHistory.find((r) => String(r.id) === String(id));
  if (!rec) return;

  const recordData = {
    date: rec.date,
    project: rec.project,
    startTime: rec.startTime,
    endTime: rec.endTime,
    otStartTime: rec.otStartTime || '',
    otEndTime: rec.otEndTime || '',
    otText: formatMinutesToText(rec.otMins || 0),
    positions: rec.positions || [],
    supervisors: rec.supervisors || [],
    tasks: rec.tasks || [],
    selectedStaff: rec.selectedStaff || []
  };

  document.getElementById('printArea').innerHTML = buildOtPaperHtml(recordData);
  triggerPrintAfterImageLoad();
}