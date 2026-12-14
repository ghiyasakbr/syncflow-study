/*
 * SyncFlow study — researcher configuration
 * -----------------------------------------
 * Edit ONLY this file before piloting / launching.
 *
 * Cell map (2 x 2 between-subjects):
 *   1 = AI-Only  x Low complexity
 *   2 = AI-Only  x High complexity
 *   3 = AI-First x Low complexity   (human specialist available)
 *   4 = AI-First x High complexity  (human specialist available)
 */
window.SYNCFLOW_CONFIG = {
  researcher: {
    name: '[Nama Peneliti]',
    supervisor: 'Prof. Pajaree [nama lengkap]',
    program: 'Strategic Management & Leadership, Ritsumeikan Asia Pacific University (APU), Jepang',
    email: '[email peneliti]'
  },

  /*
   * One Google Form per cell. Paste each form's "Send > link" URL
   * (https://docs.google.com/forms/d/e/.../viewform).
   *
   * Optional pre-fill: if a form has short-answer fields for these values,
   * paste their entry keys (e.g. 'entry.123456789'). Leave '' to skip.
   *   responseId      -> random participation code (SF-XXXXXX)
   *   escalation      -> 'Ya' / 'Tidak' (did they leave via the human-specialist button?)
   *   escalationStage -> when they tapped it: before_send / typing / replied / ended
   */
  forms: {
    1: { url: 'PASTE_GOOGLE_FORM_URL_CELL_1', prefill: { responseId: '', escalation: '', escalationStage: '' } },
    2: { url: 'PASTE_GOOGLE_FORM_URL_CELL_2', prefill: { responseId: '', escalation: '', escalationStage: '' } },
    3: { url: 'PASTE_GOOGLE_FORM_URL_CELL_3', prefill: { responseId: '', escalation: '', escalationStage: '' } },
    4: { url: 'PASTE_GOOGLE_FORM_URL_CELL_4', prefill: { responseId: '', escalation: '', escalationStage: '' } }
  },

  // Show a "Kembali ke obrolan" option in the human-specialist pop-up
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
