import type { BasketballChapter } from './types';

export const basketballData = {
  headline: 'Athletic Discipline & The Court',
  subheadline: 'How competitive basketball shaped my understanding of pressure, teamwork, failure, and self-directed improvement.',
  overview: 'I started playing basketball in Class 10. What initially began as an activity encouraged by family due to my height quickly evolved into a core part of my identity—a rigorous arena where effort and deficits are immediately visible, and where excuses have no place.',
  chapters: [
    {
      id: 'origins',
      period: 'Class 10',
      title: 'Discovering the Game & Confronting the Basics',
      summary: 'Initially placed at center because of my height, while actively desiring to learn guard and forward mechanics.',
      roleOrPosition: 'Center (Transitioning to Wing / Guard)',
      strengths: ['Shot-blocking instinct', 'Interior defense', 'Relentless motor'],
      honestWeaknesses: ['Dribbling in traffic', 'Outside shooting consistency', 'Physical mass'],
      keyTakeaways: [
        'Natural height provides an initial opportunity, but skill and footwork require deliberate daily practice.',
        'Spending 2–3 hours daily on the court created a sanctuary of intense focus and resilience.',
      ],
    },
    {
      id: 'plasana-district',
      period: 'Class 11 (August 2024)',
      title: 'Plasana District Tournament: Third Place & Harsh Truths',
      summary: 'Competing in my first inter-school district tournament in Plasana, Rajasthan, finishing 3rd.',
      roleOrPosition: 'Defensive Anchor',
      strengths: ['Rim protection', 'Communication', 'Rebounding effort'],
      honestWeaknesses: ['Creating my own shot', 'Ball-handling under full-court press'],
      keyTakeaways: [
        'Defensive utility alone does not make a complete basketball player.',
        'A pivotal conversation with my mother: either accept the harsh reality of what is needed and put in the work, or step away. I chose to put in the work.',
      ],
    },
    {
      id: 'captaincy',
      period: 'Class 12',
      title: 'U19 Captaincy & Junior Mentorship',
      summary: 'Selected as school captain, organizing team culture, leading warmups, and guiding junior players.',
      roleOrPosition: 'Team Captain',
      strengths: ['Leadership by example', 'Court vision', 'Defensive playcalling', 'Arriving 30 mins early'],
      honestWeaknesses: ['Shooting mechanics follow-through consistency', 'Half-court offensive spacing'],
      keyTakeaways: [
        'Leadership is earned in the quiet moments before official practice starts: teaching fundamentals to juniors.',
        'True team culture means demanding accountability while supporting your teammates when shots don\'t fall.',
      ],
    },
    {
      id: 'rebuilding',
      period: 'Gap Year & Beyond',
      title: 'Physical Recovery, Guard Mechanics & Conditioning',
      summary: 'Rehabilitating from back discomfort and refining ball handling and shooting form.',
      roleOrPosition: 'Guard / Wing Development',
      strengths: ['Self-directed training discipline', 'Conditioning baseline', 'Film study'],
      honestWeaknesses: ['In-game playmaking reads against collegiate defenders'],
      keyTakeaways: [
        'Without a personal trainer, development must be fiercely self-directed.',
        'The court remains an enduring school of character, discipline, and physical mastery.',
      ],
    },
  ] as BasketballChapter[],
  metricsAndStatsNote: 'Honest athletic record: No inflated stat sheets or claimed titles. Documented 3rd place finish at District Tournament (Plasana, 2024) and Class 12 U19 Captaincy. All individual development has been predominantly self-directed.',
};
