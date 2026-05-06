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
];
