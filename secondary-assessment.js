'use strict';

const SECONDARY_ASSESSMENT_SUMMARY = {
  id: 'secondary-assessment-summary',
  title: 'Secondary Assessment Summary',
  resources: [
    {href: '/resources/secondary-assessment.docx', label: 'Chapter 15 document', download: true},
    {href: '#secondary-deck-view', label: 'Chapter slides'},
    {href: 'https://pearson-a.akamaihd.net/thumbnail/audio/Pearson_Education/624/263/limmer14_ch15_128k.mp3', label: 'Chapter audio ↗', external: true}
  ],
  words: [
    'primary assessment', 'physical exam', 'patient history', 'vital signs',
    'sign', 'symptom', 'SAMPLE history', 'focused exam', 'baseline',
    'rapid physical exam', 'bystanders', 'mechanism of injury'
  ],
  lines: [
    ['The secondary assessment builds on the ', 0, ' and includes a ', 1, ', ', 2, ', and ', 3, '.'],
    ['An observable finding is a ', 4, '. Something the patient reports is a ', 5, '.'],
    ['For a responsive medical patient, gather a ', 6, ' and use the chief complaint to guide a ', 7, '.'],
    ['Record the first set of vital signs as a ', 8, ' for comparison with later readings.'],
    ['For an unresponsive medical patient, the chapter describes a ', 9, ' and initial vital signs, with history gathered from sources such as ', 10, '.'],
    ['For a trauma patient, the ', 11, ' helps guide the scope of the exam.']
  ]
};

function secondaryAssessmentStudy() {
  openChapterSummary(SECONDARY_ASSESSMENT_SUMMARY);
}
