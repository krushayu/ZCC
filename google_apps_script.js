// ═══════════════════════════════════════════════════════════
//  ZENITH COMPUTER ACADEMY — Google Apps Script
//
//  SETUP STEPS:
//  1. Google Sheets mein ek nayi spreadsheet banao
//     naam: "Zenith Admissions"
//  2. Us spreadsheet ke URL se ID copy karo
//     URL example: docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
//  3. Neeche SPREADSHEET_ID mein woh ID paste karo
//  4. Extensions → Apps Script → yeh code paste karo
//  5. Deploy → New Deployment → Web App
//     Execute as: Me
//     Who has access: Anyone
//  6. Deploy karo → URL copy karo → AdmissionForm.jsx mein SHEET_URL mein paste karo
// ═══════════════════════════════════════════════════════════

// ⬇️ APNI SPREADSHEET KI ID YAHAN PASTE KARO
const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';

const SHEET_NAME = 'Admissions';

const COLUMNS = [
  'Admission ID',
  'Submitted At',
  'Admission Date',
  'Student Name',
  'Father Name',
  'Mother Name',
  'Date of Birth',
  'Gender',
  'Blood Group',
  'Qualification',
  'School / College',
  'Mobile',
  'Alternate Mobile',
  'Email',
  'Address',
  'City',
  'State',
  'PIN Code',
  'Course',
  'Batch Time',
  'Mode',
  'Total Fee (Rs)',
  'Amount Paid (Rs)',
  'Due Amount (Rs)',
  'Payment Mode',
  'Payment Reference',
  'Remarks',
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    const headerRange = sheet.getRange(1, 1, 1, COLUMNS.length);
    headerRange.setValues([COLUMNS]);
    headerRange.setBackground('#0F766E');
    headerRange.setFontColor('#ffffff');
    headerRange.setFontWeight('bold');
    headerRange.setFontSize(11);
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, COLUMNS.length);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    const row = [
      data.admission_id   || '',
      data.submitted_at   || '',
      data.admission_date || '',
      data.student_name   || '',
      data.father_name    || '',
      data.mother_name    || '',
      data.dob            || '',
      data.gender         || '',
      data.blood_group    || '',
      data.qualification  || '',
      data.school_college || '',
      data.mobile         || '',
      data.alt_mobile     || '',
      data.email          || '',
      data.address        || '',
      data.city           || '',
      data.state          || '',
      data.pincode        || '',
      data.course         || '',
      data.batch_time     || '',
      data.mode           || '',
      data.fee_total      || '',
      data.fee_paid       || '',
      data.fee_due        || '',
      data.payment_mode   || '',
      data.payment_ref    || '',
      data.remarks        || '',
    ];

    sheet.appendRow(row);
    sheet.autoResizeColumns(1, COLUMNS.length);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, admission_id: data.admission_id }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput('Zenith Admission Sheet API is running OK')
    .setMimeType(ContentService.MimeType.TEXT);
}
