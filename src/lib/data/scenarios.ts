// TESDA EMS NC II Assessment Reviewer - Pre-Hospital Scenarios
// Interactive decision-tree scenarios for practical EMS training

export interface ScenarioChoice {
  text: string;
  nextStepId: string | null; // null = end
  isCorrect: boolean;
  feedback: string;
}

export interface ScenarioStep {
  id: string;
  narrative: string;
  choices: ScenarioChoice[];
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  initialStepId: string;
  steps: Record<string, ScenarioStep>;
  summary: string;
  keyLearningPoints: string[];
}

export const scenarios: Scenario[] = [
  // ==========================================
  // SCENARIO 1: Motor Vehicle Accident with Multiple Patients
  // ==========================================
  {
    id: 'mva-multi-patient',
    title: 'Motor Vehicle Accident – Multiple Casualties',
    description:
      'You respond to a two-vehicle collision on a busy highway. There are multiple patients with varying degrees of injury. Test your triage and patient assessment skills.',
    category: 'Trauma',
    difficulty: 'hard',
    initialStepId: 'mva-step1',
    steps: {
      'mva-step1': {
        id: 'mva-step1',
        narrative:
          'You arrive at the scene of a two-vehicle head-on collision on EDSA. Vehicle 1 has a single driver trapped behind the steering wheel, conscious and moaning. Vehicle 2 has three occupants: the driver is walking around, the front passenger is slumped against the dashboard, and a child in the back seat is crying. Traffic is still moving in adjacent lanes. What is your FIRST action?',
        choices: [
          {
            text: 'Rush to the trapped driver who appears most injured',
            nextStepId: 'mva-step2a',
            isCorrect: false,
            feedback:
              'Never rush into a scene without ensuring safety first. Moving traffic poses a significant hazard to you and your team. Scene safety is ALWAYS the first priority.',
          },
          {
            text: 'Ensure scene safety by requesting traffic control and donning PPE',
            nextStepId: 'mva-step2b',
            isCorrect: true,
            feedback:
              'Correct! Scene safety is always the first priority. Request traffic control, don appropriate PPE, and assess for additional hazards (fluids, fire risk, unstable vehicles) before approaching patients.',
          },
          {
            text: 'Start triaging all patients immediately',
            nextStepId: 'mva-step2a',
            isCorrect: false,
            feedback:
              'While triage is important, you must ensure scene safety first. Moving traffic and potential vehicle hazards must be addressed before patient contact.',
          },
        ],
      },
      'mva-step2a': {
        id: 'mva-step2a',
        narrative:
          'You approach the patients without securing the scene. While assessing the trapped driver, a passing vehicle nearly strikes your team. The situation is dangerous. What should you do now?',
        choices: [
          {
            text: 'Continue treating the trapped driver - he needs immediate help',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This is unsafe. You must secure the scene before providing care. Retreat to a safe area and wait for traffic control. You cannot help patients if you become a patient yourself.',
          },
          {
            text: 'Move your team to safety and request traffic control before continuing',
            nextStepId: 'mva-step2b',
            isCorrect: true,
            feedback:
              'Correct! Move your team to safety first. A dead or injured EMT cannot help anyone. Request traffic control, establish a safe zone, and then proceed with patient assessment.',
          },
        ],
      },
      'mva-step2b': {
        id: 'mva-step2b',
        narrative:
          'Scene is now safe. You have 4 patients: the trapped driver in Vehicle 1 (moaning, visible leg deformity, conscious), the walking driver from Vehicle 2 (minor cuts, walking), the front passenger in Vehicle 2 (slumped, unresponsive), and the child in the back seat (crying, visible bruises). How do you prioritize?',
        choices: [
          {
            text: 'Begin with the unresponsive passenger - use START triage principles',
            nextStepId: 'mva-step3b',
            isCorrect: true,
            feedback:
              'Correct! Using START triage: first separate walking wounded (Vehicle 2 driver → Green/Minor). Then rapidly assess remaining patients. The unresponsive passenger is the highest priority for immediate assessment (potentially Red/Immediate).',
          },
          {
            text: 'Treat the crying child first - children always take priority',
            nextStepId: 'mva-step3a',
            isCorrect: false,
            feedback:
              'While children require special attention, the fact that the child is crying indicates they are breathing and have a patent airway. The unresponsive patient takes priority as they may have life-threatening conditions requiring immediate intervention.',
          },
          {
            text: 'Ask the walking driver to help you triage the other patients',
            nextStepId: 'mva-step3b',
            isCorrect: true,
            feedback:
              'Good thinking! In START triage, the walking wounded (Green/Minor) can be directed to a designated area and can sometimes assist. The walking driver from Vehicle 2 is categorized as Minor (Green). Now rapidly assess the remaining patients.',
          },
        ],
      },
      'mva-step3a': {
        id: 'mva-step3a',
        narrative:
          'You approach the crying child first. The child has bruises but is breathing normally and conscious. Meanwhile, the unresponsive passenger has not been assessed. You realize the unresponsive patient may be deteriorating. What do you do?',
        choices: [
          {
            text: 'Quickly assess the child and move to the unresponsive passenger immediately',
            nextStepId: 'mva-step3b',
            isCorrect: true,
            feedback:
              'Correct! A rapid assessment of the child (who is crying = breathing, conscious) allows you to quickly move to the unresponsive patient who may have life-threatening conditions. The child can be categorized as Yellow (Delayed) or Green (Minor) and reassessed after addressing the critical patient.',
          },
          {
            text: 'Complete a full secondary assessment on the child before moving on',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'In a multiple patient scenario, spending time on a full secondary assessment of a stable patient while an unresponsive patient goes untreated is inappropriate. Rapid triage and moving to the most critical patient is the correct approach.',
          },
        ],
      },
      'mva-step3b': {
        id: 'mva-step3b',
        narrative:
          'You assess the unresponsive front passenger. She is not breathing. You position her airway with a head-tilt/chin-lift and she begins breathing at 8 breaths per minute. She has a weak radial pulse. You note significant facial trauma and suspect cervical spine injury. What is your next action?',
        choices: [
          {
            text: 'Maintain manual in-line stabilization, assist ventilations with BVM, and prepare for rapid extrication',
            nextStepId: 'mva-step4',
            isCorrect: true,
            feedback:
              'Correct! This patient has inadequate respirations (8/min is below normal), facial trauma, and suspected C-spine injury. Maintain manual in-line stabilization, assist ventilations with BVM and oxygen, and prepare for rapid extrication using a long spine board. This is a Red/Immediate patient.',
          },
          {
            text: 'Insert an OPA and apply a cervical collar, then continue triage',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While airway adjuncts and C-spine protection are important, this patient needs ventilatory assistance (only 8 breaths/min) and cannot be left to continue triaging others. This is a critical patient requiring immediate intervention and rapid transport.',
          },
        ],
      },
      'mva-step4': {
        id: 'mva-step4',
        narrative:
          'Your partner is managing the unresponsive passenger. You quickly assess the trapped driver who is conscious with a deformed right femur and the child who has bruises but normal vitals. Additional units arrive. You assign the trapped driver as Red (Immediate - femur fracture with potential hemorrhage) and the child as Green (Minor). What is your next priority?',
        choices: [
          {
            text: 'Begin treating all patients simultaneously',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'With additional units now on scene, coordination through the Incident Command System is essential. Treatment without coordination leads to chaos and missed patients.',
          },
          {
            text: 'Brief the incoming units, ensure ICS is established, and coordinate transport priorities',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Excellent! With additional resources, brief incoming units on the situation, ensure the Incident Commander is designated, and coordinate transport. Priority: 1) Unresponsive passenger (Red), 2) Trapped driver with femur fracture (Red), 3) Child (Green), 4) Walking driver (Green). Proper ICS and communication are essential in MCI management.',
          },
        ],
      },
    },
    summary:
      'This scenario tested scene safety, START triage, and incident command in a multiple casualty incident. Key lessons: always ensure scene safety before patient contact, use systematic triage (START), address life threats immediately, and coordinate through ICS when additional resources arrive.',
    keyLearningPoints: [
      'Scene safety is ALWAYS the first priority - never compromise provider safety',
      'Use START triage: separate walking wounded first (Green), then assess remaining patients',
      'Crying children are breathing children - unresponsive patients take priority',
      'In MCI, rapid triage replaces thorough individual assessments',
      'Establish ICS early and coordinate with incoming units',
      'Maintain C-spine precautions in trauma patients with significant mechanism of injury',
    ],
  },

  // ==========================================
  // SCENARIO 2: Cardiac Arrest in Public Place
  // ==========================================
  {
    id: 'cardiac-arrest-public',
    title: 'Cardiac Arrest in a Shopping Mall',
    description:
      'A middle-aged man collapses in a busy shopping mall. Bystanders are panicking. Test your cardiac arrest management and AED skills.',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    initialStepId: 'ca-step1',
    steps: {
      'ca-step1': {
        id: 'ca-step1',
        narrative:
          'You are off-duty at a shopping mall when you hear someone shout for help. A 55-year-old male has collapsed near the food court. A bystander says he was eating, grabbed his chest, and fell. The patient is unresponsive. What is your first action?',
        choices: [
          {
            text: 'Tap and shout to confirm unresponsiveness, then call for help and an AED',
            nextStepId: 'ca-step2',
            isCorrect: true,
            feedback:
              'Correct! Confirm unresponsiveness by tapping and shouting. Immediately call for help and request an AED. Early CPR and early defibrillation are the most important factors in cardiac arrest survival. Every minute without CPR and defibrillation decreases survival by 7-10%.',
          },
          {
            text: 'Immediately begin chest compressions without checking responsiveness',
            nextStepId: 'ca-step2',
            isCorrect: false,
            feedback:
              'While starting CPR quickly is important, you should first confirm the patient is truly unresponsive. A person who has simply fainted may not need CPR. Tap and shout first, then check for breathing and pulse.',
          },
          {
            text: 'Wait for on-duty EMS to arrive before intervening',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'As a trained EMS provider, you have a duty to act. Waiting for on-duty EMS delays life-saving interventions. Early CPR and defibrillation are critical for survival.',
          },
        ],
      },
      'ca-step2': {
        id: 'ca-step2',
        narrative:
          'The patient is confirmed unresponsive. You ask a bystander to call 911 and locate an AED. You check for breathing and pulse simultaneously for no more than 10 seconds. The patient is not breathing normally (only occasional gasps) and has no pulse. What do you do?',
        choices: [
          {
            text: 'Begin CPR starting with chest compressions (CAB sequence)',
            nextStepId: 'ca-step3',
            isCorrect: true,
            feedback:
              'Correct! This patient is in cardiac arrest. Begin CPR immediately using the CAB sequence (Compressions, Airway, Breathing) at a rate of 100-120 compressions per minute, depth of at least 2 inches for an adult. Agonal gasps do NOT count as normal breathing.',
          },
          {
            text: 'Begin CPR starting with rescue breaths (ABC sequence)',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'For cardiac arrest, the AHA recommends the CAB sequence (Compressions first). Starting with compressions ensures blood flow to the brain and heart immediately. Rescue breaths are important but compressions take priority in the initial sequence.',
          },
          {
            text: 'Give the patient a precordial thump before starting CPR',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'A precordial thump is no longer recommended for routine cardiac arrest management. It was previously considered for witnessed, monitored VF but has not shown consistent effectiveness. Begin CPR immediately instead.',
          },
        ],
      },
      'ca-step3': {
        id: 'ca-step3',
        narrative:
          'You have been performing CPR for about 2 minutes. A security guard arrives with an AED. You have a second rescuer available. What is the correct AED procedure?',
        choices: [
          {
            text: 'Stop CPR, turn on AED, attach pads, clear patient, allow analysis, and follow prompts',
            nextStepId: 'ca-step4',
            isCorrect: true,
            feedback:
              'Correct! The AED sequence: 1) Turn on AED, 2) Attach pads to bare chest, 3) Clear patient, 4) Allow analysis, 5) Follow prompts (shock if advised). Minimize the interruption in CPR while attaching pads.',
          },
          {
            text: 'Continue CPR while someone else sets up the AED, then stop for analysis',
            nextStepId: 'ca-step4',
            isCorrect: true,
            feedback:
              'This is also acceptable! Continue compressions while pads are being applied, then briefly stop for analysis. The key is minimizing hands-off time. The AED cannot analyze while compressions are being performed.',
          },
          {
            text: 'Apply the AED pads over the patient\'s clothing to save time',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'AED pads must be applied to bare, dry skin. Clothing, moisture, or medication patches can interfere with the AED\'s ability to analyze and deliver a shock. Quickly expose the chest.',
          },
        ],
      },
      'ca-step4': {
        id: 'ca-step4',
        narrative:
          'The AED analyzes and advises a shock. You clear the patient and deliver the shock. What is the immediate next step after the shock?',
        choices: [
          {
            text: 'Check for a pulse to see if the shock worked',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do NOT check for a pulse immediately after a shock. The heart needs time to reorganize. Resume CPR immediately for 2 minutes before re-analyzing. Pulse checks delay chest compressions and reduce survival.',
          },
          {
            text: 'Resume CPR immediately for 2 minutes before the AED re-analyzes',
            nextStepId: 'ca-step5',
            isCorrect: true,
            feedback:
              'Correct! After a shock, immediately resume CPR for 2 minutes. The AED will then re-analyze. Even if the shock converted the rhythm, the heart may not be effectively pumping yet, and CPR maintains perfusion.',
          },
          {
            text: 'Wait for the AED to automatically re-analyze without doing anything',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do not wait passively. Resume CPR immediately after the shock. The AED is set to re-analyze after 2 minutes of CPR. Every second without chest compressions reduces the chance of survival.',
          },
        ],
      },
      'ca-step5': {
        id: 'ca-step5',
        narrative:
          'After 2 minutes of CPR, the AED re-analyzes and advises "No Shock." You check for a pulse and the patient has a strong pulse. He begins breathing spontaneously. EMS arrives. What should you do now?',
        choices: [
          {
            text: 'Place the patient in recovery position and monitor until EMS takes over',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! After ROSC (Return of Spontaneous Circulation), place the patient in the recovery position if breathing adequately, continue monitoring, and provide a handoff report to arriving EMS. Include: time of collapse, interventions performed, number of shocks delivered, and current patient status.',
          },
          {
            text: 'Continue CPR anyway just to be safe',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do NOT continue CPR on a patient with a pulse and spontaneous breathing. This can cause harm, including rib fractures and organ damage. If the patient has ROSC, monitor and support.',
          },
        ],
      },
    },
    summary:
      'This scenario covered the chain of survival for cardiac arrest: early recognition, early CPR (CAB sequence), early defibrillation (AED), and post-ROSC care. Key learning points include minimizing interruptions in CPR, proper AED use, and the importance of early intervention.',
    keyLearningPoints: [
      'Confirm unresponsiveness and call for help/AED immediately',
      'Begin CPR with compressions first (CAB sequence) at 100-120/min',
      'Agonal gasps are NOT normal breathing - treat as cardiac arrest',
      'Minimize interruptions in chest compressions',
      'After AED shock, resume CPR immediately for 2 minutes',
      'After ROSC, place patient in recovery position and monitor',
      'Every minute without CPR/defibrillation decreases survival by 7-10%',
    ],
  },

  // ==========================================
  // SCENARIO 3: Pediatric Respiratory Distress
  // ==========================================
  {
    id: 'pediatric-respiratory',
    title: 'Pediatric Respiratory Distress',
    description:
      'A 4-year-old child is in severe respiratory distress at home. The mother is frantic. Navigate through pediatric assessment and airway management.',
    category: 'Pediatrics',
    difficulty: 'hard',
    initialStepId: 'ped-step1',
    steps: {
      'ped-step1': {
        id: 'ped-step1',
        narrative:
          'You respond to a home where a 4-year-old child is in respiratory distress. The mother says the child has had a cold for 2 days and woke up tonight with a barking cough, difficulty breathing, and a hoarse voice. The child is sitting upright, leaning forward, with visible retractions and stridor. What condition should you suspect?',
        choices: [
          {
            text: 'Asthma attack',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Asthma typically presents with wheezing (not stridor), prolonged expiration, and a history of recurrent episodes. The barking cough, stridor, and hoarse voice are more characteristic of croup (laryngotracheobronchitis) or epiglottitis.',
          },
          {
            text: 'Croup (laryngotracheobronchitis)',
            nextStepId: 'ped-step2',
            isCorrect: true,
            feedback:
              'Correct! The barking cough, inspiratory stridor, hoarse voice, and retractions are classic signs of croup. However, you must also consider epiglottitis, which is a life-threatening emergency. The tripod position and distress level may suggest a more serious condition.',
          },
          {
            text: 'Foreign body aspiration',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While foreign body aspiration can cause stridor and respiratory distress, the gradual onset over 2 days with preceding cold symptoms makes croup more likely. Foreign body aspiration typically has a sudden onset.',
          },
        ],
      },
      'ped-step2': {
        id: 'ped-step2',
        narrative:
          'The child is in significant distress with severe retractions, nasal flaring, and stridor at rest. The SpO2 is 88%. The child is conscious but lethargic. What is your immediate management?',
        choices: [
          {
            text: 'Administer high-flow oxygen via non-rebreather mask and transport emergently',
            nextStepId: 'ped-step3',
            isCorrect: true,
            feedback:
              'Correct! This child has severe respiratory distress with hypoxemia (SpO2 88%). Administer high-flow oxygen, keep the child in a position of comfort (usually upright with parent), and transport emergently. Do NOT force the child to lie down, as this can worsen airway obstruction.',
          },
          {
            text: 'Use a tongue blade to examine the throat for epiglottitis',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER examine the throat of a child with suspected epiglottitis or severe upper airway obstruction with a tongue blade. This can trigger complete airway obstruction and death. If epiglottitis is suspected, do not agitate the child.',
          },
          {
            text: 'Give the child warm liquids to soothe the throat',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do not give anything by mouth to a child in severe respiratory distress. There is a risk of aspiration, and the child\'s airway may be too compromised to swallow safely. Focus on oxygenation and transport.',
          },
        ],
      },
      'ped-step3': {
        id: 'ped-step3',
        narrative:
          'You are transporting the child with high-flow oxygen. The stridor is improving slightly but the child is still working hard to breathe. The mother asks if she can hold the child during transport. How do you respond?',
        choices: [
          {
            text: 'No, the child must be properly secured on the stretcher for safety',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While stretcher safety is important, forcing a distressed child to be separated from their parent can worsen respiratory distress significantly. In pediatrics, keeping the parent close (or holding the child if safely possible) often improves the child\'s respiratory effort by reducing anxiety.',
          },
          {
            text: 'Allow the mother to hold the child on the stretcher with both properly secured, maintaining the child\'s position of comfort',
            nextStepId: 'ped-step4',
            isCorrect: true,
            feedback:
              'Correct! Allow the mother to hold the child while ensuring both are safely secured for transport. The child should remain in their position of comfort (usually upright). Reducing the child\'s anxiety by keeping the parent close can improve respiratory effort. This is a key principle of pediatric EMS care.',
          },
        ],
      },
      'ped-step4': {
        id: 'ped-step4',
        narrative:
          'During transport, the child\'s respiratory status suddenly worsens. The stridor becomes quieter, the child appears more lethargic, and retractions are decreasing despite continued respiratory distress. What does this indicate?',
        choices: [
          {
            text: 'The child is improving - decreased stridor means the airway is opening',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This is a dangerous misinterpretation. Decreasing stridor with worsening mental status and decreasing retractions in the presence of continued distress indicates the child is tiring and the airway is becoming more obstructed, not less. This is a sign of impending respiratory failure.',
          },
          {
            text: 'The child is developing respiratory failure - prepare for BVM ventilation',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Quiet stridor with worsening mental status and decreased effort indicates the child is tiring and developing respiratory failure. The "quieting" of stridor is ominous - it means less air is moving through the narrowed airway. Prepare for BVM ventilation with oxygen and notify the receiving hospital. This child may need advanced airway management.',
          },
        ],
      },
    },
    summary:
      'This scenario covered pediatric respiratory emergencies, specifically croup vs. epiglottitis. Key learning points include recognizing signs of respiratory distress in children, appropriate oxygen delivery, allowing the parent to comfort the child, and recognizing the ominous sign of "quieting" respiratory distress indicating impending failure.',
    keyLearningPoints: [
      'Croup presents with barking cough, stridor, and hoarse voice',
      'Never examine the throat of a child with suspected epiglottitis',
      'Keep pediatric patients in their position of comfort (usually upright)',
      'Allow parents to stay with children to reduce anxiety and improve respiratory effort',
      'Decreasing stridor with worsening status = impending respiratory failure',
      '"Quieting" of respiratory sounds is an ominous sign, not improvement',
      'High-flow oxygen and rapid transport are priorities in severe pediatric respiratory distress',
    ],
  },

  // ==========================================
  // SCENARIO 4: Fall from Height with Suspected Spinal Injury
  // ==========================================
  {
    id: 'fall-spinal-injury',
    title: 'Fall from Height – Suspected Spinal Injury',
    description:
      'A worker has fallen from a construction scaffold. Navigate through spinal immobilization and trauma assessment in a suspected spinal cord injury.',
    category: 'Trauma',
    difficulty: 'medium',
    initialStepId: 'fall-step1',
    steps: {
      'fall-step1': {
        id: 'fall-step1',
        narrative:
          'You respond to a construction site where a 35-year-old male worker has fallen approximately 4 meters from a scaffold. He is lying supine on the ground, conscious and complaining of severe neck and back pain. He says he cannot feel or move his legs. Coworkers are gathered around. What is your first action after ensuring scene safety?',
        choices: [
          {
            text: 'Immediately apply a cervical collar and assess the patient',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Before applying a cervical collar, you must first manually stabilize the head and neck. Manual in-line stabilization should be the very first intervention for a patient with suspected spinal injury, before any collar or device is applied.',
          },
          {
            text: 'Manually stabilize the head and neck in a neutral position while your partner assesses ABCs',
            nextStepId: 'fall-step2',
            isCorrect: true,
            feedback:
              'Correct! Manual in-line stabilization is the first intervention for suspected spinal injury. Maintain stabilization while your partner assesses the patient\'s ABCs. Do not apply traction—just prevent movement. A cervical collar will be applied after initial assessment.',
          },
          {
            text: 'Log roll the patient onto a long spine board immediately',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Log rolling and spinal immobilization should not be done before completing the primary assessment. Manual stabilization first, then assess ABCs, then immobilize. Premature movement could worsen the injury.',
          },
        ],
      },
      'fall-step2': {
        id: 'fall-step2',
        narrative:
          'While maintaining manual in-line stabilization, your partner reports: the patient is alert and oriented, breathing at 16 breaths/min, radial pulse is 90 bpm and strong, BP is 110/70 mmHg. The patient complains of neck pain (7/10), mid-back pain (8/10), and cannot move or feel his legs. What is your next step?',
        choices: [
          {
            text: 'Apply a cervical collar and complete a rapid trauma assessment',
            nextStepId: 'fall-step3',
            isCorrect: true,
            feedback:
              'Correct! With ABCs stable, apply a properly sized cervical collar while maintaining manual stabilization. Then perform a rapid trauma assessment (head-to-toe) looking for DCAP-BTLS. The inability to move or feel the legs suggests spinal cord injury, making thorough assessment and proper immobilization critical.',
          },
          {
            text: 'Skip the cervical collar since manual stabilization is sufficient',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Manual stabilization alone is not sufficient for transport. A cervical collar must be applied to provide continued stabilization, especially during movement and transport. However, manual stabilization must be maintained until the collar is fully secured.',
          },
          {
            text: 'Focus only on the neck and back since that is the chief complaint',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'A fall from 4 meters is a significant mechanism of injury. You must perform a complete rapid trauma assessment (head-to-toe). The patient may have additional injuries (internal bleeding, fractures, organ damage) that are not immediately apparent due to the spinal cord injury masking pain.',
          },
        ],
      },
      'fall-step3': {
        id: 'fall-step3',
        narrative:
          'During the rapid trauma assessment, you find: deformity and tenderness at T12-L1, loss of sensation below the waist, absent motor function in both legs, and a rigid abdomen. BP is now 90/60 mmHg with a heart rate of 56 bpm. What type of shock is this patient developing?',
        choices: [
          {
            text: 'Hypovolemic shock from internal bleeding',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While internal bleeding should always be considered in trauma, the combination of bradycardia (HR 56) with hypotension is characteristic of neurogenic shock, not hypovolemic shock. Hypovolemic shock typically presents with tachycardia, not bradycardia.',
          },
          {
            text: 'Neurogenic shock due to loss of sympathetic tone from spinal cord injury',
            nextStepId: 'fall-step4',
            isCorrect: true,
            feedback:
              'Correct! Neurogenic shock presents with hypotension, bradycardia, and warm/dry skin below the level of injury due to loss of sympathetic nervous system tone. The vasodilation causes relative hypovolemia. The rigid abdomen could also indicate internal injury, so both neurogenic and hemorrhagic shock must be considered.',
          },
          {
            text: 'Cardiogenic shock from cardiac contusion',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While a fall from height could cause cardiac contusion, the clinical picture (spinal cord injury signs, bradycardia, warm skin) is more consistent with neurogenic shock. Cardiac contusion would typically present with arrhythmias and elevated cardiac enzymes.',
          },
        ],
      },
      'fall-step4': {
        id: 'fall-step4',
        narrative:
          'You suspect neurogenic shock with possible concurrent hemorrhagic shock. How should you manage this patient during transport?',
        choices: [
          {
            text: 'Immobilize on a long spine board, initiate IV fluids cautiously, and transport to a trauma center',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Immobilize the patient on a long spine board with full spinal motion restriction. Initiate IV access and administer fluids cautiously—enough to maintain perfusion but avoid over-resuscitation. Transport emergently to a trauma center with neurosurgical capability. Monitor vital signs frequently. Consider that both neurogenic and hemorrhagic shock may coexist.',
          },
          {
            text: 'Administer large volumes of IV fluids to aggressively raise blood pressure',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Aggressive fluid resuscitation is not appropriate in neurogenic shock. While some fluid is needed, excessive fluids can worsen spinal cord edema and do not address the underlying problem (loss of sympathetic tone). Vasopressors may be needed in the hospital setting. Careful fluid titration is key.',
          },
        ],
      },
    },
    summary:
      'This scenario covered spinal injury management from a fall, including manual in-line stabilization, cervical collar application, recognition of neurogenic shock, and appropriate transport decisions. The key is maintaining spinal precautions throughout while recognizing the unique presentation of neurogenic shock.',
    keyLearningPoints: [
      'Manual in-line stabilization is the FIRST intervention for suspected spinal injury',
      'Maintain manual stabilization until a cervical collar is fully applied and secured',
      'Fall from height = significant mechanism requiring full trauma assessment',
      'Neurogenic shock: hypotension + bradycardia + warm/dry skin (loss of sympathetic tone)',
      'Hypovolemic shock: hypotension + tachycardia (differentiate from neurogenic)',
      'Both neurogenic and hemorrhagic shock can coexist in trauma patients',
      'Administer IV fluids cautiously in neurogenic shock—avoid over-resuscitation',
      'Transport to a trauma center with neurosurgical capability',
    ],
  },

  // ==========================================
  // SCENARIO 5: Diabetic Emergency
  // ==========================================
  {
    id: 'diabetic-emergency',
    title: 'Diabetic Emergency at Home',
    description:
      'An elderly diabetic patient is found confused at home. Navigate through diabetic emergency assessment and management.',
    category: 'Medical Emergencies',
    difficulty: 'easy',
    initialStepId: 'diab-step1',
    steps: {
      'diab-step1': {
        id: 'diab-step1',
        narrative:
          'You respond to the home of a 68-year-old female with a history of diabetes. Her husband called 911 because she woke up confused and agitated this morning. She is diaphoretic, tremulous, and cannot follow simple commands. Her husband says she took her usual insulin dose last night but did not eat dinner because she felt nauseous. What is the most likely diagnosis?',
        choices: [
          {
            text: 'Hyperglycemia (high blood sugar)',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The rapid onset of confusion, diaphoresis, and tremors, combined with insulin use without eating, is classic for hypoglycemia, not hyperglycemia. Hyperglycemia typically has a more gradual onset with polyuria, polydipsia, and Kussmaul respirations.',
          },
          {
            text: 'Hypoglycemia (low blood sugar)',
            nextStepId: 'diab-step2',
            isCorrect: true,
            feedback:
              'Correct! The combination of altered mental status, diaphoresis, tremors, and the history of insulin without food intake strongly suggests hypoglycemia. This is a medical emergency that requires immediate treatment. Blood glucose should be checked to confirm.',
          },
          {
            text: 'Stroke',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While stroke can cause altered mental status, the diaphoresis, tremors, and the clear precipitating factor (insulin without food) make hypoglycemia much more likely. However, stroke should remain in the differential diagnosis until hypoglycemia is confirmed and treated.',
          },
        ],
      },
      'diab-step2': {
        id: 'diab-step2',
        narrative:
          'You confirm the blood glucose is 38 mg/dL. The patient is conscious but confused and cannot swallow safely. What is the appropriate treatment?',
        choices: [
          {
            text: 'Administer oral glucose gel applied to the buccal mucosa',
            nextStepId: 'diab-step3',
            isCorrect: true,
            feedback:
              'Correct! For a patient with altered mental status who cannot safely swallow, oral glucose gel can be applied to the buccal mucosa (between the cheek and gum) where it can be absorbed. Do NOT give oral liquids or food to a patient who cannot protect their airway. If IV access is available, D50 (25g dextrose) should be administered IV.',
          },
          {
            text: 'Give her a glass of orange juice to drink',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This patient cannot swallow safely (confused, cannot follow commands). Giving oral liquids to a patient who cannot protect their airway risks aspiration, which can be fatal. Use buccal glucose gel or IV dextrose instead.',
          },
          {
            text: 'Administer insulin to counteract the high blood sugar',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The blood glucose is 38 mg/dL—this is severely LOW, not high. Insulin would further lower blood sugar and could be fatal. This is a hypoglycemic emergency requiring glucose/dextrose, not insulin.',
          },
        ],
      },
      'diab-step3': {
        id: 'diab-step3',
        narrative:
          'After buccal glucose and IV dextrose administration, the patient\'s mental status improves. She is now alert and oriented, and her blood glucose is 92 mg/dL. She says she feels much better. What should you do now?',
        choices: [
          {
            text: 'Let her stay home since she feels better now',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Even though the patient has improved, she should be strongly encouraged to go to the hospital. The underlying cause of the hypoglycemic episode needs to be evaluated, her insulin regimen may need adjustment, and there is a risk of recurrence. She also needs to eat a meal to maintain her blood sugar.',
          },
          {
            text: 'Encourage transport to the hospital for evaluation, have her eat if possible, and advise follow-up',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Even after improvement, encourage hospital evaluation to determine the cause, adjust medications if needed, and prevent recurrence. Have the patient eat a complex carbohydrate meal. Document the event, including the blood glucose reading, treatment given, and patient response. Advise the husband on recognizing hypoglycemia signs.',
          },
        ],
      },
    },
    summary:
      'This scenario covered hypoglycemia recognition and management. The classic presentation of altered mental status, diaphoresis, and tremors with a history of insulin use without food intake should immediately raise suspicion for hypoglycemia. Always check blood glucose and treat accordingly. Patients who improve after treatment still need hospital evaluation.',
    keyLearningPoints: [
      'Hypoglycemia presents with rapid onset: confusion, diaphoresis, tremors, tachycardia',
      'Blood glucose <60 mg/dL = hypoglycemia requiring treatment',
      'Never give oral substances to patients who cannot swallow safely',
      'Buccal glucose gel or IV dextrose (D50) for patients who cannot swallow',
      'Insulin without food intake is a common cause of hypoglycemia',
      'Even after improvement, patients need hospital evaluation and dietary intake',
      'Document blood glucose, treatment given, and patient response',
    ],
  },

  // ==========================================
  // SCENARIO 6: Heat Stroke During Outdoor Event
  // ==========================================
  {
    id: 'heat-stroke-event',
    title: 'Heat Stroke During an Outdoor Festival',
    description:
      'During a hot summer festival in Manila, a participant collapses. Navigate through heat emergency assessment and differentiate heat exhaustion from heat stroke.',
    category: 'Environmental Emergencies',
    difficulty: 'medium',
    initialStepId: 'heat-step1',
    steps: {
      'heat-step1': {
        id: 'heat-step1',
        narrative:
          'You are providing medical standby at the "Pista sa Nayon" festival in Quezon City. The temperature is 38°C (100°F) with high humidity. A 22-year-old male participant collapses near the stage. He is confused, his skin is hot and dry, and he is not sweating despite the heat. His pulse is rapid. What condition should you suspect?',
        choices: [
          {
            text: 'Heat exhaustion – he needs rest and cool fluids',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Heat exhaustion typically presents with profuse sweating, weakness, nausea, and normal mental status. The absence of sweating (anhidrosis) with confusion and hot/dry skin is the hallmark of heat STROKE, which is far more dangerous and requires aggressive treatment.',
          },
          {
            text: 'Heat stroke – this is a life-threatening emergency',
            nextStepId: 'heat-step2',
            isCorrect: true,
            feedback:
              'Correct! Hot, dry skin with altered mental status in a hot environment is heat stroke until proven otherwise. Heat stroke is life-threatening with a mortality rate that can exceed 50% if not treated promptly. The body\'s thermoregulatory system has failed.',
          },
          {
            text: 'Heat cramps – he needs salt and water',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Heat cramps present with painful muscle spasms (usually in the legs or abdomen) in a person who is otherwise alert and sweating normally. Altered mental status and hot/dry skin indicate heat stroke, not cramps.',
          },
        ],
      },
      'heat-step2': {
        id: 'heat-step2',
        narrative:
          'You suspect heat stroke. His rectal temperature reads 41.5°C (107°F). He is confused but breathing adequately. What is your immediate treatment priority?',
        choices: [
          {
            text: 'Move him to shade, remove clothing, and begin aggressive cooling immediately',
            nextStepId: 'heat-step3',
            isCorrect: true,
            feedback:
              'Correct! Immediate aggressive cooling is the most important treatment for heat stroke. Move to a cool area, remove clothing, and initiate cold water immersion if available (gold standard). If immersion is not available, apply cold wet sheets with fanning, and place ice packs on the neck, axillae, and groin. Cool as rapidly as possible—every minute counts.',
          },
          {
            text: 'Give him cold water to drink to cool from the inside',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This patient is confused and may aspirate if given oral fluids. Never give oral fluids to a patient with altered mental status. External cooling is the priority. IV fluids can be administered for hydration.',
          },
          {
            text: 'Wait for the ambulance to arrive before starting treatment',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Delay in cooling increases mortality significantly. Begin cooling immediately while waiting for transport. The "golden hour" for heat stroke cooling starts at the time of collapse. Every minute of delay worsens outcomes.',
          },
        ],
      },
      'heat-step3': {
        id: 'heat-step3',
        narrative:
          'You are actively cooling the patient with cold wet sheets, ice packs, and fanning. His mental status is slowly improving. IV access has been established and NS is running. During transport, his temperature drops to 38.5°C (101°F). What should you do now?',
        choices: [
          {
            text: 'Continue aggressive cooling until his temperature is normal (37°C)',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do not over-cool! Stop active cooling measures when the core temperature reaches approximately 38-39°C (100-102°F) to prevent hypothermia. Continued cooling below this point can cause shivering, vasoconstriction, and dangerous hypothermia.',
          },
          {
            text: 'Reduce cooling measures and monitor temperature to prevent hypothermia',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! When core temperature reaches 38-39°C, reduce or stop active cooling to prevent overshoot hypothermia. Continue monitoring vital signs, maintain IV fluids, and reassess frequently. The patient still needs hospital evaluation for potential organ damage from heat stroke (rhabdomyolysis, renal failure, liver damage, DIC).',
          },
        ],
      },
    },
    summary:
      'This scenario covered heat emergency management, focusing on differentiating heat exhaustion from heat stroke. Heat stroke is characterized by hot/dry skin and altered mental status with core temperature >40°C. Aggressive cooling is the most important intervention, and cooling should be stopped at 38-39°C to prevent hypothermia.',
    keyLearningPoints: [
      'Heat stroke = hot/dry skin + altered mental status + core temp >40°C',
      'Heat exhaustion = profuse sweating + normal mental status',
      'Cold water immersion is the gold standard for heat stroke cooling',
      'Never give oral fluids to patients with altered mental status',
      'Begin cooling immediately—do not wait for transport',
      'Stop active cooling at 38-39°C to prevent hypothermia',
      'Heat stroke can cause multi-organ damage (rhabdomyolysis, renal failure, DIC)',
      'In the Philippines, heat emergencies are common during summer (March-May)',
    ],
  },

  // ==========================================
  // SCENARIO 7: Choking at a Restaurant
  // ==========================================
  {
    id: 'choking-restaurant',
    title: 'Choking Emergency at a Restaurant',
    description:
      'A patron at a restaurant is choking on food. Navigate through the assessment and management of a foreign body airway obstruction.',
    category: 'Airway Management',
    difficulty: 'easy',
    initialStepId: 'choke-step1',
    steps: {
      'choke-step1': {
        id: 'choke-step1',
        narrative:
          'You are having dinner at a restaurant when a woman at a nearby table suddenly stands up, clutches her throat, and appears distressed. She cannot speak or cough effectively. What should you do?',
        choices: [
          {
            text: 'Ask her "Are you choking?" and if she nods, ask "Can you speak?"',
            nextStepId: 'choke-step2',
            isCorrect: true,
            feedback:
              'Correct! First confirm the emergency. If the patient can speak or cough forcefully, encourage them to continue coughing. If they cannot speak, cough, or breathe, this is a severe airway obstruction requiring immediate intervention.',
          },
          {
            text: 'Give her a glass of water to help wash down the food',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Never give water or fluids to someone who is choking. This can worsen the obstruction by pushing the foreign body deeper or causing aspiration. Water does not dissolve food obstructing the airway.',
          },
          {
            text: 'Perform a blind finger sweep of her mouth',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Never perform a blind finger sweep. You could push the foreign body deeper into the airway. Finger sweeps are only performed if you can see the object and can safely remove it.',
          },
        ],
      },
      'choke-step2': {
        id: 'choke-step2',
        narrative:
          'The woman confirms she is choking by nodding but cannot speak or make sounds. She is conscious but becoming increasingly distressed. What is the correct intervention?',
        choices: [
          {
            text: 'Perform abdominal thrusts (Heimlich maneuver)',
            nextStepId: 'choke-step3',
            isCorrect: true,
            feedback:
              'Correct! For a conscious adult with severe airway obstruction, perform abdominal thrusts (Heimlich maneuver). Stand behind the patient, place your fist just above the navel (thumb side in), grasp with the other hand, and deliver quick upward thrusts. Continue until the object is expelled or the patient becomes unconscious.',
          },
          {
            text: 'Perform back blows first, then abdominal thrusts',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Back blows are recommended for infants (5 back blows alternating with 5 chest thrusts), but for conscious adults, abdominal thrusts (Heimlich maneuver) are the standard intervention. Some guidelines do suggest alternating back blows and abdominal thrusts, but abdominal thrusts are the primary technique for adults.',
          },
          {
            text: 'Lay her down and begin CPR',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'CPR is not indicated for a conscious patient. The patient is still conscious and abdominal thrusts can be effective. CPR is initiated only if the patient becomes unconscious.',
          },
        ],
      },
      'choke-step3': {
        id: 'choke-step3',
        narrative:
          'After several abdominal thrusts, the piece of food is dislodged and the woman can breathe again. She is coughing but breathing normally. She appears shaken but is now speaking. What should you do now?',
        choices: [
          {
            text: 'Encourage her to seek medical evaluation to ensure no complications',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Even after a successful choking resolution, the patient should be evaluated by medical professionals. Complications from abdominal thrusts can include rib fractures, gastric or esophageal rupture, and internal organ damage. Additionally, foreign body fragments may remain in the airway. Encourage EMS evaluation or ED visit.',
          },
          {
            text: 'Tell her she is fine and does not need further care',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Abdominal thrusts can cause serious internal injuries (rib fractures, organ damage). A medical evaluation is recommended to rule out complications. Additionally, there may be residual foreign body material in the airway.',
          },
        ],
      },
    },
    summary:
      'This scenario covered the management of foreign body airway obstruction (choking). Key steps include recognizing the universal choking sign, distinguishing between mild and severe obstruction, performing abdominal thrusts for conscious adults, and recommending medical evaluation after resolution.',
    keyLearningPoints: [
      'Universal choking sign: clutching the throat',
      'Mild obstruction: patient can cough/speak → encourage coughing',
      'Severe obstruction: patient cannot speak/cough → abdominal thrusts',
      'Abdominal thrusts: fist above navel, quick upward thrusts',
      'If patient becomes unconscious: begin CPR (check mouth before giving breaths)',
      'Never give fluids to a choking person',
      'Never perform blind finger sweeps',
      'Recommend medical evaluation after resolution (risk of internal injury)',
    ],
  },

  // ==========================================
  // SCENARIO 8: Severe Allergic Reaction (Anaphylaxis)
  // ==========================================
  {
    id: 'anaphylaxis-severe',
    title: 'Severe Allergic Reaction – Anaphylaxis',
    description:
      'A person at a picnic develops a severe allergic reaction after a bee sting. Navigate through anaphylaxis recognition and management.',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    initialStepId: 'ana-step1',
    steps: {
      'ana-step1': {
        id: 'ana-step1',
        narrative:
          'You are at a company picnic when a coworker is stung by a bee on the arm. Within minutes, she develops widespread hives, complains of throat tightness, and begins wheezing. She says she is allergic to bee stings but left her EpiPen at home. Her breathing is becoming increasingly labored. What condition is this?',
        choices: [
          {
            text: 'Mild allergic reaction – give antihistamines and observe',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This is NOT a mild reaction. The combination of skin involvement (hives), respiratory compromise (throat tightness, wheezing), and a known allergy indicates anaphylaxis—a severe, life-threatening allergic reaction involving multiple organ systems. This requires immediate treatment with epinephrine.',
          },
          {
            text: 'Anaphylaxis – this requires immediate epinephrine administration',
            nextStepId: 'ana-step2',
            isCorrect: true,
            feedback:
              'Correct! This is anaphylaxis: a severe allergic reaction with skin (hives), respiratory (throat tightness, wheezing), and potentially cardiovascular involvement. Epinephrine is the FIRST-LINE treatment and must be administered immediately. Delay in epinephrine administration is associated with fatal outcomes.',
          },
          {
            text: 'Asthma attack triggered by the bee sting',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While the wheezing could suggest asthma, the combination of hives, throat tightness, and bee sting exposure in a known allergic individual is classic for anaphylaxis. Anaphylaxis must be treated first with epinephrine, which also treats the bronchospasm.',
          },
        ],
      },
      'ana-step2': {
        id: 'ana-step2',
        narrative:
          'You recognize this as anaphylaxis. You have an EpiPen available from the first aid kit. What is the correct way to administer epinephrine via auto-injector?',
        choices: [
          {
            text: 'Inject into the deltoid muscle of the arm',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While the deltoid is a common injection site, the anterolateral thigh (vastus lateralis) is the recommended site for epinephrine auto-injector administration. The thigh muscle provides faster and more consistent absorption.',
          },
          {
            text: 'Inject into the anterolateral thigh, press firmly for 3-10 seconds, then massage the site',
            nextStepId: 'ana-step3',
            isCorrect: true,
            feedback:
              'Correct! The EpiPen should be injected into the anterolateral thigh (can be done through clothing if necessary). Press firmly until the auto-injector activates (click), hold for 3-10 seconds (per manufacturer instructions), then remove and massage the injection site for 10 seconds to enhance absorption.',
          },
          {
            text: 'Inject into the buttock muscle for deepest penetration',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The buttock is not recommended for epinephrine auto-injector use. The anterolateral thigh is the preferred site due to consistent absorption and ease of access.',
          },
        ],
      },
      'ana-step3': {
        id: 'ana-step3',
        narrative:
          'You administer the epinephrine. After a few minutes, the patient\'s breathing has somewhat improved but she still has significant wheezing, throat tightness, and hives. Her BP is 88/54 mmHg. What is your next action?',
        choices: [
          {
            text: 'Administer a second dose of epinephrine and call for immediate transport',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! If symptoms do not improve significantly within 5-15 minutes, a second dose of epinephrine may be administered. The hypotension (BP 88/54) and persistent respiratory symptoms indicate ongoing anaphylaxis. Also place the patient supine with legs elevated (for shock), administer supplemental oxygen, and arrange immediate transport to the ED.',
          },
          {
            text: 'Wait longer for the epinephrine to take full effect',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The patient has persistent anaphylaxis with hypotension and respiratory compromise. While epinephrine takes effect within minutes, the ongoing severe symptoms and low blood pressure warrant a second dose and immediate transport. Do not delay further treatment.',
          },
          {
            text: 'Give her an antihistamine instead of more epinephrine',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Antihistamines (like diphenhydramine) are a SECOND-LINE treatment for anaphylaxis, not a replacement for epinephrine. Epinephrine is the only first-line treatment and the only medication proven to prevent fatal anaphylaxis. Antihistamines can be given as adjunctive therapy but never replace epinephrine.',
          },
        ],
      },
    },
    summary:
      'This scenario covered anaphylaxis recognition and management. Anaphylaxis involves multiple organ systems and requires immediate epinephrine as first-line treatment. A second dose may be needed if symptoms persist. Key steps: epinephrine IM → supine position with leg elevation → oxygen → second epinephrine if needed → rapid transport.',
    keyLearningPoints: [
      'Anaphylaxis = multi-organ allergic reaction (skin + respiratory ± cardiovascular)',
      'Epinephrine is the ONLY first-line treatment for anaphylaxis',
      'Administer epinephrine IM into the anterolateral thigh',
      'Auto-injector: press firmly, hold 3-10 seconds, massage site',
      'Can give a second dose of epinephrine if symptoms persist after 5-15 minutes',
      'Place patient supine with legs elevated for shock',
      'Antihistamines are adjunctive, not a replacement for epinephrine',
      'Known allergy + exposure + symptoms = treat immediately, don\'t delay',
    ],
  },

  // ==========================================
  // SCENARIO 9: Active Seizure Management
  // ==========================================
  {
    id: 'active-seizure',
    title: 'Active Seizure Management',
    description:
      'A student has an active seizure in a classroom. Navigate through seizure assessment and post-seizure management.',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    initialStepId: 'seiz-step1',
    steps: {
      'seiz-step1': {
        id: 'seiz-step1',
        narrative:
          'You respond to a school where a 16-year-old student is actively seizing in a classroom. The teacher says the student has a history of epilepsy but this seizure is lasting longer than usual—over 4 minutes. The student is on the floor with tonic-clonic activity, cyanotic around the lips, and has bitten his tongue. What is your FIRST priority?',
        choices: [
          {
            text: 'Try to restrain the student to prevent injury',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER restrain a seizing patient. This can cause fractures, dislocations, and muscle/tendon injuries. Protect the patient from injury by moving dangerous objects away and cushioning the head, but do not restrain.',
          },
          {
            text: 'Place a bite block or wallet in the mouth to prevent tongue biting',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER place anything in the mouth of a seizing patient. This outdated practice can cause broken teeth, airway obstruction, and injury to the provider. The tongue may already be bitten—further intervention to the mouth is dangerous.',
          },
          {
            text: 'Protect the patient from injury, position to maintain airway, and note the time',
            nextStepId: 'seiz-step2',
            isCorrect: true,
            feedback:
              'Correct! During an active seizure: 1) Protect from injury (move objects, cushion head), 2) Position on side if possible (to allow drainage and maintain airway), 3) Note the time the seizure started and its characteristics. Do NOT restrain or place anything in the mouth. This seizure lasting >5 minutes is status epilepticus, a life-threatening emergency.',
          },
        ],
      },
      'seiz-step2': {
        id: 'seiz-step2',
        narrative:
          'The seizure has been ongoing for over 5 minutes. The student is still having tonic-clonic activity and remains cyanotic. The teacher says his usual seizures last 1-2 minutes. What condition is this and what is the treatment priority?',
        choices: [
          {
            text: 'Status epilepticus – this requires immediate transport and benzodiazepine administration if available',
            nextStepId: 'seiz-step3',
            isCorrect: true,
            feedback:
              'Correct! Status epilepticus is defined as a seizure lasting >5 minutes or two or more seizures without full recovery between them. It is life-threatening and requires immediate treatment. Benzodiazepines (diazepam, midazolam, lorazepam) are the first-line treatment. High-flow oxygen should be administered and airway maintained. Rapid transport is essential.',
          },
          {
            text: 'This is just a longer-than-usual seizure – continue observing',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'A seizure lasting over 5 minutes is status epilepticus and is a medical emergency. Continued seizure activity causes brain damage from hypoxia, excitotoxicity, and metabolic derangement. This requires immediate intervention, not observation.',
          },
        ],
      },
      'seiz-step3': {
        id: 'seiz-step3',
        narrative:
          'The seizure activity has stopped. The student is now in the postictal phase—unresponsive, breathing shallowly at 8 breaths/min, and has frothy secretions in the mouth. What should you do?',
        choices: [
          {
            text: 'Place in recovery position, suction secretions, assist ventilations with BVM if needed, and transport',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! In the postictal phase: place the patient in the recovery position (left lateral), suction secretions to clear the airway, assist ventilations with BVM if respiratory effort is inadequate, administer high-flow oxygen, and transport to the hospital. Monitor closely as recurrent seizures are possible. Perform a full assessment to identify the cause.',
          },
          {
            text: 'Wake the patient up by shaking them vigorously',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do not attempt to forcefully wake a postictal patient. They will gradually regain consciousness. Focus on airway management and ventilation support. Vigorous shaking could cause injury and does not help the patient recover faster.',
          },
        ],
      },
    },
    summary:
      'This scenario covered seizure management including: protecting the patient during active seizure, recognizing status epilepticus (>5 minutes), and managing the postictal phase. Never restrain or place objects in the mouth of a seizing patient. Status epilepticus requires immediate treatment with benzodiazepines and rapid transport.',
    keyLearningPoints: [
      'During active seizure: protect from injury, position on side, note time',
      'NEVER restrain a seizing patient',
      'NEVER place anything in the mouth during a seizure',
      'Status epilepticus = seizure >5 minutes (life-threatening emergency)',
      'Benzodiazepines are first-line treatment for status epilepticus',
      'Postictal phase: recovery position, suction, assist ventilation if needed',
      'Monitor for recurrent seizures',
      'Document seizure characteristics (type, duration, body parts involved)',
    ],
  },

  // ==========================================
  // SCENARIO 10: Childbirth Emergency
  // ==========================================
  {
    id: 'childbirth-emergency',
    title: 'Emergency Childbirth in the Field',
    description:
      'A pregnant woman in active labor is about to deliver. Navigate through emergency childbirth management in the pre-hospital setting.',
    category: 'Obstetric Emergencies',
    difficulty: 'hard',
    initialStepId: 'birth-step1',
    steps: {
      'birth-step1': {
        id: 'birth-step1',
        narrative:
          'You respond to the home of a 29-year-old woman who is 39 weeks pregnant and in active labor. Her husband called 911 because the baby is coming fast. Upon arrival, you see the baby\'s head crowning at the vaginal opening. The mother is in severe pain with contractions every 2 minutes. What is your immediate action?',
        choices: [
          {
            text: 'Attempt to delay delivery until the ambulance arrives with more equipment',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do NOT attempt to delay delivery when the head is crowning. Delivery is imminent and cannot be stopped. Attempting to delay can cause injury to the mother and baby. Prepare for delivery with the equipment you have.',
          },
          {
            text: 'Prepare for delivery: position the mother, create a clean field, and support the perineum',
            nextStepId: 'birth-step2',
            isCorrect: true,
            feedback:
              'Correct! When the head is crowning, delivery is imminent. Position the mother on her back with knees bent and legs apart. Create a clean field with sterile drapes if available. Support the perineum with gentle pressure to slow delivery and reduce tearing. Prepare your delivery kit.',
          },
          {
            text: 'Try to push the baby back in until you reach the hospital',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER attempt to push the baby back in. This can cause serious injury to both mother and baby, including umbilical cord prolapse, head trauma, and hemorrhage. Allow the delivery to proceed naturally while providing support.',
          },
        ],
      },
      'birth-step2': {
        id: 'birth-step2',
        narrative:
          'The baby\'s head delivers. You note the umbilical cord is NOT wrapped around the neck. What is your next immediate action?',
        choices: [
          {
            text: 'Suction the baby\'s mouth and nose, then check for nuchal cord',
            nextStepId: 'birth-step3',
            isCorrect: true,
            feedback:
              'Correct! After the head delivers: 1) Check for umbilical cord around the neck (nuchal cord) – slip it over the head if present. 2) Suction the mouth first, then the nose (to clear secretions before the first breath). 3) Then guide delivery of the shoulders. The anterior shoulder delivers with gentle downward traction, then upward traction for the posterior shoulder.',
          },
          {
            text: 'Immediately pull the baby out by the head',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Never pull the baby out. Gentle guidance is needed, not forceful extraction. Aggressive traction can cause brachial plexus injury, clavicle fracture, or neck injury. Allow the shoulders to deliver with gentle guidance.',
          },
          {
            text: 'Clamp and cut the umbilical cord immediately',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The umbilical cord should not be cut immediately after the head delivers. The baby must be fully delivered first. Also, delayed cord clamping (1-3 minutes) is recommended to allow additional blood flow to the baby.',
          },
        ],
      },
      'birth-step3': {
        id: 'birth-step3',
        narrative:
          'The baby is delivered. You dry and stimulate the baby. The baby is crying vigorously, has good muscle tone, and is pink with blue extremities (APGAR considerations). The cord is still pulsating. What do you do next?',
        choices: [
          {
            text: 'Clamp and cut the cord immediately, then focus on the mother',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Delayed cord clamping is recommended. Wait 1-3 minutes for the cord to stop pulsating before clamping. This allows additional blood transfusion to the baby, improving iron stores. While waiting, keep the baby warm and at the level of the placenta.',
          },
          {
            text: 'Keep the baby warm, delay cord clamping for 1-3 minutes, and monitor the mother for placental delivery',
            nextStepId: 'birth-step4',
            isCorrect: true,
            feedback:
              'Correct! After delivery: 1) Dry and warm the baby, 2) Keep the baby at the level of the placenta, 3) Delay cord clamping 1-3 minutes, 4) Monitor the mother for signs of placental separation (gush of blood, cord lengthening, uterine firming). Never pull on the cord to deliver the placenta—allow it to deliver naturally.',
          },
        ],
      },
      'birth-step4': {
        id: 'birth-step4',
        narrative:
          'The placenta delivers approximately 10 minutes after the baby. You notice moderate bleeding from the vagina. The mother\'s uterus feels soft and boggy. What should you do?',
        choices: [
          {
            text: 'Perform uterine massage to encourage contraction and reduce bleeding',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! A soft, boggy uterus with bleeding indicates uterine atony—the most common cause of postpartum hemorrhage. Firm uterine massage (rub the fundus in a circular motion) stimulates contraction and reduces bleeding. Place the baby at the breast (nursing stimulates oxytocin release and uterine contraction). Monitor for excessive bleeding and transport promptly.',
          },
          {
            text: 'Apply direct pressure to the vagina to stop the bleeding',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Direct pressure on the vagina is not the appropriate treatment for uterine atony. The bleeding is coming from the uterus, not an external wound. Uterine massage is the correct first intervention. If bleeding continues despite massage, IV fluids and rapid transport are needed.',
          },
        ],
      },
    },
    summary:
      'This scenario covered emergency childbirth management: preparing for delivery, managing the delivery of the head (checking for nuchal cord, suctioning), gentle shoulder delivery, newborn care (delayed cord clamping, warming), and managing postpartum hemorrhage with uterine massage.',
    keyLearningPoints: [
      'When the head is crowning, delivery cannot be stopped—prepare for it',
      'After head delivers: check for nuchal cord, suction mouth then nose',
      'Gentle downward traction for anterior shoulder, upward for posterior',
      'Never pull the baby out forcefully—gentle guidance only',
      'Delayed cord clamping (1-3 minutes) improves neonatal outcomes',
      'Dry and warm the baby immediately after delivery',
      'Uterine atony (soft, boggy uterus) is the most common cause of postpartum hemorrhage',
      'Uterine massage and breastfeeding stimulate oxytocin and reduce bleeding',
      'Never pull the cord to deliver the placenta—allow natural delivery',
    ],
  },

  // ==========================================
  // SCENARIO 11: Pediatric Febrile Seizure
  // ==========================================
  {
    id: 'pediatric-febrile-seizure',
    title: 'Pediatric Febrile Seizure',
    description:
      'A toddler is having a seizure associated with high fever. Navigate through pediatric seizure management and febrile seizure assessment.',
    category: 'Pediatrics',
    difficulty: 'medium',
    initialStepId: 'fs-step1',
    steps: {
      'fs-step1': {
        id: 'fs-step1',
        narrative:
          'You respond to a home where a 2-year-old child is actively seizing. The mother is holding the child and is frantic. She says the child had a fever of 39.5°C (103°F) today and suddenly started shaking uncontrollably about 2 minutes ago. The child\'s eyes are rolled back and their body is stiff with rhythmic jerking. What is your first action?',
        choices: [
          {
            text: 'Place a spoon or bite block in the child\'s mouth to prevent tongue biting',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'NEVER place anything in the mouth of a seizing patient. This outdated practice can cause dental fractures, airway obstruction, or injury to the provider. The tongue cannot be "swallowed" during a seizure.',
          },
          {
            text: 'Restrain the child to prevent injury from the jerking movements',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Do NOT restrain a seizing patient. Restraining can cause fractures, muscle tears, and other injuries. Protect the child from nearby hazards but allow the seizure to run its course.',
          },
          {
            text: 'Ensure the area is safe, position the child on their side if possible, and note the time',
            nextStepId: 'fs-step2',
            isCorrect: true,
            feedback:
              'Correct! During an active seizure: protect from injury (move dangerous objects away), position on the side if possible to maintain airway and allow secretions to drain, and note the time the seizure started. Do NOT put anything in the mouth or restrain the patient.',
          },
        ],
      },
      'fs-step2': {
        id: 'fs-step2',
        narrative:
          'The seizure stops after about 3 minutes total. The child is now limp, cyanotic around the lips, and not breathing normally. What is your immediate next action?',
        choices: [
          {
            text: 'Begin CPR immediately — the child is in cardiac arrest',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The child is postictal, not in cardiac arrest. After a seizure, patients often have a period of apnea and unresponsiveness. Check for pulse and provide airway management first before starting compressions.',
          },
          {
            text: 'Open the airway with a head-tilt/chin-lift and check for breathing and pulse',
            nextStepId: 'fs-step3',
            isCorrect: true,
            feedback:
              'Correct! Postictal patients often have airway compromise from relaxed muscles and secretions. Open the airway, suction if needed, and assess breathing and pulse. Provide assisted ventilations with BVM if breathing is inadequate.',
          },
          {
            text: 'Wait for the child to wake up — postictal sleep is normal',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While postictal sleep is normal, cyanosis and inadequate breathing require immediate intervention. Airway management takes priority. Never ignore cyanosis in a pediatric patient.',
          },
        ],
      },
      'fs-step3': {
        id: 'fs-step3',
        narrative:
          'You open the airway and the child begins breathing shallowly. The SpO2 is 89%. There is no evidence of trauma. The child feels very hot to touch. What is your management now?',
        choices: [
          {
            text: 'Administer high-flow oxygen, begin cooling measures, and transport',
            nextStepId: 'fs-step4',
            isCorrect: true,
            feedback:
              'Correct! This child has had a febrile seizure with ongoing hypoxemia. Administer high-flow oxygen, begin gentle cooling (remove excess clothing, lukewarm sponging — NOT cold water or alcohol), and transport. Monitor for recurrent seizures during transport.',
          },
          {
            text: 'Immerse the child in cold water to rapidly reduce the fever',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Rapid cooling with cold water can cause vasoconstriction and shivering, which actually increases core temperature and may trigger another seizure. Use gentle cooling measures: remove excess clothing and apply lukewarm (not cold) compresses.',
          },
          {
            text: 'Administer aspirin to reduce the fever',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Aspirin is CONTRAINDICATED in children with viral illnesses due to the risk of Reye\'s syndrome, a rare but life-threatening condition affecting the brain and liver. Use paracetamol (acetaminophen) instead for pediatric fever.',
          },
        ],
      },
      'fs-step4': {
        id: 'fs-step4',
        narrative:
          'During transport, the child becomes more alert but is still febrile. The mother asks if this is epilepsy and if the child will have seizures for life. How do you respond?',
        choices: [
          {
            text: 'Tell her the child definitely has epilepsy and needs lifelong medication',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'You cannot diagnose epilepsy in the field. Febrile seizures are common in children aged 6 months to 5 years and are NOT epilepsy. Most children outgrow them. Leave diagnosis to the physician.',
          },
          {
            text: 'Explain that febrile seizures are common in young children with fever and are usually benign, but the child needs medical evaluation',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Febrile seizures affect 2-5% of children aged 6 months to 5 years. They are triggered by rapid rise in body temperature, not epilepsy. Most children outgrow them and they generally do not cause long-term problems. However, medical evaluation is needed to rule out serious causes like meningitis.',
          },
        ],
      },
    },
    summary:
      'This scenario covered pediatric febrile seizure management: seizure precautions (nothing in mouth, no restraint), postictal airway management, gentle cooling measures, contraindication of aspirin in children (Reye syndrome risk), and parental reassurance about the generally benign nature of febrile seizures.',
    keyLearningPoints: [
      'NEVER place anything in a seizing patient\'s mouth',
      'NEVER restrain a seizing patient — protect from injury instead',
      'Note the time when a seizure starts and how long it lasts',
      'Postictal patients need airway management — suction, positioning, oxygen',
      'Febrile seizures are common in children 6 months to 5 years with high fever',
      'Gentle cooling only: remove clothing, lukewarm compresses — never cold water or alcohol',
      'Aspirin is contraindicated in children (Reye\'s syndrome risk) — use paracetamol',
      'Febrile seizures ≠ epilepsy — most children outgrow them',
    ],
  },

  // ==========================================
  // SCENARIO 12: Chest Pain from Suspected MI
  // ==========================================
  {
    id: 'chest-pain-mi',
    title: 'Chest Pain – Suspected Myocardial Infarction',
    description:
      'A middle-aged man calls for help with severe chest pain. Navigate through cardiac emergency assessment and pre-hospital management of acute coronary syndrome.',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    initialStepId: 'mi-step1',
    steps: {
      'mi-step1': {
        id: 'mi-step1',
        narrative:
          'You respond to a 52-year-old male complaining of severe substernal chest pain that started 30 minutes ago while resting. He describes it as a "heavy pressure" radiating to his left arm and jaw. He is diaphoretic, pale, and anxious. He has a history of hypertension and smokes a pack of cigarettes daily. What is your initial assessment priority?',
        choices: [
          {
            text: 'Immediately obtain a 12-lead ECG and start an IV',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While an ECG and IV access are important, the first priority is the primary survey (ABCs) and ensuring the patient is stable. Assessment before intervention.',
          },
          {
            text: 'Perform a primary survey (ABCs), obtain baseline vitals, and place the patient on a cardiac monitor',
            nextStepId: 'mi-step2',
            isCorrect: true,
            feedback:
              'Correct! Always start with ABCs. This patient\'s presentation (substernal chest pressure, radiation to left arm/jaw, diaphoresis, risk factors) is classic for acute coronary syndrome (ACS). Place on cardiac monitor, obtain vitals, and prepare for immediate interventions.',
          },
          {
            text: 'Give the patient nitroglycerin immediately since he has chest pain',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Nitroglycerin should NOT be given before checking blood pressure and ensuring the patient has not taken erectile dysfunction medications. Giving nitroglycerin to a hypotensive patient can be dangerous.',
          },
        ],
      },
      'mi-step2': {
        id: 'mi-step2',
        narrative:
          'Primary survey is intact. The patient is alert, breathing at 22 breaths/min, pulse 110 bpm, BP 150/95 mmHg, SpO2 94%. The cardiac monitor shows sinus tachycardia. The pain is 8/10. What medication should you assist with FIRST per EMS protocols?',
        choices: [
          {
            text: 'Administer aspirin 162-325 mg chewed',
            nextStepId: 'mi-step3',
            isCorrect: true,
            feedback:
              'Correct! Aspirin is the first medication for suspected ACS (after oxygen if SpO2 is low). It inhibits platelet aggregation and reduces mortality in acute MI. The dose is 162-325 mg, chewed for rapid absorption. Check for allergies first.',
          },
          {
            text: 'Administer nitroglycerin 0.4 mg sublingual',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While nitroglycerin is appropriate for chest pain, aspirin should be given first as it has the greatest mortality benefit in ACS. Also, you must check BP (must be >100 systolic) and ask about erectile dysfunction medication use before giving nitroglycerin.',
          },
          {
            text: 'Administer morphine for pain relief',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Morphine is no longer a first-line medication for ACS. Current guidelines emphasize aspirin and nitroglycerin first. Morphine may be considered if pain persists after nitroglycerin, but it can delay the absorption of oral antiplatelet medications.',
          },
        ],
      },
      'mi-step3': {
        id: 'mi-step3',
        narrative:
          'The patient has taken aspirin. His BP is 150/95 mmHg and he has not taken any erectile dysfunction medications. You assist with one nitroglycerin 0.4 mg sublingual. After 5 minutes, the pain is still 7/10. What is your next action?',
        choices: [
          {
            text: 'Give a second dose of nitroglycerin and reassess',
            nextStepId: 'mi-step4',
            isCorrect: true,
            feedback:
              'Correct! Nitroglycerin can be repeated every 3-5 minutes up to 3 doses, provided BP remains above 100 mmHg systolic. Recheck BP before each dose. If pain persists after 3 doses, consider morphine (if authorized) and prepare for rapid transport.',
          },
          {
            text: 'The nitroglycerin isn\'t working — this must not be cardiac chest pain',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Relief of chest pain with nitroglycerin does NOT confirm cardiac origin, and lack of relief does NOT rule it out. Up to 20% of MI patients do not get pain relief from nitroglycerin. Continue treating as ACS until proven otherwise.',
          },
          {
            text: 'Give the patient a beta-blocker to reduce heart rate and oxygen demand',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Beta-blockers are not typically given in the pre-hospital setting for ACS. They can cause hypotension and bradycardia. Hospital administration is more appropriate after initial stabilization and ECG confirmation.',
          },
        ],
      },
      'mi-step4': {
        id: 'mi-step4',
        narrative:
          'After 3 doses of nitroglycerin, the pain has decreased to 4/10 but is still present. BP is now 120/75 mmHg. You are 15 minutes from the nearest hospital with a cardiac catheterization lab. The cardiac monitor now shows ST elevation in leads II, III, and aVF. What is your priority?',
        choices: [
          {
            text: 'Continue monitoring and transport at normal speed since the pain is decreasing',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'ST elevation indicates STEMI (ST-Elevation Myocardial Infarction), a time-critical emergency. The goal is "door-to-balloon" time of ≤90 minutes. Transport emergently and notify the receiving hospital to activate the cath lab.',
          },
          {
            text: 'Transport emergently, notify the hospital to activate the cardiac catheterization team, and monitor continuously',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! This is a STEMI (inferior MI based on ST elevation in II, III, aVF). Time is muscle. Transport emergently, pre-notify the hospital with a STEMI alert so the cath lab team can be ready. Monitor for complications like arrhythmias and cardiogenic shock. Keep the patient calm and pain-free.',
          },
        ],
      },
    },
    summary:
      'This scenario covered the pre-hospital management of acute coronary syndrome: primary survey, medication sequence (aspirin first, then nitroglycerin), proper nitroglycerin administration with BP checks, recognition of STEMI on monitor, and the critical importance of rapid transport with hospital pre-notification.',
    keyLearningPoints: [
      'Always perform ABCs first — assessment before intervention',
      'Aspirin is the first medication for suspected ACS (162-325 mg chewed)',
      'Check BP (>100 systolic) before each nitroglycerin dose',
      'Nitroglycerin can be given up to 3 times (every 3-5 minutes) if BP permits',
      'Ask about erectile dysfunction medications before nitroglycerin (contraindicated within 24-48h)',
      'Lack of pain relief with nitroglycerin does NOT rule out ACS',
      'ST elevation = STEMI = time-critical emergency (door-to-balloon ≤90 min)',
      'Pre-notify hospital for STEMI alert — activate cath lab team',
      'Inferior MI (II, III, aVF) — monitor for bradycardia and hypotension',
    ],
  },

  // ==========================================
  // SCENARIO 13: Diabetic Emergency – Hypoglycemia
  // ==========================================
  {
    id: 'diabetic-hypoglycemia',
    title: 'Diabetic Emergency – Hypoglycemia Unconscious',
    description:
      'A young diabetic patient is found unconscious at school. Navigate through severe hypoglycemia management in a patient who cannot protect their airway.',
    category: 'Medical Emergencies',
    difficulty: 'hard',
    initialStepId: 'hyp-step1',
    steps: {
      'hyp-step1': {
        id: 'hyp-step1',
        narrative:
          'You respond to a local high school where a 16-year-old female with Type 1 diabetes was found unconscious in the classroom. Her teacher says she seemed confused and shaky about 30 minutes ago, then became unresponsive. A medic alert bracelet identifies her as a diabetic. She is unresponsive to painful stimuli, pale, and diaphoretic. Breathing is adequate at 14 breaths/min, pulse is 120 bpm. What is your immediate priority?',
        choices: [
          {
            text: 'Administer oral glucose immediately',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This patient is UNRESPONSIVE and cannot protect her airway. Oral glucose, liquids, or food should NEVER be given to an unresponsive patient — aspiration risk is life-threatening.',
          },
          {
            text: 'Open the airway, administer high-flow oxygen, check blood glucose, and establish IV access',
            nextStepId: 'hyp-step2',
            isCorrect: true,
            feedback:
              'Correct! This unresponsive diabetic patient likely has severe hypoglycemia. Maintain airway, give oxygen, check blood glucose to confirm, and establish IV access for D50 administration. If no IV access, consider glucagon IM.',
          },
          {
            text: 'Administer insulin — her blood sugar must be too high since she\'s unresponsive',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'This is a dangerous assumption. Diabetic patients who are unresponsive are more likely hypoglycemic than hyperglycemic, especially with a history of confusion/shakiness before loss of consciousness. Giving insulin to a hypoglycemic patient could be fatal. ALWAYS check blood glucose first.',
          },
        ],
      },
      'hyp-step2': {
        id: 'hyp-step2',
        narrative:
          'Blood glucose is 28 mg/dL — critically low. You have IV access. What medication do you administer?',
        choices: [
          {
            text: 'Administer D50 (50% dextrose) 25g IV push',
            nextStepId: 'hyp-step3',
            isCorrect: true,
            feedback:
              'Correct! D50 (25g dextrose) IV push is the treatment of choice for severe hypoglycemia in an unresponsive patient with IV access. It rapidly raises blood glucose. The response should be seen within minutes. If no IV access, give glucagon 1mg IM.',
          },
          {
            text: 'Administer glucagon 1mg IM since IV access might fail',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Glucagon IM is appropriate when IV access is NOT available. Since you have IV access, D50 is the preferred treatment — it works faster and more reliably than glucagon. Glucagon takes 10-20 minutes to work and may be ineffective in patients with depleted glycogen stores.',
          },
          {
            text: 'Administer oral glucose gel between the cheek and gum',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Buccal glucose is for patients with altered mental status who STILL have a gag reflex. This patient is unresponsive to painful stimuli and cannot protect her airway. Buccal glucose in an unresponsive patient risks aspiration. Use IV dextrose.',
          },
        ],
      },
      'hyp-step3': {
        id: 'hyp-step3',
        narrative:
          'After D50 administration, the patient begins to regain consciousness within 2 minutes. She is now confused but able to speak. Repeat blood glucose is 85 mg/dL. She says she skipped lunch because she was studying for an exam and took her usual insulin dose. What is your next step?',
        choices: [
          {
            text: 'Let her stay at school since her glucose is now normal and she feels better',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'She must be transported to the hospital for evaluation and monitoring. The D50 effect is temporary, and her blood glucose could drop again. She needs a meal, monitoring, and possibly adjustment of her insulin regimen. Repeat hypoglycemia is a significant risk.',
          },
          {
            text: 'Give her something to eat, transport to the hospital, and encourage her to eat regular meals',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! After D50, the patient needs food to sustain blood glucose levels. Transport for evaluation and monitoring because: 1) D50 effect is temporary, 2) recurrent hypoglycemia is common, 3) she needs diabetes education about meal timing with insulin, 4) the underlying cause needs assessment.',
          },
        ],
      },
    },
    summary:
      'This scenario covered severe hypoglycemia management: recognition in an unresponsive diabetic patient, the critical rule of never giving oral substances to unresponsive patients, IV dextrose as first-line treatment with IV access, glucagon as alternative without IV access, and the importance of post-treatment food and hospital evaluation.',
    keyLearningPoints: [
      'NEVER give oral anything to an unresponsive patient — aspiration risk',
      'Unresponsive diabetic = likely hypoglycemia until proven otherwise',
      'Check blood glucose immediately in any unresponsive diabetic patient',
      'D50 (25g dextrose) IV push is the treatment of choice with IV access',
      'Glucagon 1mg IM is the alternative when no IV access is available',
      'D50 effect is temporary — patient needs food and hospital monitoring',
      'Skipping meals with insulin use is a common cause of hypoglycemia',
      'Blood glucose <60 mg/dL = hypoglycemia; <40 mg/dL = severe/emergent',
    ],
  },

  // ==========================================
  // SCENARIO 14: Drowning / Near-Drowning
  // ==========================================
  {
    id: 'drowning-near-drowning',
    title: 'Drowning / Near-Drowning Incident',
    description:
      'A child is pulled from a swimming pool after submersion. Navigate through drowning resuscitation and post-drowning management.',
    category: 'Pediatrics',
    difficulty: 'hard',
    initialStepId: 'dr-step1',
    steps: {
      'dr-step1': {
        id: 'dr-step1',
        narrative:
          'You respond to a residential pool where a 6-year-old child was pulled from the water after being submerged for an unknown duration. Bystanders have laid the child on the pool deck. The child is unresponsive, not breathing, and has no pulse. A bystander says they think the child was underwater for about 3-4 minutes. What is your first action?',
        choices: [
          {
            text: 'Begin CPR immediately with chest compressions (CAB sequence)',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'For drowning victims, the AHA recommends starting with rescue breaths (ABC sequence), not compressions. Drowning is a primary respiratory arrest — the heart stops because of hypoxia. Giving 2-5 initial rescue breaths before compressions can help reverse the hypoxia that caused the arrest.',
          },
          {
            text: 'Give 2-5 rescue breaths first, then begin chest compressions (ABC sequence for drowning)',
            nextStepId: 'dr-step2',
            isCorrect: true,
            feedback:
              'Correct! For drowning victims, the AHA recommends the ABC sequence (Airway, Breathing, Compressions) rather than CAB. Drowning is primarily a respiratory event — the hypoxia causes cardiac arrest. Giving initial rescue breaths re-oxygenates the blood before compressions circulate it. Give 2-5 effective breaths, then start 30:2 CPR.',
          },
          {
            text: 'Check for spinal injury before doing anything since diving might have caused it',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While cervical spine injury is a concern in diving accidents, in this scenario there is no indication of diving. Cardiac arrest takes absolute priority over spinal precautions. Do not delay CPR for spinal assessment in a pulseless patient.',
          },
        ],
      },
      'dr-step2': {
        id: 'dr-step2',
        narrative:
          'You give 5 rescue breaths and begin CPR (30:2 ratio for single rescuer). Another EMT arrives with an AED. The child is still unresponsive with no pulse after about 2 minutes of CPR. What is your AED procedure?',
        choices: [
          {
            text: 'Use pediatric AED pads if available (or adult pads with pediatric key/attenuator), then follow standard AED sequence',
            nextStepId: 'dr-step3',
            isCorrect: true,
            feedback:
              'Correct! Use pediatric pads or a pediatric key/attenuator for children under 8 years old. If only adult pads are available, use them but ensure they do not touch each other on the child\'s small chest (use anterior-posterior placement if needed). The AED sequence is the same: analyze, shock if advised, resume CPR.',
          },
          {
            text: 'Do not use an AED on a drowning victim — water makes it dangerous',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'An AED can be used safely on wet skin as long as the chest is dried enough for pads to adhere and no one is in standing water around the patient. Quickly dry the chest, apply pads, and use the AED. Defibrillation is a critical intervention if the patient is in a shockable rhythm.',
          },
          {
            text: 'Continue CPR for at least 10 minutes before using the AED',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'The AED should be used as soon as it is available. Early defibrillation is part of the chain of survival. Do not delay AED use — attach pads as soon as possible while minimizing CPR interruptions.',
          },
        ],
      },
      'dr-step3': {
        id: 'dr-step3',
        narrative:
          'The AED analyzes and advises "No Shock." You resume CPR. After 2 more minutes of CPR, you recheck and find a pulse. The child begins breathing spontaneously but is still unresponsive. There is water and foam coming from the mouth. What is your management now?',
        choices: [
          {
            text: 'Suction the airway, place in recovery position, administer high-flow oxygen, and transport emergently',
            nextStepId: 'dr-step4',
            isCorrect: true,
            feedback:
              'Correct! After ROSC in a drowning victim: suction the airway to clear water/secretions, place in recovery position to facilitate drainage, administer high-flow oxygen, and transport emergently. These patients are at high risk for pulmonary edema, ARDS, and recurrent arrest. All near-drowning patients need hospital evaluation.',
          },
          {
            text: 'The child is breathing — this is a good sign. Transport non-emergently for observation',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Near-drowning patients require emergent transport. They can deteriorate rapidly due to pulmonary complications (edema, ARDS), hypothermia, and secondary drowning. Even patients who initially appear well can develop life-threatening respiratory problems hours later.',
          },
        ],
      },
      'dr-step4': {
        id: 'dr-step4',
        narrative:
          'During transport, you are monitoring the child. Which of the following is most important to monitor for in a post-drowning patient?',
        choices: [
          {
            text: 'Hypothermia — drowning victims are often hypothermic, which can be protective',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Hypothermia is common in drowning victims and can actually be neuroprotective — cold water reduces brain metabolic demand. This is why prolonged resuscitation efforts are recommended for drowning/hypothermia patients. Monitor core temperature and treat hypothermia actively. Also monitor for respiratory deterioration (pulmonary edema).',
          },
          {
            text: 'Hyperthermia — the body temperature rises after drowning',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Drowning victims are typically hypothermic, not hyperthermic. The cold water cools the body, which can be protective for the brain. "Nobody is dead until warm and dead" is the saying in hypothermia resuscitation.',
          },
        ],
      },
    },
    summary:
      'This scenario covered drowning resuscitation: the ABC (not CAB) sequence for drowning victims, use of pediatric AED pads, airway management after ROSC with suctioning, the importance of emergent transport for all near-drowning patients, and the neuroprotective effect of hypothermia in drowning incidents.',
    keyLearningPoints: [
      'Drowning = ABC sequence (rescue breaths FIRST), not CAB',
      'Drowning is a primary respiratory arrest — hypoxia causes cardiac arrest',
      'Use pediatric AED pads/key for children under 8',
      'Dry the chest before applying AED pads — AED is safe on wet patients',
      'All near-drowning patients need hospital evaluation regardless of initial appearance',
      '"Secondary drowning" can occur hours later — hospital observation is essential',
      'Hypothermia is common and can be neuroprotective — "nobody is dead until warm and dead"',
      'Suction airway after ROSC — water and foam in the airway is common',
      'Place recovering drowning victim in recovery position for drainage',
    ],
  },

  // ==========================================
  // SCENARIO 15: Multiple Casualty Incident (Triage)
  // ==========================================
  {
    id: 'mci-triage-start',
    title: 'Mass Casualty Incident – START Triage',
    description:
      'A bus has overturned on a highway with 20+ passengers. You are the first arriving unit. Navigate through MCI triage and incident command.',
    category: 'Operations',
    difficulty: 'hard',
    initialStepId: 'mci-step1',
    steps: {
      'mci-step1': {
        id: 'mci-step1',
        narrative:
          'You arrive first on scene to find a bus that has overturned on the highway. Approximately 20-25 passengers are scattered around the vehicle. Some are walking, some are on the ground moaning, and others are not moving. Traffic is still flowing in adjacent lanes. What is your first action?',
        choices: [
          {
            text: 'Immediately begin treating the most injured patient you can find',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'In an MCI, treating individual patients before establishing command and triage leads to chaos and worse outcomes. The first priority is scene safety and establishing incident command. One provider cannot treat 20+ patients effectively without organization.',
          },
          {
            text: 'Ensure scene safety, establish Incident Command, and request additional resources',
            nextStepId: 'mci-step2',
            isCorrect: true,
            feedback:
              'Correct! As the first arriving unit, you are the initial Incident Commander. Ensure scene safety first (request traffic control), then request additional resources (multiple ambulances, rescue units), and begin organizing the response. Your job is NOT to treat patients yet — it is to manage the incident.',
          },
          {
            text: 'Call for help and then immediately start the triage process',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While calling for help is correct, scene safety must be established BEFORE starting triage. Moving traffic poses a threat to you and the patients. Secure the scene first, then begin triage.',
          },
        ],
      },
      'mci-step2': {
        id: 'mci-step2',
        narrative:
          'Scene safety is established. Additional units are en route. You begin START triage. What is the FIRST step of START triage?',
        choices: [
          {
            text: 'Assess the most critically injured patient first',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'In START triage, you do NOT begin with the most injured. The first step is to separate the walking wounded. This quickly identifies the least critical patients and reduces the number you need to individually assess.',
          },
          {
            text: 'Instruct all patients who can walk to move to a designated area — these are GREEN (Minor)',
            nextStepId: 'mci-step3',
            isCorrect: true,
            feedback:
              'Correct! The first step of START triage is to tell everyone who can hear you and walk to move to a designated area. These patients are triaged as GREEN (Minor/Delayed). They are not immediately life-threatened and can wait for treatment. This quickly reduces the number of patients requiring individual assessment.',
          },
          {
            text: 'Begin counting all the patients to determine how many resources you need',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'While knowing patient count is important, the first action in START triage is to separate walking patients. Counting comes after initial sorting. Get the walking patients moving first.',
          },
        ],
      },
      'mci-step3': {
        id: 'mci-step3',
        narrative:
          'About 8 patients walk to the designated area (GREEN). You now have approximately 15 non-ambulatory patients remaining. You approach the first non-ambulatory patient using RPM (Respirations, Perfusion, Mental status). The patient has no respirations. What do you do?',
        choices: [
          {
            text: 'Begin CPR on this patient immediately',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'In an MCI, CPR is NOT performed during initial triage. The resources and time required for CPR would prevent you from triaging other salvageable patients. This patient is categorized as BLACK (Deceased/Expectant) and you move to the next patient.',
          },
          {
            text: 'Reposition the airway. If respirations still absent: tag BLACK and move on. If respirations begin: tag RED',
            nextStepId: 'mci-step4',
            isCorrect: true,
            feedback:
              'Correct! In START triage: if a patient is not breathing, reposition the airway once. If they begin breathing, tag them RED (Immediate) — they likely had an airway obstruction. If they still do not breathe after airway repositioning, tag them BLACK (Deceased/Expectant) and move to the next patient. Do not perform CPR.',
          },
          {
            text: 'Tag the patient RED and begin treating them',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'A patient who is not breathing even after airway repositioning is not just RED — they are likely dead. In MCI, you do not start CPR. Tag BLACK and move on. Remember: in MCI, the greatest good for the greatest number is the principle.',
          },
        ],
      },
      'mci-step4': {
        id: 'mci-step4',
        narrative:
          'You continue triaging non-ambulatory patients using RPM. You find: Patient A — respirations 36/min. Patient B — respirations 20/min, no radial pulse. Patient C — respirations 16/min, radial pulse present, cannot follow commands. Patient D — respirations 18/min, radial pulse present, follows commands. How should these patients be tagged?',
        choices: [
          {
            text: 'A=RED, B=RED, C=RED, D=YELLOW',
            nextStepId: null,
            isCorrect: true,
            feedback:
              'Correct! Using START RPM: A) Respirations >30/min = RED. B) No radial pulse (perfusion problem) = RED. C) Cannot follow commands (mental status problem) = RED. D) All RPM criteria normal = YELLOW (Delayed). Remember: any single RPM failure = RED, all RPM pass but can\'t walk = YELLOW.',
          },
          {
            text: 'A=YELLOW, B=RED, C=YELLOW, D=GREEN',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Patient A has respirations >30/min which is a RED criterion. Patient C cannot follow commands which is also RED. In START, any ONE RPM failure makes the patient RED. Only patients who pass all RPM criteria but cannot walk are YELLOW.',
          },
          {
            text: 'A=RED, B=YELLOW, C=RED, D=GREEN',
            nextStepId: null,
            isCorrect: false,
            feedback:
              'Patient B has no radial pulse — this is a RED criterion (perfusion failure). Patient D cannot walk so they are YELLOW, not GREEN (GREEN = walking wounded only).',
          },
        ],
      },
    },
    summary:
      'This scenario covered MCI management using START triage: scene safety and incident command first, the walking wounded step, RPM assessment (Respirations, Perfusion, Mental status), color-coded tagging (RED/YELLOW/GREEN/BLACK), and the principle of "greatest good for greatest number" in MCI.',
    keyLearningPoints: [
      'First arriving provider = initial Incident Commander',
      'Scene safety FIRST, then request resources, then triage',
      'START triage Step 1: All walking patients → GREEN (Minor)',
      'RPM: Respirations, Perfusion (pulse/capillary refill), Mental status',
      'Respirations >30/min = RED; absent after airway repositioning = BLACK',
      'No radial pulse or capillary refill >2 sec = RED',
      'Cannot follow commands = RED',
      'Passes all RPM but can\'t walk = YELLOW (Delayed)',
      'No CPR in MCI triage — greatest good for greatest number',
      'Reposition airway once — if breathing starts: RED; if not: BLACK',
    ],
  },
,

  // ==========================================
  // SCENARIO 16: Burn Emergency
  // ==========================================
  {
    id: 'burn-emergency',
    title: 'Burn Emergency \u2013 Kitchen Fire',
    description:
      'A patient has suffered thermal burns from a kitchen fire. Calculate TBSA, determine burn severity, and make fluid resuscitation decisions.',
    category: 'Trauma',
    difficulty: 'medium',
    initialStepId: 'burn-step1',
    steps: {
      'burn-step1': {
        id: 'burn-step1',
        narrative:
          'You respond to a house fire. Fire department has extinguished the flames. A 32-year-old female was cooking when her clothing caught fire. She has partial-thickness burns to her anterior trunk, both arms, and her face. Using the Rule of 9s, what is the estimated TBSA burned?',
        choices: [
          {
            text: '27% TBSA',
            nextStepId: null,
            isCorrect: false,
            feedback: 'Using Rule of 9s: Head = 9%, Each arm = 9%, Anterior trunk = 18%. Face (part of head) = approximately 4.5%, Both arms = 18%, Anterior trunk = 18%. Total = 4.5 + 18 + 18 = 40.5%.',
          },
          {
            text: 'Approximately 40% (Face ~4.5% + both arms 18% + anterior trunk 18%)',
            nextStepId: 'burn-step2',
            isCorrect: true,
            feedback: 'Correct! Using Rule of 9s: Face (part of head 9%, roughly half = 4.5%) + Both arms (9% + 9% = 18%) + Anterior trunk (18%) = 40.5%. This is a major burn requiring aggressive fluid resuscitation.',
          },
          {
            text: '18% TBSA only the anterior trunk counts',
            nextStepId: null,
            isCorrect: false,
            feedback: 'You must calculate ALL burned areas. The Rule of 9s requires adding each burned region. Face + both arms + anterior trunk = approximately 40% TBSA.',
          },
        ],
      },
      'burn-step2': {
        id: 'burn-step2',
        narrative: 'The patient weighs 60 kg. Using the Parkland Formula (4 mL x weight x %TBSA), what is the total fluid volume needed for the first 24 hours?',
        choices: [
          {
            text: '4 x 60 x 40 = 9,600 mL over 24 hours',
            nextStepId: 'burn-step3',
            isCorrect: true,
            feedback: 'Correct! Parkland Formula: 4 mL x 60 kg x 40% TBSA = 9,600 mL over 24 hours. Half (4,800 mL) should be given in the first 8 hours from the time of burn, and the remaining 4,800 mL over the next 16 hours.',
          },
          {
            text: '9,600 mL all given immediately as a bolus',
            nextStepId: null,
            isCorrect: false,
            feedback: 'While the total is correct (9,600 mL), you cannot give all fluid immediately. The Parkland Formula distributes the total: half in the first 8 hours, half over the next 16 hours. Rapid bolus can cause fluid overload and pulmonary edema.',
          },
          {
            text: '2 x 60 x 40 = 4,800 mL over 24 hours',
            nextStepId: null,
            isCorrect: false,
            feedback: 'The Parkland Formula uses 4 mL/kg/%TBSA, not 2. The correct calculation is 4 x 60 x 40 = 9,600 mL over 24 hours.',
          },
        ],
      },
      'burn-step3': {
        id: 'burn-step3',
        narrative: 'The burn occurred 30 minutes ago. What is your immediate management priority for this patient?',
        choices: [
          {
            text: 'Apply ice to the burns to cool them',
            nextStepId: null,
            isCorrect: false,
            feedback: 'Do NOT apply ice to burns. Ice causes vasoconstriction, worsening tissue damage and potentially causing frostbite on top of the burn. The priority is airway management with facial burns.',
          },
          {
            text: 'Assess and secure the airway - facial burns indicate potential inhalation injury and airway compromise',
            nextStepId: 'burn-step4',
            isCorrect: true,
            feedback: 'Correct! Facial burns are a RED FLAG for potential inhalation injury and airway compromise. Assess for singed nasal hairs, soot in the mouth, hoarseness, and carbonaceous sputum. The airway can swell rapidly, making intubation impossible.',
          },
          {
            text: 'Apply burn dressings and transport non-emergently',
            nextStepId: null,
            isCorrect: false,
            feedback: 'Burn dressings are important but NOT the first priority. Airway management takes precedence, especially with facial burns indicating possible inhalation injury.',
          },
        ],
      },
      'burn-step4': {
        id: 'burn-step4',
        narrative: 'You assess the airway: the patient has singed nasal hairs, a hoarse voice, and carbonaceous sputum. She is becoming increasingly anxious and her breathing is becoming more labored. What should you do?',
        choices: [
          {
            text: 'Prepare for immediate intubation - this patient has inhalation injury with impending airway obstruction',
            nextStepId: null,
            isCorrect: true,
            feedback: 'Correct! Singed nasal hairs + hoarseness + carbonaceous sputum + worsening breathing = inhalation injury with impending airway obstruction. Intubate early before the airway swells shut.',
          },
          {
            text: 'Give nebulized bronchodilators and monitor',
            nextStepId: null,
            isCorrect: false,
            feedback: 'Bronchodilators will not address airway edema from thermal injury. The patient needs definitive airway management (intubation), not bronchodilators. Delaying intubation can be fatal.',
          },
        ],
      },
    },
    summary: 'This scenario covered burn assessment using the Rule of 9s, Parkland Formula fluid resuscitation calculation, and critical airway management in inhalation injury. Key lesson: facial burns = inhalation injury risk = early intubation before airway obstructs.',
    keyLearningPoints: [
      'Rule of 9s: Head 9%, Each arm 9%, Anterior trunk 18%, Posterior trunk 18%, Each leg 18%, Perineum 1%',
      'Parkland Formula: 4 mL x weight(kg) x %TBSA = 24h fluid total',
      'Parkland distribution: half in first 8h, half over next 16h',
      'Facial burns = suspect inhalation injury until proven otherwise',
      'Signs of inhalation injury: singed nasal hairs, hoarseness, carbonaceous sputum',
      'Early intubation for inhalation injury - do NOT wait for airway to close',
      'Never apply ice to burns - causes further tissue damage',
      'Major burns (>20% TBSA) require aggressive fluid resuscitation',
    ],
  },

  // ==========================================
  // SCENARIO 17: Anaphylaxis
  // ==========================================
  {
    id: 'anaphylaxis-bee-sting',
    title: 'Anaphylaxis - Bee Sting',
    description: 'A patient with a bee sting is developing progressive anaphylaxis symptoms. Test your epinephrine dosing and airway management skills.',
    category: 'Medical Emergencies',
    difficulty: 'medium',
    initialStepId: 'ana-step1',
    steps: {
      'ana-step1': {
        id: 'ana-step1',
        narrative: 'You respond to a park where a 28-year-old male has been stung by a bee. He has a known bee allergy. He is conscious but anxious, complaining of throat tightness and difficulty swallowing. You note hives on his arms and neck. What is your assessment?',
        choices: [
          { text: 'Mild allergic reaction - give an antihistamine and observe', nextStepId: null, isCorrect: false, feedback: 'Throat tightness + known allergy + hives = ANAPHYLAXIS, not a mild allergic reaction. Anaphylaxis is a life-threatening systemic allergic reaction requiring immediate epinephrine.' },
          { text: 'Anaphylaxis - this is a life-threatening emergency requiring immediate epinephrine', nextStepId: 'ana-step2', isCorrect: true, feedback: 'Correct! Throat tightness (airway involvement) + urticaria (hives) + known allergen exposure = anaphylaxis. The most important and first-line treatment is epinephrine IM.' },
          { text: 'Wait to see if symptoms progress before treating', nextStepId: null, isCorrect: false, feedback: 'Never wait for anaphylaxis to progress. Airway involvement already indicates a severe reaction. Delayed treatment can lead to complete airway obstruction and death.' },
        ],
      },
      'ana-step2': {
        id: 'ana-step2',
        narrative: 'You determine this is anaphylaxis. What is the correct dose and route for epinephrine?',
        choices: [
          { text: 'Epinephrine 0.3-0.5 mg (1:1,000) IM in the anterolateral thigh', nextStepId: 'ana-step3', isCorrect: true, feedback: 'Correct! For anaphylaxis: Epinephrine 0.3-0.5 mg (1:1,000 concentration) IM, preferably in the anterolateral thigh. May repeat every 5-15 minutes if symptoms persist.' },
          { text: 'Epinephrine 1 mg (1:10,000) IV push', nextStepId: null, isCorrect: false, feedback: 'The 1:10,000 concentration and IV route is for cardiac arrest, NOT anaphylaxis. For anaphylaxis, use 1:1,000 concentration IM. IV epinephrine in a conscious patient can cause dangerous hypertension, tachycardia, and cardiac arrhythmias.' },
          { text: 'Epinephrine 0.1 mg (1:10,000) subcutaneously', nextStepId: null, isCorrect: false, feedback: 'Subcutaneous epinephrine is no longer recommended for anaphylaxis. IM injection in the anterolateral thigh provides faster and more reliable absorption. Use 1:1,000 concentration, 0.3-0.5 mg IM.' },
        ],
      },
      'ana-step3': {
        id: 'ana-step3',
        narrative: "After epinephrine IM, the patient's throat tightness improves slightly but hives are spreading and his BP drops to 88/55. He is becoming more wheezy. What additional treatments are indicated?",
        choices: [
          { text: 'Repeat epinephrine, give IV fluids, nebulized albuterol, and consider IV diphenhydramine and corticosteroids', nextStepId: 'ana-step4', isCorrect: true, feedback: 'Correct! For refractory anaphylaxis: repeat epinephrine, IV fluid bolus for hypotension, nebulized albuterol for bronchospasm, diphenhydramine (H1 blocker), and corticosteroids to prevent biphasic reaction.' },
          { text: 'Only repeat epinephrine - no other medications are needed', nextStepId: null, isCorrect: false, feedback: 'While repeating epinephrine is important, this patient has multiple manifestations requiring a multi-modal approach: hypotension (IV fluids), bronchospasm (albuterol), and ongoing allergic response (antihistamines and steroids).' },
        ],
      },
      'ana-step4': {
        id: 'ana-step4',
        narrative: "After additional treatment, the patient's condition stabilizes. BP is now 110/70, wheezing has resolved, and throat tightness has improved. What is your transport decision?",
        choices: [
          { text: 'Let him stay at the park since he feels better', nextStepId: null, isCorrect: false, feedback: 'Anaphylaxis can have a biphasic reaction - symptoms can recur hours after initial resolution without re-exposure. All anaphylaxis patients require hospital observation for at least 4-8 hours.' },
          { text: 'Transport to the hospital - anaphylaxis can have a biphasic reaction requiring monitoring', nextStepId: null, isCorrect: true, feedback: 'Correct! All anaphylaxis patients must be transported for observation. Biphasic reactions can occur 4-12 hours after the initial reaction, sometimes more severely.' },
        ],
      },
    },
    summary: 'This scenario covered anaphylaxis recognition, correct epinephrine dosing (1:1,000 IM), multi-modal treatment for refractory anaphylaxis, and the importance of hospital transport due to biphasic reactions.',
    keyLearningPoints: [
      'Anaphylaxis: airway involvement + skin involvement + known allergen = immediate epinephrine',
      'Epinephrine for anaphylaxis: 0.3-0.5 mg of 1:1,000 concentration IM in anterolateral thigh',
      '1:1,000 = IM (anaphylaxis), 1:10,000 = IV (cardiac arrest) - know the difference',
      'Subcutaneous epinephrine is NO longer recommended for anaphylaxis',
      'May repeat epinephrine every 5-15 minutes for refractory anaphylaxis',
      'Additional treatments: IV fluids, albuterol, diphenhydramine, corticosteroids, oxygen',
      'Biphasic reaction: symptoms can recur hours later without re-exposure',
      'ALL anaphylaxis patients require hospital observation',
    ],
  },

  // ==========================================
  // SCENARIO 18: Stroke Assessment
  // ==========================================
  {
    id: 'stroke-assessment',
    title: 'Stroke Assessment - Sudden Facial Droop',
    description: 'A patient presents with sudden facial droop and slurred speech. Perform Cincinnati Stroke Scale assessment and make time-critical decisions.',
    category: 'Cardiac Emergencies',
    difficulty: 'medium',
    initialStepId: 'stroke-step1',
    steps: {
      'stroke-step1': {
        id: 'stroke-step1',
        narrative: "You respond to a 65-year-old male whose wife called 911 because he suddenly developed right-sided facial droop and slurred speech while eating breakfast. His wife says symptoms started about 30 minutes ago. What should you suspect?",
        choices: [
          { text: 'Stroke (Cerebrovascular Accident) - sudden onset focal neurological deficits are classic', nextStepId: 'stroke-step2', isCorrect: true, feedback: 'Correct! Sudden onset facial droop + slurred speech = stroke until proven otherwise. Time is brain - every minute counts. The treatment window for thrombolytics (tPA) is within 3-4.5 hours of symptom onset.' },
          { text: "Bell's palsy - facial droop is typical", nextStepId: null, isCorrect: false, feedback: "Bell's palsy typically involves only the face (forehead included) and does NOT cause slurred speech or arm weakness. Stroke typically affects the lower face and is associated with other neurological deficits." },
          { text: 'Transient Ischemic Attack (TIA) - symptoms will resolve', nextStepId: null, isCorrect: false, feedback: 'While TIA is possible, you cannot assume symptoms will resolve. Treat all stroke-like symptoms as an actual stroke until proven otherwise. TIAs also require urgent evaluation.' },
        ],
      },
      'stroke-step2': {
        id: 'stroke-step2',
        narrative: 'You perform the Cincinnati Prehospital Stroke Scale. Results: Facial droop - right side droops when patient smiles; Arm drift - right arm drifts down when held out; Speech - patient says "the sky is blue" but words are slurred. What do these findings indicate?',
        choices: [
          { text: 'All three components are positive - highly suggestive of stroke', nextStepId: 'stroke-step3', isCorrect: true, feedback: 'Correct! The Cincinnati Stroke Scale has 3 components: facial droop (positive), arm drift (positive), and speech abnormality (positive). All three are positive, strongly suggesting an acute stroke.' },
          { text: 'Only one component needs to be positive for stroke diagnosis', nextStepId: null, isCorrect: false, feedback: 'Any ONE positive finding on the Cincinnati Stroke Scale suggests stroke. Having all three positive makes it even more certain. Even one positive finding should trigger a stroke alert.' },
        ],
      },
      'stroke-step3': {
        id: 'stroke-step3',
        narrative: 'Symptom onset was 30 minutes ago. The wife says she noticed symptoms at 8:15 AM and it is now 8:45 AM. What is the significance of this timeline?',
        choices: [
          { text: 'No urgency - strokes take hours to cause damage', nextStepId: null, isCorrect: false, feedback: 'Time is brain! Approximately 1.9 million neurons die per minute during a stroke. The patient is within the critical window for thrombolytic therapy (tPA within 3-4.5 hours from symptom onset).' },
          { text: 'The patient is well within the treatment window for tPA (3-4.5 hours) - this is a TIME-CRITICAL emergency', nextStepId: 'stroke-step4', isCorrect: true, feedback: 'Correct! At 30 minutes since onset, the patient is well within the tPA window. Document the exact time of symptom onset ("last known well" time). Transport emergently to a stroke center.' },
        ],
      },
      'stroke-step4': {
        id: 'stroke-step4',
        narrative: "During transport, the patient's speech is becoming more garbled and he appears to be getting drowsy. His BP is 180/100. What should you do?",
        choices: [
          { text: 'Lower the blood pressure immediately with IV medications', nextStepId: null, isCorrect: false, feedback: 'Do NOT aggressively lower blood pressure in acute stroke unless it exceeds 220/120. The elevated BP may be a compensatory response to maintain cerebral perfusion.' },
          { text: 'Monitor BP (do not aggressively lower), pre-notify the stroke center, document changing symptoms, and maintain airway as consciousness decreases', nextStepId: null, isCorrect: true, feedback: 'Correct! Worsening symptoms suggest stroke progression. Monitor BP without aggressive lowering, pre-notify the receiving stroke center, document changes, and prepare for airway management.' },
        ],
      },
    },
    summary: 'This scenario covered stroke recognition using the Cincinnati Stroke Scale, understanding the critical time window for treatment, documenting "last known well" time, and appropriate management during transport.',
    keyLearningPoints: [
      'Stroke = sudden onset focal neurological deficits = TIME-CRITICAL emergency',
      'Cincinnati Stroke Scale: Facial droop, Arm drift, Speech abnormality',
      'Any ONE positive finding suggests stroke - all three positive = highly likely stroke',
      'Time is brain - 1.9 million neurons die per minute during stroke',
      'tPA window: within 3-4.5 hours of symptom onset',
      'Document the EXACT time of symptom onset (last known well time)',
      'Do NOT aggressively lower BP in acute stroke',
      'Pre-notify the stroke center for rapid evaluation on arrival',
    ],
  },

  // ==========================================
  // SCENARIO 19: Obstetric Emergency
  // ==========================================
  {
    id: 'obstetric-emergency',
    title: 'Obstetric Emergency - Imminent Delivery',
    description: 'A pregnant woman in active labor needs field delivery. Navigate normal vs complicated delivery and neonatal resuscitation decisions.',
    category: 'Medical Emergencies',
    difficulty: 'hard',
    initialStepId: 'ob-step1',
    steps: {
      'ob-step1': {
        id: 'ob-step1',
        narrative: "You respond to a 29-year-old female, 38 weeks pregnant, in active labor. She says contractions are 2 minutes apart and she feels the urge to push. On visual assessment, the baby's head is crowning. What should you do?",
        choices: [
          { text: 'Try to delay delivery until reaching the hospital', nextStepId: null, isCorrect: false, feedback: 'When the baby is crowning, delivery is imminent and cannot be delayed. Attempting to hold the baby back can cause injury to both mother and baby.' },
          { text: 'Prepare for immediate field delivery - the baby is crowning and delivery cannot be delayed', nextStepId: 'ob-step2', isCorrect: true, feedback: 'Correct! With crowning present, delivery is imminent. Prepare the delivery kit, position the mother, and support the perineum.' },
          { text: 'Place the mother on a stretcher and transport immediately', nextStepId: null, isCorrect: false, feedback: 'With the baby crowning, delivery will occur before you reach the hospital. Attempting transport risks an uncontrolled delivery in the ambulance.' },
        ],
      },
      'ob-step2': {
        id: 'ob-step2',
        narrative: "As the head delivers, you note the umbilical cord is wrapped around the baby's neck (nuchal cord). What is the correct management?",
        choices: [
          { text: 'Clamp and cut the cord immediately to release it', nextStepId: null, isCorrect: false, feedback: "Clamping and cutting a nuchal cord before the baby is fully delivered can cause significant blood loss. Try to gently slip the cord over the baby's head first." },
          { text: "Gently slip the cord over the baby's head. If too tight, slip it over the shoulders or clamp and cut between two clamps", nextStepId: 'ob-step3', isCorrect: true, feedback: "Correct! First attempt to gently slip the cord over the baby's head. If too tight, try slipping it over the shoulders. Only if these fail, clamp the cord in two places and cut between the clamps." },
          { text: 'Push the head back in and perform emergency C-section', nextStepId: null, isCorrect: false, feedback: 'Never push the delivered head back in. Manage the nuchal cord by reducing it over the head or shoulders, or clamp and cut if necessary.' },
        ],
      },
      'ob-step3': {
        id: 'ob-step3',
        narrative: 'The baby is delivered. You note the baby is limp, not crying, and has a bluish color. Heart rate is approximately 80 bpm. What is your immediate action?',
        choices: [
          { text: 'Start chest compressions immediately', nextStepId: null, isCorrect: false, feedback: 'Neonatal resuscitation follows the ABC approach. Heart rate is 80 bpm (above 60), so compressions are not indicated yet. First: stimulate the baby, clear the airway, and provide PPV if needed.' },
          { text: "Dry and stimulate the baby, clear the airway, and provide positive pressure ventilation if HR remains below 100 or baby doesn't cry", nextStepId: 'ob-step4', isCorrect: true, feedback: 'Correct! Neonatal resuscitation sequence: 1) Dry and stimulate, 2) Clear airway (suction mouth then nose), 3) If HR <100 or not breathing, provide PPV at 40-60 breaths/min.' },
          { text: 'Give epinephrine immediately', nextStepId: null, isCorrect: false, feedback: 'Epinephrine is not the first medication in neonatal resuscitation. Initial steps are warmth, stimulation, airway clearance, and ventilation. Epinephrine only if HR <60 despite adequate ventilation and compressions.' },
        ],
      },
      'ob-step4': {
        id: 'ob-step4',
        narrative: "After 30 seconds of positive pressure ventilation, the baby's heart rate increases to 120 bpm. The baby begins to cry and is turning pink. What should you do now?",
        choices: [
          { text: 'Continue ventilations for another 5 minutes to be safe', nextStepId: null, isCorrect: false, feedback: 'The baby is now crying with a HR of 120 (normal). You can stop PPV as the baby is breathing on their own. Provide warmth and place skin-to-skin with the mother.' },
          { text: "Stop PPV, keep the baby warm, monitor, and place skin-to-skin with the mother while managing the mother's third stage of labor", nextStepId: null, isCorrect: true, feedback: "Correct! The baby is now stable. Keep warm, monitor, and place skin-to-skin. Now attend to the mother - allow the placenta to deliver naturally (do NOT pull on the cord), and watch for postpartum hemorrhage." },
        ],
      },
    },
    summary: 'This scenario covered imminent field delivery, nuchal cord management, and neonatal resuscitation. Key decisions: when the head is crowning, deliver on scene; manage nuchal cord by reducing or clamping; neonatal resuscitation starts with warmth, stimulation, and ventilation before compressions.',
    keyLearningPoints: [
      'Crowning = imminent delivery that cannot be delayed',
      'Prepare for field delivery - do NOT attempt to hold baby back',
      'Nuchal cord: first try to slip over head, then shoulders, then clamp and cut',
      'Neonatal resuscitation: Warm, Dry, Stimulate, Clear airway, Ventilate',
      'Neonatal PPV indicated when HR <100 or not breathing after stimulation',
      'Neonatal chest compressions: only when HR <60 despite adequate ventilation',
      'Normal newborn HR: 120-160 bpm; HR >100 with crying = good outcome',
      "After delivery: manage mother's third stage (placenta) and watch for hemorrhage",
    ],
  },

  // ==========================================
  // SCENARIO 20: Heat Stroke
  // ==========================================
  {
    id: 'heat-stroke',
    title: 'Heat Stroke - Hot Environment',
    description: 'A patient found unresponsive in a hot environment. Differentiate heat exhaustion from heat stroke and implement emergency cooling measures.',
    category: 'Environmental',
    difficulty: 'medium',
    initialStepId: 'heat-step1',
    steps: {
      'heat-step1': {
        id: 'heat-step1',
        narrative: 'You respond to a construction site on a 38C (100F) day. A 45-year-old male worker has collapsed. His coworkers say he was working for 4 hours without breaks and seemed confused before collapsing. He is unresponsive, skin is hot and dry. What condition should you suspect?',
        choices: [
          { text: 'Heat exhaustion - he just needs fluids and rest', nextStepId: null, isCorrect: false, feedback: 'Heat exhaustion typically presents with heavy sweating, cool/clammy skin, and the patient is usually still conscious. This patient is unresponsive with HOT AND DRY skin - this is heat stroke, a life-threatening emergency.' },
          { text: 'Heat stroke - unresponsive + hot/dry skin + environmental exposure = medical emergency', nextStepId: 'heat-step2', isCorrect: true, feedback: 'Correct! Heat stroke is diagnosed by: altered mental status + hot skin (often dry) + exposure to hot environment. This is a LIFE-THREATENING emergency.' },
          { text: 'Dehydration - give him oral fluids', nextStepId: null, isCorrect: false, feedback: 'This patient is UNRESPONSIVE. You cannot give oral fluids to an unresponsive patient (aspiration risk). This is heat stroke requiring aggressive cooling and emergent transport.' },
        ],
      },
      'heat-step2': {
        id: 'heat-step2',
        narrative: 'You confirm heat stroke. Core temperature is 41.5C (107F). What is your FIRST priority?',
        choices: [
          { text: 'Begin aggressive cooling immediately - this is the most critical intervention for heat stroke', nextStepId: 'heat-step3', isCorrect: true, feedback: 'Correct! Aggressive cooling is the single most important intervention for heat stroke. Remove clothing, apply ice packs to neck, axillae, and groin, wet the skin with water and fan, and prepare for emergent transport.' },
          { text: 'Start IV fluids first before cooling', nextStepId: null, isCorrect: false, feedback: 'While IV fluids are important, COOLING takes priority. The lethal damage from heat stroke is from the extreme temperature. Start cooling immediately while your partner establishes IV access.' },
          { text: 'Transport immediately without cooling', nextStepId: null, isCorrect: false, feedback: 'Transporting without cooling wastes critical time. Begin aggressive cooling ON SCENE and continue during transport. The goal is to reduce core temperature to below 39C (102F) as rapidly as possible.' },
        ],
      },
      'heat-step3': {
        id: 'heat-step3',
        narrative: 'You are cooling the patient with ice packs and wet sheets with fanning. The patient is unresponsive, breathing at 12/min, pulse is 140 and thready, BP is 80/50. What additional interventions are needed?',
        choices: [
          { text: 'Continue cooling, establish IV access with large-bore IV and give cold normal saline bolus, and provide high-flow oxygen', nextStepId: 'heat-step4', isCorrect: true, feedback: 'Correct! Continue aggressive cooling, establish IV access (the patient is hypotensive and tachycardic), give cold IV fluid bolus, and provide high-flow oxygen. Transport emergently.' },
          { text: 'Stop cooling if the patient starts shivering', nextStepId: null, isCorrect: false, feedback: 'If shivering occurs during cooling, do NOT stop cooling. Shivering generates heat. Consider giving a mild sedative per protocol while continuing cooling.' },
        ],
      },
      'heat-step4': {
        id: 'heat-step4',
        narrative: "During transport, the patient's temperature drops to 39.5C (103F). His mental status remains unchanged - still unresponsive. What does this indicate?",
        choices: [
          { text: 'The cooling is not working - stop cooling', nextStepId: null, isCorrect: false, feedback: 'The temperature HAS dropped from 41.5C to 39.5C, so cooling IS working. Continue cooling until the temperature reaches 39C (102F), then reduce cooling to avoid hypothermia.' },
          { text: 'The patient has improved temperature but may have sustained brain damage from the prolonged hyperthermia - continue monitoring and cooling to 39C, transport emergently', nextStepId: null, isCorrect: true, feedback: 'Correct! The temperature is dropping, but persistent unconsciousness suggests possible neurological damage from sustained hyperthermia. Continue cooling to 39C, monitor vitals, and transport emergently. Prolonged heat stroke can cause multi-organ failure, DIC, and brain damage.' },
        ],
      },
    },
    summary: 'This scenario covered differentiating heat exhaustion from heat stroke, the critical importance of immediate aggressive cooling, and the management of heat stroke complications. Heat stroke = altered mental status + hot/dry skin + environmental exposure.',
    keyLearningPoints: [
      'Heat exhaustion: sweating, cool skin, conscious - fluids and rest',
      'Heat stroke: hot/dry skin + altered mental status - LIFE-THREATENING emergency',
      'The absence of sweating in heat exposure = thermoregulatory failure = heat stroke',
      'AGGRESSIVE COOLING is the #1 priority for heat stroke',
      'Cooling methods: ice packs (neck, axillae, groin), wet sheets + fanning, cold IV fluids',
      'Do NOT delay cooling for transport - cool on scene and continue during transport',
      'Target: reduce core temp to 39C (102F) as rapidly as possible',
      'If shivering occurs during cooling, do NOT stop - consider sedation per protocol',
      'Persistent unconsciousness after cooling suggests possible brain damage',
    ],
  },
];