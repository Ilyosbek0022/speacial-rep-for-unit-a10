import { Section } from './types';

export const TEST_DATA: Section[] = [
  {
    id: 'grammar-1',
    title: 'Grammar',
    instruction: '1 Underline and correct the mistakes in the sentences.',
    questions: [
      { id: 'g1-1', type: 'fill', instruction: '', text: '1 I would loving to visit the US. Answer: [blank]', correctAnswers: ['love'], isExample: true },
      { id: 'g1-2', type: 'fill', instruction: '', text: '2 Do you like to watch a film this evening? Answer: [blank]', correctAnswers: ['Would you like'] },
      { id: 'g1-3', type: 'fill', instruction: '', text: '3 Jon would loving to speak French. Answer: [blank]', correctAnswers: ['would love'] },
      { id: 'g1-4', type: 'fill', instruction: '', text: '4 Where would you like living? Answer: [blank]', correctAnswers: ['to live'] },
      { id: 'g1-5', type: 'fill', instruction: '', text: '5 Linda is like to go to the cinema. Answer: [blank]', correctAnswers: ['would like'] },
      { id: 'g1-6', type: 'fill', instruction: '', text: '6 A: Would you like to be a teacher? B: No, I would. Answer: [blank]', correctAnswers: ['wouldn’t', 'would not'] },
      { id: 'g1-7', type: 'fill', instruction: '', text: '7 They would to love to sing songs. Answer: [blank]', correctAnswers: ['would love'] },
    ]
  },
  {
    id: 'grammar-2',
    title: 'Grammar',
    instruction: '2 Complete the sentences with going to and the verbs in brackets.',
    questions: [
      { id: 'g2-1', type: 'fill', instruction: '', text: '1 My sister is going to study (study) English at university.', correctAnswers: ['is going to study'], isExample: true },
      { id: 'g2-2', type: 'fill', instruction: '', text: '2 They [blank] (dance) a lot at Zara’s birthday party next week.', correctAnswers: ['are going to dance'] },
      { id: 'g2-3', type: 'fill', instruction: '', text: '3 Phil and Andy [blank] (not play) tennis in the park tomorrow.', correctAnswers: ['are not going to play', 'aren’t going to play'] },
      { id: 'g2-4', type: 'fill', instruction: '', text: '4 William [blank] (visit) his grandparents tomorrow.', correctAnswers: ['is going to visit'] },
      { id: 'g2-5', type: 'fill', instruction: '', text: '5 Next month, we [blank] (buy) a new car.', correctAnswers: ['are going to buy'] },
      { id: 'g2-6', type: 'fill', instruction: '', text: '6 Ellie [blank] (draw) a picture of me on Saturday.', correctAnswers: ['is going to draw'] },
      { id: 'g2-7', type: 'fill', instruction: '', text: '7 Tonight, I [blank] (eat) pasta and salad.', correctAnswers: ['am going to eat', '’m going to eat'] },
      { id: 'g2-8', type: 'fill', instruction: '', text: '8 He [blank] (not go) shopping next week because he doesn’t have any money.', correctAnswers: ['is not going to go', 'isn’t going to go'] },
    ]
  },
  {
    id: 'grammar-3',
    title: 'Grammar',
    instruction: '3 Make questions with going to and the prompts.',
    questions: [
      { id: 'g3-1', type: 'order', instruction: '1 you / Paris / on holiday', words: ['you', 'Paris', 'on', 'holiday'], correctAnswers: ['Are you going to go to Paris on holiday?'], isExample: true },
      { id: 'g3-2', type: 'order', instruction: '2 what / they / do / tomorrow', words: ['what', 'they', 'do', 'tomorrow'], correctAnswers: ['What are they going to do tomorrow?'] },
      { id: 'g3-3', type: 'order', instruction: '3 Emma / make / a cake', words: ['Emma', 'make', 'a', 'cake'], correctAnswers: ['Is Emma going to make a cake?'] },
      { id: 'g3-4', type: 'order', instruction: '4 When / we / eat / dinner', words: ['When', 'we', 'eat', 'dinner'], correctAnswers: ['When are we going to eat dinner?'] },
      { id: 'g3-5', type: 'order', instruction: '5 Are / they / buy / snacks', words: ['Are', 'they', 'buy', 'snacks'], correctAnswers: ['Are they going to buy snacks?'] },
      { id: 'g3-6', type: 'order', instruction: '6 it / be / a big party', words: ['it', 'be', 'a', 'big', 'party'], correctAnswers: ['Is it going to be a big party?'] },
      { id: 'g3-7', type: 'order', instruction: '7 Where / you / stay / in New York', words: ['Where', 'you', 'stay', 'in', 'New', 'York'], correctAnswers: ['Where are you going to stay in New York?'] },
      { id: 'g3-8', type: 'order', instruction: '8 he / visit / you / next month', words: ['he', 'visit', 'you', 'next', 'month'], correctAnswers: ['Is he going to visit you next month?'] },
    ]
  },
  {
    id: 'vocabulary-4',
    title: 'Vocabulary',
    instruction: '4 Choose the correct alternatives.',
    questions: [
      { id: 'v4-1', type: 'choice', instruction: '1 Let’s start / join the walking club.', options: ['start', 'join'], correctAnswers: ['join'], isExample: true },
      { id: 'v4-2', type: 'choice', instruction: '2 David wants to spend / make more time with his brother.', options: ['spend', 'make'], correctAnswers: ['spend'] },
      { id: 'v4-3', type: 'choice', instruction: '3 Next year, I’m going to build / move to Australia.', options: ['build', 'move'], correctAnswers: ['move'] },
      { id: 'v4-4', type: 'choice', instruction: '4 Anna and Sophie are going to have / start a design company.', options: ['have', 'start'], correctAnswers: ['start'] },
      { id: 'v4-5', type: 'choice', instruction: '5 I’m going to build / try a table for the kitchen.', options: ['build', 'try'], correctAnswers: ['build'] },
      { id: 'v4-6', type: 'choice', instruction: '6 Josie would like to make / try a new hobby.', options: ['make', 'try'], correctAnswers: ['try'] },
      { id: 'v4-7', type: 'choice', instruction: '7 They want to sell / change their house.', options: ['sell', 'change'], correctAnswers: ['sell'] },
      { id: 'v4-8', type: 'choice', instruction: '8 Ali would love to start / have children.', options: ['start', 'have'], correctAnswers: ['have'] },
    ]
  },
  {
    id: 'vocabulary-5',
    title: 'Vocabulary',
    instruction: '5 Complete the sentences with the correct word. The first letter is given.',
    questions: [
      { id: 'v5-1', type: 'spelling', clue: 'S e p t e m b e r', instruction: '1 School starts in September.', correctAnswers: ['September'], isExample: true },
      { id: 'v5-2', type: 'spelling', clue: 's _ _ _ _ _ _ _ _ _', instruction: '2 Jan is going to make some [blank] for lunch.', correctAnswers: ['sandwiches'] },
      { id: 'v5-3', type: 'spelling', clue: 'd _ _ _ _ _ _', instruction: '3 After dinner, we are going to eat a [blank].', correctAnswers: ['dessert'] },
      { id: 'v5-4', type: 'spelling', clue: 'w _ _ _ _ _', instruction: '4 It’s very cold here in the [blank].', correctAnswers: ['winter'] },
      { id: 'v5-5', type: 'spelling', clue: 'f _ _ _ _', instruction: '5 Eat a lot of [blank]. It’s good for you.', correctAnswers: ['fruit'] },
      { id: 'v5-6', type: 'spelling', clue: 'a _ _ _ _ _', instruction: '6 This tree is red in [blank].', correctAnswers: ['autumn'] },
      { id: 'v5-7', type: 'spelling', clue: 'F _ _ _ _ _ _ _', instruction: '7 My birthday is in [blank].', correctAnswers: ['February'] },
      { id: 'v5-8', type: 'spelling', clue: 's _ _ _ _ _', instruction: '8 There are lots of flowers in [blank].', correctAnswers: ['spring'] },
    ]
  },
  {
    id: 'vocabulary-6',
    title: 'Vocabulary',
    instruction: '6 Choose the correct word, a or b.',
    questions: [
      { id: 'v6-1', type: 'choice', instruction: '1 We’re going to go on holiday [blank] the summer.', options: ['in', 'on'], correctAnswers: ['in'], isExample: true },
      { id: 'v6-2', type: 'choice', instruction: '2 I’m going to go to Spain [blank] week.', options: ['for', 'next'], correctAnswers: ['next'] },
      { id: 'v6-3', type: 'choice', instruction: '3 Jana is going to come and stay [blank] June.', options: ['on', 'in'], correctAnswers: ['in'] },
      { id: 'v6-4', type: 'choice', instruction: '4 Helen is going to go to Japan [blank] two months.', options: ['for', 'on'], correctAnswers: ['for'] },
      { id: 'v6-5', type: 'choice', instruction: '5 Adam’s last day at university is [blank] Friday.', options: ['on', 'at'], correctAnswers: ['on'] },
      { id: 'v6-6', type: 'choice', instruction: '6 Mira and Jack are going to stay [blank] 4th July.', options: ['on', 'in'], correctAnswers: ['on'] },
      { id: 'v6-7', type: 'choice', instruction: '7 Peter and Jack are going to go to Italy [blank] month.', options: ['in', 'next'], correctAnswers: ['next'] },
    ]
  },
  {
    id: 'function-7',
    title: 'Function',
    instruction: '7 Complete the conversations with the words in the box.',
    options: ['because', 'can’t', 'come', 'great', 'have', 'like', 'love', 'me', 'Sorry', 'Would', 'would'],
    questions: [
      { id: 'f7-1', type: 'fill', instruction: '', text: 'A: I’m going to have a birthday party next Saturday. 1 [blank] you 2 [blank] to come?', correctAnswers: ['Would', 'like'], isExample: true },
      { id: 'f7-2', type: 'fill', instruction: '', text: 'B: That 3 [blank] be 4 [blank]!', correctAnswers: ['would', 'great'] },
      { id: 'f7-3', type: 'fill', instruction: '', text: 'A: Would you like to 5 [blank] dinner with us this weekend?', correctAnswers: ['have'] },
      { id: 'f7-4', type: 'fill', instruction: '', text: 'B: I’d 6 [blank] to, thanks.', correctAnswers: ['love'] },
      { id: 'f7-5', type: 'fill', instruction: '', text: 'A: We’re going to watch a football match tonight. Would you like to 7 [blank] with us?', correctAnswers: ['come'] },
      { id: 'f7-6', type: 'fill', instruction: '', text: 'B: 8 [blank], I 9 [blank] because I work in the evenings.', correctAnswers: ['Sorry', 'can’t'] },
      { id: 'f7-7', type: 'fill', instruction: '', text: 'A: I’d like to try the new Japanese restaurant on Saturday. Would you like to come with 10 [blank]?', correctAnswers: ['me'] },
      { id: 'f7-8', type: 'fill', instruction: '', text: 'B: Thank you, but I can’t 11 [blank] I’m busy.', correctAnswers: ['because'], points: 2 },
    ]
  }
];
