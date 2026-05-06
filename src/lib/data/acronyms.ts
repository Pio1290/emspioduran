// TESDA EMS NC II Assessment Reviewer - EMS Acronyms Database
// Comprehensive collection of EMS-related acronyms and abbreviations

export interface Acronym {
  acronym: string;
  fullForm: string;
  definition: string;
  category: 'assessment' | 'treatment' | 'communication' | 'anatomy' | 'medication' | 'operations' | 'cardiac' | 'trauma' | 'general';
}

export const acronyms: Acronym[] = [
  // ==========================================
  // ASSESSMENT ACRONYMS
  // ==========================================
  {
    acronym: 'ABC',
    fullForm: 'Airway, Breathing, Circulation',
    definition: 'The primary survey sequence used to identify and treat life threats in order of priority. Airway must be patent before effective breathing can occur, and breathing must be present before circulation can deliver oxygen.',
    category: 'assessment',
  },
  {
    acronym: 'CAB',
    fullForm: 'Compressions, Airway, Breathing',
    definition: 'The sequence used in CPR for cardiac arrest patients, prioritizing chest compressions to maintain blood flow. Changed from ABC in 2010 AHA guidelines based on evidence that delays in starting compressions reduce survival.',
    category: 'assessment',
  },
  {
    acronym: 'SAMPLE',
    fullForm: 'Signs/Symptoms, Allergies, Medications, Past medical history, Last oral intake, Events leading up to illness/injury',
    definition: 'A mnemonic for obtaining a focused medical history. Ensures systematic collection of critical information during patient assessment.',
    category: 'assessment',
  },
  {
    acronym: 'OPQRST',
    fullForm: 'Onset, Provocation, Quality, Radiation, Severity, Time',
    definition: 'A mnemonic for assessing pain characteristics. Used during secondary assessment to thoroughly evaluate pain complaints, especially chest pain and abdominal pain.',
    category: 'assessment',
  },
  {
    acronym: 'AVPU',
    fullForm: 'Alert, Verbal, Pain, Unresponsive',
    definition: 'A simplified level of consciousness assessment scale. Used as a quick field assessment tool; a more detailed evaluation uses the Glasgow Coma Scale (GCS).',
    category: 'assessment',
  },
  {
    acronym: 'DCAP-BTLS',
    fullForm: 'Deformities, Contusions, Abrasions, Punctures/Penetrations, Burns, Tenderness, Lacerations, Swelling',
    definition: 'A mnemonic for the physical examination during secondary assessment. Reminds the provider what signs of injury to look for during a head-to-toe exam.',
    category: 'assessment',
  },
  {
    acronym: 'PMS',
    fullForm: 'Pulse, Motor, Sensory',
    definition: 'Assessment of neurovascular integrity distal to an injury site. Checked before and after any intervention (splinting, immobilization) to ensure circulation and nerve function are intact.',
    category: 'assessment',
  },
  {
    acronym: 'GCS',
    fullForm: 'Glasgow Coma Scale',
    definition: 'A neurological assessment tool measuring eye opening (1-4), verbal response (1-5), and motor response (1-6). Total score ranges from 3 (worst) to 15 (best). Score ≤8 indicates need for airway protection.',
    category: 'assessment',
  },
  {
    acronym: 'FAST',
    fullForm: 'Facial droop, Arm weakness, Speech difficulty, Time to call emergency',
    definition: 'A rapid stroke assessment tool. Positive findings (facial droop, arm drift, slurred speech) with time of onset are critical for determining eligibility for thrombolytic therapy within 3-4.5 hours.',
    category: 'assessment',
  },
  {
    acronym: 'MOI',
    fullForm: 'Mechanism of Injury',
    definition: 'The forces and mechanisms that caused the injury. Understanding MOI helps predict injury patterns and guide assessment (e.g., fall from height → suspect spinal injury, internal bleeding).',
    category: 'assessment',
  },
  {
    acronym: 'NOI',
    fullForm: 'Nature of Illness',
    definition: 'The nature of the medical complaint or illness. Used in medical (non-trauma) assessments to understand the patient\'s condition and guide treatment.',
    category: 'assessment',
  },
  {
    acronym: 'AEIOU-TIPS',
    fullForm: 'Alcohol, Epilepsy, Insulin, Overdose, Uremia; Trauma, Infection, Poisoning, Stroke',
    definition: 'A mnemonic for causes of altered mental status. Helps systematically consider differential diagnoses when encountering patients with altered consciousness.',
    category: 'assessment',
  },
  {
    acronym: 'DOT',
    fullForm: 'Deformities, Open wounds, Tenderness',
    definition: 'A quick assessment mnemonic for evaluating an injured extremity. Part of the rapid trauma assessment focusing on obvious signs of injury.',
    category: 'assessment',
  },
  {
    acronym: 'TIC',
    fullForm: 'Tenderness, Instability, Crepitus',
    definition: 'Assessment findings during palpation of an injured area. Tenderness indicates injury, instability suggests fracture, and crepitus (grinding sensation) indicates bone ends rubbing together.',
    category: 'assessment',
  },

  // ==========================================
  // TREATMENT ACRONYMS
  // ==========================================
  {
    acronym: 'CPR',
    fullForm: 'Cardiopulmonary Resuscitation',
    definition: 'Emergency procedure combining chest compressions and rescue breathing to maintain circulatory flow and oxygenation in cardiac arrest. Current guidelines emphasize high-quality compressions.',
    category: 'treatment',
  },
  {
    acronym: 'AED',
    fullForm: 'Automated External Defibrillator',
    definition: 'A portable device that analyzes heart rhythm and delivers an electrical shock to restore normal rhythm in ventricular fibrillation or pulseless ventricular tachycardia. Early defibrillation is critical for survival.',
    category: 'treatment',
  },
  {
    acronym: 'BVM',
    fullForm: 'Bag-Valve-Mask',
    definition: 'A hand-held device used to provide positive pressure ventilation to patients who are not breathing adequately. Consists of a self-inflating bag, one-way valve, and face mask. Can be attached to oxygen for enriched delivery.',
    category: 'treatment',
  },
  {
    acronym: 'OPA',
    fullForm: 'Oropharyngeal Airway',
    definition: 'A curved plastic device inserted into the mouth to prevent the tongue from obstructing the airway in unresponsive patients. Contraindicated in patients with an intact gag reflex.',
    category: 'treatment',
  },
  {
    acronym: 'NPA',
    fullForm: 'Nasopharyngeal Airway',
    definition: 'A soft rubber or plastic tube inserted through the nostril to maintain airway patency. Can be used in patients with a gag reflex (unlike OPA). Contraindicated in suspected basilar skull fractures.',
    category: 'treatment',
  },
  {
    acronym: 'RICE',
    fullForm: 'Rest, Ice, Compression, Elevation',
    definition: 'First aid treatment for musculoskeletal injuries (sprains, strains). Rest the injury, apply ice, use compression bandage, and elevate above heart level to reduce swelling.',
    category: 'treatment',
  },
  {
    acronym: 'PASG',
    fullForm: 'Pneumatic Anti-Shock Garment',
    definition: 'An inflatable garment applied to the lower body to increase blood pressure by compressing the legs and abdomen. Historically used for shock, now largely obsolete due to lack of evidence for improved outcomes.',
    category: 'treatment',
  },
  {
    acronym: 'MAST',
    fullForm: 'Military Anti-Shock Trousers',
    definition: 'Similar to PASG, inflatable trousers used to treat shock by compressing lower extremities and increasing central blood pressure. Largely discontinued in modern EMS practice.',
    category: 'treatment',
  },

  // ==========================================
  // COMMUNICATION ACRONYMS
  // ==========================================
  {
    acronym: 'ETA',
    fullForm: 'Estimated Time of Arrival',
    definition: 'The estimated time the ambulance will arrive at the scene or the hospital. Essential information communicated during radio reports to coordinate patient care and hospital preparation.',
    category: 'communication',
  },
  {
    acronym: 'MCI',
    fullForm: 'Mass Casualty Incident',
    definition: 'An event that generates more patients than available resources can handle using standard procedures. Requires activation of the Incident Command System and triage protocols (START, JumpSTART).',
    category: 'communication',
  },
  {
    acronym: 'ICS',
    fullForm: 'Incident Command System',
    definition: 'A standardized management structure used for command, control, and coordination of emergency response. Provides a common framework for all responders. First arriving officer assumes command.',
    category: 'communication',
  },
  {
    acronym: 'DNR',
    fullForm: 'Do Not Resuscitate',
    definition: 'A legal document or order indicating that a patient does not wish to receive CPR or advanced life support measures in the event of cardiac or respiratory arrest. Must be verified according to local protocols.',
    category: 'communication',
  },
  {
    acronym: 'MVA',
    fullForm: 'Motor Vehicle Accident',
    definition: 'A collision involving one or more motor vehicles. Also called MVC (Motor Vehicle Collision) or MTC (Motor Traffic Collision) in some systems to avoid implying unintentionality.',
    category: 'communication',
  },
  {
    acronym: 'PTA',
    fullForm: 'Prior to Arrival',
    definition: 'Refers to events or conditions that occurred before EMS arrival on scene. Important for documentation and understanding the patient\'s condition progression.',
    category: 'communication',
  },

  // ==========================================
  // ANATOMY ACRONYMS
  // ==========================================
  {
    acronym: 'CPR',
    fullForm: 'Cardiopulmonary Resuscitation (also anatomical: Cardio-Pulmonary-Renal)',
    definition: 'In anatomy context, refers to the cardiac, pulmonary, and renal systems which are interrelated in maintaining homeostasis. In EMS, CPR universally refers to the resuscitation procedure.',
    category: 'anatomy',
  },
  {
    acronym: 'LOC',
    fullForm: 'Level of Consciousness',
    definition: 'A measurement of a patient\'s awareness and responsiveness. Assessed using AVPU or GCS scales. Changes in LOC are important indicators of neurological deterioration.',
    category: 'anatomy',
  },
  {
    acronym: 'JVD',
    fullForm: 'Jugular Venous Distension',
    definition: 'Abnormal visible bulging of the jugular veins in the neck. Can indicate cardiac tamponade, tension pneumothorax, right heart failure, or increased central venous pressure.',
    category: 'anatomy',
  },
  {
    acronym: 'CSF',
    fullForm: 'Cerebrospinal Fluid',
    definition: 'Clear fluid surrounding and protecting the brain and spinal cord. Leakage from the ears or nose (CSF rhinorrhea/otorrhea) indicates skull fracture and dura mater tear.',
    category: 'anatomy',
  },
  {
    acronym: 'ABI',
    fullForm: 'Ankle-Brachial Index',
    definition: 'A comparison of blood pressure in the ankle versus the arm. Used to assess peripheral arterial disease. Normal ABI is 0.9-1.3; below 0.9 suggests arterial occlusion.',
    category: 'anatomy',
  },

  // ==========================================
  // MEDICATION ACRONYMS
  // ==========================================
  {
    acronym: 'Epi',
    fullForm: 'Epinephrine (Adrenaline)',
    definition: 'A catecholamine hormone and medication used for anaphylaxis (IM 1:1000), cardiac arrest (IV 1:10,000), severe asthma, and bronchospasm. First-line treatment for anaphylaxis.',
    category: 'medication',
  },
  {
    acronym: 'NTG',
    fullForm: 'Nitroglycerin',
    definition: 'A vasodilator medication used for chest pain (angina, ACS). Administered sublingually (0.3-0.4 mg). Contraindicated with SBP <90 mmHg, recent PDE5 inhibitor use, and RV infarction.',
    category: 'medication',
  },
  {
    acronym: 'ASA',
    fullForm: 'Acetylsalicylic Acid (Aspirin)',
    definition: 'Antiplatelet medication (162-325 mg chewed) given for suspected acute coronary syndrome. Reduces mortality in MI by inhibiting platelet aggregation. Contraindicated in aspirin allergy and active GI bleeding.',
    category: 'medication',
  },
  {
    acronym: 'O2',
    fullForm: 'Oxygen',
    definition: 'Essential gas for cellular metabolism. Administered via nasal cannula (2-6 L/min), simple mask (6-10 L/min), non-rebreather (10-15 L/min), or BVM (15 L/min). Target SpO2 ≥94% for most patients.',
    category: 'medication',
  },
  {
    acronym: 'NS',
    fullForm: 'Normal Saline (0.9% Sodium Chloride)',
    definition: 'An isotonic crystalloid IV fluid used for fluid resuscitation, medication dilution, and maintaining IV access. The most commonly used IV fluid in EMS.',
    category: 'medication',
  },
  {
    acronym: 'LR',
    fullForm: 'Lactated Ringer\'s',
    definition: 'An isotonic crystalloid IV fluid containing sodium, potassium, calcium, chloride, and lactate. Used for fluid resuscitation, especially in burn patients. More physiologically balanced than NS.',
    category: 'medication',
  },
  {
    acronym: 'D5W',
    fullForm: '5% Dextrose in Water',
    definition: 'A hypotonic IV fluid (after dextrose metabolism) used for medication dilution and hydration. NOT appropriate for fluid resuscitation as it does not stay in the intravascular space.',
    category: 'medication',
  },
  {
    acronym: 'D50',
    fullForm: '50% Dextrose in Water',
    definition: 'A highly concentrated dextrose solution (25g in 50mL) administered IV for severe hypoglycemia. Raises blood glucose rapidly. Must be given through a secure IV to prevent tissue necrosis from extravasation.',
    category: 'medication',
  },
  {
    acronym: 'PRN',
    fullForm: 'Pro Re Nata (As Needed)',
    definition: 'A Latin term meaning "as needed" or "as the situation arises." Indicates medication should be given when required rather than on a fixed schedule.',
    category: 'medication',
  },
  {
    acronym: 'BID',
    fullForm: 'Bis In Die (Twice Daily)',
    definition: 'A Latin abbreviation meaning "twice a day." Used in medication prescribing to indicate dosing frequency.',
    category: 'medication',
  },
  {
    acronym: 'TID',
    fullForm: 'Ter In Die (Three Times Daily)',
    definition: 'A Latin abbreviation meaning "three times a day." Used in medication prescribing to indicate dosing frequency.',
    category: 'medication',
  },
  {
    acronym: 'QID',
    fullForm: 'Quater In Die (Four Times Daily)',
    definition: 'A Latin abbreviation meaning "four times a day." Used in medication prescribing to indicate dosing frequency.',
    category: 'medication',
  },
  {
    acronym: 'STAT',
    fullForm: 'Statim (Immediately)',
    definition: 'A Latin term meaning "immediately." Used for medications or treatments that must be given without delay due to urgency.',
    category: 'medication',
  },

  // ==========================================
  // OPERATIONS ACRONYMS
  // ==========================================
  {
    acronym: 'EMS',
    fullForm: 'Emergency Medical Services',
    definition: 'The system that provides pre-hospital emergency medical care and transport. Includes EMTs, paramedics, ambulances, communications, and medical oversight.',
    category: 'operations',
  },
  {
    acronym: 'EMT',
    fullForm: 'Emergency Medical Technician',
    definition: 'A healthcare provider trained in pre-hospital emergency care. In the Philippines, TESDA certifies EMTs through the EMS NC II qualification. Levels include EMT-Basic, EMT-Intermediate, and Paramedic.',
    category: 'operations',
  },
  {
    acronym: 'ALS',
    fullForm: 'Advanced Life Support',
    definition: 'A level of pre-hospital care that includes advanced interventions such as IV therapy, medication administration, intubation, and cardiac monitoring. Provided by paramedics and higher-level providers.',
    category: 'operations',
  },
  {
    acronym: 'BLS',
    fullForm: 'Basic Life Support',
    definition: 'A level of pre-hospital care that includes basic interventions such as CPR, AED use, airway management, bleeding control, and spinal immobilization. Provided by EMT-Basics.',
    category: 'operations',
  },
  {
    acronym: 'PPE',
    fullForm: 'Personal Protective Equipment',
    definition: 'Equipment worn to minimize exposure to hazards, including gloves, masks, eye protection, and gowns. Standard precautions require PPE use with all patient contacts.',
    category: 'operations',
  },
  {
    acronym: 'BSI',
    fullForm: 'Body Substance Isolation',
    definition: 'Precautions taken to prevent contact with blood and body fluids. Part of the initial assessment sequence (Scene safety → BSI → # of patients → MOI/NOI). Assumes all body fluids are potentially infectious.',
    category: 'operations',
  },
  {
    acronym: 'SAGER',
    fullForm: 'SAGER Traction Splint (brand name)',
    definition: 'A type of traction splint used for femur fractures. Applies measured traction to reduce muscle spasm, realign the fracture, and reduce pain. Can be applied to one or both legs simultaneously.',
    category: 'operations',
  },
  {
    acronym: 'KED',
    fullForm: 'Kendrick Extrication Device',
    definition: 'A short spinal immobilization device used for extricating seated patients with suspected spinal injuries. Wraps around the torso and head, providing immobilization while allowing safe removal from vehicles.',
    category: 'operations',
  },
  {
    acronym: 'LSB',
    fullForm: 'Long Spine Board',
    definition: 'A rigid board used for spinal immobilization and patient movement. The patient is secured with straps and head immobilization device. Use has become more selective in recent years due to pressure sore and respiratory compromise concerns.',
    category: 'operations',
  },
  {
    acronym: 'ICU',
    fullForm: 'Intensive Care Unit',
    definition: 'A hospital unit providing critical care for severely ill or injured patients. EMS providers may transport patients to or from ICU for specialized care.',
    category: 'operations',
  },
  {
    acronym: 'ED/ER',
    fullForm: 'Emergency Department / Emergency Room',
    definition: 'The hospital department that provides emergency medical care. The destination for most EMS transports. Also called Emergency Department (ED) to reflect the entire department, not just a room.',
    category: 'operations',
  },

  // ==========================================
  // CARDIAC ACRONYMS
  // ==========================================
  {
    acronym: 'AMI',
    fullForm: 'Acute Myocardial Infarction',
    definition: 'A heart attack caused by complete blockage of a coronary artery, leading to death of heart muscle tissue. Presents with chest pain, shortness of breath, diaphoresis. Requires immediate treatment with aspirin, oxygen, nitroglycerin, and transport to a cardiac center.',
    category: 'cardiac',
  },
  {
    acronym: 'ACS',
    fullForm: 'Acute Coronary Syndrome',
    definition: 'An umbrella term for conditions caused by reduced blood flow to the heart muscle, including unstable angina, NSTEMI, and STEMI. All require urgent evaluation and treatment.',
    category: 'cardiac',
  },
  {
    acronym: 'STEMI',
    fullForm: 'ST-Elevation Myocardial Infarction',
    definition: 'A type of heart attack showing ST-segment elevation on ECG, indicating complete coronary artery occlusion. Requires emergent reperfusion therapy (PCI or thrombolytics). Time to treatment is critical.',
    category: 'cardiac',
  },
  {
    acronym: 'VFib',
    fullForm: 'Ventricular Fibrillation',
    definition: 'A chaotic, disorganized heart rhythm that produces no effective cardiac output. The most common initial rhythm in sudden cardiac arrest. Treated with defibrillation and CPR.',
    category: 'cardiac',
  },
  {
    acronym: 'VTach',
    fullForm: 'Ventricular Tachycardia',
    definition: 'A rapid heart rhythm originating from the ventricles. Can be stable (with pulse) or unstable/pulseless. Pulseless VTach is treated like VFib with defibrillation.',
    category: 'cardiac',
  },
  {
    acronym: 'PEA',
    fullForm: 'Pulseless Electrical Activity',
    definition: 'A cardiac arrest rhythm where electrical activity is present on the monitor but no pulse is palpable. Not a shockable rhythm. Treatment focuses on identifying reversible causes (H\'s and T\'s).',
    category: 'cardiac',
  },
  {
    acronym: 'ROSC',
    fullForm: 'Return of Spontaneous Circulation',
    definition: 'The restoration of a palpable pulse after cardiac arrest. Indicates successful resuscitation, but the patient still requires close monitoring and care as rearrest is common.',
    category: 'cardiac',
  },
  {
    acronym: 'ECG/EKG',
    fullForm: 'Electrocardiogram',
    definition: 'A test that records the electrical activity of the heart. Used to diagnose arrhythmias, myocardial infarction, and other cardiac conditions. 12-lead ECG is the standard diagnostic tool.',
    category: 'cardiac',
  },
  {
    acronym: 'AICD',
    fullForm: 'Automatic Implantable Cardioverter-Defibrillator',
    definition: 'A device implanted in patients at risk for life-threatening arrhythmias. Detects and automatically treats dangerous heart rhythms with electrical shocks. If discharging frequently, patient needs immediate medical attention.',
    category: 'cardiac',
  },

  // ==========================================
  // TRAUMA ACRONYMS
  // ==========================================
  {
    acronym: 'GSW',
    fullForm: 'Gunshot Wound',
    definition: 'An injury caused by a projectile from a firearm. Assessment must include entrance and exit wounds, trajectory consideration, and thorough evaluation for internal injuries. High risk of internal damage beyond visible wounds.',
    category: 'trauma',
  },
  {
    acronym: 'SW',
    fullForm: 'Stab Wound',
    definition: 'A penetrating injury caused by a sharp object. Depth and trajectory are important for determining potential internal injuries. Do not remove impaled objects.',
    category: 'trauma',
  },
  {
    acronym: 'LOC',
    fullForm: 'Loss of Consciousness',
    definition: 'In trauma context, refers to a period of unconsciousness following head injury. Even brief LOC with head trauma warrants evaluation for traumatic brain injury. Note: LOC also means Level of Consciousness in assessment context.',
    category: 'trauma',
  },
  {
    acronym: 'TBI',
    fullForm: 'Traumatic Brain Injury',
    definition: 'An injury to the brain caused by external force. Ranges from mild concussion to severe injury with mass effect. Signs include altered mental status, unequal pupils, Cushing\'s triad, and CSF leakage.',
    category: 'trauma',
  },
  {
    acronym: 'SCI',
    fullForm: 'Spinal Cord Injury',
    definition: 'Damage to the spinal cord resulting in loss of function below the injury level. May cause neurogenic shock (hypotension, bradycardia, warm/dry skin). Requires spinal motion restriction and careful handling.',
    category: 'trauma',
  },
  {
    acronym: 'FxA',
    fullForm: 'Fracture',
    definition: 'A break in the continuity of a bone. Types include closed (simple), open (compound), comminuted, greenstick, and impacted. Open fractures have increased infection risk and require sterile wound management.',
    category: 'trauma',
  },
  {
    acronym: 'Dx',
    fullForm: 'Diagnosis',
    definition: 'The identification of a disease or condition through evaluation of signs, symptoms, and test results. In EMS, field diagnosis is called "field impression" or "differential diagnosis."',
    category: 'trauma',
  },
  {
    acronym: 'Tx',
    fullForm: 'Treatment',
    definition: 'Medical care provided to a patient. In EMS, includes both BLS and ALS interventions delivered in the pre-hospital setting.',
    category: 'trauma',
  },
  {
    acronym: 'Hx',
    fullForm: 'History',
    definition: 'The patient\'s medical history, including past illnesses, surgeries, medications, and allergies. Obtained using the SAMPLE mnemonic.',
    category: 'trauma',
  },
  {
    acronym: 'Sx',
    fullForm: 'Symptoms',
    definition: 'Subjective complaints reported by the patient (e.g., pain, nausea, dizziness). Distinguished from signs, which are objective findings observed by the provider.',
    category: 'trauma',
  },
  {
    acronym: 'Rx',
    fullForm: 'Prescription/Treatment',
    definition: 'A medical instruction for treatment or medication. Derived from Latin "recipe." Also used as a general abbreviation for treatment.',
    category: 'trauma',
  },

  // ==========================================
  // GENERAL ACRONYMS
  // ==========================================
  {
    acronym: 'NPO',
    fullForm: 'Nil Per Os (Nothing by Mouth)',
    definition: 'A Latin term meaning nothing by mouth. Important before surgery and for patients at risk of aspiration. Also called "NBM" (Nothing By Mouth).',
    category: 'general',
  },
  {
    acronym: 'SpO2',
    fullForm: 'Peripheral Capillary Oxygen Saturation',
    definition: 'A measurement of oxygen saturation in the blood using pulse oximetry. Normal range is 95-100%. Below 94% may indicate hypoxemia requiring oxygen therapy.',
    category: 'general',
  },
  {
    acronym: 'BP',
    fullForm: 'Blood Pressure',
    definition: 'The force of blood against the walls of arteries. Recorded as systolic/diastolic (e.g., 120/80 mmHg). Hypotension (SBP <90) may indicate shock; hypertension may indicate various conditions.',
    category: 'general',
  },
  {
    acronym: 'HR',
    fullForm: 'Heart Rate',
    definition: 'The number of heartbeats per minute. Normal adult range is 60-100 bpm. Tachycardia (>100) can indicate shock, pain, or anxiety. Bradycardia (<60) can indicate cardiac disease or neurogenic shock.',
    category: 'general',
  },
  {
    acronym: 'RR',
    fullForm: 'Respiratory Rate',
    definition: 'The number of breaths per minute. Normal adult range is 12-20. Tachypnea (>20) may indicate respiratory distress or metabolic acidosis. Bradypnea (<12) may indicate respiratory depression.',
    category: 'general',
  },
  {
    acronym: 'Temp',
    fullForm: 'Temperature',
    definition: 'Body temperature. Normal is 36.5-37.5°C (97.7-99.5°F). Fever (>38°C/100.4°F) indicates infection. Hypothermia (<35°C/95°F) requires active rewarming. Core temperature is most accurate.',
    category: 'general',
  },
  {
    acronym: 'DKA',
    fullForm: 'Diabetic Ketoacidosis',
    definition: 'A life-threatening complication of diabetes characterized by hyperglycemia, ketosis, and metabolic acidosis. Presents with Kussmaul respirations, fruity breath, dehydration, and altered mental status.',
    category: 'general',
  },
  {
    acronym: 'CVA',
    fullForm: 'Cerebrovascular Accident (Stroke)',
    definition: 'A disruption of blood flow to the brain causing neurological deficits. Can be ischemic (clot) or hemorrhagic (bleeding). Use FAST assessment and note time of symptom onset for treatment decisions.',
    category: 'general',
  },
  {
    acronym: 'TIA',
    fullForm: 'Transient Ischemic Attack',
    definition: 'A temporary interruption of blood flow to the brain causing stroke-like symptoms that resolve within 24 hours (usually minutes). A warning sign for future stroke. Requires medical evaluation.',
    category: 'general',
  },
  {
    acronym: 'CHF',
    fullForm: 'Congestive Heart Failure',
    definition: 'A condition where the heart cannot pump effectively. Presents with shortness of breath, peripheral edema, JVD, and pulmonary crackles. May be acute or chronic. Position patient sitting up.',
    category: 'general',
  },
  {
    acronym: 'COPD',
    fullForm: 'Chronic Obstructive Pulmonary Disease',
    definition: 'A progressive lung disease (emphysema, chronic bronchitis) causing airflow obstruction. Patients may have barrel chest, use accessory muscles, and be on home oxygen. Administer oxygen carefully—some patients are "CO2 retainers."',
    category: 'general',
  },
  {
    acronym: 'AAA',
    fullForm: 'Abdominal Aortic Aneurysm',
    definition: 'An abnormal dilation of the abdominal aorta. Rupture presents with sudden severe abdominal/back pain, pulsatile abdominal mass, and shock. Surgical emergency with high mortality.',
    category: 'general',
  },
  {
    acronym: 'PE',
    fullForm: 'Pulmonary Embolism',
    definition: 'A blood clot in the pulmonary arteries causing sudden shortness of breath, pleuritic chest pain, tachycardia, and hypoxia. Risk factors include recent surgery, prolonged immobility, and DVT.',
    category: 'general',
  },
  {
    acronym: 'GI',
    fullForm: 'Gastrointestinal',
    definition: 'Relating to the stomach and intestines. GI emergencies include bleeding (upper and lower), obstruction, and perforation. GI bleeding may present with hematemesis, melena, or hematochezia.',
    category: 'general',
  },
  {
    acronym: 'UTI',
    fullForm: 'Urinary Tract Infection',
    definition: 'An infection of the urinary system. Common in elderly patients and can cause altered mental status in this population. May present with dysuria, frequency, and fever.',
    category: 'general',
  },
  {
    acronym: 'CBC',
    fullForm: 'Complete Blood Count',
    definition: 'A blood test measuring red blood cells, white blood cells, hemoglobin, hematocrit, and platelets. Helps diagnose anemia, infection, and bleeding disorders.',
    category: 'general',
  },
  {
    acronym: 'BGL',
    fullForm: 'Blood Glucose Level',
    definition: 'The concentration of glucose in the blood. Normal fasting range is 70-100 mg/dL. Hypoglycemia (<60 mg/dL) requires immediate treatment. Hyperglycemia (>250 mg/dL) may indicate DKA.',
    category: 'general',
  },
  {
    acronym: 'IM',
    fullForm: 'Intramuscular',
    definition: 'A route of medication administration by injection into a muscle. Common sites include the deltoid and vastus lateralis. Epinephrine for anaphylaxis is given IM.',
    category: 'general',
  },
  {
    acronym: 'IV',
    fullForm: 'Intravenous',
    definition: 'A route of medication administration directly into a vein. Provides the fastest systemic delivery. Common IV sites include antecubital, forearm, and hand veins.',
    category: 'general',
  },
  {
    acronym: 'SC/SQ',
    fullForm: 'Subcutaneous',
    definition: 'A route of medication administration by injection into the tissue layer between the skin and muscle. Insulin is commonly given subcutaneously.',
    category: 'general',
  },
  {
    acronym: 'SL',
    fullForm: 'Sublingual',
    definition: 'A route of medication administration under the tongue. Provides rapid absorption through the oral mucosa. Nitroglycerin is administered sublingually.',
    category: 'general',
  },
  {
    acronym: 'NV',
    fullForm: 'Neurovascular',
    definition: 'Relating to the combined function of nerves and blood vessels. NV assessment (pulse, motor, sensory) is critical before and after splinting or immobilization.',
    category: 'general',
  },
  {
    acronym: 'OB',
    fullForm: 'Obstetrics',
    definition: 'The branch of medicine dealing with pregnancy, childbirth, and the postpartum period. EMS providers must be prepared for emergency field delivery and obstetric complications.',
    category: 'general',
  },
  {
    acronym: 'GYN',
    fullForm: 'Gynecology',
    definition: 'The branch of medicine dealing with the female reproductive system. Combined with OB as OB/GYN. EMS encounters may include ectopic pregnancy, sexual assault, and vaginal bleeding.',
    category: 'general',
  },
  {
    acronym: 'NH',
    fullForm: 'Nursing Home / Natural History',
    definition: 'In EMS context, usually refers to a nursing home or long-term care facility. Transports from NH facilities are common and patients often have complex medical histories.',
    category: 'general',
  },
  {
    acronym: 'DOA',
    fullForm: 'Dead on Arrival',
    definition: 'A term indicating a patient was found deceased upon EMS arrival. Requires law enforcement notification and documentation. Resuscitation may be attempted depending on circumstances and protocols.',
    category: 'general',
  },
  {
    acronym: 'AMA',
    fullForm: 'Against Medical Advice',
    definition: 'When a patient refuses treatment or transport against the advice of medical providers. Requires thorough documentation of the refusal, risks explained, and patient\'s capacity to make the decision.',
    category: 'general',
  },
  {
    acronym: 'HIPAA',
    fullForm: 'Health Insurance Portability and Accountability Act',
    definition: 'US federal law protecting patient health information privacy. In the Philippines, the Data Privacy Act of 2012 (RA 10173) serves a similar purpose. EMS providers must protect patient confidentiality.',
    category: 'general',
  },
  {
    acronym: 'BRASH',
    fullForm: 'Bradycardia, Renal failure, AV node blockers, Shock, Hyperkalemia',
    definition: 'A syndrome causing severe bradycardia due to the combination of AV node blocking medications and renal failure leading to hyperkalemia. The bradycardia worsens renal hypoperfusion, creating a vicious cycle.',
    category: 'general',
  },
  {
    acronym: 'XRAY',
    fullForm: 'Radiograph',
    definition: 'A diagnostic imaging test using electromagnetic radiation. While not performed in the field, EMS providers should be familiar with common X-ray findings communicated during hospital handoffs.',
    category: 'general',
  },
];
