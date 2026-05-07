// TESDA EMS NC II Assessment Reviewer - Radio Communication Guide
// Comprehensive radio communication protocols, terminology, and examples

export interface RadioProtocol {
  id: string;
  title: string;
  description: string;
  steps: string[];
  example: string;
  category: 'general' | 'medical' | 'trauma' | 'priority' | 'hospital' | 'cardiac';
}

export interface RadioTerminology {
  term: string;
  definition: string;
  usage: string;
}

export interface RadioExample {
  id: string;
  title: string;
  category: string;
  script: {
    speaker: string;
    line: string;
  }[];
  notes: string[];
}

export interface RadioCommsData {
  protocols: RadioProtocol[];
  terminology: RadioTerminology[];
  examples: RadioExample[];
  generalGuidelines: string[];
  phoneticAlphabet: Record<string, string>;
  priorityCodes: {
    code: string;
    description: string;
    color: string;
  }[];
}

export const radioCommsData: RadioCommsData = {
  // ==========================================
  // PROTOCOLS
  // ==========================================
  protocols: [
    {
      id: 'proto-01',
      title: 'Routine Hospital Report',
      description:
        'Standard protocol for reporting patient information to the receiving hospital during non-emergency transports. Provides a complete but concise patient report.',
      steps: [
        'Identify your unit and destination hospital',
        'State patient age, sex, and chief complaint',
        'Provide brief history of present illness/injury',
        'Report vital signs and physical findings',
        'Describe treatment provided and patient response',
        'State estimated time of arrival (ETA)',
        'Request any orders if needed',
        'Confirm receipt of report',
      ],
      example:
        '"Victory General Hospital, this is Ambulance 7 with a routine report. We are en route to your facility with a 65-year-old male complaining of chest pain. Patient has a history of hypertension and diabetes. Vital signs: BP 150/90, pulse 92, respirations 18, SpO2 96%. We have administered oxygen at 4 L/min via nasal cannula, assisted with one sublingual nitroglycerin, and given 162 mg aspirin chewed. Patient reports pain decreased from 8/10 to 5/10. ETA 12 minutes. Any orders?"',
      category: 'general',
    },
    {
      id: 'proto-02',
      title: 'Emergency/Urgent Hospital Report',
      description:
        'Protocol for reporting critical or time-sensitive patients requiring immediate hospital preparation. Emphasizes brief, high-priority communication with only essential information.',
      steps: [
        'Use "EMERGENCY" or "URGENT" designation at the start',
        'Identify your unit and destination hospital',
        'State the critical nature of the patient (e.g., STEMI, stroke, trauma)',
        'Provide brief but essential patient information',
        'State critical interventions needed or in progress',
        'State ETA and request hospital preparation',
        'Confirm receipt and any standing orders',
      ],
      example:
        '"Victory General Hospital, this is Ambulance 3 with an EMERGENCY report. We are coming in with a 52-year-old female with signs of acute stroke. Symptoms started approximately 45 minutes ago—facial droop, left arm weakness, slurred speech. BP 168/98, pulse 78, SpO2 97%. FAST positive. Request stroke team activation. ETA 8 minutes."',
      category: 'priority',
    },
    {
      id: 'proto-03',
      title: 'MCI Initial Report',
      description:
        'Protocol for reporting a Mass Casualty Incident. Provides the initial size-up to dispatch and coordinates the response. Follows the METHANE mnemonic.',
      steps: [
        'Declare MCI and identify yourself',
        'M - Major Incident declaration',
        'E - Exact location',
        'T - Type of incident (mechanism)',
        'H - Hazards present',
        'A - Access/egress routes',
        'N - Number of casualties (estimated)',
        'E - Emergency services required',
      ],
      example:
        '"Dispatch, Ambulance 1 is on scene at the intersection of Rizal Avenue and Quirino Street. We have a Major Incident. Multiple vehicle collision involving a bus and two cars. No apparent hazards currently. Access from Rizal Avenue southbound. Estimated 20-25 casualties, severity unknown at this time. Request additional 5 ambulances, fire rescue, and police for traffic control. Ambulance 1 is establishing command."',
      category: 'general',
    },
    {
      id: 'proto-04',
      title: 'Trauma Alert Report',
      description:
        'Protocol for activating a trauma team at the receiving hospital for patients meeting trauma activation criteria.',
      steps: [
        'State "TRAUMA ALERT" and identify your unit',
        'State mechanism of injury',
        'Provide patient age, sex, and injuries',
        'Report vital signs (if available)',
        'State interventions performed',
        'State ETA and request trauma team activation',
      ],
      example:
        '"Manila Medical Center, this is Ambulance 5 with a TRAUMA ALERT. We have a 28-year-old male, ejected from a vehicle in a high-speed MVA. Patient has a visible deformed right femur, facial trauma, and GCS of 9. Vital signs: BP 100/70, pulse 110, respirations 22, SpO2 93% on 15L NRB. Full spinal precautions in place. ETA 6 minutes. Request trauma team activation."',
      category: 'trauma',
    },
    {
      id: 'proto-05',
      title: 'Cardiac Alert Report',
      description:
        'Protocol for activating the cardiac catheterization lab for suspected STEMI patients. Time is critical—minimize delays in communication.',
      steps: [
        'State "CARDIAC ALERT" and identify your unit',
        'State patient age, sex, and chief complaint',
        'Report 12-lead ECG findings if available',
        'State time of symptom onset',
        'Report vital signs and treatment given',
        'State ETA and request cath lab activation',
      ],
      example:
        '"Philippine Heart Center, this is Ambulance 2 with a CARDIAC ALERT. We have a 58-year-old male with chest pain since 30 minutes ago. 12-lead ECG shows ST elevation in leads II, III, and aVF consistent with inferior STEMI. Vital signs: BP 140/88, pulse 88, respirations 16, SpO2 95%. Aspirin 325 mg given, NTG x2 with partial relief, oxygen 4L NC. ETA 10 minutes. Request cath lab activation."',
      category: 'cardiac',
    },
    {
      id: 'proto-06',
      title: 'On-Scene Arrival Report',
      description:
        'Brief radio report to dispatch upon arriving at the scene, confirming arrival and providing initial scene size-up.',
      steps: [
        'Identify your unit',
        'Confirm arrival at the scene address',
        'Provide initial scene size-up (what you see)',
        'State if additional resources are needed',
        'Indicate if the scene is safe or unsafe',
      ],
      example:
        '"Dispatch, Ambulance 4 is on scene at 1234 Mabini Street. We have a single-story residential structure. Patient is in the front yard, conscious and sitting up. Scene appears safe. No additional resources needed at this time. Ambulance 4 is available for assignment."',
      category: 'general',
    },
    {
      id: 'proto-07',
      title: 'Patient Refusal Documentation Report',
      description:
        'Protocol for documenting a patient who refuses treatment or transport. Critical for legal protection and continuity of care.',
      steps: [
        'Identify your unit and state "patient refusal"',
        'Document patient demographics',
        'State the chief complaint and your assessment findings',
        'State that risks of refusal were explained to the patient',
        'Confirm patient has decision-making capacity',
        'Document that the patient signed the refusal form',
        'Confirm unit is available for re-dispatch',
      ],
      example:
        '"Dispatch, Ambulance 6 completed a patient refusal at 567 Rizal Street. 45-year-old male with minor laceration to the left hand from a kitchen knife. Patient alert and oriented, vital signs within normal limits. Wound cleaned and dressed. Risks of refusal including infection and delayed healing were explained. Patient demonstrated capacity and signed the refusal form. Ambulance 6 is available."',
      category: 'general',
    },
    {
      id: 'proto-08',
      title: 'Multiple Patient Triage Report',
      description:
        'Protocol for reporting triage results during a mass casualty incident. Provides a structured count of patients by priority category.',
      steps: [
        'Identify your unit and state "triage report"',
        'Report total number of patients',
        'Report number by category: Red, Yellow, Green, Black',
        'Identify any special hazards or needs',
        'Request appropriate resources for each category',
        'Report extrication needs if any',
      ],
      example:
        '"Command, Triage Officer reports: Total 18 patients. Red category: 3 patients—one with severe head injury, one with massive hemorrhage, one with respiratory distress. Yellow category: 7 patients—various fractures and moderate injuries. Green category: 6 patients—walking wounded with minor injuries. Black category: 2 patients—deceased on arrival. Request 3 additional transport units for Red patients. Extrication needed for 2 patients in vehicle."',
      category: 'general',
    },
  ],

  // ==========================================
  // TERMINOLOGY
  // ==========================================
  terminology: [
    {
      term: 'Copy / Affirmative',
      definition: 'I understand the message; message received and understood.',
      usage: 'Used to confirm receipt of information or instruction from dispatch or another unit.',
    },
    {
      term: 'Negative',
      definition: 'No; I do not agree; the statement is not correct.',
      usage: 'Used to deny a request or confirm that a condition does not exist.',
    },
    {
      term: 'Roger',
      definition: 'I have received and understood your message completely.',
      usage: 'Used to acknowledge a complete message. Does not mean "yes" or "I agree."',
    },
    {
      term: 'Stand By',
      definition: 'Wait; I will respond shortly. Do not transmit until I call you.',
      usage: 'Used when busy and unable to respond immediately. Tells the caller to wait.',
    },
    {
      term: 'Clear',
      definition: 'I am finished transmitting; the frequency is available. Or: the scene is safe.',
      usage: 'Used to end a transmission or indicate the radio channel is free.',
    },
    {
      term: 'Over',
      definition: 'I have finished transmitting and am waiting for a response.',
      usage: 'Used at the end of a transmission when expecting a reply.',
    },
    {
      term: 'Out',
      definition: 'I have finished transmitting and do not expect a reply. Conversation is ended.',
      usage: 'Used at the very end of a radio conversation. Never say "over and out" together.',
    },
    {
      term: '10-4',
      definition: 'Acknowledgment / Message received and understood.',
      usage: 'One of the most commonly used 10-codes. Equivalent to "copy" or "roger."',
    },
    {
      term: '10-7',
      definition: 'Out of service / Off duty / Unavailable.',
      usage: 'Used to indicate the unit is not available for assignment.',
    },
    {
      term: '10-8',
      definition: 'In service / Available for assignment.',
      usage: 'Used to indicate the unit is ready and available for dispatch.',
    },
    {
      term: '10-9',
      definition: 'Repeat your last transmission / Say again.',
      usage: 'Used when the message was unclear or not fully understood.',
    },
    {
      term: '10-20 / 10-20',
      definition: 'Location.',
      usage: 'Used to ask for or provide a location. Example: "What is your 10-20?"',
    },
    {
      term: '10-33',
      definition: 'Emergency traffic only / Clear the channel.',
      usage: 'Used to restrict radio traffic to emergency communications only.',
    },
    {
      term: '10-50',
      definition: 'Motor vehicle accident.',
      usage: 'Used to report or refer to a motor vehicle collision.',
    },
    {
      term: '10-52',
      definition: 'Ambulance needed / Requesting medical unit.',
      usage: 'Used to request an ambulance or medical response to a scene.',
    },
    {
      term: '10-79',
      definition: 'Notify coroner / Death notification.',
      usage: 'Used to indicate a deceased patient and the need for coroner notification.',
    },
    {
      term: 'Code Blue',
      definition: 'Cardiac or respiratory arrest; medical emergency requiring resuscitation.',
      usage: 'Used in hospital settings and some EMS systems to indicate cardiac arrest.',
    },
    {
      term: 'Code Red',
      definition: 'Fire; or the highest-priority emergency response.',
      usage: 'Used for fire emergencies or the most critical patients requiring lights and sirens.',
    },
    {
      term: 'ETA',
      definition: 'Estimated Time of Arrival.',
      usage: 'Used to communicate when the unit expects to arrive at the scene or hospital.',
    },
    {
      term: 'LZ',
      definition: 'Landing Zone.',
      usage: 'Used to designate an area for helicopter landing. Requires specific size and safety considerations.',
    },
    {
      term: 'Dispatch',
      definition: 'The communications center that sends units to emergency calls.',
      usage: 'Used to refer to the central communication center or to request assignment.',
    },
    {
      term: 'Base / Base Station',
      definition: 'The primary fixed radio station (usually at the hospital or dispatch center).',
      usage: 'Used to communicate with the main radio station for medical direction or coordination.',
    },
    {
      term: 'Medic / Medical Control',
      definition: 'Online medical direction; a physician providing real-time medical orders.',
      usage: 'Used to request or refer to physician medical direction during patient care.',
    },
    {
      term: 'En Route',
      definition: 'Traveling to a destination; on the way.',
      usage: 'Used to indicate the unit is currently traveling to the scene or hospital.',
    },
    {
      term: 'On Scene',
      definition: 'The unit has arrived at the incident location.',
      usage: 'Used to confirm arrival at the scene address.',
    },
    {
      term: 'Available / In Service',
      definition: 'The unit is ready for assignment; not currently on a call.',
      usage: 'Used to indicate the unit has completed a call and is available for dispatch.',
    },
    {
      term: 'Priority 1 / Emergent',
      definition: 'Highest priority response; requires lights and sirens.',
      usage: 'Used for life-threatening emergencies requiring the fastest possible response.',
    },
    {
      term: 'Priority 2 / Urgent',
      definition: 'High priority response; may require lights and sirens based on local protocol.',
      usage: 'Used for serious but not immediately life-threatening conditions.',
    },
    {
      term: 'Priority 3 / Non-Emergent',
      definition: 'Routine response; no lights and sirens needed.',
      usage: 'Used for non-urgent calls that do not require expedited response.',
    },
    {
      term: 'Staging',
      definition: 'Waiting at a designated location near the scene until it is safe to approach.',
      usage: 'Used in unsafe scenes where EMS must wait for law enforcement to secure the area.',
    },
    {
      term: 'Warm Zone',
      definition: 'Area where threat has been reduced but not eliminated; limited operations possible.',
      usage: 'Used in active threat incidents. EMS may operate with escort in warm zones.',
    },
    {
      term: 'Cold Zone',
      definition: 'Area that is secure and safe for all personnel and operations.',
      usage: 'Used to designate the safe area for triage, treatment, and transport.',
    },
    {
      term: 'Decon / Decontamination',
      definition: 'The process of removing hazardous materials from personnel and equipment.',
      usage: 'Used in hazmat incidents before patients or personnel leave the warm zone.',
    },
  ],

  // ==========================================
  // EXAMPLE TRANSMISSIONS
  // ==========================================
  examples: [
    {
      id: 'ex-01',
      title: 'Routine Medical Call – Chest Pain',
      category: 'medical',
      script: [
        {
          speaker: 'EMS Unit',
          line: 'Dispatch, Ambulance 2 responding to 456 Mabini Street, cardiac complaint. ETA 6 minutes.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, Ambulance 2. Responding to 456 Mabini Street for a 60-year-old male with chest pain. Law enforcement also responding.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Ambulance 2 copies. En route.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Dispatch, Ambulance 2 is on scene at 456 Mabini Street. Scene is safe. One patient, conscious and alert.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, on scene. Ambulance 2.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Dispatch, Ambulance 2 is en route to Philippine General Hospital with a 60-year-old male complaining of substernal chest pain radiating to the left arm, ongoing for 45 minutes. Patient has history of hypertension and high cholesterol. Vital signs: BP 160/95, pulse 96, respirations 20, SpO2 94%. We have applied oxygen at 4 L/min via nasal cannula, administered 325 mg aspirin chewed, and assisted with one sublingual nitroglycerin. ETA 10 minutes.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, Ambulance 2 en route to PGH, ETA 10 minutes. Will notify the hospital.',
        },
      ],
      notes: [
        'Provide clear, concise information',
        'Include time of symptom onset for cardiac and stroke patients',
        'Report vital signs systematically (BP, pulse, respirations, SpO2)',
        'State all interventions performed and patient response',
        'Confirm ETA and destination hospital',
      ],
    },
    {
      id: 'ex-02',
      title: 'Trauma Alert – Motor Vehicle Accident',
      category: 'trauma',
      script: [
        {
          speaker: 'EMS Unit',
          line: 'Dispatch, Ambulance 5 responding to the intersection of EDSA and Aurora Boulevard, motor vehicle accident. ETA 4 minutes.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, Ambulance 5. MVA at EDSA and Aurora. Two-vehicle collision, reports of injuries. Fire rescue also dispatched.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Dispatch, Ambulance 5 on scene. Two-vehicle collision, one vehicle on its side. Multiple patients. Request additional ambulance and rescue unit. Ambulance 5 is establishing command.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, Ambulance 5 establishing command. Dispatching additional ambulance and rescue unit.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Command to Dispatch. Triage complete. Three patients: one Red—unresponsive male, ejected from vehicle; one Yellow—conscious female with fractured arm; one Green—walking male with minor injuries. Request one more ambulance for the Red patient.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, one additional ambulance dispatched. ETA 5 minutes.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Ambulance 5 is transporting the Red patient to East Avenue Medical Center. Unresponsive male, approximately 30 years old, ejected from vehicle. GCS 7, BP 90/60, pulse 120, SpO2 90% on 15L NRB. Multiple injuries including deformed right femur and facial trauma. Full spinal precautions in place. ETA 8 minutes. Request trauma team activation.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, trauma team activation at East Avenue Medical Center. ETA 8 minutes.',
        },
      ],
      notes: [
        'Declare MCI if multiple patients',
        'Establish incident command early',
        'Use START triage for patient categorization',
        'Provide brief but complete trauma alert reports',
        'Request trauma team activation for serious injuries',
      ],
    },
    {
      id: 'ex-03',
      title: 'Cardiac Alert – Suspected STEMI',
      category: 'cardiac',
      script: [
        {
          speaker: 'EMS Unit',
          line: 'Victory General Hospital, this is Ambulance 1 with a CARDIAC ALERT.',
        },
        {
          speaker: 'Hospital',
          line: 'Go ahead, Ambulance 1.',
        },
        {
          speaker: 'EMS Unit',
          line: 'We are en route to your facility with a 55-year-old male with acute onset chest pain. Symptoms started 20 minutes ago—crushing substernal pain radiating to the jaw, diaphoretic. 12-lead ECG shows ST elevation in V2-V4 consistent with anterior STEMI. Vital signs: BP 148/92, pulse 100, respirations 18, SpO2 95%. Treatment: oxygen 4L NC, aspirin 325 mg, NTG x2 with partial relief. ETA 7 minutes. Request cath lab activation.',
        },
        {
          speaker: 'Hospital',
          line: 'Copy, Ambulance 1. Cardiac Alert received. Cath lab is being activated. Continue current treatment. Any allergies or contraindications?',
        },
        {
          speaker: 'EMS Unit',
          line: 'Negative allergies. Patient denies any medication use currently. Ambulance 1 clear.',
        },
        {
          speaker: 'Hospital',
          line: 'Copy, Ambulance 1. Standing by for your arrival.',
        },
      ],
      notes: [
        'Use "CARDIAC ALERT" designation for immediate attention',
        'Report ECG findings specifically (which leads show ST elevation)',
        'Time of symptom onset is critical for treatment decisions',
        'State all medications given and patient response',
        'Request specific hospital resources (cath lab)',
      ],
    },
    {
      id: 'ex-04',
      title: 'Stroke Alert – FAST Positive Patient',
      category: 'medical',
      script: [
        {
          speaker: 'EMS Unit',
          line: 'Manila Doctors Hospital, this is Ambulance 3 with a STROKE ALERT.',
        },
        {
          speaker: 'Hospital',
          line: 'Go ahead, Ambulance 3.',
        },
        {
          speaker: 'EMS Unit',
          line: 'We are en route with a 72-year-old female with acute stroke symptoms. Family reports symptoms started approximately 30 minutes ago—patient was last seen normal at 8:00 AM. FAST assessment positive: right facial droop, right arm drift, and slurred speech. Patient is alert but confused. Vital signs: BP 180/100, pulse 76, respirations 16, SpO2 97%. Blood glucose is 110. We have placed patient supine, administered oxygen at 2L NC. ETA 5 minutes. Request stroke team activation.',
        },
        {
          speaker: 'Hospital',
          line: 'Copy, Ambulance 3. Stroke Alert received. Stroke team is being activated. CT scan is being prepared. Maintain current management. Ambulance 3 clear.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Copy. Ambulance 3 clear.',
        },
      ],
      notes: [
        'Use "STROKE ALERT" for immediate hospital response',
        '"Last seen normal" time is critical for tPA eligibility (within 3-4.5 hours)',
        'Report FAST findings specifically',
        'Always check blood glucose—hypoglycemia can mimic stroke',
        'Note blood pressure carefully—BP management differs in stroke',
      ],
    },
    {
      id: 'ex-05',
      title: 'Pediatric Emergency – Respiratory Distress',
      category: 'medical',
      script: [
        {
          speaker: 'EMS Unit',
          line: 'Dispatch, Ambulance 7 on scene at 789 Del Pilar Street. We have a 3-year-old child in severe respiratory distress. Request expedite to Philippine Children\'s Medical Center.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, Ambulance 7. Expediting to Philippine Children\'s Medical Center.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Philippine Children\'s Medical Center, this is Ambulance 7 with a pediatric emergency report. We are en route with a 3-year-old male in severe respiratory distress. Child has had cold symptoms for 2 days, now with barking cough, inspiratory stridor at rest, and severe retractions. SpO2 89% on room air, improved to 93% on high-flow oxygen via mask. Heart rate 150, respirations 40. We are keeping child in position of comfort with mother. ETA 8 minutes.',
        },
        {
          speaker: 'Hospital',
          line: 'Copy, Ambulance 7. Pediatric respiratory distress. We will have pediatric team ready. Continue high-flow oxygen. Ambulance 7 clear.',
        },
      ],
      notes: [
        'Report pediatric vital signs with age-appropriate context',
        'Keep children in position of comfort',
        'Note if child is with parent/guardian',
        'Include SpO2 readings with and without oxygen',
        'Pediatric heart and respiratory rates vary significantly by age',
      ],
    },
    {
      id: 'ex-06',
      title: 'Obstetric Emergency – Imminent Delivery',
      category: 'medical',
      script: [
        {
          speaker: 'EMS Unit',
          line: 'Dispatch, Ambulance 4 on scene at 321 Bonifacio Street. We have a 30-year-old female, 38 weeks pregnant, in active labor with crowning. Delivery is imminent. Request expedite to nearest hospital with OB services.',
        },
        {
          speaker: 'Dispatch',
          line: 'Copy, Ambulance 4. Expediting to Ospital ng Maynila with OB services. ETA of backup unit is 3 minutes.',
        },
        {
          speaker: 'EMS Unit',
          line: 'Ospital ng Maynila, this is Ambulance 4 with an OB emergency. We have a 30-year-old female, G3P2, at 38 weeks gestation. The baby is crowning and delivery is imminent. Contractions every 2 minutes. Vital signs: BP 130/85, pulse 95. We are preparing for field delivery. ETA 10 minutes unless delivery occurs on scene.',
        },
        {
          speaker: 'Hospital',
          line: 'Copy, Ambulance 4. OB team is standing by. If delivery occurs on scene, provide routine neonatal care and transport both mother and baby. Report back after delivery or upon arrival.',
        },
      ],
      notes: [
        'Report gravidity and parity if known (G3P2 = 3rd pregnancy, 2 previous deliveries)',
        'State gestational age and whether delivery is imminent',
        'Request hospital with obstetric services',
        'Be prepared for field delivery—have delivery kit ready',
        'Transport both mother and newborn if delivery occurs',
      ],
    },
  ],

  // ==========================================
  // GENERAL GUIDELINES
  // ==========================================
  generalGuidelines: [
    'Think before you speak—organize your report before keying the microphone.',
    'Use clear text/plain language instead of codes when possible to avoid miscommunication.',
    'Speak clearly and at a moderate pace—do not rush your transmission.',
    'Hold the microphone 2-3 inches from your mouth for optimal clarity.',
    'Wait 1-2 seconds after keying the microphone before speaking to avoid cutting off the beginning of your message.',
    'Keep transmissions brief and to the point—avoid unnecessary information.',
    'Use the phonetic alphabet for spelling critical information (addresses, names, medication names).',
    'Do not use profanity, slang, or casual language on the radio.',
    'Patient information should be kept confidential—use minimal identifying information on open channels.',
    'If you make an error during transmission, say "Correction" and repeat the correct information.',
    'Confirm receipt of important information by reading back critical details.',
    'Do not transmit patient names or other HIPAA-protected information on open radio channels.',
    'In emergency situations, use "Emergency Traffic" to clear the channel for critical communications.',
    'Maintain professional demeanor on the radio at all times—your transmission may be recorded.',
    'Know your radio system capabilities including channels, zones, and emergency buttons.',
    'Test your radio at the beginning of each shift to ensure it is functioning properly.',
    'Carry a backup communication method (cell phone) in case of radio failure.',
    'When giving a hospital report, follow a consistent format every time for reliability.',
    'Document the time of all radio communications in your patient care report.',
    'If communication fails, proceed with the most appropriate medical care and attempt to re-establish contact as soon as possible.',
  ],

  // ==========================================
  // PHONETIC ALPHABET
  // ==========================================
  phoneticAlphabet: {
    A: 'Alpha',
    B: 'Bravo',
    C: 'Charlie',
    D: 'Delta',
    E: 'Echo',
    F: 'Foxtrot',
    G: 'Golf',
    H: 'Hotel',
    I: 'India',
    J: 'Juliet',
    K: 'Kilo',
    L: 'Lima',
    M: 'Mike',
    N: 'November',
    O: 'Oscar',
    P: 'Papa',
    Q: 'Quebec',
    R: 'Romeo',
    S: 'Sierra',
    T: 'Tango',
    U: 'Uniform',
    V: 'Victor',
    W: 'Whiskey',
    X: 'X-ray',
    Y: 'Yankee',
    Z: 'Zulu',
    '0': 'Zero',
    '1': 'One',
    '2': 'Two',
    '3': 'Three',
    '4': 'Four',
    '5': 'Five',
    '6': 'Six',
    '7': 'Seven',
    '8': 'Eight',
    '9': 'Niner',
  },

  // ==========================================
  // PRIORITY CODES
  // ==========================================
  priorityCodes: [
    {
      code: 'Code Red / Priority 1',
      description:
        'Life-threatening emergency requiring immediate response with lights and sirens. Examples: cardiac arrest, respiratory failure, severe hemorrhage, major trauma.',
      color: 'red',
    },
    {
      code: 'Code Yellow / Priority 2',
      description:
        'Urgent but not immediately life-threatening. Requires expedited response. Examples: chest pain with stable vitals, fractures, moderate asthma.',
      color: 'yellow',
    },
    {
      code: 'Code Green / Priority 3',
      description:
        'Non-urgent, routine response without lights and sirens. Examples: minor injuries, interfacility transfers, non-critical patient assessments.',
      color: 'green',
    },
    {
      code: 'Code Blue',
      description:
        'Cardiac or respiratory arrest. Requires immediate response and resuscitation. Used in both hospital and pre-hospital settings.',
      color: 'blue',
    },
    {
      code: 'Code Black',
      description:
        'In MCI triage: deceased/expectant patients. In some systems: bomb threat or security emergency. Context determines meaning.',
      color: 'black',
    },
    {
      code: 'Code White',
      description:
        'In some Philippine hospitals: security/behavioral emergency requiring assistance. May also indicate a pediatric emergency in some systems.',
      color: 'white',
    },
    {
      code: 'Code Orange',
      description:
        'Hazardous materials incident or evacuation alert. Requires special PPE and decontamination procedures.',
      color: 'orange',
    },
    {
      code: 'Code Pink',
      description:
        'Infant/child abduction alert in hospital settings. In some EMS systems, may indicate pediatric emergency.',
      color: 'pink',
    },
  ],
};
