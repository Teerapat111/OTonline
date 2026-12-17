// ==========================================
// 1. คลังข้อมูลเริ่มต้น (Initial Data State)
// ==========================================

// รายชื่อพนักงานค่าเริ่มต้นของระบบ
const DEFAULT_STAFF_LIST = [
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

// โครงสร้างกลุ่มผู้ปฏิบัติงานตามลำดับกลุ่มที่ 1 -> 2 -> 3 -> 4
const STAFF_GROUPS_DEFINITION = [
  {
    groupNo: 1,
    members: [
      "นาย ธีระภัทร ทรัพย์ทับมา",
      "นาย เกียรติอนันต์ ซอนิมิตรเกิดลาภ",
      "นาย อนุกาล มิลา",
      "นาย ชัชชานนท์ บุญอาจ"
    ]
  },
  {
    groupNo: 2,
    members: [
      "นาย วัชรพล แสงทับทิม",
      "นาย สหัสวรรษ ลิ้มสุวรรณมณี"
    ]
  },
  {
    groupNo: 3,
    members: [
      "นาย เกรียงไกร บุญเรือง",
      "นาย ชัยมงคล จับจิตร์",
      "นาย ศิวณัฐ จิตต์ประสาท",
      "นาย ธีรพงษ์ วงค์อ้าย"
    ]
  },
  {
    groupNo: 4,
    members: [
      "นาย ศิริศักดิ์ จิตต์ประสาท",
      "นาย อภิเทพ หงษ์ทอง"
    ]
  }
];

// ลำดับกลุ่มผู้ปฏิบัติงาน (เรียงตามกลุ่มที่ 1 -> 2 -> 3 -> 4 และชื่ออื่นๆ ต่อท้าย)
const STAFF_GROUP_ORDER = [
  ...STAFF_GROUPS_DEFINITION.flatMap((g) => g.members),
  "นาย อนุกาล มิลา"
];

// โหลดรายชื่อพนักงานจาก LocalStorage (รวมชื่อที่เคยเพิ่มใหม่ในเครื่อง)
let staffList = JSON.parse(localStorage.getItem('otStaffList')) || [...DEFAULT_STAFF_LIST];

// ตารางตำแหน่งรายบุคคล ใช้เมื่อติ๊กเลือกผู้ปฏิบัติงานตั้งแต่ 2 คนขึ้นไปตอนพิมพ์ใบ OTPAPER.jpg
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

// ตารางหัวหน้างานรายบุคคล ใช้เมื่อติ๊กเลือกผู้ปฏิบัติงานตั้งแต่ 2 คนขึ้นไปตอนพิมพ์ใบ OTPAPER.jpg
const STAFF_SUPERVISOR_MAP = {
  "นาย ธีระภัทร ทรัพย์ทับมา": "นายอานันท์ อาริยะธนิตกุล",
  "นาย วัชรพล แสงทับทิม": "นายอภินันท์ พงศ์มณี",
  "นาย เกียรติอนันต์ ซอนิมิตรเกิดลาภ": "นายอานันท์ อาริยะธนิตกุล",
  "นาย สหัสวรรษ ลิ้มสุวรรณมณี": "นายอภินันท์ พงศ์มณี",
  "นาย อภิเทพ หงษ์ทอง": "นาย อรรถพล เฉลิมชัย",
  "นาย เกรียงไกร บุญเรือง": "นายอดิสรณ์ แสงกระจ่าง",
  "นาย อนุกาล มิลา": "นายอานันท์ อาริยะธนิตกุล",
  "นาย ธีรพงษ์ วงค์อ้าย": "นายอดิสรณ์ แสงกระจ่าง",
  "นาย ชัชชานนท์ บุญอาจ": "นายอานันท์ อาริยะธนิตกุล",
  "นาย ศิริศักดิ์ จิตต์ประสาท": "นาย อรรถพล เฉลิมชัย",
  "นาย ศิวณัฐ จิตต์ประสาท": "นายอดิสรณ์ แสงกระจ่าง",
  "นาย ชัยมงคล จับจิตร์": "นายอดิสรณ์ แสงกระจ่าง"
};

// ฟังก์ชันล้างสระอะที่ตกค้างในชื่อหัวหน้างานให้เป็น "นายอดิสรณ์ แสงกระจ่าง"
function cleanSupervisorName(name) {
  return String(name || '').replace(/นายอะดิสรณ์\s*แสงกระจ่าง/g, 'นายอดิสรณ์ แสงกระจ่าง');
}

// ฟังก์ชันเรียงรายชื่อผู้ปฏิบัติงานตามกลุ่มที่กำหนด
function sortStaffByGroupOrder(staffArray) {
  const rankMap = new Map();
  STAFF_GROUP_ORDER.forEach((name, idx) => {
    rankMap.set(normalizeNameKey(name), idx);
  });

  return [...(staffArray || [])].sort((a, b) => {
    const keyA = normalizeNameKey(a);
    const keyB = normalizeNameKey(b);
    const rankA = rankMap.has(keyA) ? rankMap.get(keyA) : Number.MAX_SAFE_INTEGER;
    const rankB = rankMap.has(keyB) ? rankMap.get(keyB) : Number.MAX_SAFE_INTEGER;
    if (rankA !== rankB) return rankA - rankB;
    return 0;
  });
}

// ฟังก์ชันสร้างข้อความรายชื่อผู้ปฏิบัติงานแยกตามกลุ่ม พร้อมเลขรัน 1, 2, ... ต่อกลุ่ม และ "หัวหน้าโครงการ : @" ปิดท้ายเสมอ
function buildGroupedStaffSummaryLines(checkedStaffList) {
  const orderedChecked = sortStaffByGroupOrder(checkedStaffList);
  const usedKeys = new Set();
  const blocks = [];

  STAFF_GROUPS_DEFINITION.forEach((grp) => {
    const grpSet = new Set(grp.members.map(normalizeNameKey));
    const matched = orderedChecked.filter((name) => {
      const key = normalizeNameKey(name);
      if (grpSet.has(key) && !usedKeys.has(key)) {
        usedKeys.add(key);
        return true;
      }
      return false;
    });

    if (matched.length > 0) {
      const lines = matched.map((s, idx) => `${idx + 1}. ${s} `);
      lines.push(`หัวหน้าสายงาน : @`);
      blocks.push(lines.join('\n'));
    }
  });

  const extraMatched = orderedChecked.filter((name) => !usedKeys.has(normalizeNameKey(name)));
  if (extraMatched.length > 0) {
    const lines = extraMatched.map((s, idx) => `${idx + 1}. ${s} `);
    lines.push(`หัวหน้าสายงาน : @`);
    blocks.push(lines.join('\n'));
  }

  if (blocks.length === 0) {
    return 'หัวหน้าโครงการ : @';
  }

  return `${blocks.join('\n———————————————\n')}\n———————————————\nหัวหน้าโครงการ : @`;
}

// ข้อความต่อท้ายรายการงานอัตโนมัติ
const TRAILING_TASK_TEXT_SUMMARY = "เดินทางกลับOffice";
const TRAILING_TASK_TEXT = "เดินทางกลับ Office";

// โหลดรายการงานล่าสุดจาก LocalStorage
let tasks = JSON.parse(localStorage.getItem('lastTasks')) || [""];

// โหลดประวัติการทำงานย้อนหลังทั้งหมดจาก LocalStorage
let otHistory = JSON.parse(localStorage.getItem('otHistoryRecords')) || [];

// ตัวแปรอ้างอิงกราฟรายปี
let yearlyChart = null;

// ตัวแปรเก็บ ID รายการประวัติที่กำลังแก้ไข (null = สร้างใหม่)
let editingRecordId = null;

// ตัวแปรเก็บ index รายการประวัติที่กำลังถูกลาก
let draggedIndex = null;

// ==========================================
// 2. ฟังก์ชันเริ่มต้นทำงานและจำค่าล่าสุดในเครื่อง
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  const savedUseToday = localStorage.getItem('useTodayDate') === 'true';
  const useTodayCheck = document.getElementById('useTodayDateCheck');
  useTodayCheck.checked = savedUseToday;

  const savedWorkDate = localStorage.getItem('lastWorkDate');
  document.getElementById('workDate').value = savedUseToday ? todayStr : (savedWorkDate || todayStr);

  const savedFilterMonth = localStorage.getItem('lastFilterMonth');
  document.getElementById('filterMonth').value = savedFilterMonth || today.toISOString().slice(0, 7);

  const savedProject = localStorage.getItem('lastProjectName');
  document.getElementById('projectName').value = savedProject !== null ? savedProject : "";

  const savedLocation = localStorage.getItem('lastLocationName');
  document.getElementById('locationName').value = savedLocation !== null ? savedLocation : "";

  const savedObstacle = localStorage.getItem('lastObstacleText');
  document.getElementById('obstacleText').value = savedObstacle !== null ? savedObstacle : "-";

  const savedOutputText = localStorage.getItem('lastOutputResult');
  if (savedOutputText !== null) {
    document.getElementById('outputResult').value = savedOutputText;
  }

  const noBreakCheck = document.getElementById('noBreakCheck');
  noBreakCheck.checked = localStorage.getItem('lastNoBreak') === 'true';

  const startTimeInput = document.getElementById('startTime');
  startTimeInput.value = localStorage.getItem('lastStartTime') || "07:00";

  const endTimeInput = document.getElementById('endTime');
  const savedEndTime = localStorage.getItem('lastEndTime');
  endTimeInput.value = savedEndTime || computeAutoEndTime(startTimeInput.value, noBreakCheck.checked);

  const otStartInput = document.getElementById('otStartTime');
  const savedOtStart = localStorage.getItem('lastOtStartTime');
  otStartInput.value = savedOtStart || endTimeInput.value;

  const otEndInput = document.getElementById('otEndTime');
  const savedOtEnd = localStorage.getItem('lastOtEndTime');
  otEndInput.value = savedOtEnd || "16:30";

  const travelOtStartInput = document.getElementById('travelOtStartTime');
  const savedTravelOtStart = localStorage.getItem('lastTravelOtStartTime');
  travelOtStartInput.value = savedTravelOtStart || otEndInput.value;

  const travelOtEndInput = document.getElementById('travelOtEndTime');
  const savedTravelOtEnd = localStorage.getItem('lastTravelOtEndTime');
  travelOtEndInput.value = savedTravelOtEnd || "17:30";

  restoreSavedOptions();
  renderTasks();
  renderStaffCheckboxes();
  calculateTime();
  renderHistory();
  updateMonthlySummary();
  initYearlyChart();

  document.getElementById('workDate').addEventListener('change', (e) => {
    localStorage.setItem('lastWorkDate', e.target.value);
  });

  useTodayCheck.addEventListener('change', (e) => {
    localStorage.setItem('useTodayDate', e.target.checked);
    if (e.target.checked) {
      const nowStr = new Date().toISOString().split('T')[0];
      document.getElementById('workDate').value = nowStr;
      localStorage.setItem('lastWorkDate', nowStr);
    }
  });

  document.getElementById('projectName').addEventListener('input', (e) => {
    localStorage.setItem('lastProjectName', e.target.value);
  });

  document.getElementById('locationName').addEventListener('input', (e) => {
    localStorage.setItem('lastLocationName', e.target.value);
  });

  document.getElementById('obstacleText').addEventListener('input', (e) => {
    localStorage.setItem('lastObstacleText', e.target.value);
  });

  document.getElementById('outputResult').addEventListener('input', (e) => {
    localStorage.setItem('lastOutputResult', e.target.value);
  });

  document.querySelectorAll('.position-check').forEach((cb) => {
    cb.addEventListener('change', savePositionSelection);
  });

  document.querySelectorAll('.supervisor-check').forEach((cb) => {
    cb.addEventListener('change', saveSupervisorSelection);
  });

  startTimeInput.addEventListener('change', (e) => {
    localStorage.setItem('lastStartTime', e.target.value);
    applyAutoEndTimeFromStart();
    calculateTime();
  });

  endTimeInput.addEventListener('change', (e) => {
    localStorage.setItem('lastEndTime', e.target.value);
    calculateTime();
  });

  otStartInput.addEventListener('change', (e) => {
    localStorage.setItem('lastOtStartTime', e.target.value);
    calculateTime();
  });

  otEndInput.addEventListener('change', (e) => {
    localStorage.setItem('lastOtEndTime', e.target.value);
    calculateTime();
  });

  travelOtStartInput.addEventListener('change', (e) => {
    localStorage.setItem('lastTravelOtStartTime', e.target.value);
    calculateTime();
  });

  travelOtEndInput.addEventListener('change', (e) => {
    localStorage.setItem('lastTravelOtEndTime', e.target.value);
    calculateTime();
  });

  noBreakCheck.addEventListener('change', (e) => {
    localStorage.setItem('lastNoBreak', e.target.checked);
    applyAutoEndTimeFromStart();
    calculateTime();
  });

  document.querySelectorAll('.quick-time-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parentGroup = btn.closest('.quick-time-group');
      const targetId = parentGroup.dataset.target;
      const chosenTime = btn.dataset.time;
      const inputEl = document.getElementById(targetId);

      inputEl.value = chosenTime;
      if (targetId === 'startTime') {
        localStorage.setItem('lastStartTime', chosenTime);
        applyAutoEndTimeFromStart();
      } else if (targetId === 'endTime') {
        localStorage.setItem('lastEndTime', chosenTime);
      } else if (targetId === 'otStartTime') {
        localStorage.setItem('lastOtStartTime', chosenTime);
      } else if (targetId === 'otEndTime') {
        localStorage.setItem('lastOtEndTime', chosenTime);
        const travelStartEl = document.getElementById('travelOtStartTime');
        travelStartEl.value = chosenTime;
        localStorage.setItem('lastTravelOtStartTime', chosenTime);
      } else if (targetId === 'travelOtStartTime') {
        localStorage.setItem('lastTravelOtStartTime', chosenTime);
      } else if (targetId === 'travelOtEndTime') {
        localStorage.setItem('lastTravelOtEndTime', chosenTime);
      }

      calculateTime();
    });
  });

  document.getElementById('addTaskBtn').addEventListener('click', addNewTaskField);
  document.getElementById('refreshTaskBtn').addEventListener('click', refreshTasksData);
  document.getElementById('refreshStaffBtn').addEventListener('click', refreshStaffData);
  document.getElementById('addNewStaffBtn').addEventListener('click', addNewStaffPrompt);
  document.getElementById('generateTextBtn').addEventListener('click', generateOutputText);
  document.getElementById('saveRecordBtn').addEventListener('click', saveOTRecord);
  document.getElementById('printOtPaperBtn').addEventListener('click', () => printOtPaperFromCurrentForm());
  document.getElementById('cancelEditBtn').addEventListener('click', cancelEditMode);
  document.getElementById('copyTextBtn').addEventListener('click', copyToClipboard);
  document.getElementById('filterMonth').addEventListener('change', (e) => {
    localStorage.setItem('lastFilterMonth', e.target.value);
    updateMonthlySummary();
    initYearlyChart();
  });
  document.getElementById('resetFormBtn').addEventListener('click', resetFormInputs);
});

// ==========================================
// 2.1 คำนวณเวลาเลิกงานอัตโนมัติ (+9 ชม. หรือ +8 ชม. เมื่อไม่พัก)
// ==========================================
function computeAutoEndTime(startStr, noBreak) {
  if (!startStr) return "16:00";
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

  const otStartInput = document.getElementById('otStartTime');
  otStartInput.value = newEndTime;
  localStorage.setItem('lastOtStartTime', newEndTime);
}

// ==========================================
// 2.2 บันทึกและกู้คืนค่า Checkbox ตำแหน่ง & หัวหน้างาน
// ==========================================
function savePositionSelection() {
  const selected = Array.from(document.querySelectorAll('.position-check:checked')).map((cb) => cb.value);
  localStorage.setItem('lastPositions', JSON.stringify(selected));
}

function saveSupervisorSelection() {
  const selected = Array.from(document.querySelectorAll('.supervisor-check:checked')).map((cb) => cleanSupervisorName(cb.value));
  localStorage.setItem('lastSupervisors', JSON.stringify(selected));
}

function restoreSavedOptions() {
  const savedPositions = JSON.parse(localStorage.getItem('lastPositions')) || [];
  document.querySelectorAll('.position-check').forEach((cb) => {
    cb.checked = savedPositions.includes(cb.value);
  });

  const savedSupervisors = (JSON.parse(localStorage.getItem('lastSupervisors')) || []).map(cleanSupervisorName);
  document.querySelectorAll('.supervisor-check').forEach((cb) => {
    const cleanVal = cleanSupervisorName(cb.value);
    cb.value = cleanVal;
    cb.checked = savedSupervisors.includes(cleanVal);
  });
}

// ==========================================
// 3. คำนวณเวลาและชั่วโมงโอที (รวม OT เดินทาง)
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
  if (h > 0 && m > 0) return `${h} ชั่วโมง ${m} นาที`;
  if (h > 0) return `${h} ชั่วโมง`;
  return `${m} นาที`;
}

function formatTravelMinutesToText(totalMins) {
  const safeMins = Math.max(0, totalMins);
  const h = Math.floor(safeMins / 60);
  const m = safeMins % 60;
  if (h > 0 && m > 0) return `${h} ชม. ${m} นาที`;
  if (h > 0) return `${h} ชม.`;
  return `${m} นาที`;
}

function calculateTime() {
  const startVal = document.getElementById('startTime').value;
  const endVal = document.getElementById('endTime').value;
  const otStartVal = document.getElementById('otStartTime').value;
  const otEndVal = document.getElementById('otEndTime').value;
  const travelStartVal = document.getElementById('travelOtStartTime').value;
  const travelEndVal = document.getElementById('travelOtEndTime').value;
  const noBreak = document.getElementById('noBreakCheck').checked;

  if (!startVal || !endVal) return;

  const regularHours = noBreak ? 8 : 9;
  const regularLimitMins = regularHours * 60;

  const [sH, sM] = startVal.split(':').map(Number);
  const startTotalMins = sH * 60 + sM;
  const regularEndTotalMins = startTotalMins + regularLimitMins;
  const regularEndH = Math.floor((regularEndTotalMins % (24 * 60)) / 60);
  const regularEndM = regularEndTotalMins % 60;
  const regularEndTimeStr = `${String(regularEndH).padStart(2, '0')}:${String(regularEndM).padStart(2, '0')}`;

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

  const travelOtMins = (travelStartVal && travelEndVal) ? calcDiffMinutes(travelStartVal, travelEndVal) : 0;
  const totalCombinedMins = otMins + travelOtMins;

  const otTextDisplay = formatMinutesToText(otMins);
  const travelShortTextDisplay = formatTravelMinutesToText(travelOtMins);
  const totalCombinedTextDisplay = formatMinutesToText(totalCombinedMins);
  const regularNoteText = noBreak
    ? 'ทำงาน 8 ชม. (ไม่พักเบรก)'
    : 'ทำงาน 9 ชม. (รวมพัก 1 ชม.)';

  const summaryBox = document.getElementById('timeSummaryBox');
  summaryBox.innerHTML = `
    <strong>🕑 เวลาปฏิบัติงานปกติ :</strong> ${startVal}-${endVal} น. (ครบเกณฑ์ ${regularEndTimeStr} น. / ${regularNoteText})<br>
    <strong>⏱️ เวลาทำงานล่วงเวลา เริ่ม-สิ้นสุด :</strong> ${effectiveOtStartStr || '-'}-${otEndVal || '-'} น.<br>
    <strong>🚗 เวลาทำงานล่วงเวลา (เดินทาง) เริ่ม-สิ้นสุด :</strong> ${travelStartVal || '-'}-${travelEndVal || '-'} น.<br>
    <strong>📌 รวมระยะเวลาทำงานล่วงเวลา :</strong> ${otTextDisplay} | <strong>เดินทาง :</strong> ${travelShortTextDisplay}<br>
    <strong>📌 รวมทั้งหมด :</strong> ${totalCombinedTextDisplay}
  `;

  summaryBox.dataset.otMins = otMins;
  summaryBox.dataset.travelOtMins = travelOtMins;
  summaryBox.dataset.totalCombinedMins = totalCombinedMins;
  summaryBox.dataset.otText = otTextDisplay;
  summaryBox.dataset.travelShortText = travelShortTextDisplay;
  summaryBox.dataset.totalCombinedText = totalCombinedTextDisplay;
  summaryBox.dataset.otStartStr = effectiveOtStartStr;
  summaryBox.dataset.otEndStr = otEndVal;
  summaryBox.dataset.travelStartStr = travelStartVal;
  summaryBox.dataset.travelEndStr = travelEndVal;
  summaryBox.dataset.regularHours = regularHours;
  summaryBox.dataset.regularEndTime = regularEndTimeStr;
  summaryBox.dataset.noBreak = noBreak ? '1' : '0';
}

// ==========================================
// 4. รีเซ็ตข้อมูลฟอร์มทั้งหมด
// ==========================================
function resetFormInputs() {
  if (confirm("คุณต้องการล้างข้อมูลในฟอร์มทั้งหมดให้ว่างใช่หรือไม่?")) {
    cancelEditMode();
    const todayStr = new Date().toISOString().split('T')[0];
    document.getElementById('workDate').value = todayStr;
    document.getElementById('useTodayDateCheck').checked = false;

    document.getElementById('startTime').value = "07:00";
    document.getElementById('noBreakCheck').checked = false;
    const defaultEndTime = computeAutoEndTime("07:00", false);
    document.getElementById('endTime').value = defaultEndTime;
    document.getElementById('otStartTime').value = defaultEndTime;
    document.getElementById('otEndTime').value = "16:30";
    document.getElementById('travelOtStartTime').value = "16:30";
    document.getElementById('travelOtEndTime').value = "17:30";
    document.getElementById('projectName').value = "";
    document.getElementById('locationName').value = "";
    document.getElementById('obstacleText').value = "-";
    document.getElementById('outputResult').value = "";

    document.querySelectorAll('.position-check').forEach((cb) => (cb.checked = false));
    document.querySelectorAll('.supervisor-check').forEach((cb) => (cb.checked = false));

    localStorage.removeItem('lastWorkDate');
    localStorage.removeItem('useTodayDate');
    localStorage.removeItem('lastStartTime');
    localStorage.removeItem('lastEndTime');
    localStorage.removeItem('lastOtStartTime');
    localStorage.removeItem('lastOtEndTime');
    localStorage.removeItem('lastTravelOtStartTime');
    localStorage.removeItem('lastTravelOtEndTime');
    localStorage.removeItem('lastNoBreak');
    localStorage.removeItem('lastProjectName');
    localStorage.removeItem('lastLocationName');
    localStorage.removeItem('lastObstacleText');
    localStorage.removeItem('lastOutputResult');
    localStorage.removeItem('lastTasks');
    localStorage.removeItem('lastSelectedStaff');
    localStorage.removeItem('lastPositions');
    localStorage.removeItem('lastSupervisors');

    tasks = [""];
    renderTasks();

    document.querySelectorAll('.staff-check').forEach((cb) => (cb.checked = false));

    calculateTime();
    alert("🔄 รีเซ็ตข้อมูลฟอร์มเรียบร้อยแล้ว!");
  }
}

// ==========================================
// 5. จัดการรายการงาน (พร้อมเลขลำดับ 1., 2., 3.)
// ==========================================
function getRawTaskItems(rawTaskList) {
  return (rawTaskList || [])
    .map((t) => String(t || '').trim())
    .filter((t) => t !== '');
}

function getSummaryTaskItems(rawTaskList) {
  const cleaned = getRawTaskItems(rawTaskList);
  const withoutTrailing = cleaned.filter(
    (t) => t.replace(/\s+/g, '') !== 'เดินทางกลับOffice'
  );
  return [...withoutTrailing, TRAILING_TASK_TEXT_SUMMARY];
}

function getFinalTaskItems(rawTaskList) {
  const cleaned = getRawTaskItems(rawTaskList);
  const withoutTrailing = cleaned.filter(
    (t) => t.replace(/\s+/g, '') !== 'เดินทางกลับOffice'
  );
  return [...withoutTrailing, TRAILING_TASK_TEXT];
}

function renderTasks() {
  const container = document.getElementById('taskList');
  container.innerHTML = '';

  tasks.forEach((task, index) => {
    const div = document.createElement('div');
    div.className = 'task-item-row';
    div.innerHTML = `
      <span class="task-number">${index + 1}.</span>
      <input type="text" class="mac-input" value="${escapeHtml(task)}" placeholder="กรอกรายละเอียดงานข้อที่ ${index + 1}..." oninput="updateTaskValue(${index}, this.value)">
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
// 6. จัดการรายชื่อพนักงาน
// ==========================================
function renderStaffCheckboxes() {
  const container = document.getElementById('staffCheckboxContainer');
  container.innerHTML = '';

  const savedSelectedStaff = JSON.parse(localStorage.getItem('lastSelectedStaff')) || [];

  staffList.forEach((name) => {
    const label = document.createElement('label');
    label.className = 'staff-checkbox-item';

    const isChecked = savedSelectedStaff.includes(name);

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
  alert("🔄 เคลียร์รายชื่อผู้ปฏิบัติงานที่ติ๊กเลือกเรียบร้อยแล้ว!");
}

function addNewStaffPrompt() {
  const newName = prompt("กรุณากรอกชื่อ-นามสกุล พนักงานใหม่:");
  if (newName && newName.trim() !== "") {
    const trimmed = newName.trim();
    if (!staffList.includes(trimmed)) {
      staffList.push(trimmed);
      localStorage.setItem('otStaffList', JSON.stringify(staffList));
    }
    renderStaffCheckboxes();
  }
}

// ==========================================
// 7. แปลงวันที่และข้อความ
// ==========================================
function normalizeNameKey(name) {
  return String(name || '').replace(/\s+/g, ' ').trim();
}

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
// 8. สร้างข้อความสรุปขออนุมัติ OT
// ==========================================
function generateOutputText() {
  const rawDate = document.getElementById('workDate').value;
  const project = document.getElementById('projectName').value;
  const location = document.getElementById('locationName').value;
  const startVal = document.getElementById('startTime').value;
  const endVal = document.getElementById('endTime').value;
  const obstacle = document.getElementById('obstacleText').value;

  const summaryBox = document.getElementById('timeSummaryBox');
  const otText = summaryBox.dataset.otText || '0 นาที';
  const travelShortText = summaryBox.dataset.travelShortText || '0 นาที';
  const totalCombinedText = summaryBox.dataset.totalCombinedText || '0 นาที';
  const otStartStr = summaryBox.dataset.otStartStr || '';
  const otEndStr = summaryBox.dataset.otEndStr || '';
  const travelStartStr = summaryBox.dataset.travelStartStr || '';
  const travelEndStr = summaryBox.dataset.travelEndStr || '';

  const checkedStaff = Array.from(document.querySelectorAll('.staff-check:checked')).map((cb) => cb.value);
  const summaryTaskList = getSummaryTaskItems(tasks);
  const taskTextLines = summaryTaskList.map((t, i) => `${i + 1}. ${t}`);
  const staffCountText = checkedStaff.length > 0 ? ` ${checkedStaff.length}` : ' ';
  const groupedStaffSection = buildGroupedStaffSummaryLines(checkedStaff);

  const result = `ขออนุมัติโอที
****${formatThaiDate(rawDate)}****
โครงการ : ${project}
สถานที่ : ${location}
🕑เวลาปฏิบัติงานปกติ : ${startVal}-${endVal} น.
⏱️เวลาทำงานล่วงเวลา เริ่ม-สิ้นสุด  : ${otStartStr || '-'}-${otEndStr || '-'} น.
⏱️เวลาทำงานล่วงเวลา (เดินทาง) เริ่ม-สิ้นสุด : ${travelStartStr || '-'}-${travelEndStr || '-'} น.
📌 รวมระยะเวลาทำงานล่วงเวลา : ${otText} | เดินทาง : ${travelShortText}
📌 รวมทั้งหมด : ${totalCombinedText}
——————————————
📝 รายละเอียดงาน :
${taskTextLines.join('\n')}

‼️ปัญหาและอุปสรรค : ${obstacle}
———————————————
👷‍♂️ชื่อผู้ปฏิบัติงาน จำนวน${staffCountText}คน
${groupedStaffSection}`;

  document.getElementById('outputResult').value = result;
  localStorage.setItem('lastOutputResult', result);
  return result;
}

// ==========================================
// 9. คัดลอกข้อความไปยังคลิปบอร์ด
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
// 10. บันทึกประวัติ หรือ บันทึกการแก้ไข
// ==========================================
function saveOTRecord() {
  const rawDate = document.getElementById('workDate').value;
  const summaryBox = document.getElementById('timeSummaryBox');
  const totalCombinedMins = Number(summaryBox.dataset.totalCombinedMins || 0);
  const fullText = generateOutputText();

  if (!rawDate) {
    alert('กรุณาเลือกวันที่ปฏิบัติงาน');
    return;
  }

  const checkedStaff = Array.from(document.querySelectorAll('.staff-check:checked')).map((cb) => cb.value);
  const selectedStaff = sortStaffByGroupOrder(checkedStaff);
  const positions = Array.from(document.querySelectorAll('.position-check:checked')).map((cb) => cb.value);
  const supervisors = Array.from(document.querySelectorAll('.supervisor-check:checked')).map((cb) => cleanSupervisorName(cb.value));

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
      rec.travelOtStartTime = document.getElementById('travelOtStartTime').value;
      rec.travelOtEndTime = document.getElementById('travelOtEndTime').value;
      rec.noBreak = document.getElementById('noBreakCheck').checked;
      rec.positions = positions;
      rec.supervisors = supervisors;
      rec.tasks = [...tasks];
      rec.obstacle = document.getElementById('obstacleText').value;
      rec.selectedStaff = selectedStaff;
      rec.otMins = totalCombinedMins;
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
      travelOtStartTime: document.getElementById('travelOtStartTime').value,
      travelOtEndTime: document.getElementById('travelOtEndTime').value,
      noBreak: document.getElementById('noBreakCheck').checked,
      positions: positions,
      supervisors: supervisors,
      tasks: [...tasks],
      obstacle: document.getElementById('obstacleText').value,
      selectedStaff: selectedStaff,
      otMins: totalCombinedMins,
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
// 11. แสดงรายการประวัติย้อนหลัง พร้อมระบบลากสลับตำแหน่ง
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
// 12. จัดการประวัติ (ดูข้อความ + เติมข้อมูลลงฟอร์มบนสุด / แก้ไข / ยกเลิกแก้ไข / ลบ)
// ==========================================
function applyRecordToForm(rec, persistStorage = true) {
  if (!rec) return;

  if (rec.date) {
    document.getElementById('workDate').value = rec.date;
    document.getElementById('useTodayDateCheck').checked = false;
    if (persistStorage) {
      localStorage.setItem('lastWorkDate', rec.date);
      localStorage.setItem('useTodayDate', 'false');
    }
  }

  const projectVal = rec.project || '';
  document.getElementById('projectName').value = projectVal;
  if (persistStorage) localStorage.setItem('lastProjectName', projectVal);

  const locationVal = rec.location || '';
  document.getElementById('locationName').value = locationVal;
  if (persistStorage) localStorage.setItem('lastLocationName', locationVal);

  const startVal = rec.startTime || '07:00';
  document.getElementById('startTime').value = startVal;
  if (persistStorage) localStorage.setItem('lastStartTime', startVal);

  const noBreakVal = Boolean(rec.noBreak);
  document.getElementById('noBreakCheck').checked = noBreakVal;
  if (persistStorage) localStorage.setItem('lastNoBreak', String(noBreakVal));

  const endVal = rec.endTime || computeAutoEndTime(startVal, noBreakVal);
  document.getElementById('endTime').value = endVal;
  if (persistStorage) localStorage.setItem('lastEndTime', endVal);

  const otStartVal = rec.otStartTime || endVal;
  document.getElementById('otStartTime').value = otStartVal;
  if (persistStorage) localStorage.setItem('lastOtStartTime', otStartVal);

  const otEndVal = rec.otEndTime || '16:30';
  document.getElementById('otEndTime').value = otEndVal;
  if (persistStorage) localStorage.setItem('lastOtEndTime', otEndVal);

  const travelStartVal = rec.travelOtStartTime || otEndVal;
  document.getElementById('travelOtStartTime').value = travelStartVal;
  if (persistStorage) localStorage.setItem('lastTravelOtStartTime', travelStartVal);

  const travelEndVal = rec.travelOtEndTime || '17:30';
  document.getElementById('travelOtEndTime').value = travelEndVal;
  if (persistStorage) localStorage.setItem('lastTravelOtEndTime', travelEndVal);

  const obstacleVal = rec.obstacle || '-';
  document.getElementById('obstacleText').value = obstacleVal;
  if (persistStorage) localStorage.setItem('lastObstacleText', obstacleVal);

  const recPositions = rec.positions || [];
  document.querySelectorAll('.position-check').forEach((cb) => {
    cb.checked = recPositions.includes(cb.value);
  });
  if (persistStorage) savePositionSelection();

  const recSupervisors = (rec.supervisors || []).map(cleanSupervisorName);
  document.querySelectorAll('.supervisor-check').forEach((cb) => {
    cb.checked = recSupervisors.includes(cleanSupervisorName(cb.value));
  });
  if (persistStorage) saveSupervisorSelection();

  tasks = Array.isArray(rec.tasks) && rec.tasks.length > 0 ? [...rec.tasks] : [""];
  if (persistStorage) localStorage.setItem('lastTasks', JSON.stringify(tasks));
  renderTasks();

  const recStaff = sortStaffByGroupOrder(rec.selectedStaff || []);
  document.querySelectorAll('.staff-check').forEach((cb) => {
    cb.checked = recStaff.includes(cb.value);
  });
  if (persistStorage) saveStaffSelection();

  calculateTime();
}

function loadHistoryToText(id) {
  const rec = otHistory.find((r) => String(r.id) === String(id));
  if (!rec) return;

  applyRecordToForm(rec, true);

  const text = rec.fullText || generateOutputText();
  document.getElementById('outputResult').value = text;
  localStorage.setItem('lastOutputResult', text);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function editHistory(id) {
  const rec = otHistory.find((r) => String(r.id) === String(id));
  if (!rec) return;

  editingRecordId = rec.id;
  applyRecordToForm(rec, true);

  document.getElementById('cancelEditBtn').style.display = 'inline-block';
  document.getElementById('saveRecordBtn').textContent = '💾 บันทึกการแก้ไข';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEditMode() {
  editingRecordId = null;
  document.getElementById('cancelEditBtn').style.display = 'none';
  document.getElementById('saveRecordBtn').textContent = '💾 บันทึกประวัติลงเครื่อง';
}

function deleteHistory(id) {
  if (!confirm('ต้องการลบประวัติดังกล่าวใช่หรือไม่?')) return;
  otHistory = otHistory.filter((r) => String(r.id) !== String(id));
  if (String(editingRecordId) === String(id)) cancelEditMode();
  localStorage.setItem('otHistoryRecords', JSON.stringify(otHistory));
  renderHistory();
  updateMonthlySummary();
  initYearlyChart();
}

// ==========================================
// 13. พิมพ์ใบขออนุมัติ OT
// ==========================================
function buildOtPaperPagesHtml(data) {
  const sortedStaff = sortStaffByGroupOrder(data.selectedStaff || []);
  const staffListForPrint = sortedStaff.length > 0 ? sortedStaff : [''];

  const fallbackPosition = (data.positions && data.positions.length > 0)
    ? data.positions.join(', ')
    : '';

  const fallbackSupervisor = (data.supervisors && data.supervisors.length > 0)
    ? data.supervisors.map(cleanSupervisorName).join(', ')
    : '';

  const finalTaskLines = getFinalTaskItems(data.tasks || []);
  const shortDate = formatShortThaiDate(data.date);
  const dateSlashHtml = formatDateSlashHtml(data.date);

  return staffListForPrint.map((staffName) => {
    const cleanKey = normalizeNameKey(staffName);

    const positionText = staffListForPrint.length >= 2
      ? (STAFF_POSITION_MAP[cleanKey] || fallbackPosition)
      : (fallbackPosition || STAFF_POSITION_MAP[cleanKey] || '');

    const supervisorText = cleanSupervisorName(
      staffListForPrint.length >= 2
        ? (STAFF_SUPERVISOR_MAP[cleanKey] || fallbackSupervisor)
        : (fallbackSupervisor || STAFF_SUPERVISOR_MAP[cleanKey] || '')
    );

    const taskHtml = finalTaskLines.slice(0, 5).map((line, idx) => `
      <div class="ot-field field-task-line task-line-${idx}">${idx + 1}. ${escapeHtml(line)}</div>
    `).join('');

    const finalEndTimeText = data.travelEndStr || data.otEndStr || '';

    return `
      <div class="ot-paper-page">
        <img src="OTPAPER.jpg" alt="แบบฟอร์มขออนุมัติ OT" class="ot-paper-bg">
        <div class="ot-field field-staff-name">${escapeHtml(staffName)}</div>
        <div class="ot-field field-position">${escapeHtml(positionText)}</div>
        <div class="ot-field field-supervisor">${escapeHtml(supervisorText)}</div>
        <div class="ot-field field-work-date">${escapeHtml(shortDate)}</div>
        <div class="ot-field field-project">${escapeHtml(data.project || '')}</div>
        <div class="ot-field field-start-time">${escapeHtml(data.startTime || '')}</div>
        <div class="ot-field field-end-time">${escapeHtml(data.endTime || '')}</div>
        <div class="ot-field field-ot-start">${escapeHtml(data.otStartStr || '')}</div>
        <div class="ot-field field-ot-end">${escapeHtml(finalEndTimeText)}</div>
        <div class="ot-field field-total-duration">${escapeHtml(data.otText || '')}</div>
        ${taskHtml}
        <div class="ot-field field-requester-sign">${escapeHtml(staffName)}</div>
        <div class="ot-field field-requester-date">${dateSlashHtml}</div>
      </div>
    `;
  }).join('');
}

function executePrintNow(htmlContent) {
  const printArea = document.getElementById('printArea');
  if (!printArea) return;

  printArea.innerHTML = htmlContent;
  void printArea.offsetHeight;

  try {
    window.print();
  } catch (err) {
    alert('เบราว์เซอร์ไม่รองรับการสั่งพิมพ์โดยตรง กรุณาเปิดผ่าน Safari แล้วลองอีกครั้ง');
  }
}

function printOtPaperFromCurrentForm() {
  calculateTime();
  const summaryBox = document.getElementById('timeSummaryBox');

  const formData = {
    date: document.getElementById('workDate').value,
    project: document.getElementById('projectName').value,
    location: document.getElementById('locationName').value,
    startTime: document.getElementById('startTime').value,
    endTime: document.getElementById('endTime').value,
    otStartStr: summaryBox.dataset.otStartStr || document.getElementById('otStartTime').value,
    otEndStr: summaryBox.dataset.otEndStr || document.getElementById('otEndTime').value,
    travelEndStr: document.getElementById('travelOtEndTime').value,
    otText: summaryBox.dataset.totalCombinedText || '0 นาที',
    positions: Array.from(document.querySelectorAll('.position-check:checked')).map((cb) => cb.value),
    supervisors: Array.from(document.querySelectorAll('.supervisor-check:checked')).map((cb) => cleanSupervisorName(cb.value)),
    tasks: [...tasks],
    selectedStaff: sortStaffByGroupOrder(Array.from(document.querySelectorAll('.staff-check:checked')).map((cb) => cb.value))
  };

  const html = buildOtPaperPagesHtml(formData);
  executePrintNow(html);
}

function printOtPaperFromRecord(id) {
  const rec = otHistory.find((r) => String(r.id) === String(id));
  if (!rec) return;

  const noBreak = Boolean(rec.noBreak);
  const regularLimitMins = (noBreak ? 8 : 9) * 60;
  let effectiveOtStartStr = rec.otStartTime || '';
  let otMins = 0;

  if (rec.startTime && rec.otStartTime && rec.otEndTime) {
    const [sH, sM] = rec.startTime.split(':').map(Number);
    const startTotalMins = sH * 60 + sM;
    const [osH, osM] = rec.otStartTime.split(':').map(Number);
    let osTotal = osH * 60 + osM;
    if (osTotal < startTotalMins) osTotal += 24 * 60;

    let oeTotal = calcDiffMinutes('00:00', rec.otEndTime);
    if (oeTotal < startTotalMins) oeTotal += 24 * 60;

    const actualOtStartTotal = Math.max(osTotal, startTotalMins + regularLimitMins);
    otMins = Math.max(0, oeTotal - actualOtStartTotal);

    const aH = Math.floor((actualOtStartTotal % (24 * 60)) / 60);
    const aM = actualOtStartTotal % 60;
    effectiveOtStartStr = `${String(aH).padStart(2, '0')}:${String(aM).padStart(2, '0')}`;
  }

  const travelOtMins = (rec.travelOtStartTime && rec.travelOtEndTime)
    ? calcDiffMinutes(rec.travelOtStartTime, rec.travelOtEndTime)
    : 0;
  const totalCombinedMins = otMins + travelOtMins;

  const recordData = {
    date: rec.date,
    project: rec.project,
    location: rec.location,
    startTime: rec.startTime,
    endTime: rec.endTime,
    otStartStr: effectiveOtStartStr,
    otEndStr: rec.otEndTime,
    travelEndStr: rec.travelOtEndTime || rec.otEndTime || '',
    otText: formatMinutesToText(totalCombinedMins),
    positions: rec.positions || [],
    supervisors: (rec.supervisors || []).map(cleanSupervisorName),
    tasks: rec.tasks || [],
    selectedStaff: sortStaffByGroupOrder(rec.selectedStaff || [])
  };

  const html = buildOtPaperPagesHtml(recordData);
  executePrintNow(html);
}

// ==========================================
// 14. สรุปสถิติรายเดือน และกราฟรายปี
// ==========================================
function updateMonthlySummary() {
  const filterMonthEl = document.getElementById('filterMonth');
  const totalEl = document.getElementById('monthlyOtTotal');
  if (!filterMonthEl || !totalEl) return;

  const selectedMonth = filterMonthEl.value;
  if (!selectedMonth) {
    totalEl.textContent = '0 ชั่วโมง 0 นาที';
    return;
  }

  const monthMins = otHistory
    .filter((rec) => String(rec.date || '').startsWith(selectedMonth))
    .reduce((sum, rec) => sum + Number(rec.otMins || 0), 0);

  const h = Math.floor(monthMins / 60);
  const m = monthMins % 60;
  totalEl.textContent = `${h} ชั่วโมง ${m} นาที`;
}

function initYearlyChart() {
  const canvas = document.getElementById('yearlyOtChart');
  if (!canvas || typeof Chart === 'undefined') return;

  const filterMonthVal = document.getElementById('filterMonth')?.value || '';
  const targetYear = filterMonthVal ? filterMonthVal.split('-')[0] : String(new Date().getFullYear());

  const monthlyHours = Array.from({ length: 12 }, (_, monthIdx) => {
    const monthPrefix = `${targetYear}-${String(monthIdx + 1).padStart(2, '0')}`;
    const totalMins = otHistory
      .filter((rec) => String(rec.date || '').startsWith(monthPrefix))
      .reduce((sum, rec) => sum + Number(rec.otMins || 0), 0);
    return Number((totalMins / 60).toFixed(2));
  });

  const ctx = canvas.getContext('2d');
  if (yearlyChart) {
    yearlyChart.destroy();
  }

  yearlyChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
      datasets: [{
        label: `ชั่วโมง OT ปี ${Number(targetYear) + 543}`,
        data: monthlyHours,
        backgroundColor: 'rgba(0, 113, 227, 0.7)',
        borderColor: 'rgba(0, 113, 227, 1)',
        borderWidth: 1,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'ชั่วโมง'
          }
        }
      }
    }
  });
}