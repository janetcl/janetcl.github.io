// 30 Verified US Survivor Trivia Questions

export const TRIVIA_QUESTIONS = [
  {
    id: 'q1',
    category: 'Classic Seasons',
    difficulty: 'Castaway',
    question: 'Who won the first season, Survivor: Borneo, in 2000?',
    options: ['Kelly Wiglesworth', 'Richard Hatch', 'Rudy Boesch', 'Sue Hawk'],
    answer: 1,
    fact: 'Richard Hatch beat Kelly Wiglesworth 4–3 after putting together the Tagi Four alliance.'
  },
  {
    id: 'q2',
    category: 'Records & Numbers',
    difficulty: 'Castaway',
    question: 'Which season is the longest US Survivor season ever filmed at 42 days?',
    options: ['Survivor: Borneo', 'Survivor: The Australian Outback', 'Survivor: Africa', 'Survivor: Palau'],
    answer: 1,
    fact: 'The Australian Outback (S2) lasted 42 days instead of 39. Tina Wesson beat Colby Donaldson 4–3.'
  },
  {
    id: 'q3',
    category: 'Legendary Players',
    difficulty: 'Castaway',
    question: 'Who was the first two-time winner in US Survivor history?',
    options: ['Parvati Shallow', 'Rob Mariano', 'Sandra Diaz-Twine', 'Tony Vlachos'],
    answer: 2,
    fact: 'Sandra won Pearl Islands (S7) and Heroes vs. Villains (S20). Tony Vlachos later joined her in Winners at War (S40).'
  },
  {
    id: 'q4',
    category: 'Idols & Twists',
    difficulty: 'Castaway',
    question: 'Who gave up his Individual Immunity Necklace at Final 5 in Micronesia and got voted out right away?',
    options: ['Jason Siska', 'Erik Reichenbach', 'Ozzy Lusth', 'James Clement'],
    answer: 1,
    fact: 'The Black Widow Brigade talked Erik into handing his necklace to Natalie Bolton, then voted him out 4–1.'
  },
  {
    id: 'q5',
    category: 'Classic Seasons',
    difficulty: 'Castaway',
    question: 'Which season featured Jonny Fairplay’s "Dead Grandma" lie?',
    options: ['The Amazon', 'Pearl Islands', 'All-Stars', 'Panama'],
    answer: 1,
    fact: 'Fairplay arranged with his buddy Dan beforehand to claim his grandmother had died so the tribe would let him win the family visit reward.'
  },
  {
    id: 'q6',
    category: 'Idols & Twists',
    difficulty: 'Castaway',
    question: 'Which season introduced the very first Hidden Immunity Idol?',
    options: ['Palau (S10)', 'Guatemala (S11)', 'Cook Islands (S13)', 'Fiji (S14)'],
    answer: 1,
    fact: 'Gary Hogeboom found the first idol in Guatemala (S11), back when it had to be played before the vote.'
  },
  {
    id: 'q7',
    category: 'Records & Numbers',
    difficulty: 'Castaway',
    question: 'Which country has hosted every US Survivor season since Season 33?',
    options: ['Samoa', 'Nicaragua', 'Fiji', 'Philippines'],
    answer: 2,
    fact: 'Survivor has stayed in Fiji’s Mamanuca Islands since Season 33, plus an earlier trip in Season 14.'
  },
  {
    id: 'q8',
    category: 'New Era & 50',
    difficulty: 'Castaway',
    question: 'How many days long is a "New Era" Survivor season (S41 onward)?',
    options: ['21 days', '26 days', '30 days', '39 days'],
    answer: 1,
    fact: 'Starting with Survivor 41 in 2021, production shortened the game from 39 days to 26.'
  },
  {
    id: 'q9',
    category: 'Tribal Council History',
    difficulty: 'Superfan',
    question: 'Who is the only castaway to attend every single Tribal Council of their season and win?',
    options: ['Stephenie LaGrossa', 'Denise Stapley', 'Natalie Anderson', 'Michele Fitzgerald'],
    answer: 1,
    fact: 'Denise survived all four Matsing losses and every Tribal Council after that in Philippines (S25) to win 6–1–1.'
  },
  {
    id: 'q10',
    category: 'Records & Numbers',
    difficulty: 'Superfan',
    question: 'Who played the first "Perfect Game" (zero votes against + unanimous jury win)?',
    options: ['Earl Cole', 'Tom Westman', 'J.T. Thomas', 'Kim Spradlin'],
    answer: 2,
    fact: 'J.T. Thomas did it first in Tocantins (S18), and John Cochran matched it in Caramoan (S26).'
  },
  {
    id: 'q11',
    category: 'Tribal Council History',
    difficulty: 'Superfan',
    question: 'Which season ended in the only tie vote at Final Tribal Council?',
    options: ['Cook Islands (S13)', 'Micronesia (S16)', 'Ghost Island (S36)', 'Survivor 45'],
    answer: 2,
    fact: 'Wendell Holland and Domenick Abbate tied 5–5–0, and 3rd-place finalist Laurel Johnson broke the tie for Wendell.'
  },
  {
    id: 'q12',
    category: 'Idols & Twists',
    difficulty: 'Superfan',
    question: 'In Survivor: China (S15), who was voted out with TWO Hidden Immunity Idols in his bag?',
    options: ['Todd Herzog', 'James Clement', 'Jean-Robert Bellande', 'Erik Huffman'],
    answer: 1,
    fact: 'With seven players left, James could have guaranteed Final 4 by playing both idols, but held on to them.'
  },
  {
    id: 'q13',
    category: 'Legendary Players',
    difficulty: 'Superfan',
    question: 'Who came up with the 3-2-1 plurality vote in Survivor: Panama?',
    options: ['Terry Deitz', 'Aras Baskauskas', 'Cirie Fields', 'Shane Powers'],
    answer: 2,
    fact: 'Cirie set up a 3-2-1 vote at Final 6 to blindside Courtney Marit.'
  },
  {
    id: 'q14',
    category: 'Records & Numbers',
    difficulty: 'Superfan',
    question: 'Who holds the US career record for Individual Immunity wins (9)?',
    options: ['Ozzy Lusth', 'Joe Anglim', 'Rob Mariano', 'Colby Donaldson'],
    answer: 2,
    fact: 'Boston Rob won 9 individual immunities across Marquesas, All-Stars, Heroes vs. Villains, and Redemption Island.'
  },
  {
    id: 'q15',
    category: 'Idols & Twists',
    difficulty: 'Superfan',
    question: 'In Heroes vs. Villains, which two players did Parvati protect with her double idol play?',
    options: ['Russell and Danielle', 'Sandra and Jerri', 'Amanda and Candice', 'Courtney and Sandra'],
    answer: 1,
    fact: 'Parvati guessed right that the Heroes were aiming at Jerri or Sandra, sending J.T. out with his own idol.'
  },
  {
    id: 'q16',
    category: 'Classic Seasons',
    difficulty: 'Superfan',
    question: 'Which Palau tribe lost every single Tribal Immunity Challenge until only one member was left?',
    options: ['Koror', 'Ulong', 'Matsing', 'Lulu'],
    answer: 1,
    fact: 'Stephenie LaGrossa was the last member of Ulong left before being absorbed straight into Koror.'
  },
  {
    id: 'q17',
    category: 'New Era & 50',
    difficulty: 'Superfan',
    question: 'Which Survivor 43 winner donated his entire $1,000,000 prize to veterans’ charities?',
    options: ['Owen Knight', 'Mike Gabler', 'Jesse Lopez', 'Cody Assenmacher'],
    answer: 1,
    fact: 'Mike Gabler won 7–1–0 and announced at the after-show that he was giving away the whole million in honor of his dad.'
  },
  {
    id: 'q18',
    category: 'New Era & 50',
    difficulty: 'Superfan',
    question: 'In Survivor 46, how many players got voted out with Hidden Immunity Idols in their pockets?',
    options: ['2', '3', '5', '7'],
    answer: 2,
    fact: 'Jem, Hunter, Tiffany, Venus, and Q all left with idols in their pockets — four of them back to back.'
  },
  {
    id: 'q19',
    category: 'New Era & 50',
    difficulty: 'Superfan',
    question: 'Who won Survivor 50: In the Hands of the Fans for $2 million?',
    options: ['Jonathan Young', 'Cirie Fields', 'Aubry Bracco', 'Joe Hunter'],
    answer: 2,
    fact: 'Ten years after finishing runner-up in Kaôh Rōng, Aubry Bracco won Survivor 50 by an 8–3–0 vote.'
  },
  {
    id: 'q20',
    category: 'Tribal Council History',
    difficulty: 'Superfan',
    question: 'Who was eliminated in Game Changers’ "Advantagegeddon" with zero votes cast against them?',
    options: ['Aubry Bracco', 'Cirie Fields', 'Andrea Boehlke', 'Tai Trang'],
    answer: 1,
    fact: 'Everyone else in the Final 6 had immunity or played an idol/Legacy Advantage, leaving Cirie as the only person eligible to go home.'
  },
  {
    id: 'q21',
    category: 'Legendary Players',
    difficulty: 'Jeff Probst Mode',
    question: 'Who was the first unanimous winner in US Survivor history (9–0–0)?',
    options: ['J.T. Thomas', 'Earl Cole', 'Jeremy Collins', 'John Cochran'],
    answer: 1,
    fact: 'Earl Cole swept the Fiji (S14) jury 9–0–0. One stray throwaway vote from Rita Verreos kept him from a Perfect Game.'
  },
  {
    id: 'q22',
    category: 'Idols & Twists',
    difficulty: 'Jeff Probst Mode',
    question: 'Who won Island of the Idols (S39) without winning an individual immunity, finding an idol, or visiting Island of the Idols?',
    options: ['Dean Kowalski', 'Tommy Sheehan', 'Nick Wilson', 'Wendell Holland'],
    answer: 1,
    fact: 'Tommy Sheehan won purely off alliances and social positioning.'
  },
  {
    id: 'q23',
    category: 'Tribal Council History',
    difficulty: 'Jeff Probst Mode',
    question: 'Which two players played idols at the Cambodia (S31) Final 6 to cause the first zero-valid-votes Tribal Council?',
    options: ['Spencer & Tasha', 'Kelley Wentworth & Jeremy Collins', 'Keith & Kimmi', 'Abi-Maria & Kelley'],
    answer: 1,
    fact: 'Wentworth canceled 3 votes and Jeremy canceled 3 votes, leading to a deadlocked revote and Kimmi going home.'
  },
  {
    id: 'q24',
    category: 'Records & Numbers',
    difficulty: 'Jeff Probst Mode',
    question: 'Who drew the "Purple Rock" at Final 4 in Marquesas despite getting zero votes?',
    options: ['Sean Rector', 'Paschal English', 'John Carroll', 'Hunter Ellis'],
    answer: 1,
    fact: 'Paschal English drew the purple rock. Production later admitted Final 4 ties should have gone to fire-making instead.'
  },
  {
    id: 'q25',
    category: 'New Era & 50',
    difficulty: 'Jeff Probst Mode',
    question: 'Who set the US Survivor record for the fastest Final 4 fire-making win (3:02) in Survivor 44?',
    options: ['Carson Garrett', 'Heidi Lagares-Greenblatt', 'Yam Yam Arocho', 'Carolyn Wiger'],
    answer: 1,
    fact: 'Heidi gave up her Final 4 immunity necklace to take on Carson in fire and burned through the rope in 3 minutes and 2 seconds.'
  },
  {
    id: 'q26',
    category: 'Classic Seasons',
    difficulty: 'Jeff Probst Mode',
    question: 'Who is the oldest Sole Survivor in US history (winning at age 57)?',
    options: ['Mike Gabler', 'Bob Crowley', 'Tom Westman', 'Tina Wesson'],
    answer: 1,
    fact: 'Physics teacher Bob Crowley won Gabon (S17) at 57 years old.'
  },
  {
    id: 'q27',
    category: 'Idols & Twists',
    difficulty: 'Jeff Probst Mode',
    question: 'In Survivor 47, why did Rachel LaMont play her Shot in the Dark even though she already had a Hidden Immunity Idol?',
    options: ['Her idol was expired', 'To read the tribe’s reactions and see if she needed her real idol', 'To win an Extra Vote', 'She left her idol at camp'],
    answer: 1,
    fact: 'Watching the tribe stay relaxed told Rachel she wasn’t the target, so she kept her real idol for later.'
  },
  {
    id: 'q28',
    category: 'Legendary Players',
    difficulty: 'Jeff Probst Mode',
    question: 'Which David vs. Goliath finalist created HBO’s "The White Lotus"?',
    options: ['Christian Hubicki', 'Nick Wilson', 'Mike White', 'Davie Rickenbacker'],
    answer: 2,
    fact: 'Mike White finished runner-up to Nick Wilson (7–3–0) and later put several Survivor alumni into cameos on The White Lotus.'
  },
  {
    id: 'q29',
    category: 'Records & Numbers',
    difficulty: 'Jeff Probst Mode',
    question: 'Who won Survivor: Nicaragua at age 21 to become the youngest Sole Survivor ever?',
    options: ['Jenna Morasca', 'Jud "Fabio" Birza', 'Sophie Clarke', 'Todd Herzog'],
    answer: 1,
    fact: 'Fabio won the final three immunities in Nicaragua and beat Chase Rice 5–4–0.'
  },
  {
    id: 'q30',
    category: 'Classic Seasons',
    difficulty: 'Jeff Probst Mode',
    question: 'Who said "It’s a f***ing stick!" after seeing Ozzy’s fake immunity idol in Micronesia?',
    options: ['Cirie Fields', 'Parvati Shallow', 'Eliza Orlins', 'Amanda Kimmel'],
    answer: 2,
    fact: 'Eliza immediately clocked Jason’s carved stick as a fake, then played it at Tribal anyway just to prove her point.'
  }
];
