// Script collections beyond the four-week plan. All originals, with invented characters and brands.
// Same format as scripts.js. "slots" replaces the usual three takes; each is a situation to play, not a feeling to show.
window.SCRIPTS = window.SCRIPTS.concat([
  // ---------- Animated movies ----------
  { id: '16', pack: 'movies', title: 'The Night Light', type: 'Heartfelt lead', level: 'Medium', wpm: 125, slot: 'character',
    to: 'The older toys in the donation box, who already know how this goes.',
    note: 'A small lamp being brave out loud. Play the hope, not the sadness. The audience will do the crying for you.',
    text: `Okay. Okay! So it’s a box. Boxes are *good*.| Boxes are how you get to places.

She’s probably just reorganizing. She does that. She’s *seven* now, she’s very organized.

She’ll need me tonight,| because of the closet. She doesn’t like the closet.

...She hasn’t *asked* about the closet in a while,| has she?` },
  { id: '17', pack: 'movies', title: 'Pickle, Assistant Dragon', type: 'Comic sidekick', level: 'Hard', wpm: 185, slot: 'character',
    to: 'A knight who has asked one simple question.',
    note: 'Fast, but every thought is new. Breathe where the slashes are or you won’t make it. Slam the brakes on the last line.',
    text: `Hi! Welcome! You’re here for the *dragon*. Great. Love that. Quick questions.| Do you have an appointment? Do you have a sword? Is it a *big* sword?

Because she’s had a day.| The sheep got out, the moat’s gone funny, and somebody, not naming names, me, dropped her good goblet in the lava.

So if you could come back Thursday?

She’s *behind* me,| isn’t she.` },
  { id: '18', pack: 'movies', title: 'Grandpa’s Boat', type: 'Wise older character', level: 'Hard', wpm: 110, slot: 'character',
    to: 'Your ten-year-old grandchild, on a dock, after a loss.',
    note: 'Don’t put on an old voice. Slow your thinking down instead, and let him enjoy the memory before he gets to the point.',
    text: `Your grandmother *hated* this boat.| Said it leaked. It did leak.

Every summer she’d sit right there with a coffee can, bailing,| and complaining, and bailing.

I offered to fix it once.| You know what she told me? “Don’t you *dare*. Then what would we talk about?”

Go on.| Sit down. I brought the can.` },
  { id: '19', pack: 'movies', title: 'This Summer, Somebody Stays Home', type: 'Family movie trailer', level: 'Medium', wpm: 125, slot: 'commercial',
    to: 'A theater full of families with popcorn.',
    note: 'Big and warm, with a wink. Lift each new line as if a new picture just hit the screen.',
    text: `In a town where *nothing* ever happens...

...one hamster...

...is about to miss the bus.

This summer, from the people who really should have checked the cage,| comes a story about friendship,| courage,| and *extremely* small shoes.

Biscuit Goes to School.| Only in theaters. *Mostly* on time.` },

  // ---------- Epic adventure ----------
  { id: '20', pack: 'epic', title: 'When the Rivers Had Names', type: 'Opening legend', level: 'Medium', wpm: 115, slot: 'narration',
    to: 'Children around a fire who need to know this before they set out tomorrow.',
    note: 'You were told this story by someone you loved. Keep it a person talking, not a big announcer voice.',
    text: `Long ago, the rivers had *names*,| and they would answer if you called.

Four keepers walked beside them.| One to listen.| One to mend.| One to guard.| And one to *remember*.

Then came the Iron Winter, and the rivers fell silent.

The keepers were gone.| All but one.| And she was nine years old,| and very, very *late* for breakfast.` },
  { id: '21', pack: 'epic', title: 'The Last River Keeper', type: 'Young hero', level: 'Hard', wpm: 140, slot: 'character',
    to: 'Your best friend, the only person you can say this to.',
    note: 'Start by joking your way out of it. The turn is “I’m nine.” Say that line as a fact, not a complaint.',
    text: `Did you see that? I made a *wave*! A real one! It got a duck!

I know. I know it’s supposed to be bigger.

Everyone keeps bowing at me.| The baker bowed. I’ve *stolen* from that baker.

They look at me like I’m going to fix it.| And I don’t know how. I’m *nine*.

...Okay.| Okay. Show me the next one.` },
  { id: '22', pack: 'epic', title: 'The General’s Daughter', type: 'Conflicted rival', level: 'Hard', wpm: 120, slot: 'character',
    to: 'The enemy you just saved, who is asking why.',
    note: 'She is furious because she has no answer. Hold the anger behind your teeth. Loud is the easy version, so save it for one word at most.',
    text: `Don’t *thank* me.

I didn’t do it for you.| I had a clear shot, and I didn’t take it,| and now I have to go home and explain that to a man who has never once *missed*.

You think you know what side I’m on?

I have worn this armor since I was twelve. I don’t know what’s *under* it.

So go.| Before I remember who I am.` },
  { id: '23', pack: 'epic', title: 'The Kite Mender', type: 'Mentor', level: 'Medium', wpm: 115, slot: 'character',
    to: 'An angry student who wants to quit.',
    note: 'He finds this funny and he loves this kid. Both are true in every line. Never sound like you’re teaching.',
    text: `Ah. You have *broken* it again.| Good! Sit. Hold this end.

You are angry at the wind.| Many people are. The wind has not noticed.

This kite has torn eleven times. Here, and here.| This one was me. I sat on it.

Now feel. Where it is mended, it is *stronger*.| Uglier, yes. Much uglier.

But look how it *pulls*.` },

  // ---------- Emotions ----------
  { id: '24', pack: 'emotions', title: 'One Line, Six Ways', type: 'Emotion workout', level: 'Easy', wpm: 60, slot: 'character',
    to: 'It changes every take. Picture the person before you speak.',
    note: 'Same words each time. Don’t aim for the emotion. Believe the situation, take one breath, and say it.',
    slots: [
      { name: 'Joy', how: 'Your sister flew in for your birthday and surprised you at the door.' },
      { name: 'Hurt', how: 'They missed the whole recital and walked in as the lights came up.' },
      { name: 'Fear', how: 'You hid well. They found you anyway.' },
      { name: 'Anger', how: 'After what they did, they walked into the wedding. Keep your voice down, people are watching.' },
      { name: 'Relief', how: 'You’ve been stuck on this mountain for two days.' },
      { name: 'Love', how: 'They said they’d never get on a plane. They’re at your gate.' }
    ],
    text: `I didn’t think you’d *come*.` },
  { id: '25', pack: 'emotions', title: 'Put That Down, Please', type: 'Emotion workout, comedy', level: 'Easy', wpm: 90, slot: 'character',
    to: 'Whoever is holding it.',
    note: 'The comedy comes from taking it completely seriously. Decide exactly what “that” is each time.',
    slots: [
      { name: 'Toddler', how: 'A two-year-old has your wedding cake.' },
      { name: 'Bomb', how: 'Your coworker has just picked up the wrong suitcase.' },
      { name: 'Museum', how: 'You’re a guard on your last nerve, on your last day.' },
      { name: 'Puppy', how: 'He’s so proud. It’s your only good shoe.' }
    ],
    text: `Put that down,| please.

Thank you.

...No.| The *other* one.` },
  { id: '26', pack: 'emotions', title: 'The Voicemail', type: 'Emotional turn', level: 'Hard', wpm: 120, slot: 'character',
    to: 'Your dad. He won’t hear this one, and you know that.',
    note: 'You called to hear his greeting. Stay in the everyday part as long as you can. When it catches you, try to talk normally anyway.',
    text: `Hey, Dad. It’s me. Nothing’s wrong, just, um, calling.

I got the sink working. You’d be proud. It’s *terrible*, there’s tape everywhere,| but it works.

And Ellie lost a tooth, and she wanted me to tell you, so.| I’m telling you.

They’re turning this number *off* on Friday.

So I just wanted to...| yeah. Hey, Dad.| It’s me.` },
  { id: '27', pack: 'emotions', title: 'No Words Allowed', type: 'Reactions and efforts', level: 'Medium', wpm: 20, slot: 'character',
    to: 'Nobody. These happen to you.',
    note: 'Animation is full of these. Do the action with your body, and let the sound fall out. Turn slightly off the mic for the big ones, and stop if your throat scratches.',
    text: `(lifting a heavy chest) Hnnngh!

(seeing the ocean for the first time) Oh...

(trying not to laugh in church) Mmf.

(stubbing your toe with a baby asleep next door) Ssss! Ah!

(jumping a gap, and landing) Hup! ...Oof.

(finally letting go of a long day) Haaaah.` },

  // ---------- Commercials ----------
  { id: '28', pack: 'ads', title: 'Captain Oatbeard', type: 'Cartoon mascot', level: 'Medium', wpm: 150, slot: 'commercial',
    to: 'Kids on the living room floor on a Saturday morning.',
    note: 'A full cartoon voice, but he truly believes this is treasure. Then switch to your fastest, flattest voice for the last line.',
    text: `Ahoy, ye sleepy sailors! Who’s been hiding the *treasure*?

Not me!| I’ve been in the pantry all night, *guarding* it! With me mouth!

Oatbeard’s Golden Doubloons!| They’re toasty! They’re crunchy! They float! *Mostly*!

(announcer, very fast) Part of a balanced breakfast. Beard not included.` },
  { id: '29', pack: 'ads', title: 'Nothing Extra', type: 'Quiet luxury', level: 'Medium', wpm: 90, slot: 'commercial',
    to: 'One person who already has good taste.',
    note: 'Close to the mic, almost no volume, long pauses. You’re not trying to impress anyone. That’s the whole read.',
    text: `We took out the *chrome*.

We took out the noise.

We took out| everything| you’d stop noticing by Tuesday.

What’s left| is the *road*.

The Aldine Seven.| Nothing extra.` },
  { id: '30', pack: 'ads', title: 'Everything Must Bounce', type: 'High-energy retail', level: 'Medium', wpm: 185, slot: 'commercial',
    to: 'Someone about to change the channel.',
    note: 'Smile the whole way through, because it’s audible. Big energy comes from clear consonants, not from shouting.',
    text: `This weekend *only* at Trampoline Barn!| Big ones! Small ones! One shaped like a *pretzel*, and we don’t know why!

Buy one, and your neighbor’s kids are your kids now!| That’s not a deal, that’s just what *happens*!

Trampoline Barn!| Route 9, past the other barn!` },
  { id: '31', pack: 'ads', title: 'Text Them Back', type: 'Public service', level: 'Easy', wpm: 125, slot: 'commercial',
    to: 'A friend who has gone quiet, and who feels bad about it.',
    note: 'No guilt in it at all. If it sounds like a lecture, imagine they’re about to cry, and try again.',
    text: `There’s a message you haven’t *answered*.

It’s been so long now that it feels weird. You’d have to explain.

You *don’t* have to explain.

“Hey.| Thinking of you.”| That’s it. That’s the *whole* thing.

They’ll be so glad.` }
]);

// Reading time from word count, for anything that doesn't set its own.
window.SCRIPTS.forEach(function (s) {
  if (s.secs) return;
  var n = s.text.replace(/^\([^)]*\)/gm, '').split(/\s+/).filter(function (w) { return /\w/.test(w); }).length;
  s.secs = Math.max(5, Math.round(n / s.wpm * 12) * 5);
});
