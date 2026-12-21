/*
 * SyncFlow study — researcher configuration
 * -----------------------------------------
 * Edit ONLY this file before piloting / launching.
 *
 * Language: 'en' (English — matches latest Chapter 3 methodology) or 'id' (Bahasa Indonesia).
 *           Researchers can also override via ?cell=1&lang=en or ?cell=1&lang=id.
 *
 * Cell map (2 x 2 between-subjects):
 *   1 = AI-Only  x Low complexity
 *   2 = AI-Only  x High complexity
 *   3 = AI-First x Low complexity   (human specialist available)
 *   4 = AI-First x High complexity  (human specialist available)
 *   NOTE: Check Recommendation #1 in our chat — your live Google Doc Table 3.2
 *         lists Cell 2 = AI-First x Low and Cell 3 = AI-Only x High. Confirm
 *         which numbering you want before pasting your 4 Google Form URLs!
 */
window.SYNCFLOW_CONFIG = {
  lang: 'en',

  researcher: {
    name: '[Researcher Name]',
    supervisor: 'Prof. Pajaree [Full Name]',
    program: 'Strategic Management & Leadership, Ritsumeikan Asia Pacific University (APU), Japan',
    email: '[researcher@apu.ac.jp]'
  },

  /*
   * One Google Form per cell. Paste each form's "Send > link" URL
   * (https://docs.google.com/forms/d/e/.../viewform).
   *
   * Optional pre-fill: if a form has short-answer fields for these values,
   * paste their entry keys (e.g. 'entry.123456789'). Leave '' to skip.
   *   responseId      -> random participation code (SF-XXXXXX)
   *   escalation      -> 'Yes' / 'No' (or 'Ya' / 'Tidak' in ID mode)
   *   escalationStage -> when they tapped it: before_send / typing / replied / ended
   */
  forms: {
    1: { url: 'PASTE_GOOGLE_FORM_URL_CELL_1', prefill: { responseId: '', escalation: '', escalationStage: '' } },
    2: { url: 'PASTE_GOOGLE_FORM_URL_CELL_2', prefill: { responseId: '', escalation: '', escalationStage: '' } },
    3: { url: 'PASTE_GOOGLE_FORM_URL_CELL_3', prefill: { responseId: '', escalation: '', escalationStage: '' } },
    4: { url: 'PASTE_GOOGLE_FORM_URL_CELL_4', prefill: { responseId: '', escalation: '', escalationStage: '' } }
  },

  // Show a "Back to chat" option in the human-specialist pop-up
  // (protects against accidental taps). Set false to make the tap final.
  allowReturnFromEscalation: true,

  // Chat pacing in milliseconds (identical across all four cells).
  timing: {
    typingPlanMs: 1600,
    typingClosingMs: 1200,
    endCardDelayMs: 900
  },

  // Change the version suffix to force fresh random assignment
  // (e.g. after the pilot, before the main data collection).
  storageKey: 'syncflow_study_v1'
};
