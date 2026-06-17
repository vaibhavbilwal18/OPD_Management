import puppeteer from 'puppeteer';
import { logger } from '../logger/logger';

interface PrescriptionData {
  id: string;
  appointment: {
    appointmentDate: Date;
    patient: {
      name: string;
      age: number;
      gender: string;
      mobile: string;
      allergies?: string | null;
      medicalHistory?: string | null;
    };
    doctor: {
      name: string;
      specialization?: string | null;
      registrationNo?: string | null;
    };
  };
  vitals: Array<{ vitalName: string; value: string; unit?: string | null; notes?: string | null }>;
  symptoms: Array<{ symptomName: string; duration?: string | null; severity?: string | null; notes?: string | null }>;
  diagnoses: Array<{ diagnosisName: string; notes?: string | null }>;
  medicines: Array<{
    medicineName: string;
    dosage: string;
    frequency: string;
    duration: string;
    route: string;
    foodRelation: string;
    notes?: string | null;
  }>;
  injections: Array<{
    injectionName: string;
    dose: string;
    route: string;
    frequency: string;
    notes?: string | null;
  }>;
  labTests: Array<{ testName: string; priority: string; notes?: string | null }>;
  advice?: string | null;
}

function formatFrequency(f: string): string {
  const map: Record<string, string> = {
    ONCE_DAILY: 'Once Daily',
    TWICE_DAILY: 'Twice Daily',
    THRICE_DAILY: 'Thrice Daily',
    FOUR_TIMES_DAILY: 'Four Times Daily',
    AS_NEEDED: 'As Needed (SOS)',
    WEEKLY: 'Once Weekly',
    MONTHLY: 'Once Monthly',
  };
  return map[f] ?? f;
}

function formatRoute(r: string): string {
  const map: Record<string, string> = {
    ORAL: 'Oral', IV: 'Intravenous (IV)', IM: 'Intramuscular (IM)',
    SC: 'Subcutaneous (SC)', TOPICAL: 'Topical', INHALATION: 'Inhalation',
    SUBLINGUAL: 'Sublingual', RECTAL: 'Rectal', NASAL: 'Nasal',
  };
  return map[r] ?? r;
}

function formatFoodRelation(f: string): string {
  const map: Record<string, string> = {
    BEFORE_FOOD: 'Before Food', AFTER_FOOD: 'After Food',
    WITH_FOOD: 'With Food', NOT_APPLICABLE: 'N/A',
  };
  return map[f] ?? f;
}

function formatGender(g: string): string {
  return g.charAt(0).toUpperCase() + g.slice(1).toLowerCase();
}

export function generatePrescriptionHtml(data: PrescriptionData): string {
  const { appointment, vitals, symptoms, diagnoses, medicines, injections, labTests, advice } = data;
  const { patient, doctor } = appointment;
  const date = new Date(appointment.appointmentDate).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'long', year: 'numeric',
  });

  const sectionHtml = (title: string, content: string) => `
    <div class="section">
      <div class="section-title">${title}</div>
      ${content}
    </div>`;

  const vitalsHtml = vitals.length > 0
    ? sectionHtml('Vitals', `
        <table class="table">
          <thead><tr><th>Vital</th><th>Value</th><th>Unit</th><th>Notes</th></tr></thead>
          <tbody>
            ${vitals.map(v => `<tr><td>${v.vitalName}</td><td><strong>${v.value}</strong></td><td>${v.unit ?? '—'}</td><td>${v.notes ?? '—'}</td></tr>`).join('')}
          </tbody>
        </table>`) : '';

  const symptomsHtml = symptoms.length > 0
    ? sectionHtml('Symptoms', `
        <table class="table">
          <thead><tr><th>Symptom</th><th>Duration</th><th>Severity</th><th>Notes</th></tr></thead>
          <tbody>
            ${symptoms.map(s => `<tr><td>${s.symptomName}</td><td>${s.duration ?? '—'}</td><td>${s.severity ?? '—'}</td><td>${s.notes ?? '—'}</td></tr>`).join('')}
          </tbody>
        </table>`) : '';

  const diagnosesHtml = diagnoses.length > 0
    ? sectionHtml('Diagnosis', `
        <ul class="list">
          ${diagnoses.map(d => `<li><strong>${d.diagnosisName}</strong>${d.notes ? ` — ${d.notes}` : ''}</li>`).join('')}
        </ul>`) : '';

  const medicinesHtml = medicines.length > 0
    ? sectionHtml('Medicines (℞)', `
        <table class="table">
          <thead><tr><th>#</th><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Duration</th><th>Route</th><th>Food</th></tr></thead>
          <tbody>
            ${medicines.map((m, i) => `
              <tr>
                <td>${i + 1}</td>
                <td><strong>${m.medicineName}</strong>${m.notes ? `<br><small>${m.notes}</small>` : ''}</td>
                <td>${m.dosage}</td>
                <td>${formatFrequency(m.frequency)}</td>
                <td>${m.duration}</td>
                <td>${formatRoute(m.route)}</td>
                <td>${formatFoodRelation(m.foodRelation)}</td>
              </tr>`).join('')}
          </tbody>
        </table>`) : '';

  const injectionsHtml = injections.length > 0
    ? sectionHtml('Injections', `
        <table class="table">
          <thead><tr><th>Injection</th><th>Dose</th><th>Route</th><th>Frequency</th><th>Notes</th></tr></thead>
          <tbody>
            ${injections.map(inj => `<tr><td><strong>${inj.injectionName}</strong></td><td>${inj.dose}</td><td>${formatRoute(inj.route)}</td><td>${formatFrequency(inj.frequency)}</td><td>${inj.notes ?? '—'}</td></tr>`).join('')}
          </tbody>
        </table>`) : '';

  const labTestsHtml = labTests.length > 0
    ? sectionHtml('Lab Tests', `
        <table class="table">
          <thead><tr><th>Test</th><th>Priority</th><th>Notes</th></tr></thead>
          <tbody>
            ${labTests.map(lt => `<tr><td>${lt.testName}</td><td><span class="badge badge-${lt.priority.toLowerCase()}">${lt.priority}</span></td><td>${lt.notes ?? '—'}</td></tr>`).join('')}
          </tbody>
        </table>`) : '';

  const adviceHtml = advice
    ? sectionHtml('Doctor\'s Advice', `<p class="advice-text">${advice.replace(/\n/g, '<br>')}</p>`)
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 12px; color: #1a1a1a; background: white; padding: 24px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #1e40af; padding-bottom: 12px; margin-bottom: 16px; }
    .clinic-name { font-size: 20px; font-weight: 700; color: #1e40af; }
    .doctor-info { font-size: 11px; color: #374151; margin-top: 2px; }
    .rx-symbol { font-size: 28px; color: #1e40af; font-weight: bold; }
    .patient-card { background: #f0f4ff; border: 1px solid #c7d2fe; border-radius: 6px; padding: 12px; margin-bottom: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 20px; }
    .patient-card .field { display: flex; gap: 6px; }
    .patient-card .label { font-weight: 600; color: #4338ca; min-width: 80px; font-size: 11px; }
    .patient-card .value { color: #1f2937; font-size: 11px; }
    .section { margin-bottom: 14px; }
    .section-title { font-size: 12px; font-weight: 700; color: #1e40af; border-left: 3px solid #1e40af; padding-left: 8px; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
    .table { width: 100%; border-collapse: collapse; font-size: 11px; }
    .table th { background: #eff6ff; color: #1e3a8a; font-weight: 600; padding: 6px 8px; text-align: left; border: 1px solid #bfdbfe; }
    .table td { padding: 5px 8px; border: 1px solid #e5e7eb; vertical-align: top; }
    .table tbody tr:nth-child(even) { background: #f9fafb; }
    .list { padding-left: 16px; }
    .list li { margin-bottom: 4px; }
    .badge { display: inline-block; padding: 1px 6px; border-radius: 4px; font-size: 10px; font-weight: 600; }
    .badge-routine { background: #dcfce7; color: #166534; }
    .badge-urgent { background: #fef3c7; color: #92400e; }
    .badge-stat { background: #fee2e2; color: #991b1b; }
    .advice-text { background: #fffbeb; border: 1px solid #fde68a; border-radius: 4px; padding: 8px; line-height: 1.6; }
    .footer { margin-top: 24px; border-top: 1px solid #e5e7eb; padding-top: 12px; display: flex; justify-content: space-between; font-size: 10px; color: #6b7280; }
    .signature-box { text-align: right; }
    .signature-line { border-top: 1px solid #374151; width: 120px; margin: 40px 0 4px auto; }
    .prescription-id { font-size: 9px; color: #9ca3af; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="clinic-name">OPD Consultation</div>
      <div class="doctor-info">
        <strong>${doctor.name}</strong>${doctor.specialization ? ` | ${doctor.specialization}` : ''}<br>
        ${doctor.registrationNo ? `Reg. No: ${doctor.registrationNo}` : ''}
      </div>
    </div>
    <div class="rx-symbol">℞</div>
  </div>

  <div class="patient-card">
    <div class="field"><span class="label">Patient:</span><span class="value"><strong>${patient.name}</strong></span></div>
    <div class="field"><span class="label">Date:</span><span class="value">${date}</span></div>
    <div class="field"><span class="label">Age/Gender:</span><span class="value">${patient.age} yrs / ${formatGender(patient.gender)}</span></div>
    <div class="field"><span class="label">Mobile:</span><span class="value">${patient.mobile}</span></div>
    ${patient.allergies ? `<div class="field"><span class="label">Allergies:</span><span class="value" style="color:#dc2626">${patient.allergies}</span></div>` : ''}
    ${patient.medicalHistory ? `<div class="field" style="grid-column:1/-1"><span class="label">History:</span><span class="value">${patient.medicalHistory}</span></div>` : ''}
  </div>

  ${vitalsHtml}
  ${symptomsHtml}
  ${diagnosesHtml}
  ${medicinesHtml}
  ${injectionsHtml}
  ${labTestsHtml}
  ${adviceHtml}

  <div class="footer">
    <div class="prescription-id">Prescription ID: ${data.id}</div>
    <div class="signature-box">
      <div class="signature-line"></div>
      <div>${doctor.name}</div>
      <div style="font-size:9px">${doctor.specialization ?? ''}</div>
    </div>
  </div>
</body>
</html>`;
}

export async function generatePrescriptionPdf(data: PrescriptionData): Promise<Buffer> {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });
    const page = await browser.newPage();
    const html = generatePrescriptionHtml(data);
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' },
    });
    return Buffer.from(pdf);
  } finally {
    if (browser) await browser.close();
  }
}
