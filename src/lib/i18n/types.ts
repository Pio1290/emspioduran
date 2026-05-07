export type Language = 'en' | 'fil';

export interface Translations {
  // App Shell
  app: {
    title: string;
    online: string;
    offline: string;
    loading: string;
    more: string;
    installApp: string;
    studyOffline: string;
  };

  // Navigation
  nav: {
    home: string;
    assess: string;
    exam: string;
    scenarios: string;
    daily: string;
    acronyms: string;
    studyPlanner: string;
    calculator: string;
    caseStudies: string;
    procedures: string;
    studyReview: string;
    studyTimer: string;
    drugReference: string;
    simulations: string;
    studyStats: string;
    leaderboard: string;
    bookmarks: string;
    progress: string;
    radio: string;
    settings: string;
  };

  // Home Page
  home: {
    goodMorning: string;
    goodAfternoon: string;
    goodEvening: string;
    greeting: string;
    subtitle: string;
    offlineNotice: string;
    answered: string;
    questionsTotal: string;
    accuracy: string;
    correct: string;
    streak: string;
    day: string;
    days: string;
    studyTime: string;
    totalTime: string;
    continueWhereLeftOff: string;
    lastStudied: string;
    dailyChallenge: string;
    todayCompleted: string;
    todayAwaits: string;
    dayStreak: string;
    bookmarkedQuestions: string;
    questionsSaved: string;
    saveQuestionsLater: string;
    quickActions: string;
    startAssessment: string;
    testYourKnowledge: string;
    preHospitalScenarios: string;
    practiceDecisionMaking: string;
    emsAcronyms: string;
    learnKeyAbbreviations: string;
    radioComms: string;
    communicationProtocols: string;
    examReadiness: string;
    wellPrepared: string;
    almostThere: string;
    morePracticeNeeded: string;
    justGettingStarted: string;
    outstanding: string;
    veryGood: string;
    good: string;
    fair: string;
    needsWork: string;
    todaysProgress: string;
    dailyGoal: string;
    categoryProgress: string;
    attempted: string;
    noQuestionsYet: string;
    achievements: string;
    viewAll: string;
    unlocked: string;
    startAnswering: string;
    startAssessment: string;
    installOffline: string;
    studyAnywhere: string;
    install: string;
  };

  // Settings Page
  settings: {
    title: string;
    subtitle: string;
    futureEmt: string;
    appSubtitle: string;
    questions: string;
    dayStreak: string;
    studyTime: string;
    appearance: string;
    darkMode: string;
    easyOnEyes: string;
    brightAndClear: string;
    questionFontSize: string;
    adjustTextSize: string;
    small: string;
    medium: string;
    large: string;
    studyPreferences: string;
    studyReminder: string;
    dailyReminderAt: string;
    getReminded: string;
    reminderTime: string;
    appSettings: string;
    connectionStatus: string;
    onlineAllFeatures: string;
    offlineCached: string;
    offlineSupport: string;
    contentCached: string;
    cachingInProgress: string;
    ready: string;
    pending: string;
    restartTour: string;
    replayOnboarding: string;
    restart: string;
    installApp: string;
    installedOnDevice: string;
    installForOffline: string;
    openSupportedBrowser: string;
    dataManagement: string;
    lastBackup: string;
    exportData: string;
    downloadBackup: string;
    export: string;
    importData: string;
    restoreBackup: string;
    import: string;
    resetAchievements: string;
    clearAllProgress: string;
    reset: string;
    themePreview: string;
    light: string;
    dark: string;
    whatsNew: string;
    about: string;
    appName: string;
    version: string;
    answeredCount: string;
    scenariosCompleted: string;
    studyTimeMinutes: string;
    minutes: string;
    appDescription: string;
    credits: string;
    builtForFilipino: string;
    backupSuccessful: string;
    exportSuccess: string;
    exportFailed: string;
    importFailed: string;
    invalidFile: string;
    invalidBackup: string;
    readError: string;
    resetAllAchievements: string;
    resetWarning: string;
    cancel: string;
    resetAchievementsBtn: string;
    restoreBackupData: string;
    restoreWarning: string;
    backupContains: string;
    restoreBackupBtn: string;
    language: string;
    languageDesc: string;
    english: string;
    filipino: string;
    filipinoTagalog: string;
  };

  // Self Assessment
  assessment: {
    title: string;
    subtitle: string;
    practiceMode: string;
    timedMode: string;
    reviewMode: string;
    practiceDesc: string;
    timedDesc: string;
    reviewDesc: string;
    selectCategories: string;
    selectDifficulty: string;
    easy: string;
    medium: string;
    hard: string;
    allCategories: string;
    startAssessment: string;
    questionOf: string;
    previous: string;
    next: string;
    submit: string;
    finishAssessment: string;
    correct: string;
    incorrect: string;
    yourAnswer: string;
    correctAnswer: string;
    explanation: string;
    timeRemaining: string;
    results: string;
    score: string;
    accuracy: string;
    timeTaken: string;
    reviewMistakes: string;
    retake: string;
    backToHome: string;
    bookmarkQuestion: string;
    bookmarked: string;
    sure: string;
    maybe: string;
    guess: string;
    rateConfidence: string;
    weakAreaFocus: string;
    weakAreaDesc: string;
    startFocus: string;
    noWeakAreas: string;
    noWeakAreasDesc: string;
    true: string;
    false: string;
    scenario: string;
  };

  // Scenarios
  scenarios: {
    title: string;
    subtitle: string;
    start: string;
    restart: string;
    nextStep: string;
    correctChoice: string;
    incorrectChoice: string;
    completed: string;
    score: string;
    feedback: string;
    tryAgain: string;
    backToScenarios: string;
    scenarioComplete: string;
    scenarioCompleteDesc: string;
    points: string;
    outOf: string;
    shareResults: string;
    review: string;
  };

  // Acronyms
  acronyms: {
    title: string;
    subtitle: string;
    search: string;
    filter: string;
    all: string;
    meaning: string;
    category: string;
    flashcardMode: string;
    smartReview: string;
    know: string;
    dontKnow: string;
    shuffle: string;
    next: string;
    flipToReveal: string;
    dueForReview: string;
    cardsReviewed: string;
    noDueCards: string;
    noDueCardsDesc: string;
    reviewNow: string;
  };

  // Radio Guide
  radio: {
    title: string;
    subtitle: string;
    protocols: string;
    phoneticAlphabet: string;
    terms: string;
    examples: string;
    play: string;
    playAll: string;
    stop: string;
    speaker: string;
  };

  // Progress
  progress: {
    title: string;
    subtitle: string;
    overallAccuracy: string;
    questionsAnswered: string;
    correctAnswers: string;
    studyStreak: string;
    totalStudyTime: string;
    studyStreakCalendar: string;
    weeklyActivity: string;
    performanceTrend: string;
    improving: string;
    stable: string;
    declining: string;
    milestones: string;
    nextMilestone: string;
    difficultyBreakdown: string;
    gradeCard: string;
    outstanding: string;
    veryGood: string;
    good: string;
    fair: string;
    needsImprovement: string;
    recommendations: string;
  };

  // Daily Challenge
  daily: {
    title: string;
    subtitle: string;
    startChallenge: string;
    completed: string;
    starRating: string;
    perfectScore: string;
    greatJob: string;
    keepPracticing: string;
    tryAgain: string;
    streak: string;
  };

  // Bookmarks
  bookmarks: {
    title: string;
    subtitle: string;
    noBookmarks: string;
    noBookmarksDesc: string;
    remove: string;
    startAssessment: string;
  };

  // Achievements
  achievements: {
    title: string;
    subtitle: string;
    unlocked: string;
    locked: string;
    progress: string;
    categories: string;
  };

  // Study Review
  studyReview: {
    title: string;
    subtitle: string;
    search: string;
    expandAll: string;
    collapseAll: string;
    filter: string;
  };

  // Practice Exam
  exam: {
    title: string;
    subtitle: string;
    startExam: string;
    timeLimit: string;
    questions: string;
    passingScore: string;
    examComplete: string;
    passed: string;
    failed: string;
    review: string;
  };

  // Procedures
  procedures: {
    title: string;
    subtitle: string;
    practice: string;
    completed: string;
    steps: string;
  };

  // Study Timer
  timer: {
    title: string;
    subtitle: string;
    focus: string;
    shortBreak: string;
    longBreak: string;
    start: string;
    pause: string;
    reset: string;
    sessions: string;
  };

  // Drug Reference
  drugs: {
    title: string;
    subtitle: string;
    search: string;
    category: string;
    indications: string;
    contraindications: string;
    dosage: string;
    sideEffects: string;
    notes: string;
    bookmark: string;
  };

  // Study Planner
  planner: {
    title: string;
    subtitle: string;
    weekly: string;
    monthly: string;
    addTask: string;
    templates: string;
    today: string;
    completed: string;
    pending: string;
  };

  // Leaderboard
  leaderboard: {
    title: string;
    subtitle: string;
    rank: string;
    score: string;
    time: string;
    personalBest: string;
  };

  // Study Stats
  stats: {
    title: string;
    subtitle: string;
    heatmap: string;
    radar: string;
    trend: string;
  };

  // EMS Calculator
  calculator: {
    title: string;
    subtitle: string;
    calculate: string;
    result: string;
  };

  // Case Studies
  caseStudies: {
    title: string;
    subtitle: string;
    vitalSigns: string;
    assessment: string;
    treatment: string;
  };

  // Procedure Simulation
  simulation: {
    title: string;
    subtitle: string;
    startSimulation: string;
    nextStep: string;
    correct: string;
    incorrect: string;
    tryAgain: string;
  };

  // Onboarding
  onboarding: {
    welcome: string;
    welcomeDesc: string;
    assess: string;
    assessDesc: string;
    scenarios: string;
    scenariosDesc: string;
    study: string;
    studyDesc: string;
    ready: string;
    readyDesc: string;
    getStarted: string;
    skip: string;
    next: string;
    back: string;
  };

  // Common
  common: {
    loading: string;
    error: string;
    retry: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    close: string;
    confirm: string;
    yes: string;
    no: string;
    ok: string;
    back: string;
    done: string;
    search: string;
    filter: string;
    sort: string;
    noResults: string;
    comingSoon: string;
  };
}
