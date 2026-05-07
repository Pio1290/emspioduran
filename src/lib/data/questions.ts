// TESDA EMS NC II Assessment Reviewer - Questions Database
// Comprehensive question bank covering all EMS NC II competency areas

export interface Question {
  id: string;
  type: 'mcq' | 'true-false' | 'scenario';
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[]; // 4 options for MCQ, 2 for true-false
  correctAnswer: number; // index of correct option
  explanation: string;
  tags: string[];
}

export const questions: Question[] = [
  // ==========================================
  // PATIENT ASSESSMENT (ABCs, SAMPLE, OPQRST, Vital Signs)
  // ==========================================
  {
    id: 'pa-001',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'easy',
    question: 'What does the acronym "ABC" stand for in primary assessment?',
    options: [
      'Airway, Breathing, Circulation',
      'Assessment, Breathing, Care',
      'Airway, Body, Circulation',
      'Assessment, Body, Care',
    ],
    correctAnswer: 0,
    explanation:
      'ABC stands for Airway, Breathing, and Circulation. This is the foundational sequence of primary assessment in emergency care. The airway must be patent before breathing can be effective, and breathing must be present before circulation can deliver oxygen. In 2010, the AHA changed the sequence to CAB (Compressions, Airway, Breathing) for CPR in cardiac arrest, but ABC remains the standard for general patient assessment.',
    tags: ['abc', 'primary-assessment', 'basic-life-support'],
  },
  {
    id: 'pa-002',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'easy',
    question: 'What does the SAMPLE history mnemonic stand for?',
    options: [
      'Signs/Symptoms, Allergies, Medications, Past medical history, Last oral intake, Events leading up to illness/injury',
      'Symptoms, Assessment, Medical history, Pain, Lifestyle, Events',
      'Signs, Allergies, Medical history, Previous illness, Last meal, Evaluation',
      'Subjective, Assessment, Medications, Past history, Last intake, Examination',
    ],
    correctAnswer: 0,
    explanation:
      'SAMPLE is a key mnemonic for obtaining a focused medical history: S = Signs/Symptoms, A = Allergies, M = Medications, P = Past medical history, L = Last oral intake, E = Events leading up to the illness or injury. This systematic approach ensures no critical information is missed during patient assessment.',
    tags: ['sample', 'history-taking', 'patient-assessment'],
  },
  {
    id: 'pa-003',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'easy',
    question: 'What does OPQRST stand for in pain assessment?',
    options: [
      'Onset, Provocation, Quality, Radiation, Severity, Time',
      'Origin, Pain, Quality, Region, Scale, Type',
      'Onset, Position, Quality, Radiation, Severity, Treatment',
      'Origin, Provocation, Quantity, Region, Scale, Time',
    ],
    correctAnswer: 0,
    explanation:
      'OPQRST is a mnemonic used for assessing pain: O = Onset (when did it start?), P = Provocation (what makes it better/worse?), Q = Quality (what does it feel like?), R = Radiation (does it spread?), S = Severity (how bad on a scale of 1-10?), T = Time (how long has it been present?). This is especially important in chest pain and abdominal pain assessments.',
    tags: ['opqrst', 'pain-assessment', 'patient-assessment'],
  },
  {
    id: 'pa-004',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'easy',
    question: 'What does AVPU stand for in assessing a patient\'s level of consciousness?',
    options: [
      'Alert, Verbal, Pain, Unresponsive',
      'Awake, Voice, Pain, Unconscious',
      'Alert, Vocal, Pressure, Unresponsive',
      'Awake, Verbal, Pain, Unconscious',
    ],
    correctAnswer: 0,
    explanation:
      'AVPU is a simplified level of consciousness assessment: A = Alert (patient is awake and responsive), V = Verbal (responds to voice but not spontaneously alert), P = Pain (responds only to painful stimuli), U = Unresponsive (no response to any stimulus). This is a quick field assessment tool; a more detailed evaluation uses the Glasgow Coma Scale (GCS).',
    tags: ['avpu', 'consciousness', 'neurological-assessment'],
  },
  {
    id: 'pa-005',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'What is the normal respiratory rate for an adult patient?',
    options: [
      '8-12 breaths per minute',
      '12-20 breaths per minute',
      '20-30 breaths per minute',
      '30-40 breaths per minute',
    ],
    correctAnswer: 1,
    explanation:
      'The normal respiratory rate for an adult is 12-20 breaths per minute. Rates below 12 (bradypnea) or above 20 (tachypnea) may indicate respiratory distress or other medical conditions. For comparison: infants = 30-60, children = 20-30, elderly may be slightly lower. Respiratory rate is one of the most important vital signs and should be measured for a full 60 seconds for accuracy.',
    tags: ['vital-signs', 'respiratory-rate', 'normal-values'],
  },
  {
    id: 'pa-006',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'A normal systolic blood pressure for an adult is:',
    options: [
      '80-100 mmHg',
      '90-120 mmHg',
      '100-140 mmHg',
      '120-160 mmHg',
    ],
    correctAnswer: 2,
    explanation:
      'Normal adult systolic blood pressure is typically 100-140 mmHg, with diastolic being 60-90 mmHg. The widely referenced "120/80" is considered optimal. A systolic BP below 90 mmHg may indicate shock. Blood pressure is a late indicator of shock and should always be assessed alongside other vital signs and clinical presentations.',
    tags: ['vital-signs', 'blood-pressure', 'normal-values'],
  },
  {
    id: 'pa-007',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'What does DCAP-BTLS stand for?',
    options: [
      'Deformities, Contusions, Abrasions, Punctures/Penetrations, Burns, Tenderness, Lacerations, Swelling',
      'Damage, Cuts, Abrasions, Punctures, Bleeding, Tenderness, Lacerations, Swelling',
      'Deformities, Contusions, Abrasions, Punctures, Burns, Tenderness, Lesions, Swelling',
      'Deformities, Cuts, Abrasions, Penetrations, Burns, Tenderness, Lacerations, Swelling',
    ],
    correctAnswer: 0,
    explanation:
      'DCAP-BTLS is a mnemonic used during the physical examination (secondary assessment) to remember what to look for: D = Deformities, C = Contusions, A = Abrasions, P = Punctures/Penetrations, B = Burns, T = Tenderness, L = Lacerations, S = Swelling. This systematic approach ensures no sign of injury is missed during the head-to-toe assessment.',
    tags: ['dcap-btls', 'physical-exam', 'secondary-assessment'],
  },
  {
    id: 'pa-008',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'hard',
    question: 'When assessing PMS (Pulse, Motor, Sensory) in an extremity, what is the primary purpose?',
    options: [
      'To determine the patient\'s pain level',
      'To evaluate neurovascular integrity distal to an injury',
      'To measure the patient\'s blood pressure',
      'To assess the patient\'s range of motion',
    ],
    correctAnswer: 1,
    explanation:
      'PMS assessment (Pulse, Motor, Sensory) evaluates neurovascular integrity distal to an injury. Checking pulse ensures blood flow is maintained, motor function checks nerve integrity for movement, and sensory function checks for sensation/feeling. This is critical before and after splinting or spinal immobilization to ensure circulation and nerve function have not been compromised.',
    tags: ['pms', 'neurovascular', 'extremity-assessment'],
  },
  {
    id: 'pa-009',
    type: 'true-false',
    category: 'Patient Assessment',
    difficulty: 'easy',
    question: 'The Glasgow Coma Scale (GCS) assesses three components: eye opening, verbal response, and motor response.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'The Glasgow Coma Scale (GCS) evaluates three areas: Eye Opening (1-4 points), Verbal Response (1-5 points), and Motor Response (1-6 points). The total score ranges from 3 (worst) to 15 (best). A GCS of 8 or below generally indicates the need for airway protection. GCS is the most widely used consciousness assessment tool in pre-hospital care.',
    tags: ['gcs', 'consciousness', 'neurological-assessment'],
  },
  {
    id: 'pa-010',
    type: 'true-false',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'A normal pulse oximetry reading (SpO2) for a healthy adult is 85-90%.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'A normal pulse oximetry reading for a healthy adult is 95-100%. Readings below 94% may indicate hypoxemia and require intervention. A reading of 85-90% represents significant hypoxemia and is a critical finding requiring immediate oxygen therapy and airway management. Pulse oximetry is an essential tool for monitoring oxygenation in the field.',
    tags: ['pulse-oximetry', 'vital-signs', 'oxygenation'],
  },

  // ==========================================
  // AIRWAY MANAGEMENT
  // ==========================================
  {
    id: 'aw-001',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'easy',
    question: 'What is the primary purpose of an Oropharyngeal Airway (OPA)?',
    options: [
      'To deliver oxygen to the patient',
      'To prevent the tongue from blocking the airway',
      'To suction secretions from the airway',
      'To ventilate the patient with positive pressure',
    ],
    correctAnswer: 1,
    explanation:
      'The Oropharyngeal Airway (OPA) is designed to prevent the tongue from falling back against the posterior pharynx and obstructing the airway in an unresponsive patient. It is only used in patients without a gag reflex. The OPA is inserted with the tip pointing toward the roof of the mouth and then rotated 180 degrees into the proper position (or inserted sideways and rotated 90 degrees).',
    tags: ['opa', 'airway', 'basic-airway-management'],
  },
  {
    id: 'aw-002',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'easy',
    question: 'Which airway adjunct can be used in a patient who still has a gag reflex?',
    options: [
      'Oropharyngeal Airway (OPA)',
      'Nasopharyngeal Airway (NPA)',
      'Endotracheal Tube (ETT)',
      'Laryngeal Mask Airway (LMA)',
    ],
    correctAnswer: 1,
    explanation:
      'The Nasopharyngeal Airway (NPA) can be used in patients who still have a gag reflex because it does not stimulate the oropharyngeal reflex. The OPA is contraindicated in patients with an intact gag reflex as it may cause vomiting. NPAs are contraindicated in suspected basilar skull fractures. The NPA is lubricated and inserted into the nostril following the floor of the nasal cavity.',
    tags: ['npa', 'airway', 'basic-airway-management'],
  },
  {
    id: 'aw-003',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'medium',
    question: 'When using a Bag-Valve-Mask (BVM), what is the recommended volume of air to deliver to an adult patient per squeeze?',
    options: [
      '200-300 mL',
      '400-500 mL',
      '500-600 mL',
      '800-1000 mL',
    ],
    correctAnswer: 2,
    explanation:
      'When ventilating an adult with a BVM, deliver approximately 500-600 mL (about 6-7 mL/kg) per squeeze over 1 second, just enough to produce visible chest rise. Over-ventilation can cause gastric distension, increased intrathoracic pressure, and reduced cardiac output. The recommended rate is 10-12 breaths per minute for adults (one breath every 5-6 seconds).',
    tags: ['bvm', 'ventilation', 'airway-management'],
  },
  {
    id: 'aw-004',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'medium',
    question: 'What is the correct technique for suctioning the oropharynx?',
    options: [
      'Insert the suction catheter while applying suction, then withdraw without suction',
      'Insert the suction catheter without applying suction, then apply suction while withdrawing',
      'Apply suction continuously while inserting and withdrawing the catheter',
      'Insert the catheter, wait 10 seconds, then apply suction while withdrawing',
    ],
    correctAnswer: 1,
    explanation:
      'The correct suction technique is to insert the catheter without applying suction, then apply suction while withdrawing in a sweeping motion. This prevents damaging the mucosa during insertion. Suction should not be applied for more than 15 seconds in adults (10 seconds in children, 5 seconds in infants) to prevent hypoxia. Always pre-oxygenate the patient before suctioning when possible.',
    tags: ['suctioning', 'airway-management', 'procedure'],
  },
  {
    id: 'aw-005',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'hard',
    question: 'When selecting the proper size OPA for an adult patient, the correct measurement is from the:',
    options: [
      'Corner of the mouth to the angle of the jaw',
      'Center of the mouth to the earlobe',
      'Corner of the mouth to the earlobe or angle of the mandible',
      'Tip of the nose to the chin',
    ],
    correctAnswer: 2,
    explanation:
      'The proper OPA size is measured from the corner of the patient\'s mouth to the earlobe or the angle of the mandible. An OPA that is too small will not adequately keep the tongue off the posterior pharynx, while one that is too large may push the epiglottis down and cause obstruction. Always have multiple sizes available and select the best fit for each patient.',
    tags: ['opa', 'sizing', 'airway-management'],
  },
  {
    id: 'aw-006',
    type: 'true-false',
    category: 'Airway Management',
    difficulty: 'easy',
    question: 'The head-tilt/chin-lift maneuver is the preferred method for opening the airway of a patient with a suspected spinal injury.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'The head-tilt/chin-lift maneuver is NOT recommended for patients with suspected spinal injuries because it extends the neck and may worsen spinal cord damage. The jaw-thrust maneuver (without head extension) is the preferred technique for opening the airway in patients with suspected cervical spine injury. If the jaw-thrust does not adequately open the airway, the head-tilt/chin-lift may be necessary as airway always takes priority.',
    tags: ['spinal-injury', 'airway-maneuver', 'c-spine'],
  },
  {
    id: 'aw-007',
    type: 'true-false',
    category: 'Airway Management',
    difficulty: 'medium',
    question: 'An NPA is contraindicated in patients with suspected basilar skull fractures.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'An NPA is contraindicated in patients with suspected basilar skull fractures because the fractured skull base may allow the NPA to pass through the cribriform plate into the cranial vault, causing brain injury. Signs of basilar skull fracture include Battle\'s sign (bruising behind the ear), raccoon eyes (periorbital ecchymosis), CSF rhinorrhea/otorrhea, and hemotympanum.',
    tags: ['npa', 'contraindication', 'skull-fracture'],
  },

  // ==========================================
  // CARDIAC EMERGENCIES
  // ==========================================
  {
    id: 'ce-001',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'easy',
    question: 'What is the correct compression-to-ventilation ratio for adult CPR when two rescuers are present?',
    options: [
      '15:1',
      '15:2',
      '30:1',
      '30:2',
    ],
    correctAnswer: 3,
    explanation:
      'The correct compression-to-ventilation ratio for adult CPR is 30:2 for both single and dual rescuers. For pediatric CPR with two rescuers, the ratio is 15:2. Compressions should be at a rate of 100-120 per minute, with a depth of at least 2 inches (5 cm) for adults. Allow full chest recoil between compressions and minimize interruptions.',
    tags: ['cpr', 'compression-ratio', 'basic-life-support'],
  },
  {
    id: 'ce-002',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'easy',
    question: 'When using an AED, what is the correct sequence of actions?',
    options: [
      'Turn on AED, attach pads, clear patient, analyze, shock if advised',
      'Attach pads, turn on AED, shock, analyze, clear patient',
      'Analyze, attach pads, turn on AED, clear patient, shock',
      'Turn on AED, analyze, attach pads, clear patient, shock',
    ],
    correctAnswer: 0,
    explanation:
      'The correct AED sequence is: 1) Turn on the AED, 2) Attach electrode pads to the patient\'s bare chest, 3) Clear the patient ("Everyone clear!"), 4) Allow the AED to analyze the rhythm, 5) If a shock is advised, clear the patient again and press the shock button. After the shock, immediately resume CPR for 2 minutes before re-analyzing. Never touch the patient during analysis or shock delivery.',
    tags: ['aed', 'defibrillation', 'cardiac-arrest'],
  },
  {
    id: 'ce-003',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'For a patient with chest pain suggestive of acute myocardial infarction, which of the following is the FIRST medication an EMT should assist with?',
    options: [
      'Nitroglycerin',
      'Aspirin',
      'Morphine',
      'Oxygen',
    ],
    correctAnswer: 3,
    explanation:
      'Oxygen should be administered first to a patient with chest pain suggestive of MI, especially if SpO2 is below 94%. After oxygen, aspirin (162-325 mg chewable) should be given as it inhibits platelet aggregation and reduces mortality in acute MI. Nitroglycerin may be assisted if prescribed and systolic BP is above 100 mmHg. The typical order in EMS is: O2 → Aspirin → Nitroglycerin → Morphine (if available and authorized), sometimes remembered as MONA (Morphine, Oxygen, Nitroglycerin, Aspirin) though the priority order has been updated.',
    tags: ['chest-pain', 'ami', 'medication', 'cardiac'],
  },
  {
    id: 'ce-004',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'What is the recommended depth of chest compressions for an adult patient in CPR?',
    options: [
      'At least 1 inch (2.5 cm)',
      'At least 2 inches (5 cm) but not exceeding 2.4 inches (6 cm)',
      'At least 3 inches (7.5 cm)',
      '1.5 to 2 inches (4-5 cm)',
    ],
    correctAnswer: 1,
    explanation:
      'The 2020 AHA guidelines recommend chest compression depth of at least 2 inches (5 cm) for adults, but not exceeding 2.4 inches (6 cm). Compressions that are too shallow are ineffective, while compressions that are too deep can cause internal injuries. The rate should be 100-120 compressions per minute. Full chest recoil between compressions is essential to allow the heart to refill with blood.',
    tags: ['cpr', 'compression-depth', 'basic-life-support'],
  },
  {
    id: 'ce-005',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'hard',
    question: 'A patient in ventricular fibrillation has been shocked once by the AED. What is the immediate next step?',
    options: [
      'Check for a pulse',
      'Resume CPR immediately for 2 minutes',
      'Deliver a second shock immediately',
      'Administer medication',
    ],
    correctAnswer: 1,
    explanation:
      'After an AED delivers a shock (or if no shock is advised), resume CPR immediately for 2 minutes (5 cycles of 30:2) before re-analyzing the rhythm. Checking for a pulse immediately after a shock is no longer recommended as it delays CPR, and the heart needs time to establish an organized rhythm. The AED will re-analyze after 2 minutes of CPR. This "analyze-shock-CPR" cycle continues until ROSC or termination of resuscitation.',
    tags: ['cpr', 'aed', 'vfib', 'cardiac-arrest'],
  },
  {
    id: 'ce-006',
    type: 'true-false',
    category: 'Cardiac Emergencies',
    difficulty: 'easy',
    question: 'CPR should not be interrupted for more than 10 seconds at any time except for specific interventions like defibrillation.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'CPR interruptions should be minimized to no more than 10 seconds. Chest compression fraction (the proportion of time spent compressing during cardiac arrest) should be at least 60%, ideally over 80%. Interruptions in compressions reduce coronary perfusion pressure and decrease survival rates. Even for interventions like intubation, CPR should continue with minimal interruption.',
    tags: ['cpr', 'interruption', 'compression-fraction'],
  },
  {
    id: 'ce-007',
    type: 'true-false',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'Nitroglycerin should be administered to a patient with chest pain whose systolic blood pressure is below 90 mmHg.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Nitroglycerin is contraindicated when the systolic blood pressure is below 90-100 mmHg because it is a vasodilator that can further lower blood pressure and worsen the patient\'s condition. Other contraindications include recent use of erectile dysfunction medications (sildenafil/Viagra within 24-48 hours), right ventricular infarction, and suspected increased intracranial pressure. Always check BP before each dose.',
    tags: ['nitroglycerin', 'contraindication', 'chest-pain'],
  },

  // ==========================================
  // TRAUMA
  // ==========================================
  {
    id: 'tr-001',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'easy',
    question: 'What is the first step in controlling external bleeding?',
    options: [
      'Apply a tourniquet',
      'Apply direct pressure',
      'Apply a pressure dressing',
      'Elevate the injured extremity',
    ],
    correctAnswer: 1,
    explanation:
      'Direct pressure is the first and most effective method for controlling external bleeding. Apply firm, direct pressure over the wound using a sterile dressing. If bleeding continues, apply more dressing (do not remove the first) and more pressure. A tourniquet is a last resort when direct pressure fails to control life-threatening hemorrhage from an extremity. Elevation may help but should not replace direct pressure.',
    tags: ['bleeding-control', 'hemorrhage', 'trauma-management'],
  },
  {
    id: 'tr-002',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'When applying a tourniquet, which of the following is correct?',
    options: [
      'Apply it over a joint for maximum effectiveness',
      'Remove it every 15 minutes to check for bleeding',
      'Apply it 2-3 inches above the wound, never over a joint',
      'Apply it loosely and tighten gradually over 10 minutes',
    ],
    correctAnswer: 2,
    explanation:
      'A tourniquet should be applied 2-3 inches (5-7 cm) above the wound, never over a joint. It should be tightened until bleeding stops. Once applied, note the time of application and do not remove it. A tourniquet should only be removed by hospital personnel. Applying over a joint is ineffective, and periodic removal can cause reperfusion injury and worsen bleeding. Always document the time of application.',
    tags: ['tourniquet', 'hemorrhage-control', 'trauma'],
  },
  {
    id: 'tr-003',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'What is the correct method for spinal immobilization of a seated patient?',
    options: [
      'Immediately lay the patient flat and apply a cervical collar',
      'Use a Kendrick Extrication Device (KED) before moving the patient',
      'Apply a cervical collar and use a long spine board directly',
      'Have the patient stand up and then immobilize on a stretcher',
    ],
    correctAnswer: 1,
    explanation:
      'For a seated patient with suspected spinal injury, the Kendrick Extrication Device (KED) is the appropriate device. It wraps around the torso and head, providing immobilization while the patient is in a seated position, and allows for safe extrication onto a long spine board. The KED is applied with manual in-line stabilization maintained throughout, followed by a cervical collar, then securing the KED straps from bottom to top.',
    tags: ['spinal-immobilization', 'ked', 'trauma'],
  },
  {
    id: 'tr-004',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'hard',
    question: 'A patient with a suspected pelvic fracture should be treated with which of the following?',
    options: [
      'Log roll the patient onto a long spine board',
      'Apply a pelvic binder and immobilize',
      'Flex the patient\'s knees to 90 degrees',
      'Apply traction splint to both legs',
    ],
    correctAnswer: 1,
    explanation:
      'A pelvic binder should be applied to stabilize a suspected pelvic fracture, as it reduces pelvic volume and can help tamponade bleeding. Pelvic fractures can cause life-threatening hemorrhage (up to 2-3 liters of blood loss). A SAM Pelvic Sling or similar device is applied around the greater trochanters. The patient should be immobilized on a scoop stretcher or padded backboard. Log rolling should be minimized to avoid worsening the fracture and bleeding.',
    tags: ['pelvic-fracture', 'pelvic-binder', 'trauma'],
  },
  {
    id: 'tr-005',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'Which type of wound creates both an entrance and exit wound?',
    options: [
      'Abrasion',
      'Laceration',
      'Penetrating wound',
      'Perforating wound',
    ],
    correctAnswer: 3,
    explanation:
      'A perforating wound (also called a through-and-through wound) has both an entrance and exit wound, meaning the projectile or object passed completely through the body. A penetrating wound has only an entrance wound, with the object remaining in the body. This distinction is important in assessment because perforating wounds may cause damage along the entire trajectory path, and the exit wound may be larger than the entrance wound.',
    tags: ['wound-types', 'ballistics', 'trauma-assessment'],
  },
  {
    id: 'tr-006',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'easy',
    question: 'When splinting a suspected fracture, which of the following is a general rule?',
    options: [
      'Splint only the joint above the fracture site',
      'Splint the joint above and below the fracture site',
      'Splint only the joint below the fracture site',
      'Apply the splint tightly to prevent any movement',
    ],
    correctAnswer: 1,
    explanation:
      'The general rule of splinting is to immobilize the joint above and below the fracture site. This prevents movement at the fracture site during transport. Other splinting principles include: assess PMS before and after splinting, remove jewelry distal to the injury, pad the splint, handle the injured part gently, and splint in the position found if it cannot be aligned with gentle traction.',
    tags: ['splinting', 'fracture', 'orthopedic'],
  },
  {
    id: 'tr-007',
    type: 'true-false',
    category: 'Trauma',
    difficulty: 'easy',
    question: 'An open (compound) fracture is one where the bone end has broken through the skin.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'An open (compound) fracture is a fracture where the broken bone has pierced through the skin, creating an open wound. This significantly increases the risk of infection and requires careful wound management. The exposed bone should not be pushed back under the skin. Cover the wound with a sterile dressing, stabilize the fracture with a splint, and transport urgently. Open fractures are considered contaminated and require antibiotics in the hospital.',
    tags: ['fracture', 'open-fracture', 'trauma'],
  },
  {
    id: 'tr-008',
    type: 'true-false',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'A traction splint should be applied to a mid-shaft femur fracture to reduce pain and muscle spasm.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'Traction splints are specifically designed for femur fractures. The thigh muscles (quadriceps and hamstrings) go into spasm when the femur is fractured, causing the bone ends to override and causing severe pain. A traction splint applies continuous mechanical traction that overcomes the muscle spasm, realigns the fracture, reduces pain, and minimizes blood loss. Common types include SAGER and Hare traction splints.',
    tags: ['traction-splint', 'femur-fracture', 'splinting'],
  },

  // ==========================================
  // MEDICAL EMERGENCIES
  // ==========================================
  {
    id: 'me-001',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'easy',
    question: 'A diabetic patient who has taken too much insulin may experience:',
    options: [
      'Hyperglycemia',
      'Hypoglycemia',
      'Diabetic ketoacidosis',
      'Hyperosmolar hyperglycemic state',
    ],
    correctAnswer: 1,
    explanation:
      'Excess insulin causes hypoglycemia (low blood sugar), which is a medical emergency. Signs include altered mental status, diaphoresis, tachycardia, tremors, seizures, and eventually coma. Blood glucose below 60 mg/dL is considered hypoglycemic. Treatment includes oral glucose if the patient is conscious and can swallow, or IV dextrose/glucagon if available. Hyperglycemia results from too little insulin.',
    tags: ['diabetes', 'hypoglycemia', 'insulin'],
  },
  {
    id: 'me-002',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'The FAST mnemonic is used to assess signs of stroke. What does it stand for?',
    options: [
      'Face, Arms, Speech, Time',
      'Face, Assessment, Sensation, Treatment',
      'Faint, Arms, Speech, Tremor',
      'Facial droop, Arm weakness, Speech difficulty, Time to call emergency',
    ],
    correctAnswer: 3,
    explanation:
      'FAST stands for Facial droop, Arm weakness, Speech difficulty, and Time to call emergency services. It is a rapid stroke assessment tool. Ask the patient to smile (look for facial droop), raise both arms (look for arm drift), and repeat a simple phrase (listen for slurred speech). Time is critical because thrombolytic therapy must be administered within 3-4.5 hours of symptom onset. In the Philippines, stroke is a leading cause of death.',
    tags: ['stroke', 'fast', 'neurological'],
  },
  {
    id: 'me-003',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'What is the correct position for a patient experiencing an active seizure?',
    options: [
      'Place a bite block in the mouth to prevent tongue biting',
      'Restrain the patient to prevent injury',
      'Position the patient on their side (recovery position) if possible',
      'Lay the patient supine and elevate the legs',
    ],
    correctAnswer: 2,
    explanation:
      'During an active seizure, position the patient on their side (recovery position) if possible to maintain the airway and allow secretions to drain. NEVER place anything in the mouth (the old "bite block" practice is dangerous and can cause injury or airway obstruction). NEVER restrain the patient. Protect the patient from injury by moving dangerous objects away, cushion the head, and note the time the seizure starts and ends.',
    tags: ['seizure', 'neurological', 'emergency-care'],
  },
  {
    id: 'me-004',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A patient presents with urticaria (hives), wheezing, and hypotension after a bee sting. What condition is this?',
    options: [
      'Mild allergic reaction',
      'Anaphylaxis',
      'Asthma attack',
      'Anxiety reaction',
    ],
    correctAnswer: 1,
    explanation:
      'This presentation is classic anaphylaxis, a severe, life-threatening allergic reaction involving multiple organ systems. Skin (urticaria/hives), respiratory (wheezing/bronchospasm), and cardiovascular (hypotension) involvement together indicate anaphylaxis. The treatment of choice is epinephrine (adrenaline) 0.3-0.5 mg IM (1:1000) in the anterolateral thigh. Additional treatments include supplemental oxygen, IV fluids, antihistamines, and corticosteroids.',
    tags: ['anaphylaxis', 'allergic-reaction', 'epinephrine'],
  },
  {
    id: 'me-005',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'hard',
    question: 'Which of the following is a key difference between hypoglycemia and hyperglycemia in the field?',
    options: [
      'Both present with the same symptoms and cannot be differentiated without blood glucose testing',
      'Hypoglycemia has a rapid onset, while hyperglycemia has a gradual onset',
      'Hyperglycemia causes seizures, while hypoglycemia does not',
      'Hypoglycemic patients always have Kussmaul breathing',
    ],
    correctAnswer: 1,
    explanation:
      'A key distinguishing feature is onset: hypoglycemia typically has a rapid onset (minutes to hours) while hyperglycemia has a gradual onset (hours to days). Hypoglycemia often presents with altered mental status, diaphoresis, and tremors. Hyperglycemia may present with Kussmaul respirations (deep, rapid breathing), fruity breath odor (DKA), polyuria, and dehydration. However, a blood glucose check is the definitive way to differentiate them in the field.',
    tags: ['diabetes', 'hypoglycemia', 'hyperglycemia', 'differential-diagnosis'],
  },
  {
    id: 'me-006',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A patient with suspected acute coronary syndrome should receive aspirin in what dose?',
    options: [
      '81 mg swallowed whole',
      '162-325 mg chewed',
      '500 mg dissolved in water',
      '100 mg sublingually',
    ],
    correctAnswer: 1,
    explanation:
      'The recommended aspirin dose for suspected ACS is 162-325 mg, and it should be chewed (not swallowed whole) for faster absorption. Aspirin inhibits platelet aggregation and reduces mortality in acute MI. It should be given as soon as possible, provided there are no contraindications (allergy, active bleeding, recent gastrointestinal hemorrhage). Enteric-coated aspirin should still be chewed for rapid effect.',
    tags: ['aspirin', 'acs', 'medication', 'cardiac'],
  },
  {
    id: 'me-007',
    type: 'true-false',
    category: 'Medical Emergencies',
    difficulty: 'easy',
    question: 'A patient having a severe asthma attack may present with silent chest (absent breath sounds).',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'A "silent chest" in asthma is an ominous sign indicating severe bronchospasm where airflow is so limited that wheezing cannot be heard. This is a sign of impending respiratory failure. Other signs of severe asthma include: accessory muscle use, tripod position, inability to speak in full sentences, decreased SpO2, and altered mental status. These patients require immediate aggressive treatment with oxygen, bronchodilators, and possible intubation.',
    tags: ['asthma', 'respiratory-emergency', 'severe-asthma'],
  },
  {
    id: 'me-008',
    type: 'true-false',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'Cushing\'s triad (hypertension, bradycardia, and irregular respirations) is a sign of increasing intracranial pressure.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'Cushing\'s triad consists of hypertension (widening pulse pressure), bradycardia, and irregular respirations (Cheyne-Stokes or ataxic breathing). It is a late and ominous sign of significantly increased intracranial pressure (ICP), often indicating impending brain herniation. This triad represents the brain\'s last attempt to maintain cerebral perfusion in the face of rising ICP. Immediate intervention is required.',
    tags: ['icp', 'cushings-triad', 'neurological-emergency'],
  },

  // ==========================================
  // OBSTETRIC EMERGENCIES
  // ==========================================
  {
    id: 'ob-001',
    type: 'mcq',
    category: 'Obstetric Emergencies',
    difficulty: 'medium',
    question: 'During a normal delivery, what is the first action after the baby\'s head is delivered?',
    options: [
      'Immediately deliver the shoulders',
      'Check for and suction the mouth and nose',
      'Clamp and cut the umbilical cord',
      'Apply traction to deliver the baby',
    ],
    correctAnswer: 1,
    explanation:
      'After the baby\'s head is delivered, the first action is to check for the umbilical cord around the neck (nuchal cord) and suction the mouth and nose to clear secretions before the first breath. If a nuchal cord is present, attempt to slip it over the head; if too tight, it may need to be clamped and cut. After suctioning, gentle downward traction delivers the anterior shoulder, then upward traction delivers the posterior shoulder.',
    tags: ['childbirth', 'delivery', 'neonatal-care'],
  },
  {
    id: 'ob-002',
    type: 'mcq',
    category: 'Obstetric Emergencies',
    difficulty: 'hard',
    question: 'A pregnant patient with severe headache, visual disturbances, and elevated blood pressure is most likely experiencing:',
    options: [
      'Normal pregnancy symptoms',
      'Preeclampsia',
      'Eclampsia',
      'Gestational diabetes',
    ],
    correctAnswer: 1,
    explanation:
      'These symptoms (severe headache, visual disturbances, and elevated blood pressure) are classic signs of preeclampsia, which is defined as hypertension (>140/90) with proteinuria after 20 weeks of gestation. Eclampsia is the progression of preeclampsia with the addition of seizures. Preeclampsia is a medical emergency requiring hospital management. In the Philippines, it is one of the leading causes of maternal mortality.',
    tags: ['preeclampsia', 'eclampsia', 'obstetric', 'pregnancy'],
  },
  {
    id: 'ob-003',
    type: 'mcq',
    category: 'Obstetric Emergencies',
    difficulty: 'medium',
    question: 'What is the most common presentation for normal delivery?',
    options: [
      'Breech presentation',
      'Vertex (cephalic) presentation',
      'Transverse lie',
      'Shoulder presentation',
    ],
    correctAnswer: 1,
    explanation:
      'The vertex (cephalic) presentation, where the baby\'s head is the presenting part, is the most common and normal presentation, occurring in about 95% of deliveries. Breech presentation (buttocks or feet first) occurs in 3-4% and often requires cesarean delivery. Transverse lie and shoulder presentation are abnormal and require C-section. EMS providers should be prepared for complications if delivery is not vertex presentation.',
    tags: ['childbirth', 'presentation', 'obstetric'],
  },
  {
    id: 'ob-004',
    type: 'true-false',
    category: 'Obstetric Emergencies',
    difficulty: 'easy',
    question: 'In the field, the umbilical cord should be clamped and cut immediately after delivery of the baby.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'The umbilical cord should NOT be cut immediately. Current guidelines recommend delayed cord clamping (waiting at least 1-3 minutes after delivery) to allow additional blood flow from the placenta to the baby, which improves iron stores and reduces the risk of anemia. In the field, if resuscitation is not needed, delay clamping. If the baby needs resuscitation, the cord may need to be clamped and cut sooner. Use two clamps placed 4-5 inches from the baby\'s abdomen.',
    tags: ['umbilical-cord', 'neonatal-care', 'childbirth'],
  },

  // ==========================================
  // ENVIRONMENTAL EMERGENCIES
  // ==========================================
  {
    id: 'ee-001',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A patient with heat stroke will present with:',
    options: [
      'Profuse sweating and normal mental status',
      'Hot, dry skin and altered mental status',
      'Cool, clammy skin and normal mental status',
      'Profuse sweating and bradycardia',
    ],
    correctAnswer: 1,
    explanation:
      'Heat stroke is characterized by hot, dry skin (the body\'s thermoregulatory mechanism has failed) and altered mental status (confusion, seizures, coma). Core body temperature is typically above 40°C (104°F). This is different from heat exhaustion, which presents with profuse sweating, weakness, and normal mental status. Heat stroke is a life-threatening emergency requiring immediate aggressive cooling (cold water immersion is gold standard) and rapid transport.',
    tags: ['heat-stroke', 'heat-emergency', 'environmental'],
  },
  {
    id: 'ee-002',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'When managing a patient with moderate hypothermia, which of the following is correct?',
    options: [
      'Apply external heat sources directly to the skin',
      'Remove wet clothing and apply warm, dry blankets',
      'Immerse the patient in hot water',
      'Rub the extremities to generate heat',
    ],
    correctAnswer: 1,
    explanation:
      'For moderate hypothermia, remove wet clothing and apply warm, dry blankets or insulation. Passive external rewarming is safest. Do NOT apply direct heat to the skin (can cause burns), do NOT rub extremities (can cause cold blood to return to the core, causing "afterdrop" and cardiac arrhythmias), and do NOT use hot water immersion. Handle hypothermic patients gently as cold hearts are irritable and prone to arrhythmias.',
    tags: ['hypothermia', 'cold-emergency', 'environmental'],
  },
  {
    id: 'ee-003',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'easy',
    question: 'A drowning patient should be assessed and managed first for:',
    options: [
      'Hypothermia',
      'Airway and breathing',
      'Spinal injuries',
      'Water in the lungs',
    ],
    correctAnswer: 1,
    explanation:
      'Airway and breathing take priority in drowning patients following the ABC approach. The primary problem in drowning is hypoxia. Begin rescue breathing/CPR as soon as possible, even while the patient is still in the water if feasible. Spinal precautions should be maintained if a diving accident or mechanism suggests spinal injury, but airway management takes precedence. Do NOT attempt to drain water from the lungs—this is ineffective and delays CPR.',
    tags: ['drowning', 'water-emergency', 'rescue'],
  },
  {
    id: 'ee-004',
    type: 'true-false',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A patient with a lightning strike injury who appears dead should still receive resuscitation efforts.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'Lightning strike victims who appear dead (in cardiac arrest) should receive aggressive resuscitation. Lightning can cause temporary cardiac standstill that may resolve spontaneously, but respiratory arrest may persist, leading to secondary hypoxic cardiac arrest. The "reverse triage" rule applies in lightning strikes: treat the apparently dead first, as they have the best chance of survival with prompt CPR. Fixed and dilated pupils are not a reliable indicator of death in lightning victims.',
    tags: ['lightning', 'electrical-injury', 'resuscitation'],
  },

  // ==========================================
  // PHARMACOLOGY
  // ==========================================
  {
    id: 'ph-001',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'easy',
    question: 'What is the route of administration for epinephrine in anaphylaxis?',
    options: [
      'Sublingual',
      'Intramuscular (anterolateral thigh)',
      'Intravenous push',
      'Oral',
    ],
    correctAnswer: 1,
    explanation:
      'Epinephrine for anaphylaxis is administered intramuscularly (IM) into the anterolateral thigh (vastus lateralis muscle) at a dose of 0.3-0.5 mg of 1:1000 (1 mg/mL) concentration. IM injection into the thigh provides faster absorption than subcutaneous injection or deltoid injection. IV epinephrine is reserved for cardiac arrest (1:10,000 concentration) or profound shock under medical direction. Auto-injectors (EpiPen) are commonly used.',
    tags: ['epinephrine', 'anaphylaxis', 'medication-administration'],
  },
  {
    id: 'ph-002',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'What does "NTG" stand for and what is its primary effect?',
    options: [
      'Nitroglycerin – vasodilator that reduces cardiac workload',
      'Nitrates – vasoconstrictor that increases blood pressure',
      'Nitroglycerin – bronchodilator that opens airways',
      'Nitro-thioguanine – antiarrhythmic medication',
    ],
    correctAnswer: 0,
    explanation:
      'NTG stands for Nitroglycerin, which is a potent vasodilator. It dilates coronary arteries (improving blood flow to the heart muscle) and systemic veins (reducing preload and cardiac workload). It is used for chest pain associated with angina or acute coronary syndrome. It is administered sublingually (0.3-0.4 mg). Contraindications include systolic BP <90 mmHg, recent PDE5 inhibitor use, and right ventricular infarction.',
    tags: ['nitroglycerin', 'medication', 'cardiac'],
  },
  {
    id: 'ph-003',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'easy',
    question: 'The "Five Rights" of medication administration include all EXCEPT:',
    options: [
      'Right patient',
      'Right dose',
      'Right time',
      'Right cost',
    ],
    correctAnswer: 3,
    explanation:
      'The Five Rights of medication administration are: 1) Right patient, 2) Right medication, 3) Right dose, 4) Right route, and 5) Right time. Some sources add a sixth: Right documentation. "Right cost" is not one of the rights. These rights serve as a safety checklist to prevent medication errors. In EMS, always verify these five (or six) rights before administering any medication, even in emergency situations.',
    tags: ['medication-administration', 'five-rights', 'pharmacology'],
  },
  {
    id: 'ph-004',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'Normal Saline (NS) is what concentration of sodium chloride?',
    options: [
      '0.45%',
      '0.9%',
      '3%',
      '5%',
    ],
    correctAnswer: 1,
    explanation:
      'Normal Saline (NS) is 0.9% sodium chloride solution, making it an isotonic crystalloid solution. It is the most commonly used IV fluid in EMS for fluid resuscitation, medication dilution, and maintaining IV access. Lactated Ringer\'s (LR) is another isotonic crystalloid option. D5W (5% dextrose in water) is hypotonic once the dextrose is metabolized and is not used for fluid resuscitation.',
    tags: ['normal-saline', 'iv-fluids', 'pharmacology'],
  },
  {
    id: 'ph-005',
    type: 'true-false',
    category: 'Pharmacology',
    difficulty: 'easy',
    question: 'Aspirin should be given to a patient with chest pain even if they are allergic to it.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Aspirin should NEVER be given to a patient with a known aspirin allergy. This is an absolute contraindication. Aspirin allergy can cause anaphylaxis, which would worsen the patient\'s condition significantly. Other contraindications include active gastrointestinal bleeding and recent hemorrhagic stroke. Always ask about allergies before administering any medication, including aspirin.',
    tags: ['aspirin', 'contraindication', 'allergy', 'medication-safety'],
  },
  {
    id: 'ph-006',
    type: 'true-false',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'Activated charcoal is effective for all types of poisoning and should be given routinely.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Activated charcoal is NOT effective for all poisons. It is ineffective for alcohols, hydrocarbons, metals (iron, lithium), and corrosives (acids/alkalis). It should also not be given to patients with altered mental status (aspiration risk), those who have ingested substances that may cause seizures, or patients who present more than 1 hour after ingestion. Activivated charcoal must be given within 1 hour of ingestion to be effective, and only with medical direction.',
    tags: ['activated-charcoal', 'poisoning', 'contraindication'],
  },

  // ==========================================
  // EMS OPERATIONS
  // ==========================================
  {
    id: 'op-001',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'easy',
    question: 'In the Incident Command System (ICS), who is responsible for overall management of the incident?',
    options: [
      'Operations Section Chief',
      'Incident Commander',
      'Safety Officer',
      'Medical Director',
    ],
    correctAnswer: 1,
    explanation:
      'The Incident Commander (IC) has overall responsibility for managing the incident, including establishing objectives, developing strategies, and ensuring the safety of all personnel. The IC is the first arriving officer and maintains command until relieved. The ICS structure can expand or contract based on the size and complexity of the incident. In the Philippines, ICS is used for MCI and disaster response.',
    tags: ['ics', 'incident-command', 'operations'],
  },
  {
    id: 'op-002',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'medium',
    question: 'In START triage, a patient who can walk to a designated area is categorized as:',
    options: [
      'Immediate (Red)',
      'Delayed (Yellow)',
      'Minor (Green)',
      'Expectant (Black)',
    ],
    correctAnswer: 2,
    explanation:
      'In START (Simple Triage and Rapid Treatment) triage, the first action is to ask all patients who can walk to move to a designated area. These patients are categorized as Minor (Green). They have minor injuries and can wait for treatment. This quickly reduces the number of patients requiring immediate assessment. After the walking wounded are separated, the remaining patients are assessed for respirations, perfusion, and mental status.',
    tags: ['triage', 'start', 'mci'],
  },
  {
    id: 'op-003',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'medium',
    question: 'When driving an ambulance with lights and sirens (emergency mode), the most important safety rule is:',
    options: [
      'Drive as fast as possible to reach the patient quickly',
      'Always proceed through red lights without stopping',
      'The driver is responsible for the safety of all occupants',
      'Use sirens continuously to clear traffic',
    ],
    correctAnswer: 2,
    explanation:
      'The most important safety rule during emergency driving is that the driver is responsible for the safety of all occupants. Emergency vehicle operation does NOT exempt the driver from the responsibility of safe operation. Emergency vehicles must slow down or stop at red lights and stop signs, proceed only when it is safe, and always drive with due regard for safety. Many ambulance crashes occur during emergency responses, and most are preventable.',
    tags: ['ambulance-safety', 'emergency-driving', 'operations'],
  },
  {
    id: 'op-004',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'hard',
    question: 'During a mass casualty incident, which triage category is assigned to a patient with absent radial pulse but present respirations?',
    options: [
      'Immediate (Red)',
      'Delayed (Yellow)',
      'Minor (Green)',
      'Expectant (Black)',
    ],
    correctAnswer: 0,
    explanation:
      'In START triage, a patient with absent radial pulse (indicating poor perfusion/capillary refill >2 seconds) but present respirations is categorized as Immediate (Red). These patients require immediate life-saving intervention. The START algorithm is: 1) Can walk? → Green; 2) Breathing? No → Position airway, still not breathing → Black; 3) Respiratory rate >30? → Red; 4) Capillary refill >2 sec or no radial pulse? → Red; 5) Can\'t follow commands? → Red; otherwise → Yellow.',
    tags: ['triage', 'mci', 'start', 'mass-casualty'],
  },
  {
    id: 'op-005',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'easy',
    question: 'What does PPE stand for?',
    options: [
      'Personal Protective Equipment',
      'Patient Protection Equipment',
      'Pre-hospital Provider Equipment',
      'Private Protective Essentials',
    ],
    correctAnswer: 0,
    explanation:
      'PPE stands for Personal Protective Equipment, which includes gloves, masks, eye protection, gowns, and other barrier devices used to protect the EMS provider from exposure to bloodborne pathogens and other infectious materials. Standard precautions require treating ALL body fluids as potentially infectious. Proper PPE donning and doffing technique is essential to prevent contamination.',
    tags: ['ppe', 'infection-control', 'safety'],
  },
  {
    id: 'op-006',
    type: 'true-false',
    category: 'EMS Operations',
    difficulty: 'easy',
    question: 'Scene safety is the first priority upon arriving at any emergency scene.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'Scene safety is always the FIRST priority. Before providing patient care, ensure the scene is safe for you, your partner, and the patient. Hazards may include traffic, fire, electrical wires, hazardous materials, violence, or structural instability. If the scene is not safe, do not enter until it has been secured by appropriate personnel. The sequence is: Scene safety → Body substance isolation (BSI) → Number of patients → Mechanism of injury/Nature of illness.',
    tags: ['scene-safety', 'operations', 'ems-principles'],
  },
  {
    id: 'op-007',
    type: 'true-false',
    category: 'EMS Operations',
    difficulty: 'medium',
    question: 'In the Philippines, the emergency hotline number for medical emergencies is 911.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'The Philippines launched the 911 emergency hotline on August 1, 2016, replacing the previous patrol 117 number. This nationwide emergency hotline connects callers to police, fire, and medical emergency services. Prior to 911, different localities had different emergency numbers. The 911 system is managed by the Department of the Interior and Local Government (DILG). Some areas may also have local EMS numbers in addition to 911.',
    tags: ['911', 'philippines', 'emergency-system'],
  },

  // ==========================================
  // ADDITIONAL MCQ QUESTIONS
  // ==========================================
  {
    id: 'pa-011',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'hard',
    question: 'What is the correct GCS score for a patient who opens eyes to pain, makes incomprehensible sounds, and withdraws from pain?',
    options: [
      'E2V2M3 = 7',
      'E2V2M4 = 8',
      'E3V2M4 = 9',
      'E2V3M4 = 9',
    ],
    correctAnswer: 0,
    explanation:
      'GCS scoring: Eyes opening to pain = 2 (E2), Incomprehensible sounds = 2 (V2), Withdraws from pain = 3 (M3). Total = 2+2+3 = 7. A GCS of 7 indicates severe head injury requiring immediate intervention. GCS components: Eyes (4=spontaneous, 3=voice, 2=pain, 1=none), Verbal (5=oriented, 4=confused, 3=inappropriate words, 2=incomprehensible, 1=none), Motor (6=obeys, 5=localizes pain, 4=withdraws, 3=flexion, 2=extension, 1=none).',
    tags: ['gcs', 'scoring', 'neurological-assessment'],
  },
  {
    id: 'aw-008',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'hard',
    question: 'When ventilating a patient with a BVM, what indicates adequate ventilation?',
    options: [
      'The bag refills slowly',
      'Visible chest rise is observed',
      'The patient\'s stomach becomes distended',
      'No resistance is felt when squeezing the bag',
    ],
    correctAnswer: 1,
    explanation:
      'Visible chest rise is the primary indicator of adequate ventilation. Other indicators include: improvement in skin color, improvement in SpO2 readings, and bilateral breath sounds. Gastric distension is a sign of OVER-ventilation or improper technique (air entering stomach instead of lungs). To minimize gastric distension, use the sellick maneuver (cricoid pressure) if appropriate, and deliver slow, gentle breaths over 1 second.',
    tags: ['bvm', 'ventilation', 'assessment'],
  },
  {
    id: 'ce-008',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'A patient in cardiac arrest has a shockable rhythm on the AED. After delivering the shock, you should:',
    options: [
      'Check for a pulse immediately',
      'Resume CPR immediately',
      'Wait for the AED to re-analyze',
      'Administer epinephrine',
    ],
    correctAnswer: 1,
    explanation:
      'After delivering a shock, resume CPR immediately without checking for a pulse. CPR should continue for 2 minutes before the AED re-analyzes the rhythm. The heart needs time to reorganize after defibrillation, and chest compressions help maintain coronary and cerebral perfusion during this period. Pulse checks are performed only after the AED indicates "no shock advised" and the patient shows signs of ROSC.',
    tags: ['cpr', 'aed', 'post-shock', 'cardiac-arrest'],
  },
  {
    id: 'tr-009',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'hard',
    question: 'A patient with a flail chest presents with:',
    options: [
      'A single rib fracture with localized pain',
      'Paradoxical chest wall movement with at least two rib fractures in two or more places',
      'A collapsed lung without rib fractures',
      'Bilateral pneumothorax with stable chest wall',
    ],
    correctAnswer: 1,
    explanation:
      'A flail chest occurs when a segment of the chest wall is detached from the rest of the thoracic cage due to fractures in at least two ribs in two or more places. This creates a "free-floating" segment that moves paradoxically—inward during inspiration and outward during expiration. The underlying pulmonary contusion is often the life-threatening component. Treatment includes positive pressure ventilation, pain management, and rapid transport.',
    tags: ['flail-chest', 'chest-trauma', 'respiratory'],
  },
  {
    id: 'me-009',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'hard',
    question: 'What does AEIOU-TIPS stand for in the assessment of altered mental status?',
    options: [
      'Acidosis, Electrolytes, Infection, Overdose, Uremia; Trauma, Infection, Psychiatric, Stroke',
      'Alcohol, Epilepsy, Insulin, Overdose, Uremia; Trauma, Infection, Poisoning, Stroke',
      'Acidosis, Endocrine, Infection, Overdose, Underdose; Trauma, Ischemia, Psychiatric, Shock',
      'Alcohol, Electrolytes, Insulin, Opioids, Uremia; Trauma, Infection, Psychosis, Seizure',
    ],
    correctAnswer: 1,
    explanation:
      'AEIOU-TIPS is a mnemonic for causes of altered mental status: A = Alcohol, E = Epilepsy/Endocrine, I = Insulin (hypoglycemia), O = Overdose, U = Uremia (renal failure); T = Trauma, I = Infection, P = Poisoning/Psychiatric, S = Stroke/Shock. This comprehensive list helps EMS providers systematically consider differential diagnoses when encountering a patient with altered mental status.',
    tags: ['aeiou-tips', 'altered-mental-status', 'differential-diagnosis'],
  },
  {
    id: 'me-010',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'What is the correct dose of oral glucose for a hypoglycemic patient who is conscious and can swallow?',
    options: [
      '5 grams',
      '15 grams',
      '30 grams',
      '50 grams',
    ],
    correctAnswer: 1,
    explanation:
      'The recommended dose of oral glucose for a conscious hypoglycemic patient is 15 grams. This can be given as glucose gel, tablets, or other fast-acting sugar sources (fruit juice, regular soda). After administration, wait 15 minutes and recheck blood glucose. If still below 70 mg/dL, give another 15 grams. This is known as the "Rule of 15." Oral glucose should NEVER be given to a patient who cannot swallow, as it poses an aspiration risk.',
    tags: ['hypoglycemia', 'oral-glucose', 'diabetes', 'medication'],
  },
  {
    id: 'ee-005',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A snakebite from a venomous snake in the Philippines should be managed by:',
    options: [
      'Applying a tourniquet above the bite',
      'Incising the wound and applying suction',
      'Keeping the patient calm and immobilizing the affected limb',
      'Applying ice directly to the bite wound',
    ],
    correctAnswer: 2,
    explanation:
      'The correct management for a venomous snakebite includes: keeping the patient calm and still, immobilizing the affected limb at or below heart level, removing jewelry near the bite, marking the edge of swelling with the time, and rapid transport. Do NOT apply a tourniquet, do NOT incise the wound, do NOT apply suction, do NOT apply ice, and do NOT apply electricity. These outdated methods can worsen tissue damage. In the Philippines, common venomous snakes include cobras and pit vipers.',
    tags: ['snakebite', 'environmental', 'philippines', 'envenomation'],
  },

  // ==========================================
  // ADDITIONAL TRUE/FALSE QUESTIONS
  // ==========================================
  {
    id: 'pa-012',
    type: 'true-false',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'The primary assessment should take no more than 60 seconds to complete.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'The primary assessment (also called the initial assessment) should be completed within 60 seconds. It focuses on identifying and treating life threats: forming a general impression, assessing mental status (AVPU), evaluating the ABCs (airway, breathing, circulation), and identifying priority patients. If life threats are found, they must be addressed immediately before moving on to the secondary assessment.',
    tags: ['primary-assessment', 'time-management', 'assessment'],
  },
  {
    id: 'ce-009',
    type: 'true-false',
    category: 'Cardiac Emergencies',
    difficulty: 'easy',
    question: 'CPR should be started on a patient who is breathing normally but is unresponsive.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'CPR should NOT be started if the patient is breathing normally. CPR is indicated only when the patient is unresponsive AND has no normal breathing (or only agonal gasps) AND no pulse. If a patient is unresponsive but breathing normally, place them in the recovery position, maintain airway, and monitor. However, if breathing becomes absent or only agonal gasps are present, begin CPR immediately.',
    tags: ['cpr', 'indications', 'basic-life-support'],
  },
  {
    id: 'tr-010',
    type: 'true-false',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'An impaled object should always be removed in the field to prevent infection.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'An impaled object should NEVER be removed in the field. The object may be tamponading a bleeding vessel, and removal could cause uncontrollable hemorrhage. Instead, stabilize the object in place with bulky dressings, being careful not to move it. Transport the patient with the object in place. The only exception is if the object is obstructing the airway. Impaled objects are removed in the controlled environment of an operating room.',
    tags: ['impaled-object', 'trauma', 'field-management'],
  },
  {
    id: 'me-011',
    type: 'true-false',
    category: 'Medical Emergencies',
    difficulty: 'easy',
    question: 'A patient with a severe allergic reaction should be placed in a supine position with legs elevated if possible.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'A patient with anaphylaxis and hypotension should be placed in a supine position with legs elevated (Trendelenburg or modified Trendelenburg) to improve venous return and blood pressure. If the patient has respiratory distress, they may need to sit up slightly for easier breathing, but the supine position with leg elevation is preferred for shock management. This position helps counteract the vasodilation-induced hypotension of anaphylaxis.',
    tags: ['anaphylaxis', 'patient-positioning', 'shock'],
  },
  {
    id: 'me-012',
    type: 'true-false',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'Cocaine use can cause chest pain and myocardial infarction even in young patients.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'Cocaine can cause coronary vasospasm, increased heart rate, and increased blood pressure, leading to myocardial ischemia and infarction even in young, otherwise healthy individuals. Cocaine-induced chest pain should be treated as a cardiac emergency. However, benzodiazepines are often the first-line treatment (to reduce sympathetic overdrive), and beta-blockers are contraindicated as they may worsen vasospasm (unopposed alpha-receptor stimulation).',
    tags: ['cocaine', 'substance-abuse', 'cardiac', 'chest-pain'],
  },
  {
    id: 'op-008',
    type: 'true-false',
    category: 'EMS Operations',
    difficulty: 'easy',
    question: 'Body Substance Isolation (BSI) precautions should be taken before patient contact at every call.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'BSI (Body Substance Isolation) precautions must be taken before every patient contact. This is a standard precaution that assumes all body fluids are potentially infectious. At minimum, gloves should be worn for every patient encounter. Additional PPE (masks, eye protection, gowns) should be used based on the anticipated exposure. BSI is the second consideration after scene safety in the initial assessment sequence.',
    tags: ['bsi', 'infection-control', 'ppe', 'safety'],
  },
  {
    id: 'ob-005',
    type: 'true-false',
    category: 'Obstetric Emergencies',
    difficulty: 'medium',
    question: 'Eclampsia is characterized by seizures in a pregnant woman with preeclampsia.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'Eclampsia is defined as the occurrence of seizures in a woman with preeclampsia that cannot be attributed to other causes. It is a life-threatening complication of pregnancy. Treatment includes magnesium sulfate (to prevent further seizures), airway management, and rapid transport to a hospital with obstetric services. Magnesium sulfate is the treatment of choice, not a benzodiazepine. Eclampsia can occur before, during, or after delivery.',
    tags: ['eclampsia', 'seizure', 'pregnancy', 'obstetric'],
  },
  {
    id: 'ph-007',
    type: 'true-false',
    category: 'Pharmacology',
    difficulty: 'easy',
    question: 'PRN means "as needed" in medication orders.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'PRN stands for "pro re nata," a Latin phrase meaning "as needed" or "as the situation arises." It indicates that a medication should be given when required rather than on a fixed schedule. Other common medication timing abbreviations include: BID (twice daily), TID (three times daily), QID (four times daily), STAT (immediately), and Q (every, e.g., Q4H = every 4 hours).',
    tags: ['medication-abbreviations', 'prn', 'pharmacology'],
  },
  {
    id: 'ee-006',
    type: 'true-false',
    category: 'Environmental Emergencies',
    difficulty: 'easy',
    question: 'For a patient with frostbite, you should rub the affected area to restore circulation.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'You should NEVER rub a frostbitten area. Rubbing causes tissue damage from ice crystals within the tissue. Instead, protect the frostbitten area from further injury, remove wet clothing, and gradually rewarm the affected area in warm (not hot) water at 37-39°C (98-102°F). Do not allow the area to refreeze after rewarming, as refreezing causes worse damage. Do not break blisters. Elevate the affected area to reduce swelling.',
    tags: ['frostbite', 'cold-injury', 'environmental'],
  },
  {
    id: 'pa-013',
    type: 'true-false',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'Jugular venous distension (JVD) is always a sign of cardiac tamponade.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'JVD is not always caused by cardiac tamponade. While JVD is a sign of cardiac tamponade (Beck\'s triad: muffled heart sounds, JVD, hypotension), it can also be caused by tension pneumothorax, right heart failure, pulmonary embolism, superior vena cava syndrome, or even simply being in a supine position. JVD in a trauma patient with hypotension and absent breath sounds on one side suggests tension pneumothorax rather than tamponade.',
    tags: ['jvd', 'cardiac-tamponade', 'differential-diagnosis'],
  },
  {
    id: 'tr-011',
    type: 'true-false',
    category: 'Trauma',
    difficulty: 'easy',
    question: 'A patient with a suspected tension pneumothorax may present with absent breath sounds on the affected side and hypotension.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'Tension pneumothorax presents with absent/decreased breath sounds on the affected side, hypotension, JVD, tracheal deviation (late sign, away from affected side), and hyperresonance to percussion on the affected side. It is a life-threatening emergency caused by air accumulating in the pleural space under pressure, collapsing the lung and shifting the mediastinum, compromising venous return and cardiac output. Treatment is needle decompression.',
    tags: ['tension-pneumothorax', 'chest-trauma', 'respiratory'],
  },

  // ==========================================
  // SCENARIO-BASED QUESTIONS
  // ==========================================
  {
    id: 'sc-001',
    type: 'scenario',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'You respond to a 55-year-old male in a shopping mall who collapsed suddenly. Bystanders say he grabbed his chest and fell. He is unresponsive, not breathing normally, and has no pulse. What is your immediate course of action?',
    options: [
      'Begin CPR starting with chest compressions and request an AED',
      'Check for a pulse for a full 10 seconds before starting CPR',
      'Place the patient in the recovery position and wait for ALS',
      'Begin rescue breathing at a rate of 12 per minute',
    ],
    correctAnswer: 0,
    explanation:
      'This is a witnessed cardiac arrest. The immediate action is to begin CPR starting with chest compressions (CAB sequence) and request an AED. Early CPR and early defibrillation are the two most important factors in survival from sudden cardiac arrest. Call for help, start compressions at 100-120/min with a depth of at least 2 inches, use the AED as soon as it is available. Minimize interruptions in compressions.',
    tags: ['cardiac-arrest', 'cpr', 'witnessed-arrest', 'aed'],
  },
  {
    id: 'sc-002',
    type: 'scenario',
    category: 'Trauma',
    difficulty: 'hard',
    question: 'You arrive at the scene of a motor vehicle accident. A 30-year-old male was ejected from the vehicle. He is unconscious, has a visibly deformed right thigh, and blood is pooling under his head. What is your FIRST priority after ensuring scene safety?',
    options: [
      'Control the bleeding from the head wound',
      'Splint the deformed right thigh',
      'Assess and manage the airway with spinal precautions',
      'Check for a pulse at the carotid artery',
    ],
    correctAnswer: 2,
    explanation:
      'After scene safety, the first priority is to assess and manage the airway with spinal precautions (ABC). This patient was ejected from a vehicle, which is a significant mechanism of injury with high suspicion of spinal injury. Manual in-line stabilization must be maintained while opening the airway using the jaw-thrust maneuver. Once the airway is secured and breathing is confirmed, then address circulation (including the head bleed) and other injuries. Airway always comes first.',
    tags: ['mva', 'trauma', 'airway', 'spinal-precautions'],
  },
  {
    id: 'sc-003',
    type: 'scenario',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A 25-year-old female at a restaurant suddenly starts coughing, cannot speak, and is clutching her throat. She was eating steak moments before. What is your immediate action?',
    options: [
      'Give her water to help swallow the food',
      'Perform abdominal thrusts (Heimlich maneuver)',
      'Encourage her to cough harder',
      'Perform a finger sweep of the mouth',
    ],
    correctAnswer: 1,
    explanation:
      'This is a classic presentation of severe airway obstruction (foreign body) indicated by the universal choking sign (clutching the throat), inability to speak, and coughing. The immediate action is to perform abdominal thrusts (Heimlich maneuver). For a conscious adult: stand behind the patient, place the fist just above the navel, grasp with the other hand, and deliver upward thrusts. If the patient becomes unconscious, begin CPR. Do NOT give water, do NOT perform blind finger sweeps, and do NOT leave the patient.',
    tags: ['choking', 'foreign-body', 'heimlich', 'airway-obstruction'],
  },
  {
    id: 'sc-004',
    type: 'scenario',
    category: 'Medical Emergencies',
    difficulty: 'hard',
    question: 'You respond to a 40-year-old male construction worker who collapsed on site during a hot summer day in Manila. His skin is hot and dry, he is confused, and his core temperature is 41°C (105.8°F). His BP is 90/60 mmHg and pulse is 130 bpm. What is the diagnosis and immediate treatment?',
    options: [
      'Heat exhaustion – give cool water to drink and rest in shade',
      'Heat stroke – initiate aggressive cooling and rapid transport',
      'Heat cramps – give oral electrolyte solution',
      'Dehydration – administer IV fluids slowly',
    ],
    correctAnswer: 1,
    explanation:
      'This is heat stroke, indicated by hot/dry skin, altered mental status (confusion), and core temperature above 40°C (104°F). Heat stroke is a life-threatening emergency. Treatment: move to a cool environment, remove clothing, initiate aggressive cooling (cold water immersion is gold standard; alternatively, cold wet sheets with fanning), apply ice packs to neck, axillae, and groin, administer IV fluids (NS or LR) for hypotension, and rapid transport. Do NOT give oral fluids to a confused patient (aspiration risk).',
    tags: ['heat-stroke', 'environmental', 'philippines', 'emergency'],
  },
  {
    id: 'sc-005',
    type: 'scenario',
    category: 'Obstetric Emergencies',
    difficulty: 'hard',
    question: 'You respond to a 32-year-old pregnant woman (38 weeks gestation) who is actively seizing. Her husband reports she has had severe headaches and swollen ankles for the past 2 days. After the seizure stops, her BP is 170/110 mmHg. What is the most likely diagnosis?',
    options: [
      'Epilepsy',
      'Eclampsia',
      'Heat stroke',
      'Drug overdose',
    ],
    correctAnswer: 1,
    explanation:
      'This is eclampsia. The patient has preeclampsia (severe headache, edema, hypertension >140/90 after 20 weeks) that has progressed to eclampsia with the onset of seizures. The blood pressure of 170/110 is severely elevated. Management: protect the airway, position on the left side, administer oxygen, and transport emergently. In the hospital, magnesium sulfate is the treatment of choice to prevent further seizures. In the Philippines, eclampsia is a leading cause of maternal mortality.',
    tags: ['eclampsia', 'seizure', 'pregnancy', 'obstetric'],
  },
  {
    id: 'sc-006',
    type: 'scenario',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A 65-year-old male with a history of diabetes is found confused and diaphoretic at home. His family says he took his insulin this morning but did not eat breakfast. His blood glucose reads 42 mg/dL. He can swallow. What should you do?',
    options: [
      'Administer oral glucose and encourage eating',
      'Give him insulin to lower his blood sugar further',
      'Wait for his blood sugar to normalize on its own',
      'Administer IV dextrose even though he can swallow',
    ],
    correctAnswer: 0,
    explanation:
      'This patient has hypoglycemia (blood glucose <60 mg/dL) due to insulin without food. Since he can swallow, administer oral glucose (15 grams) or other fast-acting sugar. After 15 minutes, recheck blood glucose and repeat if needed (Rule of 15). If the patient cannot swallow or is unresponsive, administer IV dextrose (D50) or IM glucagon. Insulin would worsen hypoglycemia and is absolutely contraindicated. Never wait for hypoglycemia to resolve on its own—it is a medical emergency.',
    tags: ['hypoglycemia', 'diabetes', 'oral-glucose'],
  },
  {
    id: 'sc-007',
    type: 'scenario',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'A construction worker fell from a 2-story building. He is conscious and complaining of severe back pain and numbness in both legs. He has no sensation below the waist. What type of shock is this patient most at risk for?',
    options: [
      'Cardiogenic shock',
      'Hypovolemic shock',
      'Neurogenic shock',
      'Septic shock',
    ],
    correctAnswer: 2,
    explanation:
      'This patient has signs of spinal cord injury (numbness and loss of sensation below the waist after a fall from height) and is at risk for neurogenic shock. Neurogenic shock occurs when there is loss of sympathetic tone below the level of spinal cord injury, causing vasodilation and relative hypovolemia. Signs include hypotension, bradycardia (not tachycardia as in hypovolemic shock), and warm/dry skin below the injury level. However, hemorrhagic shock must always be ruled out first in trauma patients.',
    tags: ['spinal-injury', 'neurogenic-shock', 'fall-from-height'],
  },
  {
    id: 'sc-008',
    type: 'scenario',
    category: 'Airway Management',
    difficulty: 'hard',
    question: 'You are treating an unresponsive patient who was rescued from a house fire. The patient has soot in the mouth and singed nasal hairs. SpO2 is 85% on room air. What airway management is most appropriate?',
    options: [
      'Insert an OPA and ventilate with a BVM attached to oxygen',
      'Insert an NPA and give oxygen by nasal cannula',
      'Place the patient in the recovery position and observe',
      'Encourage the patient to cough to clear the airway',
    ],
    correctAnswer: 0,
    explanation:
      'This patient has signs of inhalation injury (soot in mouth, singed nasal hairs) and is unresponsive with significant hypoxemia (SpO2 85%). Immediate airway management is critical: insert an OPA (patient is unresponsive, so no gag reflex concern), and ventilate with a BVM attached to high-flow oxygen. Inhalation injuries can cause rapid airway edema and obstruction, so early airway control is essential. Prepare for potential rapid sequence intubation by ALS. This patient needs aggressive management and rapid transport.',
    tags: ['inhalation-injury', 'airway-management', 'burns', 'fire'],
  },
  {
    id: 'sc-009',
    type: 'scenario',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A 70-year-old female suddenly develops right-sided facial droop, right arm weakness, and slurred speech. Her husband says symptoms started about 45 minutes ago. What is the most important action?',
    options: [
      'Monitor her for 24 hours to see if symptoms resolve',
      'Note the time of symptom onset and transport emergently to a stroke center',
      'Give her aspirin immediately',
      'Administer oxygen at high flow',
    ],
    correctAnswer: 1,
    explanation:
      'This is an acute stroke presentation (sudden facial droop, arm weakness, slurred speech = FAST positive). The most critical action is to note the time of symptom onset (or "last known well" time) and transport emergently to a stroke center. Time is brain—thrombolytic therapy (tPA) must be given within 3-4.5 hours of symptom onset. Aspirin is given in ischemic stroke but only after CT confirms it is not hemorrhagic. High-flow oxygen is not routinely indicated unless SpO2 is below 94%.',
    tags: ['stroke', 'fast', 'time-critical', 'transport'],
  },
  {
    id: 'sc-010',
    type: 'scenario',
    category: 'Medical Emergencies',
    difficulty: 'hard',
    question: 'A teenager at a party is found unresponsive with pinpoint pupils and slow, shallow respirations (6 breaths/min). Friends report he may have taken "something." What is the most likely cause and what medication should be considered?',
    options: [
      'Alcohol intoxication – consider flumazenil',
      'Opioid overdose – consider naloxone (Narcan)',
      'Benzodiazepine overdose – consider epinephrine',
      'Cocaine overdose – consider nitroglycerin',
    ],
    correctAnswer: 1,
    explanation:
      'The triad of pinpoint pupils, respiratory depression, and unconsciousness is the classic presentation of opioid overdose. Naloxone (Narcan) is the specific opioid antagonist and should be administered immediately. It can be given intranasally (2-4 mg), IM, or IV. The dose may need to be repeated as naloxone\'s duration of action (30-90 minutes) may be shorter than the opioid\'s. Always provide ventilatory support while awaiting the effects of naloxone. In the Philippines, the Dangerous Drugs Board has advocated for naloxone availability.',
    tags: ['opioid-overdose', 'naloxone', 'toxicology'],
  },
  {
    id: 'sc-011',
    type: 'scenario',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'You respond to a 45-year-old male complaining of severe, "tearing" chest pain that radiates to his back between the shoulder blades. His blood pressure is 180/120 mmHg in the right arm and 130/80 mmHg in the left arm. What condition should you suspect?',
    options: [
      'Acute myocardial infarction',
      'Aortic dissection',
      'Pulmonary embolism',
      'Pneumothorax',
    ],
    correctAnswer: 1,
    explanation:
      'This is a classic presentation of aortic dissection: sudden, severe "tearing" or "ripping" chest pain radiating to the back, and a significant difference in blood pressure between arms (>20 mmHg). Aortic dissection is a life-threatening emergency where the inner layer of the aorta tears, allowing blood to separate the layers. Management includes: reducing blood pressure and heart rate (beta-blockers first), pain management, and emergent surgical consultation. DO NOT give thrombolytics, which would be catastrophic.',
    tags: ['aortic-dissection', 'chest-pain', 'differential-diagnosis'],
  },
  {
    id: 'sc-012',
    type: 'scenario',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A 10-year-old child is pulled from a swimming pool after being submerged for an unknown period. The child is unresponsive, not breathing, but has a pulse. What should you do first?',
    options: [
      'Begin chest compressions immediately',
      'Give 2 rescue breaths and continue rescue breathing',
      'Check for spinal injuries before doing anything',
      'Place the child in the recovery position',
    ],
    correctAnswer: 1,
    explanation:
      'This child has respiratory arrest (unresponsive, not breathing, but has a pulse). The correct action is to give 2 rescue breaths and continue rescue breathing at a rate of 12-20 breaths/min for a child. Since the patient has a pulse, chest compressions are NOT indicated. Rescue breaths should make the chest visibly rise. Consider spinal precautions due to potential diving injury, but airway and breathing take priority. If the pulse becomes absent, begin CPR immediately.',
    tags: ['drowning', 'rescue-breathing', 'pediatric', 'respiratory-arrest'],
  },
  {
    id: 'sc-013',
    type: 'scenario',
    category: 'EMS Operations',
    difficulty: 'hard',
    question: 'You are the first arriving unit at a bus accident with approximately 20 patients. After ensuring scene safety, what should be your first action?',
    options: [
      'Begin treating the most severely injured patient immediately',
      'Conduct a rapid triage of all patients using the START system',
      'Call for additional resources and establish incident command',
      'Start transporting patients to the nearest hospital',
    ],
    correctAnswer: 2,
    explanation:
      'At a mass casualty incident, after scene safety, the first arriving unit should call for additional resources and establish incident command. The first arriving provider becomes the initial Incident Commander. Then conduct rapid triage using START to categorize patients. Do NOT begin treating individual patients—doing so delays the overall response and may result in more deaths. The IC must size up the situation, declare an MCI, request appropriate resources, and begin triage.',
    tags: ['mci', 'incident-command', 'triage', 'bus-accident'],
  },
  {
    id: 'sc-014',
    type: 'scenario',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'A patient has a deep laceration to the forearm with bright red blood spurting from the wound. What type of bleeding is this and what is the immediate management?',
    options: [
      'Venous bleeding – apply a pressure dressing',
      'Arterial bleeding – apply direct pressure immediately',
      'Capillary bleeding – clean and bandage the wound',
      'Arterial bleeding – apply a tourniquet immediately',
    ],
    correctAnswer: 1,
    explanation:
      'Bright red blood spurting from a wound is characteristic of arterial bleeding (arterial blood is oxygenated and under high pressure, causing it to spurt with each heartbeat). The immediate management is to apply direct pressure firmly over the wound. A tourniquet is reserved for when direct pressure fails to control life-threatening hemorrhage from an extremity. While arterial bleeding is the most dangerous type, direct pressure is effective in most cases.',
    tags: ['arterial-bleeding', 'hemorrhage', 'trauma'],
  },
  {
    id: 'sc-015',
    type: 'scenario',
    category: 'Patient Assessment',
    difficulty: 'hard',
    question: 'A 50-year-old male with a known abdominal aortic aneurysm presents with sudden severe abdominal pain, a pulsatile abdominal mass, and signs of shock. His BP is 80/50 mmHg. What is the priority management?',
    options: [
      'Administer pain medication and monitor',
      'Rapid transport to a hospital with surgical capability with IV fluid resuscitation',
      'Apply a abdominal binder to reduce the aneurysm',
      'Administer vasoconstrictors to raise blood pressure',
    ],
    correctAnswer: 1,
    explanation:
      'This is a ruptured abdominal aortic aneurysm (AAA), a surgical emergency. The classic triad is: sudden abdominal/back pain, pulsatile abdominal mass, and hypotension. Mortality is extremely high. Priority management is rapid transport to a hospital with surgical capability (vascular surgery). IV fluid resuscitation should be initiated but carefully titrated—over-resuscitation can increase bleeding by raising blood pressure. Permissive hypotension (maintaining SBP around 80-90 mmHg) may be beneficial. There is no field treatment other than rapid transport and IV fluids.',
    tags: ['aaa', 'abdominal-emergency', 'shock', 'surgical-emergency'],
  },
  {
    id: 'sc-016',
    type: 'scenario',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A 28-year-old male with known asthma is using his inhaler but is still in severe distress with audible wheezing, accessory muscle use, and can only speak in 2-3 word sentences. What should you do?',
    options: [
      'Tell him to continue using his inhaler every 30 seconds until he feels better',
      'Assist him with his prescribed inhaler, administer oxygen, and prepare for immediate transport',
      'Administer oral glucose for his distress',
      'Have him lie flat to improve his breathing',
    ],
    correctAnswer: 1,
    explanation:
      'This patient is in severe asthma exacerbation (accessory muscle use, inability to speak in full sentences). Assist with the prescribed bronchodilator inhaler (albuterol/salbutamol), administer supplemental oxygen (maintain SpO2 >94%), and prepare for immediate transport. The patient should be positioned sitting upright (not lying flat) to maximize ventilation. If available, continuous nebulized albuterol may be more effective. If the patient deteriorates, be prepared for BVM ventilation. This is a potentially life-threatening presentation.',
    tags: ['asthma', 'respiratory-distress', 'bronchodilator'],
  },

  // ==========================================
  // PEDIATRICS (NEW CATEGORY)
  // ==========================================
  {
    id: 'pe-001',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'medium',
    question: 'The Pediatric Assessment Triangle (PAT) evaluates three components. What are they?',
    options: [
      'Appearance, Work of breathing, Circulation to the skin',
      'Airway, Breathing, Circulation',
      'Pulse, Motor, Sensory',
      'Alert, Verbal, Pain',
    ],
    correctAnswer: 0,
    explanation:
      'The Pediatric Assessment Triangle (PAT) is a rapid, across-the-room assessment tool with three components: Appearance (tone, interactiveness, consolability, look/gaze, speech/cry — "TICLS"), Work of breathing (abnormal positioning, retractions, audible sounds), and Circulation to the skin (pallor, mottling, cyanosis). The PAT helps determine if a child is sick or not sick before even touching the patient, and guides the urgency of intervention.',
    tags: ['pat', 'pediatric-assessment', 'rapid-assessment'],
  },
  {
    id: 'pe-002',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'easy',
    question: 'What is the normal heart rate range for a newborn (0-3 months)?',
    options: [
      '60-100 bpm',
      '80-130 bpm',
      '100-160 bpm',
      '120-180 bpm',
    ],
    correctAnswer: 2,
    explanation:
      'The normal heart rate for a newborn (0-3 months) is 100-160 bpm. For comparison: infant (3-12 months) = 100-150 bpm, toddler (1-3 years) = 90-150 bpm, preschool (3-5 years) = 80-140 bpm, school-age (5-12 years) = 70-120 bpm, adolescent (12+ years) = 60-100 bpm. Children have faster heart rates than adults because their smaller hearts eject less blood per beat, requiring faster rates to maintain cardiac output.',
    tags: ['pediatric-vital-signs', 'heart-rate', 'newborn'],
  },
  {
    id: 'pe-003',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'medium',
    question: 'When using the pediatric Glasgow Coma Scale, which verbal response score differs from the adult scale?',
    options: [
      'Oriented (5 points)',
      'Inappropriate words (3 points)',
      'Incomprehensible sounds (2 points)',
      'The pediatric scale uses age-appropriate verbal responses including cooing/babbling',
    ],
    correctAnswer: 3,
    explanation:
      'The pediatric GCS modifies the verbal response scale to account for age-appropriate behavior. For infants and preverbal children: V5 = coos and babbles appropriately, V4 = irritable cry, V3 = cries to pain, V2 = moans/grunts to pain, V1 = no verbal response. The eye opening and motor response scales remain similar. A pediatric GCS of 8 or below, like in adults, indicates the need for airway protection.',
    tags: ['gcs', 'pediatric-assessment', 'neurological'],
  },
  {
    id: 'pe-004',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'hard',
    question: 'Which of the following best differentiates croup from epiglottitis in a pediatric patient?',
    options: [
      'Croup presents with high fever and drooling; epiglottitis presents with barky cough and gradual onset',
      'Croup has a barky cough and gradual onset; epiglottitis has high fever, drooling, and rapid onset',
      'Both present identically and cannot be differentiated in the field',
      'Croup requires intubation; epiglottitis resolves on its own',
    ],
    correctAnswer: 1,
    explanation:
      'Croup (laryngotracheobronchitis) typically presents with a characteristic "barky" cough, inspiratory stridor, hoarseness, and gradual onset over days, often following a viral upper respiratory infection. It usually affects children 6 months to 3 years. Epiglottitis presents with high fever, drooling, muffled "hot potato" voice, tripoding position, and rapid onset over hours. It is a bacterial emergency (classically H. influenzae type b). Never attempt to visualize the epiglottis in suspected epiglottitis as this may trigger complete airway obstruction.',
    tags: ['croup', 'epiglottitis', 'pediatric-respiratory', 'differential-diagnosis'],
  },
  {
    id: 'pe-005',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'easy',
    question: 'When performing CPR on an infant, the preferred method of chest compressions is:',
    options: [
      'Using the heel of one hand on the lower half of the sternum',
      'Using two fingers (encircling technique) placed just below the nipple line',
      'Using the palm of both hands overlapped on the upper sternum',
      'Using the thumbs while encircling the chest with both hands (two-thumb encircling technique)',
    ],
    correctAnswer: 3,
    explanation:
      'For infant CPR with two rescuers, the preferred technique is the two-thumb encircling method: both thumbs are placed on the lower third of the sternum with the hands encircling the chest. This provides better compression depth and coronary perfusion pressure. For a single rescuer, two-finger compression is used. Compression depth for infants is approximately 1.5 inches (4 cm) or one-third the AP diameter of the chest. The compression rate is 100-120 per minute.',
    tags: ['infant-cpr', 'pediatric', 'compression-technique'],
  },
  {
    id: 'pe-006',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'medium',
    question: 'A febrile seizure is most common in which age group?',
    options: [
      'Newborns (0-1 month)',
      'Children 6 months to 5 years',
      'Children 5-10 years',
      'Adolescents 12-18 years',
    ],
    correctAnswer: 1,
    explanation:
      'Febrile seizures are most common in children aged 6 months to 5 years and occur in association with a rapid rise in body temperature, typically above 38.5°C (101.3°F). They are usually generalized tonic-clonic seizures lasting less than 15 minutes. Simple febrile seizures are generally benign and do not indicate epilepsy. Management includes keeping the airway clear, positioning on the side, and cooling measures. The underlying cause of the fever must be investigated. Complex febrile seizures (lasting >15 min, focal, or recurring within 24 hrs) require more urgent evaluation.',
    tags: ['febrile-seizure', 'pediatric-neurological', 'seizure'],
  },
  {
    id: 'pe-007',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'hard',
    question: 'In pediatric patients, the most common cause of cardiac arrest is:',
    options: [
      'Ventricular fibrillation',
      'Pulseless electrical activity (PEA)',
      'Respiratory failure leading to asystole',
      'Acute myocardial infarction',
    ],
    correctAnswer: 2,
    explanation:
      'Unlike adults, where cardiac arrest is primarily cardiac in origin (VFib/VTach), pediatric cardiac arrest is most commonly the result of progressive respiratory failure or shock that leads to bradycardia and eventually asystole. This is why early recognition and treatment of respiratory distress and shock in children is critical — preventing cardiac arrest is far more effective than treating it. Ventricular fibrillation is relatively uncommon in children (approximately 7-15% of pediatric cardiac arrests).',
    tags: ['pediatric-cardiac-arrest', 'respiratory-failure', 'asystole'],
  },
  {
    id: 'pe-008',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'medium',
    question: 'When ventilating a pediatric patient with a BVM, the appropriate ventilation rate is:',
    options: [
      '10-12 breaths per minute',
      '12-20 breaths per minute',
      '20-30 breaths per minute',
      '30-60 breaths per minute',
    ],
    correctAnswer: 2,
    explanation:
      'For pediatric patients (1 year to puberty), the recommended BVM ventilation rate during CPR with an advanced airway is 20-30 breaths per minute (one breath every 2-3 seconds). For infants (0-1 year), the rate is also 20-30 breaths per minute with an advanced airway. Without an advanced airway, use the 15:2 compression-to-ventilation ratio for two-rescuer pediatric CPR. Always ensure visible chest rise with each ventilation and avoid over-ventilation.',
    tags: ['pediatric-ventilation', 'bvm', 'ventilation-rate'],
  },
  {
    id: 'pe-009',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'medium',
    question: 'Which of the following is a normal systolic blood pressure for a 5-year-old child?',
    options: [
      '60-70 mmHg',
      '70-80 mmHg',
      '80-100 mmHg',
      '100-140 mmHg',
    ],
    correctAnswer: 2,
    explanation:
      'A general formula for estimating minimum normal systolic blood pressure in children aged 1-10 years is: 70 + (2 × age in years). For a 5-year-old: 70 + (2 × 5) = 80 mmHg minimum. Normal systolic BP for a 5-year-old is approximately 80-100 mmHg. Hypotension in children is a late sign of shock and indicates severe compromise. A more useful formula for hypotension cutoff is: 70 + (2 × age). Heart rate and capillary refill are earlier indicators of shock in children.',
    tags: ['pediatric-vital-signs', 'blood-pressure', 'hypotension'],
  },
  {
    id: 'pe-010',
    type: 'mcq',
    category: 'Pediatrics',
    difficulty: 'hard',
    question: 'When a conscious infant has a severe foreign body airway obstruction, the correct procedure is:',
    options: [
      'Perform abdominal thrusts (Heimlich maneuver)',
      'Perform five back blows followed by five chest thrusts',
      'Perform blind finger sweeps to remove the object',
      'Give the infant water to help dislodge the object',
    ],
    correctAnswer: 1,
    explanation:
      'For a conscious infant with severe FBAO, the correct sequence is: 5 back blows (between the shoulder blades with the infant straddling the forearm, head lower than the chest) followed by 5 chest thrusts (using two fingers on the lower half of the sternum, similar to CPR compressions). Alternate between back blows and chest thrusts until the object is expelled or the infant becomes unresponsive. Abdominal thrusts are NOT used in infants due to the risk of liver and organ damage. NEVER perform blind finger sweeps as this may push the object deeper.',
    tags: ['foreign-body', 'infant-choking', 'pediatric-airway'],
  },
  {
    id: 'pe-011',
    type: 'true-false',
    category: 'Pediatrics',
    difficulty: 'easy',
    question: 'Pediatric patients have a larger tongue relative to their oral cavity compared to adults, which makes them more susceptible to airway obstruction.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Children have a relatively larger tongue and more floppy epiglottis compared to the size of their oral cavity. Additionally, their airway is narrower and more prone to obstruction from secretions, edema, or foreign bodies. Even a small amount of airway swelling in a child (due to the smaller baseline diameter) can significantly reduce airflow (Poiseuille\'s law — resistance is inversely proportional to the fourth power of the radius). This is why pediatric airway management requires extra vigilance.',
    tags: ['pediatric-airway', 'anatomy', 'airway-obstruction'],
  },
  {
    id: 'pe-012',
    type: 'true-false',
    category: 'Pediatrics',
    difficulty: 'medium',
    question: 'When performing chest compressions on a child (1 year to puberty), the compression depth should be approximately 2 inches (5 cm) or one-third the AP diameter of the chest.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. For children (1 year to puberty), the recommended compression depth is at least 2 inches (5 cm) or one-third the anterior-posterior diameter of the chest. For infants, the depth is approximately 1.5 inches (4 cm) or one-third the AP diameter. The key principle for both age groups is compressing at least one-third of the AP diameter of the chest. The compression rate is 100-120 per minute for all ages. Allow full chest recoil between compressions.',
    tags: ['pediatric-cpr', 'compression-depth', 'child'],
  },
  {
    id: 'pe-013',
    type: 'true-false',
    category: 'Pediatrics',
    difficulty: 'medium',
    question: 'Bronchiolitis is a lower respiratory tract infection that primarily affects children under 2 years of age and is most commonly caused by Respiratory Syncytial Virus (RSV).',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Bronchiolitis is an acute inflammatory disease of the lower respiratory tract that primarily affects infants and children under 2 years old, with peak incidence at 2-6 months. RSV (Respiratory Syncytial Virus) is responsible for approximately 60-80% of cases. It presents with wheezing, crackles, tachypnea, nasal flaring, and retractions. Management includes supplemental oxygen, nasal suctioning, maintaining hydration, and monitoring for respiratory failure. In the Philippines, RSV is a significant cause of hospitalization in young children.',
    tags: ['bronchiolitis', 'rsv', 'pediatric-respiratory'],
  },
  {
    id: 'pe-014',
    type: 'true-false',
    category: 'Pediatrics',
    difficulty: 'hard',
    question: 'In pediatric shock, hypotension is an early and reliable sign that should be used as the primary indicator for fluid resuscitation.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. Hypotension is a LATE sign of shock in pediatric patients, not an early one. Children compensate for shock much longer than adults by increasing heart rate and systemic vascular resistance. By the time a child becomes hypotensive, they have typically already lost 25-30% of their blood volume and are in decompensated shock. Early signs of pediatric shock include tachycardia, prolonged capillary refill (>2 seconds), weak peripheral pulses, altered mental status, and mottled/cool skin. The key is to recognize and treat compensated shock before hypotension develops.',
    tags: ['pediatric-shock', 'hypotension', 'compensated-shock'],
  },
  {
    id: 'pe-015',
    type: 'scenario',
    category: 'Pediatrics',
    difficulty: 'medium',
    question: 'You respond to a 2-year-old child who has had a barky cough, low-grade fever, and inspiratory stridor for the past 12 hours. The child is alert, pink, and able to drink fluids. What is the most likely diagnosis and appropriate field management?',
    options: [
      'Epiglottitis – immediate intubation and rapid transport',
      'Croup – humidified oxygen if needed, position of comfort, and transport',
      'Foreign body aspiration – perform abdominal thrusts',
      'Asthma – administer bronchodilator and steroids',
    ],
    correctAnswer: 1,
    explanation:
      'This presentation (barky cough, low-grade fever, inspiratory stridor, gradual onset, and child still able to drink) is classic for croup (laryngotracheobronchitis). Management includes: keeping the child calm (crying worsens stridor), allowing the child to assume a position of comfort (typically upright with parent), administering humidified oxygen if SpO2 is low, and monitoring for worsening respiratory distress. Cool mist may provide symptomatic relief. Unlike epiglottitis, croup rarely causes complete airway obstruction. Transport for evaluation, but this is not typically an immediately life-threatening emergency.',
    tags: ['croup', 'pediatric-respiratory', 'stridor'],
  },
  {
    id: 'pe-016',
    type: 'scenario',
    category: 'Pediatrics',
    difficulty: 'hard',
    question: 'You respond to a 9-month-old infant who was eating crackers and suddenly began coughing vigorously, then became silent and turned blue. The mother is holding the infant. The infant is conscious but cannot cry, has ineffective cough, and is developing cyanosis. What is your immediate action?',
    options: [
      'Perform blind finger sweeps to remove the cracker',
      'Begin CPR immediately',
      'Perform 5 back blows alternating with 5 chest thrusts',
      'Administer abdominal thrusts (Heimlich maneuver)',
    ],
    correctAnswer: 2,
    explanation:
      'This infant has a severe foreign body airway obstruction (unable to cry, ineffective cough, cyanosis). The immediate action is to perform 5 back blows followed by 5 chest thrusts, alternating between the two. Position the infant face-down along your forearm, supporting the head, and deliver 5 firm back blows between the shoulder blades. Then turn the infant over and give 5 chest thrusts using two fingers on the lower sternum. Do NOT perform abdominal thrusts in infants (risk of organ damage). Do NOT perform blind finger sweeps. If the infant becomes unresponsive, begin CPR and look in the mouth before each ventilation cycle.',
    tags: ['infant-choking', 'foreign-body', 'pediatric-emergency'],
  },

  // ==========================================
  // ENVIRONMENTAL EMERGENCIES (EXPANDED)
  // ==========================================
  {
    id: 'ee-007',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'Which of the following best distinguishes heat exhaustion from heat stroke?',
    options: [
      'Heat exhaustion has profuse sweating and normal mental status; heat stroke has altered mental status',
      'Heat exhaustion has a higher body temperature than heat stroke',
      'Heat stroke patients always have dry skin; heat exhaustion patients always have wet skin',
      'Heat exhaustion requires IV fluids; heat stroke can be treated with oral fluids only',
    ],
    correctAnswer: 0,
    explanation:
      'The key distinguishing feature between heat exhaustion and heat stroke is mental status. Heat exhaustion presents with profuse sweating, weakness, nausea, headache, and normal mental status. Heat stroke presents with altered mental status (confusion, seizures, coma), core temperature >40°C (104°F), and may have hot/dry OR hot/wet skin (sweating may still be present in exertional heat stroke). Altered mental status in a hot environment equals heat stroke until proven otherwise and requires aggressive cooling and rapid transport.',
    tags: ['heat-exhaustion', 'heat-stroke', 'differential-diagnosis'],
  },
  {
    id: 'ee-008',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'hard',
    question: 'A climber at high altitude presents with severe headache, ataxia, and altered mental status. What condition is this and what is the treatment?',
    options: [
      'Acute mountain sickness (AMS) – administer oxygen and descend when possible',
      'High altitude cerebral edema (HACE) – immediate descent and supplemental oxygen',
      'High altitude pulmonary edema (HAPE) – administer nifedipine only',
      'Dehydration – administer IV fluids and rest at current altitude',
    ],
    correctAnswer: 1,
    explanation:
      'Ataxia and altered mental status at high altitude indicate High Altitude Cerebral Edema (HACE), a life-threatening condition. HACE is the progression of AMS to cerebral edema. Treatment must include immediate descent (the definitive treatment), supplemental oxygen, and dexamethasone if available. Without descent, HACE can be fatal within 24 hours. Acute Mountain Sickness (AMS) presents with headache, nausea, fatigue but NOT ataxia or altered mental status. HAPE presents primarily with dyspnea at rest, cough, and crackles on auscultation.',
    tags: ['altitude-sickness', 'hace', 'environmental'],
  },
  {
    id: 'ee-009',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A patient is stung by a jellyfish at a Philippine beach. Which of the following is the correct initial management?',
    options: [
      'Apply fresh water to rinse the area',
      'Apply vinegar to the wound to deactivate nematocysts',
      'Rub the area with sand to remove tentacles',
      'Apply a tight tourniquet above the sting',
    ],
    correctAnswer: 1,
    explanation:
      'For most jellyfish stings, the recommended initial treatment is to apply vinegar (acetic acid 4-6%) to the wound to deactivate undischarged nematocysts. After vinegar application, carefully remove visible tentacles with gloved hands or tweezers. Do NOT rinse with fresh water (causes nematocysts to discharge), do NOT rub the area, and do NOT apply a tourniquet. Hot water immersion (45°C/113°F) for 20-45 minutes can provide pain relief after decontamination. In the Philippines, box jellyfish (Cubozoa) stings can be life-threatening and require urgent medical attention.',
    tags: ['jellyfish', 'marine-envenomation', 'philippines'],
  },
  {
    id: 'ee-010',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'easy',
    question: 'The primary goal in managing a patient with severe sunburn is:',
    options: [
      'Apply butter or oil to the burned areas',
      'Cool the burn, relieve pain, and prevent further skin damage',
      'Break any blisters that have formed',
      'Apply ice directly to the most severe areas',
    ],
    correctAnswer: 1,
    explanation:
      'The primary goals in managing sunburn are to cool the skin, relieve pain, and prevent further damage. Use cool (not cold) compresses or cool water, administer pain medication, and keep the skin moisturized with aloe vera or similar products. Do NOT apply butter, oil, or ointments that trap heat. Do NOT break blisters as they provide a natural sterile dressing. Do NOT apply ice directly to the skin as this can cause further tissue damage. Severe sunburn with systemic symptoms (fever, chills, extensive blistering) should be evaluated at a hospital.',
    tags: ['sunburn', 'burn-management', 'environmental'],
  },
  {
    id: 'ee-011',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A patient who has been struck by electricity may present with which of the following unique findings?',
    options: [
      'External burns that accurately reflect the severity of internal injuries',
      'Entrance and exit wounds with potentially severe internal injuries between them',
      'Only superficial burns with no risk of cardiac arrhythmias',
      'Isolated muscle spasms without any other systemic effects',
    ],
    correctAnswer: 1,
    explanation:
      'Electrical injuries often have entrance and exit wounds with potentially severe internal tissue damage (muscle, nerve, vascular) along the path between them. The external burns may appear minor but can mask extensive internal destruction. Electrical injuries can also cause cardiac arrhythmias (including ventricular fibrillation), seizures, fractures from severe muscle contractions, and rhabdomyolysis. All electrical injury patients require cardiac monitoring and transport, even if they appear well initially. The most dangerous current pathway is one that crosses the heart (hand to hand or hand to foot).',
    tags: ['electrical-injury', 'burns', 'environmental'],
  },
  {
    id: 'ee-012',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'hard',
    question: 'In a severely hypothermic patient in cardiac arrest, which of the following statements regarding CPR and defibrillation is correct?',
    options: [
      'Do not start CPR as the cold heart cannot be resuscitated',
      'Provide standard CPR and attempt defibrillation up to 3 times; if unsuccessful, continue CPR during rewarming',
      'Administer all standard cardiac medications at double doses',
      'Withhold all resuscitation efforts until the patient is rewarmed',
    ],
    correctAnswer: 1,
    explanation:
      'For a severely hypothermic patient in cardiac arrest: provide CPR and attempt defibrillation up to 3 times. If the initial shocks are unsuccessful, continue CPR and focus on active rewarming before further defibrillation attempts. Standard medications may be given but at longer intervals (due to slowed metabolism). The rule is "not dead until warm and dead" — patients with severe hypothermia can survive prolonged cardiac arrest with good neurological outcomes. Core temperature must be raised above 30°C before most medications become effective. Withholding resuscitation is inappropriate unless obvious lethal injuries exist or the chest is frozen.',
    tags: ['hypothermia', 'cardiac-arrest', 'resuscitation', 'cpr'],
  },
  {
    id: 'ee-013',
    type: 'true-false',
    category: 'Environmental Emergencies',
    difficulty: 'easy',
    question: 'A patient with a severe hypothermia (core temperature below 30°C/86°F) may appear dead with fixed dilated pupils but can still be resuscitated.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. In severe hypothermia, fixed and dilated pupils, apparent rigor mortis, and even asystole are NOT reliable indicators of death. The hypothermic heart is extremely resistant to ischemia, and the cold temperature reduces metabolic demands, allowing the brain and other organs to tolerate prolonged periods without perfusion. The guiding principle is "not dead until warm and dead" — resuscitation should continue until the patient is rewarmed to near-normal core temperature and still shows no signs of life.',
    tags: ['hypothermia', 'resuscitation', 'death-determination'],
  },
  {
    id: 'ee-014',
    type: 'true-false',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'For a drowning patient who has been submerged in cold water for over 30 minutes, resuscitation should not be attempted.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. Cold water drowning victims, especially children, may survive prolonged submersion with good neurological outcomes due to the diving reflex and hypothermic protection of the brain. The cold water triggers the mammalian diving reflex, which shunts blood to the brain and heart, and hypothermia reduces metabolic demands. There are documented cases of survival after submersion times exceeding 60 minutes in very cold water. Resuscitation should be attempted unless there are obvious signs of death (rigor mortis, decomposition, dependent lividity). The rule is the same as hypothermia: "not dead until warm and dead."',
    tags: ['drowning', 'cold-water', 'resuscitation', 'pediatric'],
  },
  {
    id: 'ee-015',
    type: 'scenario',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A 35-year-old farmer has been working in the fields under the hot sun for 6 hours. He is sweating profusely, complains of headache and nausea, and feels dizzy when standing. His vital signs are: BP 100/70 mmHg, pulse 110 bpm, respiratory rate 22, skin is cool and moist. What is the most likely diagnosis and treatment?',
    options: [
      'Heat stroke – aggressive cooling and rapid transport',
      'Heat exhaustion – move to cool environment, remove clothing, cool fluids if able to swallow, and rest',
      'Heat cramps – administer salt tablets only',
      'Dehydration – administer IV fluids rapidly',
    ],
    correctAnswer: 1,
    explanation:
      'This is heat exhaustion, indicated by profuse sweating, normal mental status, headache, nausea, dizziness, and cool/moist skin. The blood pressure is on the lower side due to volume depletion. Management: move the patient to a cool/shaded environment, remove tight clothing, provide oral fluids (cool water or sports drink) if the patient can swallow, apply cool wet cloths, and fan the patient. If oral fluids cannot be tolerated or vital signs do not improve, administer IV normal saline. Unlike heat stroke, patients with heat exhaustion typically recover with conservative treatment but should still be transported for evaluation if symptoms persist.',
    tags: ['heat-exhaustion', 'heat-emergency', 'field-management'],
  },
  {
    id: 'ee-016',
    type: 'scenario',
    category: 'Environmental Emergencies',
    difficulty: 'hard',
    question: 'You respond to a mountain climbing area where a 28-year-old male is found unresponsive with a core temperature of 28°C (82°F). He has a slow, weak pulse at 30 bpm and very shallow respirations. What is the most appropriate management?',
    options: [
      'Apply hot water bottles directly to the skin and rub extremities vigorously',
      'Handle gently, initiate passive and active external rewarming, provide warm humidified oxygen, and transport',
      'Place the patient in a hot bath to rapidly increase core temperature',
      'Administer large doses of epinephrine to stimulate the heart',
    ],
    correctAnswer: 1,
    explanation:
      'For severe hypothermia (core temp <30°C/86°F), handle the patient very gently as the cold heart is extremely irritable and prone to ventricular fibrillation. Management: remove wet clothing, insulate with warm dry blankets, apply heat packs to the axillae, groin, and neck (not directly on skin), administer warm humidified oxygen (42-46°C), and transport to a facility capable of active core rewarming. Do NOT rub extremities (causes cold blood to return to core, triggering arrhythmias). Do NOT use hot baths (can cause rewarming shock). Do NOT give large doses of medications (metabolism is too slow in hypothermia). Monitor continuously for cardiac arrest.',
    tags: ['severe-hypothermia', 'rewarming', 'environmental'],
  },

  // ==========================================
  // PHARMACOLOGY (EXPANDED)
  // ==========================================
  {
    id: 'ph-008',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'Which route of medication administration generally provides the fastest systemic absorption in emergency situations?',
    options: [
      'Oral',
      'Intramuscular',
      'Intravenous',
      'Subcutaneous',
    ],
    correctAnswer: 2,
    explanation:
      'Intravenous (IV) administration provides the fastest and most reliable systemic absorption because the medication is delivered directly into the bloodstream with 100% bioavailability. The order of absorption speed from fastest to slowest is generally: IV > IO (intraosseous) > IM > sublingual > rectal > subcutaneous > oral > transdermal. In EMS, IV is the preferred route for emergency medications when available. IO is used when IV access cannot be obtained. IM is used for epinephrine in anaphylaxis because it provides reliable absorption in the field.',
    tags: ['medication-routes', 'administration', 'pharmacology'],
  },
  {
    id: 'ph-009',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'easy',
    question: 'What is the difference between epinephrine 1:1,000 and epinephrine 1:10,000?',
    options: [
      '1:1,000 is more dilute than 1:10,000',
      '1:1,000 is 1 mg/mL used IM for anaphylaxis; 1:10,000 is 0.1 mg/mL used IV for cardiac arrest',
      'Both concentrations are interchangeable in any situation',
      '1:10,000 is only used for allergic reactions',
    ],
    correctAnswer: 1,
    explanation:
      'Epinephrine 1:1,000 (1 mg/mL) is the concentrated form used for IM injection in anaphylaxis (0.3-0.5 mg). Epinephrine 1:10,000 (0.1 mg/mL) is the dilute form used for IV push in cardiac arrest (1 mg or 10 mL of the 1:10,000 solution). The ratio represents grams of drug per mL of solution: 1:1,000 means 1 gram per 1,000 mL (1 mg/mL); 1:10,000 means 1 gram per 10,000 mL (0.1 mg/mL). Using the wrong concentration can be fatal — giving 1:1,000 IV push delivers 10 times the intended dose.',
    tags: ['epinephrine', 'concentration', 'medication-safety'],
  },
  {
    id: 'ph-010',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'hard',
    question: 'Which of the following describes a drug interaction where two drugs with similar effects produce a greater combined effect than either alone?',
    options: [
      'Antagonism',
      'Synergism (potentiation)',
      'Tolerance',
      'Idiosyncratic reaction',
    ],
    correctAnswer: 1,
    explanation:
      'Synergism (or potentiation) occurs when two drugs with similar effects produce a combined effect greater than the sum of their individual effects. Example: alcohol and benzodiazepines both cause CNS depression; together they produce severe respiratory depression greater than either alone. Antagonism is when one drug reduces or blocks the effect of another. Tolerance is when repeated dosing requires higher doses for the same effect. Idiosyncratic reactions are unexpected, abnormal responses to a drug. Understanding drug interactions is critical for EMS providers who may administer medications to patients already taking other drugs.',
    tags: ['drug-interactions', 'synergism', 'pharmacology'],
  },
  {
    id: 'ph-011',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'Glucagon is used in the prehospital setting primarily for:',
    options: [
      'Severe allergic reactions when epinephrine is not available',
      'Hypoglycemia in patients who cannot receive oral glucose or IV dextrose',
      'Cardiac arrest to stimulate the heart',
      'Asthma attacks unresponsive to bronchodilators',
    ],
    correctAnswer: 1,
    explanation:
      'Glucagon is used in the prehospital setting primarily for hypoglycemia when the patient cannot swallow (making oral glucose unsafe) and IV access is unavailable for dextrose administration. Glucagon stimulates the liver to release stored glycogen as glucose, raising blood sugar levels. The IM dose is 1 mg for adults. It requires the patient to have adequate glycogen stores, so it may be less effective in malnourished or alcoholic patients. Onset is 5-20 minutes. Side effects include nausea and vomiting.',
    tags: ['glucagon', 'hypoglycemia', 'medication'],
  },
  {
    id: 'ph-012',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'Albuterol (salbutamol) is classified as which type of medication?',
    options: [
      'Corticosteroid',
      'Bronchodilator (beta-2 agonist)',
      'Anticholinergic',
      'Mast cell stabilizer',
    ],
    correctAnswer: 1,
    explanation:
      'Albuterol (salbutamol) is a short-acting beta-2 adrenergic agonist (SABA) bronchodilator. It works by stimulating beta-2 receptors in bronchial smooth muscle, causing relaxation and bronchodilation. It is the primary rescue medication for asthma and COPD exacerbations. Common side effects include tachycardia, tremors, nervousness, and palpitations (due to some beta-1 stimulation). It is typically administered via metered-dose inhaler (MDI) or nebulizer. Ipratropium (Atrovent) is an anticholinergic bronchodilator often used in combination with albuterol.',
    tags: ['albuterol', 'bronchodilator', 'beta-2-agonist', 'respiratory'],
  },
  {
    id: 'ph-013',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'easy',
    question: 'Which of the following IV fluids is considered isotonic and appropriate for initial fluid resuscitation?',
    options: [
      'D5W (5% Dextrose in Water)',
      '0.45% Normal Saline (Half Normal Saline)',
      '0.9% Normal Saline',
      '3% Hypertonic Saline',
    ],
    correctAnswer: 2,
    explanation:
      '0.9% Normal Saline (NS) is an isotonic crystalloid solution and is the most commonly used IV fluid for initial fluid resuscitation in the prehospital setting. Lactated Ringer\'s (LR) is another isotonic option. D5W is hypotonic once the dextrose is metabolized and should NOT be used for fluid resuscitation. 0.45% NS (half normal saline) is hypotonic. 3% hypertonic saline is used in specific situations like severe hyponatremia or traumatic brain injury (to reduce cerebral edema) but not for routine resuscitation.',
    tags: ['iv-fluids', 'isotonic', 'normal-saline', 'resuscitation'],
  },
  {
    id: 'ph-014',
    type: 'mcq',
    category: 'Pharmacology',
    difficulty: 'hard',
    question: 'A medication order reads: "Administer epinephrine 0.3 mg IM." You have a 1:1,000 epinephrine vial containing 1 mg/mL. How many mL should you administer?',
    options: [
      '0.1 mL',
      '0.3 mL',
      '0.5 mL',
      '1.0 mL',
    ],
    correctAnswer: 1,
    explanation:
      'The concentration of 1:1,000 epinephrine is 1 mg/mL. To administer 0.3 mg: 0.3 mg ÷ 1 mg/mL = 0.3 mL. This is the standard IM dose for anaphylaxis in adults (0.3-0.5 mg). For a child, the dose is 0.01 mg/kg (minimum 0.1 mg). An auto-injector (EpiPen) delivers a fixed dose of 0.3 mg (adult) or 0.15 mg (pediatric). Accurate dosage calculation is essential — errors can lead to inadequate treatment or dangerous overdose. Always double-check calculations and verify the concentration before administration.',
    tags: ['dosage-calculation', 'epinephrine', 'medication-math'],
  },
  {
    id: 'ph-015',
    type: 'true-false',
    category: 'Pharmacology',
    difficulty: 'easy',
    question: 'Sublingual medication administration involves placing the medication under the tongue for absorption through the mucous membranes.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Sublingual (SL) administration involves placing medication under the tongue where it is absorbed through the highly vascular sublingual mucosa directly into the bloodstream, bypassing the gastrointestinal tract and first-pass metabolism in the liver. This provides faster onset than oral administration. Common sublingual medications in EMS include nitroglycerin (for chest pain) and some formulations of glucose. Patients should be instructed not to swallow the medication and to let it dissolve completely.',
    tags: ['sublingual', 'medication-administration', 'route'],
  },
  {
    id: 'ph-016',
    type: 'true-false',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'Nitroglycerin tablets should be stored in a warm, bright place to maintain potency.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. Nitroglycerin tablets are very sensitive to light, heat, and moisture. They should be stored in the original amber glass container, tightly capped, at room temperature, and away from light. Nitroglycerin loses potency over time once the bottle is opened — it should be replaced every 3-6 months after opening. Patients should not carry tablets loosely in pill boxes or pockets. If a patient reports no relief from their nitroglycerin, consider that the medication may have lost potency. Always check the expiration date and storage conditions.',
    tags: ['nitroglycerin', 'medication-storage', 'pharmacology'],
  },
  {
    id: 'ph-017',
    type: 'true-false',
    category: 'Pharmacology',
    difficulty: 'hard',
    question: 'Naloxone (Narcan) is a competitive antagonist at opioid receptors and can reverse respiratory depression caused by opioid overdose.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Naloxone (Narcan) is a competitive opioid receptor antagonist that rapidly reverses the effects of opioids including respiratory depression, sedation, and hypotension. It competes with opioids for binding at mu, kappa, and delta receptors. It can be administered IV, IM, or intranasally. The dose is typically 0.4-2 mg IV/IM, repeated as needed. Important considerations: the half-life of naloxone (30-90 minutes) may be shorter than the opioid, so patients can re-sedate after initial reversal. Always transport patients who receive naloxone, even if they improve. Naloxone has no effect in non-opioid overdoses.',
    tags: ['naloxone', 'narcan', 'opioid-overdose', 'antagonist'],
  },
  {
    id: 'ph-018',
    type: 'scenario',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'A 60-year-old male with chest pain has taken 3 doses of his prescribed nitroglycerin over the past 15 minutes with no relief. His blood pressure is 130/85 mmHg. What should you do?',
    options: [
      'Administer another dose of nitroglycerin since his blood pressure is adequate',
      'Administer aspirin 162-325 mg chewed, oxygen if SpO2 <94%, and transport immediately — this may be an acute MI',
      'Tell him to take a fourth dose and wait another 5 minutes',
      'Advise him to drive himself to the hospital',
    ],
    correctAnswer: 1,
    explanation:
      'When a patient has taken 3 doses of nitroglycerin (the maximum recommended prehospital dose) without relief, the chest pain may indicate an acute myocardial infarction rather than simple angina. The next steps are: administer aspirin (162-325 mg chewed), provide supplemental oxygen if SpO2 is below 94%, and transport immediately. Do not administer additional nitroglycerin beyond the recommended 3 doses without medical direction. This patient meets criteria for a suspected STEMI/ACS and should be transported to a PCI-capable facility. Time is muscle.',
    tags: ['nitroglycerin', 'chest-pain', 'ami', 'medication'],
  },

  // ==========================================
  // EMS OPERATIONS (EXPANDED)
  // ==========================================
  {
    id: 'op-009',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'medium',
    question: 'When using radio communication in EMS, which of the following is the correct procedure?',
    options: [
      'Use codes and signals to keep communications private from the public',
      'Press the transmit button, pause briefly, then speak clearly using plain language',
      'Speak as quickly as possible to minimize airtime usage',
      'Use medical jargon extensively to appear professional',
    ],
    correctAnswer: 1,
    explanation:
      'Correct radio procedure: listen before transmitting to avoid stepping on other communications, press the transmit button and pause briefly before speaking (to avoid cutting off the first word), speak clearly and slowly in plain language, and keep transmissions concise. Avoid using codes (use plain language as per NIMS/ICS standards), avoid medical jargon that may be misunderstood, and confirm receipt of important information. Standard format includes: your unit ID, the called unit ID, your message, and "over" or "out" as appropriate.',
    tags: ['radio-communication', 'ems-operations', 'communication'],
  },
  {
    id: 'op-010',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'easy',
    question: 'The Patient Care Report (PCR) serves all of the following purposes EXCEPT:',
    options: [
      'Legal documentation of the care provided',
      'Continuity of care for the receiving hospital',
      'Billing and reimbursement purposes',
      'A replacement for verbal handoff communication',
    ],
    correctAnswer: 3,
    explanation:
      'A PCR does NOT replace a verbal handoff communication. Both are essential — the verbal report provides immediate, critical information to the receiving staff, while the PCR provides comprehensive, documented details. The PCR serves as a legal medical record, provides continuity of care, supports quality improvement, enables data collection and research, and is used for billing. PCRs should be accurate, objective, timely, and thorough. Document what you see, what you do, and the patient\'s response to interventions.',
    tags: ['pcr', 'documentation', 'ems-operations', 'legal'],
  },
  {
    id: 'op-011',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'hard',
    question: 'When responding to a hazardous materials incident, the EMS provider should stage the ambulance:',
    options: [
      'As close as possible to the incident for rapid patient access',
      'Uphill and upwind at a minimum safe distance as determined by the Hazmat guide',
      'Downwind to quickly detect any toxic odors',
      'At the nearest hospital for rapid patient transport',
    ],
    correctAnswer: 1,
    explanation:
      'At a hazardous materials incident, EMS should stage uphill and upwind at a safe distance to avoid exposure to toxic substances. The minimum safe distance is determined by the Emergency Response Guidebook (ERG) or Hazmat reference. Never approach the scene until it has been assessed and declared safe by Hazmat personnel. EMS providers are not trained or equipped to enter Hazmat hot zones. Patient decontamination must occur before treatment in the warm zone. The Incident Command System should be established, and a safety officer should be designated.',
    tags: ['hazardous-materials', 'hazmat', 'scene-safety', 'staging'],
  },
  {
    id: 'op-012',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'medium',
    question: 'When parking the ambulance at the scene of a motor vehicle crash on a highway, which of the following is the recommended practice?',
    options: [
      'Park as close to the damaged vehicles as possible to minimize carrying distance',
      'Park 50-100 feet before the crash scene to create a safety buffer (fend-off position)',
      'Park on the opposite side of the highway to avoid traffic',
      'Turn off all lights to avoid distracting other drivers',
    ],
    correctAnswer: 1,
    explanation:
      'The recommended practice is to park the ambulance 50-100 feet (15-30 meters) before the crash scene in the "fend-off" position, angled to protect the work area. This creates a safety buffer zone, and the ambulance itself serves as a barrier to protect providers from oncoming traffic. All warning lights should remain on. Other safety measures include: placing flares or traffic cones, wearing reflective vests, and positioning a look-out for approaching traffic. Never turn your back to traffic while working on a highway scene.',
    tags: ['ambulance-positioning', 'scene-safety', 'highway-safety'],
  },
  {
    id: 'op-013',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'easy',
    question: 'Standard precautions (universal precautions) require EMS providers to:',
    options: [
      'Wear full protective equipment including respirator for every call',
      'Treat all blood and body fluids as potentially infectious',
      'Only wear gloves when the patient has a known infectious disease',
      'Avoid contact with all patients who appear ill',
    ],
    correctAnswer: 1,
    explanation:
      'Standard precautions (formerly universal precautions) require treating ALL blood and body fluids as potentially infectious, regardless of the perceived risk. This means wearing gloves for every patient encounter, and adding masks, eye protection, and gowns based on the anticipated exposure. You cannot tell by looking at a patient whether they have an infectious disease (HIV, hepatitis, etc.). Standard precautions protect both the provider and the patient. Hand hygiene is the single most important measure for preventing infection transmission.',
    tags: ['standard-precautions', 'infection-control', 'ppe'],
  },
  {
    id: 'op-014',
    type: 'mcq',
    category: 'EMS Operations',
    difficulty: 'medium',
    question: 'In a mass casualty incident (MCI), the primary purpose of triage is to:',
    options: [
      'Determine the exact diagnosis for each patient',
      'Provide complete treatment to each patient before moving to the next',
      'Sort patients based on severity of injury to prioritize treatment and transport',
      'Identify the deceased and focus resources on them',
    ],
    correctAnswer: 2,
    explanation:
      'The primary purpose of triage in an MCI is to sort patients based on the severity of their injuries to determine the order of treatment and transport. Triage means "to sort" — it is a process of prioritization when resources are limited. The goal is to do the greatest good for the greatest number of patients. This may mean that some patients with minor injuries wait while those with life-threatening but treatable conditions receive care first. The START triage system uses four categories: Immediate (Red), Delayed (Yellow), Minor (Green), and Expectant (Black).',
    tags: ['triage', 'mci', 'mass-casualty', 'prioritization'],
  },
  {
    id: 'op-015',
    type: 'true-false',
    category: 'EMS Operations',
    difficulty: 'easy',
    question: 'Bloodborne pathogens can be transmitted through intact skin contact with infected blood.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. Bloodborne pathogens (HIV, Hepatitis B, Hepatitis C) cannot penetrate intact skin. Transmission requires the pathogen to enter through mucous membranes (eyes, nose, mouth), open skin lesions, cuts, abrasions, or needlestick injuries. However, even small breaks in the skin that are not visible can serve as entry points. This is why standard precautions and proper PPE are essential — gloves protect against contact, and eye protection prevents splash exposure to mucous membranes. If an exposure occurs, wash the area immediately and report it to your supervisor for post-exposure prophylaxis.',
    tags: ['bloodborne-pathogens', 'infection-control', 'transmission'],
  },
  {
    id: 'op-016',
    type: 'true-false',
    category: 'EMS Operations',
    difficulty: 'medium',
    question: 'Patient confidentiality must be maintained during radio communications, and patient names should not be transmitted over open frequencies.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Patient confidentiality extends to all forms of communication, including radio transmissions. Patient names and other identifying information should not be broadcast over open radio frequencies that can be monitored by the public. Use the patient\'s condition and medical information (without identifiers) for radio reports. This is consistent with data privacy laws (such as the Data Privacy Act of 2012 in the Philippines) and HIPAA-equivalent regulations. Cell phones or secure communication channels should be used for transmitting sensitive patient information.',
    tags: ['patient-confidentiality', 'radio-communication', 'hipaa', 'privacy'],
  },
  {
    id: 'op-017',
    type: 'true-false',
    category: 'EMS Operations',
    difficulty: 'hard',
    question: 'In the Incident Command System (ICS), the span of control for any supervisor should generally not exceed 7 subordinates, with the optimal range being 3-5.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. ICS recommends that the span of control for any supervisor should range from 3 to 7 subordinates, with 5 being optimal. This ensures effective management, communication, and supervision. If the span of control exceeds 7, the organization should be expanded by adding additional supervisory positions or dividing into smaller groups/branches. Conversely, if a supervisor has fewer than 3 subordinates, consideration should be given to consolidating positions. This principle applies at all levels of the ICS structure, from the Incident Commander down to individual unit leaders.',
    tags: ['ics', 'span-of-control', 'incident-command'],
  },
  {
    id: 'op-018',
    type: 'scenario',
    category: 'EMS Operations',
    difficulty: 'hard',
    question: 'You arrive first at the scene of a bus accident with approximately 20 injured passengers. Several are screaming, one is lying motionless, and two others appear to have serious bleeding. What should be your FIRST action?',
    options: [
      'Immediately begin treating the most seriously injured patient',
      'Establish incident command, request additional resources, and begin triage',
      'Start transporting patients to the hospital one at a time',
      'Wait for additional units before taking any action',
    ],
    correctAnswer: 1,
    explanation:
      'The first arriving unit should establish incident command, request additional resources (MCI activation), and begin the triage process. The first arriving provider becomes the Incident Commander until relieved. Key actions: 1) Scene safety and size-up, 2) Establish ICS and request resources, 3) Begin triage using START, 4) Assign roles as additional providers arrive. Do NOT begin treating individual patients — this is an MCI, and the goal is the greatest good for the greatest number. The motionless patient and bleeding patients will be identified during rapid triage and prioritized accordingly.',
    tags: ['mci', 'incident-command', 'triage', 'bus-accident'],
  },

  // ==========================================
  // PATIENT ASSESSMENT (EXPANDED)
  // ==========================================
  {
    id: 'pa-014',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'A patient with cool, pale, and moist skin is most likely experiencing:',
    options: [
      'Heat stroke',
      'Shock (hypoperfusion)',
      'Fever',
      'Normal thermoregulation',
    ],
    correctAnswer: 1,
    explanation:
      'Cool, pale, and moist (clammy) skin is a classic sign of shock (hypoperfusion). In shock, the body redirects blood flow from the skin to vital organs (brain, heart, kidneys), causing vasoconstriction in the periphery. This results in cool, pale skin. Diaphoresis (sweating) occurs due to sympathetic nervous system activation (fight-or-flight response). Heat stroke typically presents with hot, dry skin. Fever causes warm, flushed skin. Skin assessment is a crucial component of the circulatory assessment during the primary survey.',
    tags: ['skin-assessment', 'shock', 'signs-and-symptoms'],
  },
  {
    id: 'pa-015',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'hard',
    question: 'A trauma patient presents with hypotension, jugular venous distension, and muffled heart sounds. This triad is known as:',
    options: [
      'Cushing\'s triad',
      'Beck\'s triad',
      'Virchow\'s triad',
      'Charcot\'s triad',
    ],
    correctAnswer: 1,
    explanation:
      'Beck\'s triad consists of hypotension, jugular venous distension (JVD), and muffled heart sounds. It is the classic presentation of cardiac tamponade, where fluid accumulates in the pericardial sac, compressing the heart and preventing proper filling. Cushing\'s triad (hypertension, bradycardia, irregular respirations) indicates increased ICP. Virchow\'s triad (stasis, hypercoagulability, endothelial injury) describes factors contributing to thrombosis. Charcot\'s triad (fever, jaundice, right upper quadrant pain) is seen in cholangitis.',
    tags: ['becks-triad', 'cardiac-tamponade', 'differential-diagnosis'],
  },
  {
    id: 'pa-016',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'Capillary refill time greater than 2 seconds in an adult may indicate:',
    options: [
      'Normal peripheral circulation',
      'Poor peripheral perfusion or hypothermia',
      'Hypertension',
      'Hyperthermia',
    ],
    correctAnswer: 1,
    explanation:
      'A capillary refill time (CRT) greater than 2 seconds in a normothermic adult may indicate poor peripheral perfusion, which can be caused by shock, dehydration, hypothermia, or peripheral vascular disease. CRT is assessed by pressing on the nail bed until it blanches, releasing, and timing the return of color. While CRT is more useful in pediatric assessment, it can provide information about peripheral perfusion in adults as well. However, it should not be used in isolation — always assess it alongside other vital signs and clinical findings. Environmental factors (cold temperature) can prolong CRT without indicating shock.',
    tags: ['capillary-refill', 'perfusion', 'assessment'],
  },
  {
    id: 'pa-017',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'easy',
    question: 'What is the normal resting heart rate for a healthy adult?',
    options: [
      '40-60 bpm',
      '60-100 bpm',
      '100-120 bpm',
      '120-140 bpm',
    ],
    correctAnswer: 1,
    explanation:
      'The normal resting heart rate for a healthy adult is 60-100 beats per minute. Rates below 60 bpm are considered bradycardia (may be normal in well-trained athletes). Rates above 100 bpm at rest are considered tachycardia. Heart rate should be assessed for a full 60 seconds for accuracy, especially when the rhythm is irregular. In EMS, always consider the heart rate in context — a heart rate of 55 in a sleeping patient may be normal, while a heart rate of 110 in a resting, distressed patient may indicate significant pathology.',
    tags: ['heart-rate', 'vital-signs', 'normal-values'],
  },
  {
    id: 'pa-018',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'When auscultating breath sounds, absent breath sounds on one side of the chest suggests:',
    options: [
      'Pneumonia on the affected side',
      'Pneumothorax or hemothorax on the affected side',
      'Asthma',
      'Normal finding in some patients',
    ],
    correctAnswer: 1,
    explanation:
      'Absent or significantly decreased breath sounds on one side suggest pneumothorax (air in the pleural space) or hemothorax (blood in the pleural space) on the affected side, which prevents the lung from expanding. Other causes include pleural effusion or mainstem bronchus intubation (if the ET tube is too deep). In a trauma patient with hypotension and absent breath sounds on one side, tension pneumothorax must be considered a life-threatening emergency requiring needle decompression. Bilateral absent breath sounds in a cardiac arrest patient may indicate esophageal intubation or bilateral pneumothorax.',
    tags: ['breath-sounds', 'pneumothorax', 'chest-assessment'],
  },
  {
    id: 'pa-019',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'hard',
    question: 'A patient complains of pain in the right upper quadrant (RUQ) of the abdomen. Which organ is LEAST likely to be the source?',
    options: [
      'Liver',
      'Gallbladder',
      'Spleen',
      'Hepatic flexure of the colon',
    ],
    correctAnswer: 2,
    explanation:
      'The spleen is located in the left upper quadrant (LUQ), not the RUQ. The RUQ contains the liver, gallbladder, portion of the pancreas, hepatic flexure of the colon, right kidney, and right adrenal gland. RUQ pain is commonly associated with gallbladder disease (cholecystitis), hepatitis, liver abscess, or right kidney infection. Understanding abdominal quadrant anatomy is essential for accurate assessment and communication. The four quadrants are divided by a vertical and horizontal line through the umbilicus: RUQ, LUQ, RLQ, and LLQ.',
    tags: ['abdominal-assessment', 'anatomy', 'quadrants'],
  },
  {
    id: 'pa-020',
    type: 'true-false',
    category: 'Patient Assessment',
    difficulty: 'easy',
    question: 'The chief complaint is the primary reason the patient called for help and should be documented in the patient\'s own words.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. The chief complaint should be documented using the patient\'s own words (in quotation marks when possible) to avoid interpretation bias. For example, if a patient says "I feel like an elephant is sitting on my chest," document exactly that rather than "chest pain." The chief complaint establishes the focus for the rest of the assessment and helps guide differential diagnosis. It should be concise but descriptive. Along with the chief complaint, note the onset time and duration.',
    tags: ['chief-complaint', 'documentation', 'patient-assessment'],
  },
  {
    id: 'pa-021',
    type: 'true-false',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'A narrow pulse pressure (difference between systolic and diastolic BP less than 25 mmHg) may indicate cardiac tamponade or significant blood loss.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. A narrow pulse pressure (less than 25-30 mmHg difference between systolic and diastolic) indicates reduced stroke volume and can be caused by cardiac tamponade, significant hemorrhage/hypovolemia, aortic stenosis, or heart failure. In hemorrhage, the body compensates by increasing systemic vascular resistance (raising diastolic pressure) while stroke volume decreases (lowering systolic pressure), narrowing the pulse pressure. Conversely, a wide pulse pressure (>40 mmHg) may indicate aortic regurgitation, hyperthyroidism, or increased intracranial pressure (Cushing\'s reflex).',
    tags: ['pulse-pressure', 'vital-signs', 'hemorrhage'],
  },
  {
    id: 'pa-022',
    type: 'true-false',
    category: 'Patient Assessment',
    difficulty: 'hard',
    question: 'Pulsus paradoxus (a drop in systolic blood pressure greater than 10 mmHg during inspiration) is a normal finding in healthy adults.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. A small decrease in systolic BP during inspiration (up to 10 mmHg) is normal due to decreased intrathoracic pressure during inspiration reducing venous return. However, pulsus paradoxus — defined as a drop in systolic BP greater than 10 mmHg during inspiration — is abnormal and suggests cardiac tamponade, severe asthma, COPD, or constrictive pericarditis. It occurs when the increased venous return during inspiration causes the interventricular septum to shift, reducing left ventricular output. This is an important clinical finding that can help identify life-threatening conditions.',
    tags: ['pulsus-paradoxus', 'cardiac-tamponade', 'vital-signs'],
  },
  {
    id: 'pa-023',
    type: 'scenario',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'You respond to a 70-year-old female who fell in her bathroom. She is confused, her skin is cool and clammy, pulse is 110 bpm, BP is 88/60 mmHg, and respiratory rate is 24. What do these findings indicate?',
    options: [
      'Normal aging changes',
      'Shock (compensated or decompensated)',
      'Anxiety attack',
      'Mild dehydration that can wait for a doctor\'s appointment',
    ],
    correctAnswer: 1,
    explanation:
      'These findings — tachycardia (110 bpm), hypotension (88/60), tachypnea (24), cool clammy skin, and altered mental status — indicate shock. The hypotension suggests decompensated shock (the body can no longer compensate). In elderly patients, even a minor fall can cause significant bleeding (especially if on anticoagulants). Possible causes include hemorrhage from the fall, hip/pelvic fracture with internal bleeding, or a medical event (stroke, cardiac event) that caused the fall. Immediate management: high-flow oxygen, IV access, fluid resuscitation, and rapid transport. This is a critical patient.',
    tags: ['shock', 'geriatric', 'fall', 'assessment'],
  },

  // ==========================================
  // AIRWAY MANAGEMENT (EXPANDED)
  // ==========================================
  {
    id: 'aw-009',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'medium',
    question: 'Which oxygen delivery device can provide the highest concentration of oxygen to a spontaneously breathing patient?',
    options: [
      'Nasal cannula',
      'Simple face mask',
      'Venturi mask',
      'Non-rebreather mask',
    ],
    correctAnswer: 3,
    explanation:
      'A non-rebreather mask (NRB) can deliver the highest concentration of oxygen to a spontaneously breathing patient — up to 90-95% at flow rates of 10-15 LPM. It features a reservoir bag and one-way valves that prevent rebreathing of exhaled gases. Nasal cannula provides 24-44% at 1-6 LPM. Simple face mask provides 40-60% at 6-10 LPM. Venturi mask provides precise concentrations (24-50%) using color-coded adapters. For patients requiring high-flow oxygen in the field, the NRB is the device of choice.',
    tags: ['oxygen-delivery', 'non-rebreather', 'oxygen-therapy'],
  },
  {
    id: 'aw-010',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'easy',
    question: 'A nasal cannula is typically set at what flow rate for an adult patient?',
    options: [
      '1-6 liters per minute',
      '6-10 liters per minute',
      '10-15 liters per minute',
      '15-25 liters per minute',
    ],
    correctAnswer: 0,
    explanation:
      'A nasal cannula is typically set at 1-6 liters per minute for adult patients, providing approximately 24-44% FiO2. A general rule is that each liter per minute adds about 4% oxygen: 1 LPM ≈ 24%, 2 LPM ≈ 28%, 3 LPM ≈ 32%, 4 LPM ≈ 36%, 5 LPM ≈ 40%, 6 LPM ≈ 44%. Flow rates above 6 LPM do not significantly increase FiO2 and may cause nasal dryness and discomfort. Nasal cannula is appropriate for patients with mild hypoxemia or those who cannot tolerate a face mask.',
    tags: ['nasal-cannula', 'oxygen-therapy', 'flow-rate'],
  },
  {
    id: 'aw-011',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'hard',
    question: 'When a patient requires the highest possible oxygen concentration and is breathing spontaneously but inadequately, the best approach is:',
    options: [
      'Apply a non-rebreather mask at 15 LPM',
      'Use a BVM with supplemental oxygen at 15 LPM',
      'Apply a nasal cannula at 6 LPM',
      'Use a simple face mask at 10 LPM',
    ],
    correctAnswer: 1,
    explanation:
      'When a patient is breathing spontaneously but inadequately (shallow, slow, or ineffective), a BVM with supplemental oxygen provides the highest possible oxygen concentration (nearly 100%) and allows the provider to assist ventilation. A non-rebreather delivers up to 95% oxygen but only works if the patient is breathing adequately on their own. If the patient\'s respiratory effort is insufficient, the NRB cannot compensate. The BVM can be used to supplement the patient\'s own breaths (assisted ventilation) or provide full ventilation if needed. Always attach supplemental oxygen to the BVM reservoir.',
    tags: ['bvm', 'oxygen-delivery', 'assisted-ventilation'],
  },
  {
    id: 'aw-012',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'medium',
    question: 'The Sellick maneuver (cricoid pressure) is applied to:',
    options: [
      'Open the airway in a patient with a suspected spinal injury',
      'Compress the esophagus to reduce gastric distension during ventilation',
      'Facilitate insertion of a nasogastric tube',
      'Assess for tracheal deviation in tension pneumothorax',
    ],
    correctAnswer: 1,
    explanation:
      'The Sellick maneuver (cricoid pressure) involves applying firm backward pressure on the cricoid cartilage to compress the esophagus against the vertebral body. This is intended to prevent gastric inflation during positive pressure ventilation and reduce the risk of aspiration. However, current evidence questions its effectiveness, and it may make BVM ventilation more difficult. It should be released if the patient vomits or if it causes difficulty with ventilation or intubation. Cricoid pressure is not recommended during CPR.',
    tags: ['cricoid-pressure', 'sellick-maneuver', 'airway-management'],
  },
  {
    id: 'aw-013',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'medium',
    question: 'Which of the following is the most reliable method for confirming endotracheal tube placement in the field?',
    options: [
      'Auscultation of breath sounds only',
      'Chest rise visualization only',
      'Quantitative waveform capnography (end-tidal CO2)',
      'Fogging in the ET tube',
    ],
    correctAnswer: 2,
    explanation:
      'Quantitative waveform capnography (end-tidal CO2 monitoring) is the most reliable and recommended method for confirming and continuously monitoring endotracheal tube placement. It provides real-time feedback and a characteristic waveform that confirms tracheal placement. Auscultation and chest rise should also be assessed but are less reliable — right mainstem intubation or esophageal intubation can be missed with auscultation alone. Fogging in the ET tube is unreliable. Colorimetric CO2 detectors are an alternative when waveform capnography is not available. Capnography is the gold standard for tube confirmation.',
    tags: ['capnography', 'et-tube', 'tube-confirmation', 'airway'],
  },
  {
    id: 'aw-014',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'easy',
    question: 'The recovery position is used for which type of patient?',
    options: [
      'Unresponsive patients who are breathing and have no suspected spinal injury',
      'Patients in cardiac arrest',
      'Conscious patients with chest pain',
      'Patients with suspected cervical spine injury',
    ],
    correctAnswer: 0,
    explanation:
      'The recovery position (lateral recumbent position) is used for unresponsive patients who are breathing adequately and have no suspected spinal injury. It helps maintain a patent airway by allowing gravity to drain fluids (saliva, vomit, blood) from the mouth and preventing the tongue from falling back. To place a patient in recovery position: roll them onto their side, extend the arm nearest the ground forward, bend the upper knee to stabilize, and tilt the head back slightly. Patients with suspected spinal injuries should be immobilized, not placed in the recovery position unless they are vomiting.',
    tags: ['recovery-position', 'airway', 'unresponsive-patient'],
  },
  {
    id: 'aw-015',
    type: 'true-false',
    category: 'Airway Management',
    difficulty: 'medium',
    question: 'A pocket face mask provides more effective ventilation than a BVM when used by a single rescuer.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. When used by a single rescuer, a BVM is actually difficult to use effectively because one hand must form a seal while the other squeezes the bag, making it hard to maintain both adequate seal and adequate tidal volume. However, a pocket face mask is easier for a single rescuer because the rescuer can use both hands to form a seal and provide breaths by exhaling through the one-way valve. The BVM is most effective with two rescuers — one maintains the seal and airway while the other squeezes the bag. Both devices are important in EMS; the choice depends on the situation and available personnel.',
    tags: ['pocket-mask', 'bvm', 'ventilation', 'rescue-breathing'],
  },
  {
    id: 'aw-016',
    type: 'true-false',
    category: 'Airway Management',
    difficulty: 'easy',
    question: 'An OPA can be safely used in a conscious, alert patient with an intact gag reflex.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. An Oropharyngeal Airway (OPA) is contraindicated in conscious patients with an intact gag reflex. Inserting an OPA in such patients will stimulate the gag reflex, potentially causing vomiting and aspiration — which would worsen the airway situation. If the patient has a gag reflex but needs airway support, use a Nasopharyngeal Airway (NPA) instead, which does not stimulate the oropharyngeal reflex. The OPA is only appropriate for unresponsive patients without a gag reflex.',
    tags: ['opa', 'contraindication', 'gag-reflex', 'airway'],
  },
  {
    id: 'aw-017',
    type: 'scenario',
    category: 'Airway Management',
    difficulty: 'hard',
    question: 'You are treating an unresponsive patient with facial trauma and significant bleeding from the mouth and nose. Attempts at orotracheal intubation have failed twice. The patient\'s SpO2 is dropping below 80%. What is the most appropriate next step?',
    options: [
      'Attempt a third intubation with a different laryngoscope blade',
      'Ventilate with a BVM with suction available, and consider a surgical airway if unable to oxygenate',
      'Place the patient in the recovery position and wait for ALS',
      'Administer naloxone in case this is an opioid overdose',
    ],
    correctAnswer: 1,
    explanation:
      'After failed intubation attempts in a patient with significant facial trauma and dropping SpO2, the priority is to oxygenate the patient by any means possible. Ventilate with a BVM while using suction to manage the bleeding. Two-person BVM technique with an NPA (not OPA, as there may be facial fractures) may provide adequate ventilation. If BVM ventilation fails (the "can\'t intubate, can\'t ventilate" scenario), a surgical airway (cricothyrotomy) may be necessary as a last resort. Per the difficult airway algorithm: failed intubation → BVM → if BVM fails → supraglottic airway → if that fails → surgical airway. Always have a backup plan.',
    tags: ['difficult-airway', 'facial-trauma', 'surgical-airway'],
  },
  {
    id: 'aw-018',
    type: 'scenario',
    category: 'Airway Management',
    difficulty: 'medium',
    question: 'A 45-year-old patient with COPD is receiving oxygen via nasal cannula at 4 LPM. You note the patient is becoming drowsy and breathing more slowly. What is the likely cause and correct action?',
    options: [
      'The patient is improving and becoming relaxed — continue current treatment',
      'The oxygen may be suppressing the hypoxic drive — reduce oxygen flow and monitor closely',
      'The patient is having a stroke — increase oxygen and transport immediately',
      'The patient needs a higher flow of oxygen — switch to a non-rebreather',
    ],
    correctAnswer: 1,
    explanation:
      'In some patients with severe COPD, the respiratory drive becomes dependent on low oxygen levels (hypoxic drive) rather than CO2 levels. When high-flow oxygen is administered, it may remove the hypoxic stimulus to breathe, causing hypoventilation and CO2 retention (carbon dioxide narcosis). However, this should NEVER deter you from giving oxygen to a hypoxic patient. The correct approach is to titrate oxygen to maintain SpO2 at 88-92% for COPD patients, monitor closely, and assist ventilation if needed. If the patient becomes drowsy with slowed breathing, reduce the oxygen flow rate while still maintaining adequate saturation, and be prepared to assist ventilations.',
    tags: ['copd', 'hypoxic-drive', 'oxygen-therapy'],
  },

  // ==========================================
  // CARDIAC EMERGENCIES (EXPANDED)
  // ==========================================
  {
    id: 'ce-010',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'When placing AED pads on an adult patient, the correct placement is:',
    options: [
      'Both pads on the front of the chest, directly over the heart',
      'One pad on the upper right chest below the clavicle, one on the lower left side below the armpit',
      'One pad on the front of the chest, one on the back between the shoulder blades',
      'Both pads on the patient\'s back',
    ],
    correctAnswer: 1,
    explanation:
      'The standard AED pad placement for adults is: one pad on the upper right chest (just below the right clavicle) and one pad on the lower left side (lateral to the left nipple, below the armpit). This allows the electrical current to pass through the heart. Alternative placement (anterior-posterior) may be used if the standard position is not possible (e.g., pacemaker, medication patch). For children, use pediatric pads if available, and place one in the center of the chest and one on the center of the back if the child is small. Never place adult and pediatric pads together.',
    tags: ['aed', 'pad-placement', 'defibrillation'],
  },
  {
    id: 'ce-011',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'hard',
    question: 'Pulseless Electrical Activity (PEA) is characterized by:',
    options: [
      'Organized electrical activity on the monitor with a strong palpable pulse',
      'Absence of electrical activity on the monitor with no pulse',
      'Organized electrical activity on the monitor with no palpable pulse',
      'Chaotic, irregular electrical activity with a weak pulse',
    ],
    correctAnswer: 2,
    explanation:
      'Pulseless Electrical Activity (PEA) is characterized by organized electrical activity (a rhythm that should produce a pulse) on the cardiac monitor but no palpable pulse. The heart has electrical activity but fails to generate effective mechanical contraction. Common causes of PEA are remembered by the H\'s and T\'s: Hypovolemia, Hypoxia, Hydrogen ion (acidosis), Hypo/Hyperkalemia, Hypothermia; Tension pneumothorax, Tamponade, Toxins, Thrombosis (pulmonary), Thrombosis (coronary). PEA is treated with high-quality CPR, epinephrine, and identifying and treating the reversible cause.',
    tags: ['pea', 'cardiac-arrest', 'hs-and-ts'],
  },
  {
    id: 'ce-012',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'easy',
    question: 'After return of spontaneous circulation (ROSC), the patient should be monitored for:',
    options: [
      'Only chest pain — other symptoms are not relevant post-arrest',
      'Airway, breathing, circulation, and potential re-arrest; transport to a cardiac center',
      'Immediate discharge from the scene',
      'Administration of beta-blockers only',
    ],
    correctAnswer: 1,
    explanation:
      'After ROSC, patients require close monitoring for airway, breathing, and circulation stability, as re-arrest is common. Key post-ROSC actions: maintain SpO2 ≥94% (avoid hyperoxia — titrate oxygen down), maintain blood pressure (SBP >90 mmHg), monitor cardiac rhythm, obtain 12-lead ECG, and transport to a PCI-capable center if STEMI is identified. Avoid hyperventilation (target 10 breaths/min), maintain target temperature management, and reassess frequently. The post-cardiac arrest period is critical, and these patients are at high risk for deterioration.',
    tags: ['rosc', 'post-cardiac-arrest', 'monitoring'],
  },
  {
    id: 'ce-013',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'The key difference between angina pectoris and acute myocardial infarction is:',
    options: [
      'Angina always causes permanent heart damage while MI does not',
      'Angina is typically relieved by rest or nitroglycerin; MI is not and causes heart muscle death',
      'Angina only occurs in elderly patients; MI occurs at any age',
      'Angina produces ST elevation on ECG; MI does not',
    ],
    correctAnswer: 1,
    explanation:
      'Angina pectoris is temporary chest pain caused by reduced blood flow to the heart muscle that is typically relieved by rest or nitroglycerin within 5-15 minutes. It does not cause permanent heart damage. Acute myocardial infarction (MI) involves complete coronary artery occlusion resulting in heart muscle death (necrosis), and the pain is not relieved by rest or nitroglycerin. MI may show ST elevation (STEMI) or other ECG changes on 12-lead ECG. In the field, treat all chest pain as potentially life-threatening until proven otherwise, as it can be difficult to distinguish between the two.',
    tags: ['angina', 'mi', 'chest-pain', 'differential-diagnosis'],
  },
  {
    id: 'ce-014',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'hard',
    question: 'Which of the following statements about the AED is correct regarding special situations?',
    options: [
      'AED should not be used on patients with pacemakers',
      'AED pads should be placed at least 1 inch away from an implanted pacemaker',
      'AED is contraindicated for patients on a wet surface',
      'AED can differentiate between atrial fibrillation and ventricular fibrillation',
    ],
    correctAnswer: 1,
    explanation:
      'When a patient has an implanted pacemaker or defibrillator (visible as a lump under the skin, usually in the left upper chest), AED pads should be placed at least 1 inch (2.5 cm) away from the device. Do NOT place pads directly over the device. AED can be used on wet surfaces — dry the chest and move the patient from standing water, but do not delay defibrillation. The AED is designed to detect shockable rhythms (VFib and pulseless VTach) — it cannot differentiate between specific arrhythmias like AFib and VFib. Medication patches on the chest should be removed before pad placement.',
    tags: ['aed', 'pacemaker', 'special-situations'],
  },
  {
    id: 'ce-015',
    type: 'mcq',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'In which of the following situations should an AED NOT be used?',
    options: [
      'The patient is unresponsive with agonal gasps',
      'The patient is in water but has been removed and the chest is dried',
      'The patient is responsive with a normal pulse and normal breathing',
      'The patient has a visible pacemaker scar',
    ],
    correctAnswer: 2,
    explanation:
      'An AED should NOT be used on a patient who is responsive with a normal pulse and normal breathing — the AED is only for patients in cardiac arrest (unresponsive, no normal breathing, no pulse). Using an AED on a conscious patient could deliver an inappropriate and dangerous shock. The AED is indicated for unresponsive patients with no pulse and no normal breathing (agonal gasps are NOT normal breathing). Water is not a contraindication if the chest is dried. A pacemaker is not a contraindication — just place pads 1 inch away from the device.',
    tags: ['aed', 'contraindication', 'cardiac-arrest'],
  },
  {
    id: 'ce-016',
    type: 'true-false',
    category: 'Cardiac Emergencies',
    difficulty: 'easy',
    question: 'An AED can be safely used on a patient lying on a wet or metal surface after the chest is dried.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. An AED can be used on a patient on a wet or metal surface after the chest is dried and the patient is moved from any standing water. The electrical current follows the path of least resistance between the two pads through the heart. The risk of shocking a bystander or provider is extremely low as long as no one is touching the patient during shock delivery. Move the patient from standing water, dry the chest, and proceed with AED use. Do not delay defibrillation for environmental concerns that can be quickly addressed.',
    tags: ['aed', 'wet-surface', 'safety'],
  },
  {
    id: 'ce-017',
    type: 'true-false',
    category: 'Cardiac Emergencies',
    difficulty: 'hard',
    question: 'In asystole (flatline), defibrillation should be attempted as it may convert the rhythm to a shockable one.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. Defibrillation should NEVER be attempted for asystole. Asystole means there is no electrical activity in the heart — there is nothing to defibrillate. Shocking asystole will not convert it to a perfusing rhythm and may further damage the heart muscle. The treatment for asystole is high-quality CPR and epinephrine administration, while searching for reversible causes (H\'s and T\'s). If asystole converts to VFib or VTach on the monitor, then defibrillation becomes appropriate. The AED will correctly identify asystole as "no shock advised."',
    tags: ['asystole', 'defibrillation', 'cardiac-arrest'],
  },
  {
    id: 'ce-018',
    type: 'scenario',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    question: 'A 50-year-old woman complains of sudden onset chest pressure, shortness of breath, and nausea. She says the pain radiates to her jaw. She has a history of diabetes. Her BP is 150/95, pulse 92, SpO2 93%. What should you do FIRST?',
    options: [
      'Administer aspirin first, then oxygen',
      'Administer oxygen first (since SpO2 <94%), then aspirin and nitroglycerin if appropriate',
      'Immediately administer nitroglycerin since her blood pressure is elevated',
      'Tell her to rest and call her doctor in the morning',
    ],
    correctAnswer: 1,
    explanation:
      'This patient has classic symptoms of acute coronary syndrome (chest pressure, radiation to jaw, SOB, nausea, diabetes history). Her SpO2 is below 94%, so oxygen should be administered first. Then give aspirin 162-325 mg chewed. Nitroglycerin can be considered if her BP remains above 100 mmHg systolic (it is at 150, so it is safe). Important: women and diabetic patients may present with atypical symptoms (nausea, jaw pain, back pain) rather than classic crushing chest pain. Never dismiss these symptoms. This is a cardiac emergency requiring rapid transport to a PCI-capable facility.',
    tags: ['acs', 'chest-pain', 'female-presentation', 'diabetes'],
  },
  {
    id: 'ce-019',
    type: 'scenario',
    category: 'Cardiac Emergencies',
    difficulty: 'hard',
    question: 'During CPR for a patient in cardiac arrest, the AED indicates "no shock advised." The rhythm on the monitor shows a slow, wide-complex rhythm. You cannot feel a pulse. What is this rhythm and what is the appropriate treatment?',
    options: [
      'Ventricular fibrillation – defibrillate immediately',
      'Pulseless Electrical Activity (PEA) – continue CPR, give epinephrine, search for reversible causes',
      'Normal sinus rhythm – stop CPR and check for breathing',
      'Atrial fibrillation – administer amiodarone',
    ],
    correctAnswer: 1,
    explanation:
      'This is Pulseless Electrical Activity (PEA) — organized electrical activity without a palpable pulse. The AED correctly indicates "no shock advised" because PEA is not a shockable rhythm. Treatment for PEA: continue high-quality CPR, administer epinephrine 1 mg IV/IO every 3-5 minutes, and search for reversible causes using the H\'s and T\'s (Hypovolemia, Hypoxia, Hydrogen ion/acidosis, Hypo/Hyperkalemia, Hypothermia; Tension pneumothorax, Tamponade, Toxins, Thrombosis-pulmonary, Thrombosis-coronary). The most common cause of PEA is hypovolemia. If a reversible cause is identified and treated, the patient may achieve ROSC.',
    tags: ['pea', 'cardiac-arrest', 'non-shockable-rhythm', 'hs-and-ts'],
  },

  // ==========================================
  // TRAUMA (EXPANDED)
  // ==========================================
  {
    id: 'tr-012',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'A burn that is red, painful, and involves only the epidermis is classified as:',
    options: [
      'First-degree (superficial)',
      'Second-degree (partial thickness)',
      'Third-degree (full thickness)',
      'Fourth-degree',
    ],
    correctAnswer: 0,
    explanation:
      'First-degree (superficial) burns involve only the epidermis and present with redness, pain, and no blisters. Example: sunburn. Second-degree (partial thickness) burns involve the epidermis and part of the dermis, presenting with blisters, severe pain, and a moist, red appearance. Third-degree (full thickness) burns destroy all skin layers (epidermis and dermis), appearing white, brown, or charred, and are typically painless (nerve endings destroyed). Fourth-degree burns extend into muscle, tendon, or bone. Burn depth assessment guides treatment and determines the need for burn center referral.',
    tags: ['burn-classification', 'burn-depth', 'trauma'],
  },
  {
    id: 'tr-013',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'easy',
    question: 'Using the Rule of Nines, what percentage of total body surface area (TBSA) does the anterior trunk represent in an adult?',
    options: [
      '9%',
      '18%',
      '36%',
      '4.5%',
    ],
    correctAnswer: 1,
    explanation:
      'The Rule of Nines for adult TBSA estimation: head = 9%, each arm = 9%, anterior trunk = 18%, posterior trunk = 18%, each leg = 18%, and perineum = 1%. Total = 100%. For the anterior trunk specifically, it is 18%. The Rule of Nines is a quick estimation tool for burn size. For pediatric patients, the proportions differ because children have relatively larger heads and smaller legs (use the Lund-Browder chart for more accurate pediatric burn estimation). Burn size calculation determines fluid resuscitation requirements and transfer criteria to burn centers.',
    tags: ['rule-of-nines', 'burn-assessment', 'tbsa'],
  },
  {
    id: 'tr-014',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'hard',
    question: 'Compartment syndrome is characterized by which of the following findings?',
    options: [
      'Warm, erythematous skin with bounding pulses distally',
      'Pain out of proportion to injury, tense swelling, and pain with passive stretching of the affected muscles',
      'Absent pulses proximal to the injury with normal distal sensation',
      'Improved pain with elevation and improved distal PMS',
    ],
    correctAnswer: 1,
    explanation:
      'Compartment syndrome occurs when pressure within a closed fascial compartment increases to the point of compromising circulation and tissue function. Classic findings: pain out of proportion to the injury (earliest and most important sign), tense/swollen compartment, pain with passive stretching of muscles in the compartment, paresthesias (numbness/tingling), and eventually pulselessness (a late finding). The "5 P\'s" of compartment syndrome are: Pain (disproportionate), Pressure (tense), Paresthesias, Paralysis, and Pulselessness (late sign). This is a surgical emergency requiring fasciotomy to prevent permanent tissue damage.',
    tags: ['compartment-syndrome', 'orthopedic-emergency', 'extremity'],
  },
  {
    id: 'tr-015',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'When managing a patient with a chemical burn to the eye, the priority intervention is:',
    options: [
      'Apply a patch to the affected eye immediately',
      'Irrigate the eye continuously with water or normal saline for at least 15-20 minutes',
      'Apply neutralizing chemicals to counteract the substance',
      'Apply antibiotic ointment to prevent infection',
    ],
    correctAnswer: 1,
    explanation:
      'For chemical eye burns, immediate and continuous irrigation with water or normal saline for at least 15-20 minutes is the priority. Chemical burns (especially alkali burns) continue to cause damage until the substance is completely removed. Do NOT attempt to neutralize the chemical with another chemical, as the neutralization reaction generates heat and can cause additional damage. Remove contact lenses if present. Irrigate from the medial (nasal) side to the lateral side to avoid washing chemicals into the other eye. After irrigation, cover both eyes and transport to an ophthalmologist.',
    tags: ['chemical-burn', 'eye-injury', 'irrigation'],
  },
  {
    id: 'tr-016',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'When managing an amputated body part in the field, the correct procedure is:',
    options: [
      'Place the part directly on ice to preserve it',
      'Wrap the part in a sterile dressing moistened with saline, place in a sealed bag, and place that bag on ice',
      'Soak the part in antiseptic solution',
      'Discard the part as reattachment is rarely successful',
    ],
    correctAnswer: 1,
    explanation:
      'The correct management of an amputated part: wrap it in a sterile dressing moistened with normal saline (to prevent drying), place it in a sealed plastic bag, and place that bag on ice (or in cold water with ice). The part should NOT be placed directly on ice or frozen, as this causes tissue damage. Do NOT use dry ice. Do NOT soak the part in water or antiseptic. Label the bag with the patient\'s name, the part contained, and the time of amputation. Replantation success depends on the type of injury (clean vs crush), the part involved, and the ischemia time. Transport to a facility capable of replantation.',
    tags: ['amputation', 'trauma-management', 'part-preservation'],
  },
  {
    id: 'tr-017',
    type: 'mcq',
    category: 'Trauma',
    difficulty: 'easy',
    question: 'Neurogenic shock differs from hypovolemic shock in that neurogenic shock presents with:',
    options: [
      'Tachycardia and warm, dry skin',
      'Bradycardia and warm, dry skin below the level of injury',
      'Tachycardia and cool, clammy skin',
      'Hypertension and flushed skin',
    ],
    correctAnswer: 1,
    explanation:
      'Neurogenic shock (from spinal cord injury above T6) presents with hypotension, bradycardia, and warm/dry skin below the level of injury. This occurs due to loss of sympathetic tone — the blood vessels dilate (causing hypotension and warm skin) and the heart cannot compensate with tachycardia because the sympathetic input to the heart is disrupted (causing bradycardia). In contrast, hypovolemic shock presents with tachycardia and cool/clammy skin (sympathetic compensation). This distinction is critical because fluid resuscitation alone may not correct neurogenic shock — vasopressors may be needed.',
    tags: ['neurogenic-shock', 'hypovolemic-shock', 'spinal-injury'],
  },
  {
    id: 'tr-018',
    type: 'true-false',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'A hemothorax is the accumulation of blood in the pleural space and may present with decreased breath sounds and dullness to percussion on the affected side.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. A hemothorax is the accumulation of blood in the pleural space, which collapses the lung and reduces ventilation. It presents with decreased or absent breath sounds and dullness to percussion on the affected side (blood is denser than air, creating dullness rather than the hyperresonance heard in pneumothorax). Each hemithorax can hold up to 3 liters of blood. A massive hemothorax (>1500 mL) is life-threatening. Treatment includes IV fluid resuscitation, oxygen, and chest tube insertion at the hospital. In the field, monitor for signs of shock and transport rapidly.',
    tags: ['hemothorax', 'chest-trauma', 'breath-sounds'],
  },
  {
    id: 'tr-019',
    type: 'true-false',
    category: 'Trauma',
    difficulty: 'easy',
    question: 'An evisceration (abdominal organs protruding through a wound) should be covered with a moist sterile dressing and the organs should NOT be pushed back into the abdomen.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. When abdominal organs protrude through a wound (evisceration), they should be covered with a sterile dressing moistened with warm saline and the organs should NEVER be pushed back into the abdominal cavity. Pushing organs back in can cause further damage, introduce infection, and increase intra-abdominal pressure. Cover with a moist sterile dressing, then cover with an occlusive dressing (plastic wrap or aluminum foil) to prevent drying. Do not apply pressure. Place the patient in a supine position with knees slightly bent to reduce abdominal tension. Transport emergently.',
    tags: ['evisceration', 'abdominal-trauma', 'wound-management'],
  },
  {
    id: 'tr-020',
    type: 'scenario',
    category: 'Trauma',
    difficulty: 'hard',
    question: 'A 22-year-old male was involved in a high-speed motorcycle crash. He is unconscious, has a large contusion on his forehead, a flail segment on the right chest, a deformed left femur, and bilateral wheezing. His BP is 80/50, pulse 130, and SpO2 88%. After ensuring scene safety and initiating spinal precautions, what is the MOST critical immediate intervention?',
    options: [
      'Splint the femur fracture to reduce pain and blood loss',
      'Address the flail chest with positive pressure ventilation and oxygen to improve oxygenation',
      'Apply a cervical collar and perform a detailed secondary assessment',
      'Administer pain medication for the femur fracture',
    ],
    correctAnswer: 1,
    explanation:
      'This patient has multiple life-threatening injuries, but the MOST critical is the flail chest with hypoxia (SpO2 88%) and shock. The flail segment causes paradoxical chest wall movement and the underlying pulmonary contusion impairs gas exchange. Positive pressure ventilation (BVM) stabilizes the flail segment internally, improves oxygenation, and addresses the respiratory failure. After addressing airway and breathing, then manage circulation (IV fluids for shock, splint the femur). This follows the ABC priority — the flail chest with hypoxia is an immediate "B" (breathing) problem that will be fatal if not addressed. The femur fracture, while significant (can lose 1-2 liters of blood), is a "C" (circulation) issue that comes after "B."',
    tags: ['multi-trauma', 'flail-chest', 'trauma-priorities'],
  },
  {
    id: 'tr-021',
    type: 'scenario',
    category: 'Trauma',
    difficulty: 'medium',
    question: 'A 40-year-old construction worker sustained a partial-thickness burn to his entire right arm and the anterior chest. Using the Rule of Nines, what is the estimated TBSA burned?',
    options: [
      '18%',
      '22.5%',
      '27%',
      '36%',
    ],
    correctAnswer: 2,
    explanation:
      'Using the Rule of Nines: the right arm = 9% and the anterior chest = 18%. Total = 9% + 18% = 27%. Note that the question specifies the anterior chest only (18%), not the entire trunk (36%). For partial-thickness (second-degree) burns, fluid resuscitation is typically required when TBSA exceeds 15-20% in adults. The Parkland formula (4 mL × body weight in kg × %TBSA) is used to calculate fluid requirements for the first 24 hours, with half given in the first 8 hours. This patient would also meet criteria for transfer to a burn center.',
    tags: ['burn-assessment', 'rule-of-nines', 'tbsa-calculation'],
  },

  // ==========================================
  // MEDICAL EMERGENCIES (EXPANDED)
  // ==========================================
  {
    id: 'me-013',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A patient with COPD who receives excessive oxygen may develop which of the following?',
    options: [
      'Improved respiratory drive',
      'Carbon dioxide retention (CO2 narcosis) due to suppression of the hypoxic drive',
      'Immediate improvement in all symptoms',
      'Pulmonary embolism',
    ],
    correctAnswer: 1,
    explanation:
      'In some patients with severe COPD, the respiratory drive becomes partially dependent on low oxygen levels (hypoxic drive) rather than the normal CO2-driven respiration. When these patients receive excessive supplemental oxygen, the hypoxic stimulus is removed, and they may hypoventilate, leading to CO2 retention (hypercapnia), respiratory acidosis, and eventually CO2 narcosis (somnolence, confusion, coma). However, NEVER withhold oxygen from a hypoxic COPD patient. Instead, titrate oxygen to maintain SpO2 at 88-92%, monitor closely for decreased respiratory effort, and assist ventilation if needed.',
    tags: ['copd', 'oxygen-therapy', 'hypoxic-drive', 'co2-retention'],
  },
  {
    id: 'me-014',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'easy',
    question: 'A patient with end-stage renal disease (ESRD) who has missed dialysis may present with:',
    options: [
      'Hypokalemia and hypotension',
      'Fluid overload, hypertension, and altered mental status',
      'Improved kidney function',
      'Decreased bleeding risk',
    ],
    correctAnswer: 1,
    explanation:
      'Patients with end-stage renal disease who miss dialysis may develop fluid overload (edema, pulmonary congestion, shortness of breath), hypertension, hyperkalemia (dangerous cardiac effects), metabolic acidosis, and uremic encephalopathy (altered mental status, seizures). Hyperkalemia can cause life-threatening cardiac arrhythmias. These patients may also have a fistula or graft for dialysis access — do NOT use the arm with the fistula for blood pressure measurement or IV access. Transport patients who have missed dialysis for urgent medical evaluation.',
    tags: ['renal-failure', 'esrd', 'dialysis', 'hyperkalemia'],
  },
  {
    id: 'me-015',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'hard',
    question: 'A pulmonary embolism typically presents with which triad of symptoms?',
    options: [
      'Chest pain, fever, and cough',
      'Sudden onset dyspnea, pleuritic chest pain, and tachycardia',
      'Gradual onset dyspnea, weight loss, and night sweats',
      'Wheezing, cough, and sputum production',
    ],
    correctAnswer: 1,
    explanation:
      'The classic presentation of pulmonary embolism (PE) includes sudden onset dyspnea, pleuritic chest pain (worsens with deep breathing), and tachycardia. Other findings may include: hemoptysis, hypoxia, tachypnea, syncope, and signs of deep vein thrombosis (DVT) in the legs. Risk factors include recent surgery, prolonged immobilization, cancer, oral contraceptive use, pregnancy, and previous DVT/PE. The condition is frequently missed because symptoms overlap with other conditions. A high index of suspicion is needed, especially in patients with risk factors. PE can cause sudden death from massive embolism.',
    tags: ['pulmonary-embolism', 'dyspnea', 'chest-pain'],
  },
  {
    id: 'me-016',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A patient with upper gastrointestinal bleeding may present with which characteristic finding?',
    options: [
      'Bright red blood in the stool',
      'Coffee-ground emesis or melena (black, tarry stools)',
      'Yellow discoloration of the skin only',
      'Increased appetite and weight gain',
    ],
    correctAnswer: 1,
    explanation:
      'Upper GI bleeding (proximal to the ligament of Treitz) typically presents with coffee-ground emesis (partially digested blood) or melena (black, tarry, foul-smelling stools from digested blood). Hematemesis (vomiting bright red blood) may also occur with active upper GI bleeding. Lower GI bleeding typically presents with hematochezia (bright red blood per rectum). Common causes of upper GI bleeding include peptic ulcer disease, gastritis, esophageal varices, and Mallory-Weiss tears. These patients can develop hemorrhagic shock quickly and require IV access, fluid resuscitation, and emergent transport.',
    tags: ['gi-bleeding', 'melena', 'hematemesis'],
  },
  {
    id: 'me-017',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'Carbon monoxide (CO) poisoning is particularly dangerous because:',
    options: [
      'It produces a distinctive odor that causes panic',
      'CO binds to hemoglobin with 200-300 times the affinity of oxygen, reducing oxygen delivery to tissues',
      'It causes immediate loss of consciousness',
      'It only affects patients with pre-existing heart disease',
    ],
    correctAnswer: 1,
    explanation:
      'Carbon monoxide (CO) is dangerous because it binds to hemoglobin with 200-300 times the affinity of oxygen, forming carboxyhemoglobin (COHb) and dramatically reducing the blood\'s oxygen-carrying capacity. This causes tissue hypoxia despite a normal PaO2. CO is colorless, odorless, and tasteless — patients cannot detect it. Symptoms range from headache and nausea (mild) to confusion, seizures, and coma (severe). Pulse oximetry is unreliable in CO poisoning (it falsely reads normal). Treatment is high-flow oxygen (100% via non-rebreather), which reduces the half-life of COHb from 4-6 hours on room air to 60-90 minutes. Hyperbaric oxygen may be used in severe cases.',
    tags: ['carbon-monoxide', 'co-poisoning', 'hypoxia'],
  },
  {
    id: 'me-018',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'easy',
    question: 'A patient in alcohol withdrawal may present with:',
    options: [
      'Hypothermia and bradycardia',
      'Tremors, agitation, tachycardia, and hallucinations',
      'Improved mental status and calm behavior',
      'Decreased blood pressure and slow respirations',
    ],
    correctAnswer: 1,
    explanation:
      'Alcohol withdrawal presents with tremors ("the shakes"), agitation, anxiety, tachycardia, hypertension, sweating, nausea, insomnia, and hallucinations (visual, tactile, or auditory). Severe withdrawal can progress to delirium tremens (DTs), characterized by severe autonomic hyperactivity, profound confusion, and seizures. DTs have a mortality rate of 5-15% if untreated. Withdrawal typically begins 6-24 hours after the last drink, peaks at 24-48 hours, and DTs may develop 2-4 days after cessation. Management includes benzodiazepines (to calm the overactive CNS), thiamine, IV fluids, and monitoring. This is a medical emergency requiring transport.',
    tags: ['alcohol-withdrawal', 'delirium-tremens', 'substance-abuse'],
  },
  {
    id: 'me-019',
    type: 'true-false',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A patient with congestive heart failure (CHF) exacerbation typically presents with crackles (rales) in the lungs and lower extremity edema.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. CHF exacerbation typically presents with bilateral crackles (rales) in the lungs (due to pulmonary edema — fluid backing up into the lungs from the failing left heart), dyspnea, orthopnea (difficulty breathing while lying flat), paroxysmal nocturnal dyspnea, JVD, and peripheral edema (especially lower extremities, from right heart failure). The patient may also have a productive cough with pink, frothy sputum. Prehospital management includes: sitting the patient upright, high-flow oxygen, CPAP/BiPAP if available, sublingual nitroglycerin (if BP allows), and transport. Positive pressure ventilation (CPAP) is particularly beneficial as it reduces preload and afterload while improving oxygenation.',
    tags: ['chf', 'pulmonary-edema', 'heart-failure'],
  },
  {
    id: 'me-020',
    type: 'true-false',
    category: 'Medical Emergencies',
    difficulty: 'easy',
    question: 'For a patient with a nosebleed (epistaxis), the correct first aid is to tilt the head backward and apply ice to the back of the neck.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False. Tilting the head backward for epistaxis causes blood to drain down the throat, which can lead to nausea, vomiting, and aspiration. The correct management is to have the patient sit upright and lean slightly FORWARD, pinch the soft part of the nostrils together for 10-15 minutes, and breathe through the mouth. Apply ice or a cold compress to the bridge of the nose (not the back of the neck) to promote vasoconstriction. Do not pack the nose with gauze or tissue. If bleeding is severe or does not stop after 15-20 minutes of continuous pressure, transport for medical evaluation. Epistaxis in the elderly or those on blood thinners may be more difficult to control.',
    tags: ['epistaxis', 'nosebleed', 'first-aid'],
  },
  {
    id: 'me-021',
    type: 'scenario',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A 68-year-old male with a history of COPD calls for shortness of breath. He is using accessory muscles, has a barrel-shaped chest, wheezing in all lung fields, and is cyanotic around the lips. His SpO2 is 82% on room air. What is the appropriate oxygen management?',
    options: [
      'Do not give oxygen because he has COPD',
      'Administer high-flow oxygen via non-rebreather to treat the critical hypoxia, then titrate down',
      'Give oxygen only via nasal cannula at 1-2 LPM to avoid suppressing his hypoxic drive',
      'Administer oral glucose instead of oxygen',
    ],
    correctAnswer: 1,
    explanation:
      'This patient is critically hypoxic (SpO2 82%, cyanosis) and requires immediate oxygen therapy regardless of his COPD history. The concern about suppressing the hypoxic drive in COPD patients should NEVER prevent you from treating critical hypoxia. Administer high-flow oxygen via non-rebreather initially to correct the life-threatening hypoxia, then carefully titrate the oxygen flow to maintain SpO2 at 88-92%. Monitor closely for any decrease in respiratory rate or level of consciousness, which may indicate CO2 retention. Be prepared to assist ventilation if needed. A COPD patient who is cyanotic with SpO2 of 82% is in immediate danger and oxygen must not be withheld.',
    tags: ['copd', 'hypoxia', 'oxygen-therapy', 'respiratory-emergency'],
  },
  {
    id: 'me-022',
    type: 'scenario',
    category: 'Medical Emergencies',
    difficulty: 'hard',
    question: 'An entire family is found confused and nauseated in their home during winter. The house is heated by a gas stove. One family member is unresponsive. The responsive members have headache, dizziness, and cherry-red skin color. What is the most likely diagnosis and treatment?',
    options: [
      'Gas leak inhalation – evacuate the home, administer high-flow oxygen, and transport all members',
      'Influenza outbreak – treat symptoms and advise rest',
      'Food poisoning – administer activated charcoal',
      'Anxiety reaction – reassure the family and advise fresh air',
    ],
    correctAnswer: 0,
    explanation:
      'This is carbon monoxide (CO) poisoning, suggested by: whole family affected, gas stove heating (incomplete combustion produces CO), headache, dizziness, confusion, nausea, cherry-red skin color (classic but uncommon sign), and unresponsiveness in one member. CO is a colorless, odorless gas produced by incomplete combustion. Treatment: immediately evacuate all family members from the home, administer 100% oxygen via non-rebreather mask to all affected members, and transport to the hospital. The unresponsive patient needs aggressive airway management. Pulse oximetry will be falsely elevated (reads COHb as oxyhemoglobin). High-flow oxygen reduces COHb half-life from 4-6 hours to 60-90 minutes. Consider hyperbaric oxygen for severe cases.',
    tags: ['carbon-monoxide', 'co-poisoning', 'environmental', 'multiple-patients'],
  },

  // ==========================================
  // OBSTETRIC EMERGENCIES (EXPANDED)
  // ==========================================
  {
    id: 'ob-006',
    type: 'mcq',
    category: 'Obstetric Emergencies',
    difficulty: 'medium',
    question: 'The APGAR score is assessed at 1 minute and 5 minutes after birth. What does the "A" in APGAR stand for?',
    options: [
      'Airway',
      'Appearance (skin color)',
      'Activity (muscle tone)',
      'Assessment',
    ],
    correctAnswer: 1,
    explanation:
      'APGAR stands for: A = Appearance (skin color: 0=blue/pale, 1=acrocyanosis, 2=completely pink), P = Pulse (heart rate: 0=absent, 1=<100, 2=≥100), G = Grimace (reflex irritability: 0=no response, 1=grimace, 2=cry/cough), A = Activity (muscle tone: 0=limp, 1=some flexion, 2=active motion), R = Respiration (0=absent, 1=slow/irregular, 2=vigorous cry). Scores range from 0-10. Score 7-10 = normal, 4-6 = moderately depressed, 0-3 = severely depressed requiring immediate resuscitation. The 1-minute score indicates initial status; the 5-minute score indicates response to resuscitation.',
    tags: ['apgar', 'neonatal-assessment', 'newborn'],
  },
  {
    id: 'ob-007',
    type: 'mcq',
    category: 'Obstetric Emergencies',
    difficulty: 'easy',
    question: 'A pregnant patient in her third trimester who is lying supine may experience supine hypotensive syndrome. This is caused by:',
    options: [
      'The pregnant uterus compressing the aorta and inferior vena cava',
      'Increased blood volume during pregnancy',
      'The baby pressing on the mother\'s stomach',
      'Dehydration during pregnancy',
    ],
    correctAnswer: 0,
    explanation:
      'Supine hypotensive syndrome (aortocaval compression) occurs when the gravid uterus compresses the inferior vena cava and aorta when the patient is in a supine position. This reduces venous return to the heart, causing decreased cardiac output and hypotension. It can also reduce blood flow to the fetus. Treatment is simple: position the patient on her left side (left lateral recumbent position), or if she must remain supine, manually displace the uterus to the left. This relieves the compression. All pregnant patients beyond 20 weeks should be positioned with right-sided tilt or left lateral displacement during transport.',
    tags: ['supine-hypotension', 'pregnancy', 'aortocaval-compression'],
  },
  {
    id: 'ob-008',
    type: 'mcq',
    category: 'Obstetric Emergencies',
    difficulty: 'hard',
    question: 'Which of the following distinguishes placenta previa from abruptio placentae?',
    options: [
      'Placenta previa presents with painful, bright red bleeding; abruption presents with painless, dark bleeding',
      'Placenta previa presents with painless, bright red vaginal bleeding; abruption presents with painful, dark red bleeding and uterine tenderness',
      'Both conditions present identically and cannot be differentiated prehospitally',
      'Placenta previa always causes fetal death; abruption never does',
    ],
    correctAnswer: 1,
    explanation:
      'Placenta previa (placenta covering the cervical os) presents with PAINLESS, bright red vaginal bleeding, typically in the third trimester. The bleeding is often triggered by cervical dilation. Abruptio placentae (premature separation of the placenta) presents with PAINFUL, dark red vaginal bleeding, uterine tenderness, and sometimes a rigid (board-like) uterus. A significant finding in abruption is that the bleeding may be concealed (behind the placenta) — the visible bleeding may be minimal despite significant blood loss. Both conditions are obstetric emergencies requiring rapid transport. NEVER perform a vaginal examination in the field for third-trimester bleeding as this may worsen placenta previa.',
    tags: ['placenta-previa', 'abruptio-placentae', 'obstetric', 'differential-diagnosis'],
  },
  {
    id: 'ob-009',
    type: 'mcq',
    category: 'Obstetric Emergencies',
    difficulty: 'medium',
    question: 'A prolapsed umbilical cord is a life-threatening emergency because:',
    options: [
      'The mother may experience severe pain',
      'The cord is compressed between the presenting fetal part and the pelvis, cutting off fetal oxygen supply',
      'The cord will break and cause maternal hemorrhage',
      'It indicates the baby is in a breech presentation',
    ],
    correctAnswer: 1,
    explanation:
      'A prolapsed umbilical cord occurs when the umbilical cord slips down through the cervix and presents alongside or ahead of the fetal presenting part (usually the head). The cord is then compressed between the presenting part and the maternal pelvis, cutting off blood flow and oxygen to the fetus. This is a true obstetric emergency — fetal death can occur within minutes. Management: place the mother in a knee-chest position or Trendelenburg position, insert a gloved hand into the vagina and gently push the presenting part upward to relieve cord compression, keep the cord moist with saline dressings, do NOT attempt to push the cord back in, and transport emergently.',
    tags: ['prolapsed-cord', 'obstetric-emergency', 'fetal-distress'],
  },
  {
    id: 'ob-010',
    type: 'mcq',
    category: 'Obstetric Emergencies',
    difficulty: 'medium',
    question: 'Postpartum hemorrhage is defined as blood loss exceeding which amount after delivery?',
    options: [
      '100 mL',
      '250 mL',
      '500 mL',
      '1000 mL',
    ],
    correctAnswer: 2,
    explanation:
      'Postpartum hemorrhage (PPH) is defined as blood loss exceeding 500 mL after vaginal delivery or 1000 mL after cesarean delivery. The most common cause is uterine atony (failure of the uterus to contract and constrict bleeding vessels). Other causes include retained placental fragments, lacerations, and coagulopathy. Management includes fundal massage (rubbing the uterine fundus through the abdominal wall to stimulate contraction), IV fluids, oxygen, and rapid transport. In the hospital, oxytocin and other uterotonic medications are administered. PPH is a leading cause of maternal mortality worldwide, including in the Philippines.',
    tags: ['postpartum-hemorrhage', 'obstetric', 'uterine-atony'],
  },
  {
    id: 'ob-011',
    type: 'true-false',
    category: 'Obstetric Emergencies',
    difficulty: 'easy',
    question: 'Meconium-stained amniotic fluid (greenish or brownish fluid) during delivery indicates fetal distress and requires that the baby\'s airway be suctioned before the first breath.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Meconium-stained amniotic fluid (greenish, brownish, or yellowish) indicates that the fetus has passed stool in utero, which is a sign of fetal distress. If the baby aspirates meconium, it can cause meconium aspiration syndrome (MAS), a serious respiratory condition. Current guidelines recommend: if the baby is vigorous (strong respiratory effort, good muscle tone, heart rate >100), suction the mouth and nose with a bulb syringe but do NOT routinely perform intubation and tracheal suctioning. If the baby is NOT vigorous (weak or absent breathing, poor tone, heart rate <100), intubation and tracheal suctioning should be performed before positive pressure ventilation to remove meconium from the airway.',
    tags: ['meconium', 'fetal-distress', 'neonatal-resuscitation'],
  },
  {
    id: 'ob-012',
    type: 'true-false',
    category: 'Obstetric Emergencies',
    difficulty: 'medium',
    question: 'Shoulder dystocia occurs when the baby\'s anterior shoulder becomes impacted behind the mother\'s pubic symphysis after delivery of the head.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Shoulder dystocia occurs when the fetal anterior shoulder becomes caught behind the maternal pubic symphysis after the head is delivered. The baby cannot deliver further without intervention. Signs include the "turtle sign" — the head delivers but then retracts tightly against the perineum. Management in the field includes the McRoberts maneuver (hyperflexing the mother\'s thighs onto her abdomen to increase pelvic diameter) and suprapubic pressure (applying firm pressure above the pubic bone to rotate the anterior shoulder). Do NOT apply fundal pressure (pushing on the top of the uterus) as this worsens the impaction. This is an obstetric emergency requiring rapid transport if delivery cannot be achieved.',
    tags: ['shoulder-dystocia', 'obstetric-emergency', 'delivery-complication'],
  },
  {
    id: 'ob-013',
    type: 'scenario',
    category: 'Obstetric Emergencies',
    difficulty: 'hard',
    question: 'You respond to a 30-year-old woman at 37 weeks gestation who reports sudden, severe abdominal pain and dark vaginal bleeding. She says she felt a "gush" of fluid. On examination, her uterus is rigid and very tender. Her BP is 90/60 mmHg and pulse is 120 bpm. What is the most likely diagnosis and immediate management?',
    options: [
      'Placenta previa – perform a vaginal exam to assess bleeding and transport',
      'Abruptio placentae – do NOT perform vaginal exam, administer IV fluids, oxygen, and transport emergently',
      'Normal labor – reassure the patient and prepare for delivery',
      'Uterine rupture – prepare for immediate surgery at the scene',
    ],
    correctAnswer: 1,
    explanation:
      'This is abruptio placentae — indicated by sudden severe abdominal pain, dark vaginal bleeding, rigid (board-like) and tender uterus, and signs of shock (hypotension, tachycardia). The concealed bleeding (blood trapped behind the placenta) means the visible bleeding may not reflect the true blood loss. Management: do NOT perform a vaginal examination (which could worsen bleeding if placenta previa is present instead), administer high-flow oxygen, establish IV access with large-bore catheters, give normal saline bolus, monitor vital signs, and transport emergently to a hospital with obstetric services. This is a life-threatening emergency for both mother and fetus. Position the patient on her left side to prevent aortocaval compression.',
    tags: ['abruptio-placentae', 'obstetric-emergency', 'shock'],
  },

  // ==========================================
  // OPERATIONS & AMBULANCE OPERATIONS
  // ==========================================
  {
    id: 'op-001',
    type: 'mcq',
    category: 'Operations',
    difficulty: 'easy',
    question: 'What does the "START" triage system stand for?',
    options: [
      'Simple Triage and Rapid Treatment',
      'Systematic Triage and Rescue Treatment',
      'Standard Triage and Rapid Transport',
      'Structured Assessment and Rapid Treatment',
    ],
    correctAnswer: 0,
    explanation:
      'START stands for Simple Triage and Rapid Treatment. It is the most widely used triage system in mass casualty incidents (MCI). Patients are categorized into four groups: Immediate (red), Delayed (yellow), Minimal (green), and Expectant (black). The system uses RPM (Respirations, Perfusion, Mental status) to quickly assess and categorize patients in under 60 seconds each.',
    tags: ['start', 'triage', 'mass-casualty', 'mci'],
  },
  {
    id: 'op-002',
    type: 'mcq',
    category: 'Operations',
    difficulty: 'easy',
    question: 'In the START triage system, what color tag is assigned to patients who need immediate treatment?',
    options: [
      'Green',
      'Yellow',
      'Red',
      'Black',
    ],
    correctAnswer: 2,
    explanation:
      'In START triage: RED = Immediate (life-threatening but treatable with available resources), YELLOW = Delayed (serious but can wait), GREEN = Minimal (walking wounded, minor injuries), BLACK = Expectant/Deceased (not expected to survive given available resources). Red-tagged patients are the highest priority for treatment and transport.',
    tags: ['triage', 'color-coding', 'mci', 'start'],
  },
  {
    id: 'op-003',
    type: 'mcq',
    category: 'Operations',
    difficulty: 'medium',
    question: 'During the RPM assessment in START triage, a patient has respirations of 36/min, absent radial pulse, and is unresponsive. What triage category should this patient be assigned?',
    options: [
      'Immediate (Red)',
      'Delayed (Yellow)',
      'Minimal (Green)',
      'Expectant (Black)',
    ],
    correctAnswer: 0,
    explanation:
      'Using RPM (Respirations, Perfusion, Mental status): Respirations >30/min = abnormal (Immediate). Absent radial pulse = poor perfusion (Immediate). Unresponsive = altered mental status (Immediate). All three criteria point to the RED (Immediate) category. This patient needs urgent treatment and is the highest transport priority.',
    tags: ['rpm', 'triage-assessment', 'immediate', 'mci'],
  },
  {
    id: 'op-004',
    type: 'mcq',
    category: 'Operations',
    difficulty: 'medium',
    question: 'When driving an ambulance with lights and siren (emergency mode), what is the most important principle?',
    options: [
      'Drive as fast as possible to reach the hospital quickly',
      'Drive with due regard for the safety of all persons and property',
      'Use only lights — sirens are not necessary',
      'Always use the left lane regardless of traffic',
    ],
    correctAnswer: 1,
    explanation:
      'The principle of "due regard" means operating the emergency vehicle with reasonable care for the safety of others. Emergency vehicle operators do NOT have absolute right-of-way — they have only REQUESTED right-of-way. You must still drive safely, slow down at intersections, and yield when necessary. Speed must be reasonable for conditions. Most ambulance crashes occur at intersections.',
    tags: ['ambulance-operations', 'emergency-driving', 'due-regard', 'safety'],
  },
  {
    id: 'op-005',
    type: 'true-false',
    category: 'Operations',
    difficulty: 'easy',
    question: 'In a mass casualty incident, the first arriving unit should begin treating patients immediately.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'FALSE. The first arriving unit should NOT begin treating patients. Instead, they should assume command, perform a quick size-up, and begin triage. Starting treatment on the first patient you see delays care for the many. The priority in MCI is to do the greatest good for the greatest number, which requires systematic triage first.',
    tags: ['mci', 'triage', 'incident-command', 'mass-casualty'],
  },
  {
    id: 'op-006',
    type: 'mcq',
    category: 'Operations',
    difficulty: 'hard',
    question: 'You are the first unit on scene of a building collapse with approximately 20 victims. What should be your first action?',
    options: [
      'Begin treating the most severely injured patient you can see',
      'Establish incident command, request additional resources, and begin triage',
      'Start extricating victims from the rubble',
      'Set up a treatment area and wait for more ambulances',
    ],
    correctAnswer: 1,
    explanation:
      'The first priority is to establish incident command, request appropriate additional resources, and begin triage. The Incident Commander (IC) ensures scene safety, performs size-up, and coordinates all activities. Treating one patient while 19 others await triage is inefficient and potentially harmful in an MCI. Systematic triage identifies who needs care most urgently.',
    tags: ['incident-command', 'mci', 'building-collapse', 'triage'],
  },
  {
    id: 'op-007',
    type: 'mcq',
    category: 'Operations',
    difficulty: 'medium',
    question: 'What is the minimum number of personnel recommended for a safe ambulance lift of a patient on a stretcher?',
    options: [
      '2 people',
      '3 people',
      '4 people',
      '6 people',
    ],
    correctAnswer: 0,
    explanation:
      'A minimum of 2 people is recommended for standard stretcher lifts. However, for heavy patients, difficult terrain, or stairs, additional lifters should be used. Proper body mechanics include: keeping the back straight, bending at the knees, keeping the load close to the body, and lifting with the legs. The person at the foot end should face forward to guide direction.',
    tags: ['patient-handling', 'stretcher', 'lifting', 'body-mechanics'],
  },
  {
    id: 'op-008',
    type: 'true-false',
    category: 'Operations',
    difficulty: 'medium',
    question: 'The Incident Command System (ICS) can only be used for large-scale disasters.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'FALSE. ICS is a scalable management system that can be used for incidents of ANY size — from a single-patient motor vehicle crash to a multi-alarm fire or mass casualty incident. For small incidents, one person may fill all ICS roles. The system expands as the incident grows. ICS provides a common framework for all responders.',
    tags: ['ics', 'incident-command', 'scalability', 'emergency-management'],
  },

  // ==========================================
  // ENVIRONMENTAL EMERGENCIES
  // ==========================================
  {
    id: 'ee-001',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'easy',
    question: 'A patient with heat stroke will present with:',
    options: [
      'Profuse sweating and normal mental status',
      'Hot, dry skin and altered mental status',
      'Cool, clammy skin and normal temperature',
      'Shivering and decreased body temperature',
    ],
    correctAnswer: 1,
    explanation:
      'Heat stroke is characterized by hot, dry skin (the body has lost the ability to sweat) and altered mental status (confusion, seizures, coma). This is a life-threatening emergency. Heat exhaustion, by contrast, presents with profuse sweating and normal mental status. The key differentiator is altered mental status and hot/dry skin in heat stroke.',
    tags: ['heat-stroke', 'heat-emergency', 'environmental'],
  },
  {
    id: 'ee-002',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'You are treating a patient with suspected heat stroke. Core body temperature is 41°C (105.8°F). What is the most important prehospital intervention?',
    options: [
      'Administer oral fluids slowly',
      'Rapid cooling with cold water immersion or wet sheets with fanning',
      'Give acetaminophen 1000 mg orally',
      'Apply warm blankets to prevent shivering',
    ],
    correctAnswer: 1,
    explanation:
      'Rapid cooling is the single most important intervention for heat stroke. Cold water immersion is the gold standard, but if not available, remove clothing, apply cold wet sheets, and fan the patient aggressively. Do NOT give oral fluids to a patient with altered mental status (aspiration risk). Acetaminophen is ineffective in heat stroke (the problem is environmental, not the hypothalamus). The goal is to lower temperature rapidly to below 39°C (102.2°F).',
    tags: ['heat-stroke', 'cooling', 'rapid-cooling', 'environmental-emergency'],
  },
  {
    id: 'ee-003',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A snakebite victim should have the affected extremity:',
    options: [
      'Elevated above the level of the heart',
      'Kept at or below the level of the heart',
      'Placed in a dependent position with a tourniquet applied',
      'Immersed in ice water',
    ],
    correctAnswer: 1,
    explanation:
      'The bitten extremity should be kept at or below the level of the heart to slow systemic absorption of venom. Do NOT apply a tourniquet (can cause tissue damage), do NOT apply ice (can worsen tissue damage), do NOT cut the wound or attempt suction. Remove jewelry near the bite, mark the edge of swelling with a pen and time, and transport promptly. Antivenom is the definitive treatment.',
    tags: ['snakebite', 'envenomation', 'environmental', 'first-aid'],
  },
  {
    id: 'ee-004',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'hard',
    question: 'A diver surfaces rapidly from 30 meters and complains of severe joint pain, dizziness, and difficulty breathing. What condition should you suspect?',
    options: [
      'Nitrogen narcosis',
      'Decompression sickness (the bends)',
      'Hypothermia',
      'Carbon monoxide poisoning',
    ],
    correctAnswer: 1,
    explanation:
      'Decompression sickness (DCS, "the bends") occurs when dissolved gases (mainly nitrogen) come out of solution and form bubbles in the blood and tissues during rapid ascent. Symptoms include joint pain (most common), dizziness, difficulty breathing (the "chokes"), neurological deficits, and skin rashes. Treatment: 100% oxygen, position supine, rapid transport to a hyperbaric chamber. Never re-compress in water.',
    tags: ['decompression-sickness', 'diving-emergency', 'the-bends', 'hyperbaric'],
  },
  {
    id: 'ee-005',
    type: 'true-false',
    category: 'Environmental Emergencies',
    difficulty: 'easy',
    question: 'For a patient with hypothermia, you should apply direct heat (heating pads, hot water bottles) directly to the skin.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'FALSE. Do NOT apply direct heat to the skin of a hypothermic patient. This can cause vasodilation of surface vessels, shunting cold blood to the core and causing "afterdrop" — a dangerous further drop in core temperature. It can also cause burns to numb skin. Instead, use passive external rewarming (blankets, warm environment) or active external rewarming (warm packs to armpits, groin, and neck — over clothing, not directly on skin).',
    tags: ['hypothermia', 'rewarming', 'environmental-emergency', 'cold-exposure'],
  },
  {
    id: 'ee-006',
    type: 'mcq',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    question: 'A patient with a bee sting on the arm develops localized swelling, redness, and pain at the site only. There is no systemic involvement. This is classified as:',
    options: [
      'Anaphylaxis',
      'Local allergic reaction',
      'Toxic reaction',
      'Serum sickness',
    ],
    correctAnswer: 1,
    explanation:
      'This is a local allergic reaction (limited to the area of the sting). It is distinguished from anaphylaxis by the absence of systemic signs (no respiratory distress, no hypotension, no hives beyond the sting area). Management: remove the stinger by scraping (not squeezing), clean the area, apply cold compress, and monitor for progression to anaphylaxis. Oral antihistamines may help with local symptoms.',
    tags: ['bee-sting', 'local-reaction', 'allergic-reaction', 'envenomation'],
  },

  // ==========================================
  // ADDITIONAL PATIENT ASSESSMENT
  // ==========================================
  {
    id: 'pa-011',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'hard',
    question: 'During the secondary assessment, you note jugular venous distension (JVD) in a supine trauma patient. This finding is most concerning for:',
    options: [
      'Hypovolemic shock',
      'Tension pneumothorax or cardiac tamponade',
      'Simple pneumothorax',
      'Flail chest',
    ],
    correctAnswer: 1,
    explanation:
      'JVD (jugular venous distension) in a trauma patient is a sign of increased central venous pressure, which can indicate tension pneumothorax, cardiac tamponade, or right heart failure. In hypovolemic shock, veins are typically flat/collapsed (not distended). JVD + hypotension + muffled heart sounds = Beck\'s triad (cardiac tamponade). JVD + hypotension + absent breath sounds + tracheal deviation = tension pneumothorax.',
    tags: ['jvd', 'tension-pneumothorax', 'cardiac-tamponade', 'secondary-assessment'],
  },
  {
    id: 'pa-012',
    type: 'mcq',
    category: 'Patient Assessment',
    difficulty: 'medium',
    question: 'What is the difference between a sign and a symptom?',
    options: [
      'Signs are subjective; symptoms are objective',
      'Signs are objective and can be observed/measured; symptoms are subjective and reported by the patient',
      'Signs are always more serious than symptoms',
      'There is no difference — they mean the same thing',
    ],
    correctAnswer: 1,
    explanation:
      'Signs are objective findings that can be observed, measured, or verified by the examiner (e.g., blood pressure, heart rate, visible bleeding, pupils). Symptoms are subjective complaints reported by the patient (e.g., pain, nausea, dizziness). Both are important in patient assessment. The SAMPLE history primarily captures symptoms, while the physical examination reveals signs.',
    tags: ['signs', 'symptoms', 'patient-assessment', 'medical-terminology'],
  },
  {
    id: 'pa-013',
    type: 'true-false',
    category: 'Patient Assessment',
    difficulty: 'easy',
    question: 'The primary survey should be completed within the first 60 seconds of patient contact.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'TRUE. The primary survey (DRABC — Danger, Response, Airway, Breathing, Circulation) should be completed rapidly, ideally within 60 seconds. It is designed to identify and treat immediate life threats. Any life-threatening condition found during the primary survey is treated immediately before moving on. The secondary survey (head-to-toe) is more detailed and comes after the primary survey is complete.',
    tags: ['primary-survey', 'drabc', 'rapid-assessment', 'time-critical'],
  },

  // ==========================================
  // ADDITIONAL AIRWAY MANAGEMENT
  // ==========================================
  {
    id: 'aw-008',
    type: 'mcq',
    category: 'Airway Management',
    difficulty: 'hard',
    question: 'A patient with suspected cervical spine injury requires airway management. After the jaw-thrust maneuver fails to open the airway adequately, what should you do?',
    options: [
      'Perform a head-tilt/chin-lift since airway takes priority over spinal precautions',
      'Insert an NPA and perform a modified jaw-thrust with manual in-line stabilization',
      'Wait for the patient to regain consciousness',
      'Perform a surgical cricothyroidotomy',
    ],
    correctAnswer: 1,
    explanation:
      'If the jaw-thrust fails to open the airway in a suspected c-spine injury patient, the next step is to use an NPA (which can be used with an intact gag reflex) and perform a modified jaw-thrust with manual in-line stabilization (MILS). If these fail, a head-tilt/chin-lift may be necessary as airway always takes priority — but it should be the last resort. Never withhold airway management due to spinal concerns.',
    tags: ['c-spine', 'jaw-thrust', 'npa', 'airway-priority'],
  },

  // ==========================================
  // ADDITIONAL MEDICAL EMERGENCIES
  // ==========================================
  {
    id: 'me-009',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'A patient with chronic renal failure on dialysis misses two consecutive sessions. She presents with weakness, dyspnea, and a pericardial friction rub. What complication should you suspect?',
    options: [
      'Pneumonia',
      'Uremic pericarditis',
      'Myocardial infarction',
      'Pulmonary embolism',
    ],
    correctAnswer: 1,
    explanation:
      'Uremic pericarditis is a complication of severe uremia (elevated blood urea nitrogen and creatinine) in patients with renal failure, especially those who miss dialysis. The hallmark finding is a pericardial friction rub. This is a medical emergency as it can progress to cardiac tamponade. Treatment includes emergent dialysis. Do NOT administer NSAIDs for pain as they are contraindicated in renal failure.',
    tags: ['renal-failure', 'pericarditis', 'uremia', 'dialysis'],
  },
  {
    id: 'me-010',
    type: 'mcq',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    question: 'What is the correct position for a patient with suspected acute myocardial infarction?',
    options: [
      'Prone position',
      'Supine with legs elevated 30 degrees',
      'Semi-Fowler\'s or position of comfort (usually sitting up slightly)',
      'Trendelenburg position',
    ],
    correctAnswer: 2,
    explanation:
      'Patients with chest pain suspected of AMI should be placed in semi-Fowler\'s position or whatever position is most comfortable for them (usually sitting up slightly). This reduces the work of breathing and may help with chest discomfort. Never place a chest pain patient flat or in Trendelenburg, as this increases cardiac workload and may worsen dyspnea.',
    tags: ['ami', 'positioning', 'chest-pain', 'patient-comfort'],
  },
];
