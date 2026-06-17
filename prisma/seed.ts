import { PrismaClient, AppointmentStatus, Gender } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // ── Master: Vital Types ──
  const vitalTypes = [
    { name: 'Blood Pressure', defaultUnit: 'mmHg', normalRangeMin: 90, normalRangeMax: 120 },
    { name: 'Pulse Rate', defaultUnit: 'bpm', normalRangeMin: 60, normalRangeMax: 100 },
    { name: 'Temperature', defaultUnit: '°F', normalRangeMin: 97, normalRangeMax: 99 },
    { name: 'Height', defaultUnit: 'cm', normalRangeMin: null, normalRangeMax: null },
    { name: 'Weight', defaultUnit: 'kg', normalRangeMin: null, normalRangeMax: null },
    { name: 'Oxygen Saturation', defaultUnit: '%', normalRangeMin: 95, normalRangeMax: 100 },
    { name: 'Blood Sugar (Fasting)', defaultUnit: 'mg/dL', normalRangeMin: 70, normalRangeMax: 100 },
    { name: 'Blood Sugar (PP)', defaultUnit: 'mg/dL', normalRangeMin: 70, normalRangeMax: 140 },
    { name: 'Respiratory Rate', defaultUnit: 'breaths/min', normalRangeMin: 12, normalRangeMax: 20 },
    { name: 'BMI', defaultUnit: 'kg/m²', normalRangeMin: 18.5, normalRangeMax: 24.9 },
  ];

  for (const vt of vitalTypes) {
    await prisma.vitalType.upsert({
      where: { name: vt.name },
      update: {},
      create: {
        name: vt.name,
        defaultUnit: vt.defaultUnit,
        normalRangeMin: vt.normalRangeMin,
        normalRangeMax: vt.normalRangeMax,
      },
    });
  }
  console.log(`  ✓ ${vitalTypes.length} vital types seeded`);

  // ── Master: Symptoms ──
  const symptoms = [
    { name: 'Fever', category: 'Constitutional' },
    { name: 'Cough', category: 'Respiratory' },
    { name: 'Cold / Runny Nose', category: 'Respiratory' },
    { name: 'Headache', category: 'Neurological' },
    { name: 'Fatigue', category: 'Constitutional' },
    { name: 'Chest Pain', category: 'Cardiovascular' },
    { name: 'Shortness of Breath', category: 'Respiratory' },
    { name: 'Nausea', category: 'Gastrointestinal' },
    { name: 'Vomiting', category: 'Gastrointestinal' },
    { name: 'Diarrhea', category: 'Gastrointestinal' },
    { name: 'Constipation', category: 'Gastrointestinal' },
    { name: 'Abdominal Pain', category: 'Gastrointestinal' },
    { name: 'Back Pain', category: 'Musculoskeletal' },
    { name: 'Joint Pain', category: 'Musculoskeletal' },
    { name: 'Muscle Ache', category: 'Musculoskeletal' },
    { name: 'Dizziness', category: 'Neurological' },
    { name: 'Sore Throat', category: 'Ear Nose Throat' },
    { name: 'Ear Pain', category: 'Ear Nose Throat' },
    { name: 'Eye Redness', category: 'Ophthalmological' },
    { name: 'Skin Rash', category: 'Dermatological' },
    { name: 'Itching', category: 'Dermatological' },
    { name: 'Weight Loss', category: 'Constitutional' },
    { name: 'Weight Gain', category: 'Constitutional' },
    { name: 'Excessive Thirst', category: 'Endocrine' },
    { name: 'Frequent Urination', category: 'Urological' },
    { name: 'Burning Urination', category: 'Urological' },
    { name: 'Loss of Appetite', category: 'Constitutional' },
    { name: 'Palpitations', category: 'Cardiovascular' },
    { name: 'Swelling (Edema)', category: 'Cardiovascular' },
    { name: 'Insomnia', category: 'Neurological' },
  ];

  for (const s of symptoms) {
    await prisma.symptomMaster.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
  }
  console.log(`  ✓ ${symptoms.length} symptoms seeded`);

  // ── Master: Diagnoses ──
  const diagnoses = [
    { name: 'Viral Fever', icd10Code: 'A99', category: 'Infectious Disease' },
    { name: 'Bacterial Infection', icd10Code: 'A49', category: 'Infectious Disease' },
    { name: 'Hypertension', icd10Code: 'I10', category: 'Cardiovascular' },
    { name: 'Type 2 Diabetes Mellitus', icd10Code: 'E11', category: 'Endocrine' },
    { name: 'Type 1 Diabetes Mellitus', icd10Code: 'E10', category: 'Endocrine' },
    { name: 'Migraine', icd10Code: 'G43', category: 'Neurological' },
    { name: 'Tension Headache', icd10Code: 'G44.2', category: 'Neurological' },
    { name: 'Upper Respiratory Tract Infection', icd10Code: 'J06', category: 'Respiratory' },
    { name: 'Pneumonia', icd10Code: 'J18', category: 'Respiratory' },
    { name: 'Bronchitis', icd10Code: 'J40', category: 'Respiratory' },
    { name: 'Asthma', icd10Code: 'J45', category: 'Respiratory' },
    { name: 'Gastritis', icd10Code: 'K29', category: 'Gastrointestinal' },
    { name: 'Gastroenteritis', icd10Code: 'K52', category: 'Gastrointestinal' },
    { name: 'Irritable Bowel Syndrome', icd10Code: 'K58', category: 'Gastrointestinal' },
    { name: 'Urinary Tract Infection', icd10Code: 'N39', category: 'Urological' },
    { name: 'Acute Pharyngitis', icd10Code: 'J02', category: 'Ear Nose Throat' },
    { name: 'Tonsillitis', icd10Code: 'J03', category: 'Ear Nose Throat' },
    { name: 'Otitis Media', icd10Code: 'H66', category: 'Ear Nose Throat' },
    { name: 'Conjunctivitis', icd10Code: 'H10', category: 'Ophthalmological' },
    { name: 'Dermatitis', icd10Code: 'L30', category: 'Dermatological' },
    { name: 'Anemia', icd10Code: 'D64', category: 'Hematological' },
    { name: 'Hypothyroidism', icd10Code: 'E03', category: 'Endocrine' },
    { name: 'Hyperthyroidism', icd10Code: 'E05', category: 'Endocrine' },
    { name: 'Osteoarthritis', icd10Code: 'M15', category: 'Musculoskeletal' },
    { name: 'Rheumatoid Arthritis', icd10Code: 'M06', category: 'Musculoskeletal' },
  ];

  for (const d of diagnoses) {
    await prisma.diagnosisMaster.upsert({
      where: { name: d.name },
      update: {},
      create: d,
    });
  }
  console.log(`  ✓ ${diagnoses.length} diagnoses seeded`);

  // ── Master: Medicines ──
  const medicines = [
    { name: 'Paracetamol', genericName: 'Acetaminophen', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Ibuprofen', genericName: 'Ibuprofen', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Amoxicillin', genericName: 'Amoxicillin', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Azithromycin', genericName: 'Azithromycin', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Metformin', genericName: 'Metformin HCl', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Amlodipine', genericName: 'Amlodipine Besylate', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Atorvastatin', genericName: 'Atorvastatin Calcium', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Omeprazole', genericName: 'Omeprazole', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Pantoprazole', genericName: 'Pantoprazole', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Cetirizine', genericName: 'Cetirizine HCl', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Levothyroxine', genericName: 'Levothyroxine Sodium', defaultUnit: 'mcg', defaultRoute: 'ORAL' as const },
    { name: 'Aspirin', genericName: 'Acetylsalicylic Acid', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Ciprofloxacin', genericName: 'Ciprofloxacin HCl', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Doxycycline', genericName: 'Doxycycline Hyclate', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Metronidazole', genericName: 'Metronidazole', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Salbutamol', genericName: 'Albuterol', defaultUnit: 'mcg', defaultRoute: 'INHALATION' as const },
    { name: 'Prednisolone', genericName: 'Prednisolone', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Diclofenac', genericName: 'Diclofenac Sodium', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Ranitidine', genericName: 'Ranitidine HCl', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Domperidone', genericName: 'Domperidone', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Ondansetron', genericName: 'Ondansetron HCl', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Losartan', genericName: 'Losartan Potassium', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Telmisartan', genericName: 'Telmisartan', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Glimepiride', genericName: 'Glimepiride', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
    { name: 'Montelukast', genericName: 'Montelukast Sodium', defaultUnit: 'mg', defaultRoute: 'ORAL' as const },
  ];

  for (const m of medicines) {
    await prisma.medicineMaster.upsert({
      where: { name: m.name },
      update: {},
      create: m,
    });
  }
  console.log(`  ✓ ${medicines.length} medicines seeded`);

  // ── Master: Injections ──
  const injections = [
    { name: 'Ceftriaxone', defaultRoute: 'IV' as const, defaultUnit: 'g' },
    { name: 'Tramadol', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Ondansetron (IV)', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Diclofenac (IM)', defaultRoute: 'IM' as const, defaultUnit: 'mg' },
    { name: 'Dexamethasone', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Hydrocortisone', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Insulin (Regular)', defaultRoute: 'SC' as const, defaultUnit: 'units' },
    { name: 'Insulin (NPH)', defaultRoute: 'SC' as const, defaultUnit: 'units' },
    { name: 'Ranitidine (IV)', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Atropine', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Adrenaline', defaultRoute: 'IM' as const, defaultUnit: 'mg' },
    { name: 'Metoclopramide', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Furosemide', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Pantoprazole (IV)', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
    { name: 'Amikacin', defaultRoute: 'IV' as const, defaultUnit: 'mg' },
  ];

  for (const inj of injections) {
    await prisma.injectionMaster.upsert({
      where: { name: inj.name },
      update: {},
      create: inj,
    });
  }
  console.log(`  ✓ ${injections.length} injections seeded`);

  // ── Master: Lab Tests ──
  const labTests = [
    { name: 'Complete Blood Count (CBC)', category: 'Hematology', sampleType: 'Blood' },
    { name: 'Blood Sugar (Fasting)', category: 'Biochemistry', sampleType: 'Blood' },
    { name: 'Blood Sugar (Post-Prandial)', category: 'Biochemistry', sampleType: 'Blood' },
    { name: 'HbA1c', category: 'Biochemistry', sampleType: 'Blood' },
    { name: 'Lipid Profile', category: 'Biochemistry', sampleType: 'Blood' },
    { name: 'Liver Function Test (LFT)', category: 'Biochemistry', sampleType: 'Blood' },
    { name: 'Kidney Function Test (KFT)', category: 'Biochemistry', sampleType: 'Blood' },
    { name: 'Thyroid Profile (TSH, T3, T4)', category: 'Endocrinology', sampleType: 'Blood' },
    { name: 'Urine Routine & Microscopy', category: 'Microbiology', sampleType: 'Urine' },
    { name: 'Urine Culture & Sensitivity', category: 'Microbiology', sampleType: 'Urine' },
    { name: 'ECG', category: 'Cardiology', sampleType: 'N/A' },
    { name: 'Chest X-Ray', category: 'Radiology', sampleType: 'N/A' },
    { name: 'Echocardiogram', category: 'Cardiology', sampleType: 'N/A' },
    { name: 'Ultrasound Abdomen', category: 'Radiology', sampleType: 'N/A' },
    { name: 'Serum Electrolytes', category: 'Biochemistry', sampleType: 'Blood' },
    { name: 'Prothrombin Time (PT/INR)', category: 'Hematology', sampleType: 'Blood' },
    { name: 'C-Reactive Protein (CRP)', category: 'Immunology', sampleType: 'Blood' },
    { name: 'ESR', category: 'Hematology', sampleType: 'Blood' },
    { name: 'Dengue NS1 Antigen', category: 'Serology', sampleType: 'Blood' },
    { name: 'Malaria Antigen Test', category: 'Serology', sampleType: 'Blood' },
    { name: 'Typhoid (Widal)', category: 'Serology', sampleType: 'Blood' },
    { name: 'HIV Test', category: 'Serology', sampleType: 'Blood' },
    { name: 'HBsAg', category: 'Serology', sampleType: 'Blood' },
    { name: 'Anti-HCV', category: 'Serology', sampleType: 'Blood' },
    { name: 'COVID-19 RT-PCR', category: 'Microbiology', sampleType: 'Nasopharyngeal Swab' },
  ];

  for (const lt of labTests) {
    await prisma.labTestMaster.upsert({
      where: { name: lt.name },
      update: {},
      create: lt,
    });
  }
  console.log(`  ✓ ${labTests.length} lab tests seeded`);

  // ── Seed Doctor ──
  const doctor = await prisma.doctor.upsert({
    where: { registrationNo: 'MCI-12345' },
    update: {},
    create: {
      name: 'Dr. Priya Sharma',
      specialization: 'General Physician',
      registrationNo: 'MCI-12345',
    },
  });
  console.log(`  ✓ Doctor seeded: ${doctor.name}`);

  // ── Seed Patients ──
  const patientData = [
    { name: 'Rajesh Kumar', age: 45, gender: Gender.MALE, mobile: '9876543210', medicalHistory: 'Hypertension since 2018', allergies: 'Penicillin' },
    { name: 'Sunita Devi', age: 38, gender: Gender.FEMALE, mobile: '9812345678', medicalHistory: 'Type 2 Diabetes since 2020', allergies: 'None' },
    { name: 'Amit Singh', age: 28, gender: Gender.MALE, mobile: '9823456789', medicalHistory: 'Asthma since childhood', allergies: 'Aspirin, NSAIDs' },
    { name: 'Meena Joshi', age: 55, gender: Gender.FEMALE, mobile: '9934567890', medicalHistory: 'Hypothyroidism, Osteoarthritis', allergies: 'Sulfa drugs' },
    { name: 'Vikram Patel', age: 62, gender: Gender.MALE, mobile: '9745678901', medicalHistory: 'CAD, Hypertension, Type 2 Diabetes', allergies: 'Codeine' },
    { name: 'Priya Nair', age: 22, gender: Gender.FEMALE, mobile: '9656789012', medicalHistory: 'No significant past history', allergies: 'None known' },
    { name: 'Suresh Rao', age: 50, gender: Gender.MALE, mobile: '9567890123', medicalHistory: 'Chronic back pain, GERD', allergies: 'None' },
    { name: 'Kavita Mehta', age: 33, gender: Gender.FEMALE, mobile: '9478901234', medicalHistory: 'Migraines, Anxiety', allergies: 'Latex' },
  ];

  const createdPatients = [];
  for (const p of patientData) {
    const patient = await prisma.patient.create({ data: p });
    createdPatients.push(patient);
  }
  console.log(`  ✓ ${createdPatients.length} patients seeded`);

  // ── Seed Appointments ──
  const now = new Date();
  const appointmentsData = [
    { patientIdx: 0, daysOffset: 0, status: AppointmentStatus.SCHEDULED, notes: 'BP check and medication review' },
    { patientIdx: 1, daysOffset: 0, status: AppointmentStatus.IN_PROGRESS, notes: 'Diabetes follow-up, sugar levels high' },
    { patientIdx: 2, daysOffset: 0, status: AppointmentStatus.SCHEDULED, notes: 'Wheezing and cough since 3 days' },
    { patientIdx: 3, daysOffset: 0, status: AppointmentStatus.SCHEDULED, notes: 'Routine thyroid check' },
    { patientIdx: 4, daysOffset: -1, status: AppointmentStatus.COMPLETED, notes: 'Chest pain evaluation' },
    { patientIdx: 5, daysOffset: 0, status: AppointmentStatus.SCHEDULED, notes: 'Fever and body ache 2 days' },
    { patientIdx: 6, daysOffset: -1, status: AppointmentStatus.COMPLETED, notes: 'Back pain follow-up' },
    { patientIdx: 7, daysOffset: 1, status: AppointmentStatus.SCHEDULED, notes: 'Migraine, severe headache' },
  ];

  for (const appt of appointmentsData) {
    const apptDate = new Date(now);
    apptDate.setDate(apptDate.getDate() + appt.daysOffset);
    apptDate.setHours(9 + Math.floor(Math.random() * 8), 0, 0, 0);

    const appointment = await prisma.appointment.create({
      data: {
        patientId: createdPatients[appt.patientIdx].id,
        doctorId: doctor.id,
        appointmentDate: apptDate,
        status: appt.status,
        notes: appt.notes,
      },
    });

    // Create a prescription for completed and in-progress appointments
    if (appt.status === AppointmentStatus.COMPLETED) {
      const prescription = await prisma.prescription.create({
        data: {
          appointmentId: appointment.id,
          isLocked: true,
          advice: 'Take complete rest. Drink plenty of fluids. Avoid spicy and oily food. Follow up after 1 week.',
        },
      });

      await prisma.prescriptionVital.create({
        data: {
          prescriptionId: prescription.id,
          vitalName: 'Blood Pressure',
          value: '130/85',
          unit: 'mmHg',
        },
      });

      await prisma.prescriptionSymptom.create({
        data: {
          prescriptionId: prescription.id,
          symptomName: 'Chest Pain',
          duration: '2 days',
          severity: 'MODERATE',
        },
      });

      await prisma.prescriptionDiagnosis.create({
        data: {
          prescriptionId: prescription.id,
          diagnosisName: 'Hypertension',
          notes: 'Stage 1 hypertension, started medication',
        },
      });

      await prisma.prescriptionMedicine.create({
        data: {
          prescriptionId: prescription.id,
          medicineName: 'Amlodipine',
          dosage: '5 mg',
          frequency: 'ONCE_DAILY',
          duration: '30 Days',
          route: 'ORAL',
          foodRelation: 'AFTER_FOOD',
          notes: 'Take at same time every day',
        },
      });

      await prisma.prescriptionLabTest.create({
        data: {
          prescriptionId: prescription.id,
          testName: 'ECG',
          priority: 'ROUTINE',
        },
      });

      // Update appointment status to completed
      await prisma.appointment.update({
        where: { id: appointment.id },
        data: { status: AppointmentStatus.COMPLETED },
      });
    }

    if (appt.status === AppointmentStatus.IN_PROGRESS) {
      await prisma.prescription.create({
        data: {
          appointmentId: appointment.id,
          isLocked: false,
        },
      });
    }
  }
  console.log(`  ✓ ${appointmentsData.length} appointments seeded`);

  console.log('\n✅ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
