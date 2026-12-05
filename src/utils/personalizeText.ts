import type { SceneType } from '../types/lesson';
import type { NarrationLang } from './speechNarration';

/**
 * Personalizes Bubu's dialogue in Self-Learning Mode so Bubu calls the student
 * naturally by name ("Lala, yuk jawab...", "Hai Lala! ...", "Keren banget, Lala!").
 */
export function personalizeStudentDialogue(
  text: string,
  studentName: string,
  sceneType: SceneType,
  hasInteraction: boolean,
  lang: NarrationLang = 'id-ID'
): string {
  const name = studentName.trim();
  if (!name) return text;

  // Avoid duplicating if the student's name already appears in the text
  const lowerText = text.toLowerCase();
  if (lowerText.includes(name.toLowerCase())) {
    return text;
  }

  if (lang === 'ja-JP') {
    if (hasInteraction || sceneType === 'question' || sceneType === 'activity') {
      return `${name}さん、答えてみよう！ ${text}`;
    }
    if (sceneType === 'completion') {
      return `すごいね、${name}さん！ ${text}`;
    }
    if (sceneType === 'intro') {
      return `${name}さん、こんにちは！ ${text}`;
    }
    return `${name}さん、${text}`;
  }

  if (lang === 'en-US') {
    if (hasInteraction || sceneType === 'question' || sceneType === 'activity') {
      return `${name}, your turn! ${text}`;
    }
    if (sceneType === 'completion') {
      return `Way to go, ${name}! ${text}`;
    }
    if (sceneType === 'intro') {
      return `Hi ${name}! ${text}`;
    }
    return `Hey ${name}, ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
  }

  // Indonesian personalization
  if (sceneType === 'intro') {
    // Replace generic Indonesian greeting openers cleanly when present
    const replaced = text.replace(
      /^(Halo|Hai|Yo),?\s+(penjelajah hebat|detektif cilik|penjelajah Nusantara|teman-teman Kelas \d+|sobat Kelas \d+|sobat sains Kelas \d+|tim sains Kelas \d+|sahabat)!\s*/i,
      `Hai ${name}! `
    );
    if (replaced !== text) return replaced;
    return `Hai ${name}! ${text}`;
  }

  if (sceneType === 'question') {
    return `${name}, yuk jawab pertanyaan ini ya! ${text}`;
  }

  if (sceneType === 'activity' || hasInteraction) {
    return `Giliran ${name} nih, bantu Bubu ya! ${text}`;
  }

  if (sceneType === 'completion') {
    return `Keren banget, ${name}! ${text}`;
  }

  if (sceneType === 'recap') {
    return `Nah ${name}, yuk kita ingat lagi! ${text}`;
  }

  if (sceneType === 'story') {
    return `Yuk simak cerita ini, ${name}! ${text}`;
  }

  return text;
}
