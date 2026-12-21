/*
 * SyncFlow study — researcher configuration
 * -----------------------------------------
 * Edit ONLY this file before piloting / launching.
 *
 * Language: 'en' (English — matches latest Chapter 3 methodology) or 'id' (Bahasa Indonesia).
 *           Respondents can also be sent direct ?lang=en or ?lang=id links.
 *
 * Cell map (2 x 2 between-subjects — matches Live Google Doc & Chapter 3 Table 3.2):
 *   1 = AI-Only  x Low complexity
 *   2 = AI-First x Low complexity   (human specialist available)
 *   3 = AI-Only  x High complexity
 *   4 = AI-First x High complexity  (human specialist available)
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
   * One Google Form per cell (numbered 1–4 to match Chapter 3 Table 3.2).
   * Paste each form's "Send > link" URL (https://docs.google.com/forms/d/e/.../viewform).
   *
   * Optional pre-fill: if a form has short-answer fields for these values,
   * paste their entry keys (e.g. 'entry.123456789'). Leave '' to skip.
   *   responseId      -> random anonymous participation code (SF-XXXXXX)
   *   scenarioSec     -> seconds spent on the SyncFlow workspace + chat screen
   *   totalSimSec     -> seconds from Consent click to Handoff screen
   *   escalation      -> 'Yes' / 'No' (or 'Ya' / 'Tidak' in ID mode)
   *   escalationStage -> when they escalated: replied / ended / none
   */
  forms: {
    1: { url: 'PASTE_GOOGLE_FORM_URL_CELL_1', prefill: { responseId: '', scenarioSec: '', totalSimSec: '', escalation: '', escalationStage: '' } },
    2: { url: 'PASTE_GOOGLE_FORM_URL_CELL_2', prefill: { responseId: '', scenarioSec: '', totalSimSec: '', escalation: '', escalationStage: '' } },
    3: { url: 'PASTE_GOOGLE_FORM_URL_CELL_3', prefill: { responseId: '', scenarioSec: '', totalSimSec: '', escalation: '', escalationStage: '' } },
    4: { url: 'PASTE_GOOGLE_FORM_URL_CELL_4', prefill: { responseId: '', scenarioSec: '', totalSimSec: '', escalation: '', escalationStage: '' } }
  },

  // Show a "Return to chat" option in the human-specialist pop-up
  // (protects against accidental taps). Set false to make the tap final.
  allowReturnFromEscalation: true,

  // Chat pacing in milliseconds (identical across all four cells).
  timing: {
    typingPlanMs: 1600,
    typingClosingMs: 1200,
    endCardDelayMs: 900
  },

  // Bumped to v2 after aligning Cell 2 & Cell 3 numbering with Chapter 3 Table 3.2.
  // Bump again (e.g. v3) between pilot and main launch to reset stored assignments.
  storageKey: 'syncflow_study_v2'
};
