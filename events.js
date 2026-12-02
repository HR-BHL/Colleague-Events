/*
  COLLEAGUE EVENTS: EVENT LIST
  =====================
  This is the only file you need to edit to add, change or remove events.

  Each event sits between { and }, followed by a comma.
  To add an event, copy one whole block (from { to },), paste it, and change the details.

  THE CARD
  name       The event title.
  date       The day it happens, written YEAR-MONTH-DAY, e.g. "2026-11-05" for 5 November 2026.
             For a weekly event, this is the first one. The page uses it to sort and filter,
             even when you hide it with dateText below.
  endDate    Optional. For events running over several days, or the last date of a weekly event.
             Leave as "" if it's a single day, or if a weekly event carries on indefinitely.
  dateText   Optional. Shows these words instead of the exact date, e.g. "This week" or "This month".
             Leave as "" to show the real date.
  repeat     Optional. Write "weekly" for an event that happens every week on the same day.
             Leave as "" for a one-off.
  time       Optional. Any text, e.g. "1:00 PM" or "All day". Leave as "" to hide it.
  location   Optional. Any text, e.g. "Loading bay". Leave as "" to hide it.
  organiser  Optional. Who's running it. Leave as "" to hide it.
  teaser     One short sentence for the card.

  WHERE "FIND OUT MORE" GOES
  If the event has details (below), "Find out more" opens its own page on this site.
  If it has no details but has a link, "Find out more" goes straight to that link.
  If it has neither, the card says "More info coming soon".

  link        Optional. The web address of a separate page for the event.
  details     Optional. The text for the event's own page. Each paragraph goes in its own "quote marks",
              separated by commas, all inside [ square brackets ]. Leave as [] for none.
              Start a line with "• " to make it a bullet point.
  highlight   Optional. One sentence shown in a gold frame on the event page, e.g. a special treat or a deadline.
  buttonText  Optional. The words on an extra button on the event page, e.g. "Nominate a colleague".
  buttonLink  Optional. Where that extra button goes.
  button2Text Optional. The words on a second button, shown at the bottom of the event page.
  button2Link Optional. Where that second button goes.
  photos      Optional. Photos for the event's own page, e.g. ["q3-01.jpg", "q3-02.jpg"].
              Upload the photos to GitHub next to index.html first. The first photo is shown large. Leave as [] for none.
  photosTitle Optional. A heading above the photos, e.g. "Moments from our Q2 celebration".
  image       Optional. One picture shown at the top of the event page, e.g. "halloween-movie-night.png".
              Upload it to GitHub next to index.html first.
  theme       Optional. Changes the event page's look. Write "halloween" for pumpkin and plum tones,
              or "kids" for a bright Christmas cinema look for children's events.
  eyebrow     Optional. The small line above the title on the event page, e.g. "Now showing".
              Leave it out to show "Colleague Events".
  films       Optional. A list of films shown as posters, e.g. for a movie vote:
              { title: "Hocus Pocus", rating: "PG", blurb: "Witchy fun.", poster: "film-hocus-pocus.jpg" },
  filmsTitle  Optional. The heading above the films.
  filmsIntro  Optional. A sentence under that heading.

  Keep the quote marks "like this" around every value.
  You don't need to delete old events: once their date has passed they move to "Past" automatically.
  The order doesn't matter either: the page sorts events by date for you.
*/

const EVENTS = [
  {
    name: "Mental Health Day",
    date: "2026-10-12",
    endDate: "2026-10-18",
    dateText: "This week",
    repeat: "",
    time: "",
    location: "",
    organiser: "",
    teaser: "A moment to pause, check in with yourself and each other, and find out what support is on offer.",
    link: "https://hr-bhl.github.io/World-Mental-Health-Day/",
    details: [],
    highlight: "",
    buttonText: "",
    buttonLink: ""
  },
  {
    name: "Midweek Walk",
    date: "2026-10-21",
    endDate: "",
    dateText: "",
    repeat: "",
    time: "1:00 PM",
    location: "Loading bay",
    organiser: "La Dolce Vita",
    teaser: "A relaxed walk to stretch your legs and catch up with colleagues. Weather permitting.",
    link: "",
    details: [
      "Join us on Wednesday 21 October at 1:00 PM for a relaxed walk with colleagues from across the hotel. We meet in the loading bay and head off together.",
      "Water bottles and protein bars are provided, so just bring yourself and comfortable shoes."
    ],
    highlight: "This walk is weather permitting. If it rains, we'll move it to another day.",
    buttonText: "",
    buttonLink: ""
  },
  {
    name: "Midweek Walk",
    date: "2026-10-28",
    endDate: "",
    dateText: "",
    repeat: "",
    time: "1:00 PM",
    location: "Loading bay",
    organiser: "La Dolce Vita",
    teaser: "A relaxed walk to stretch your legs and catch up with colleagues. Weather permitting.",
    link: "",
    details: [
      "Join us on Wednesday 28 October at 1:00 PM for a relaxed walk with colleagues from across the hotel. We meet in the loading bay and head off together.",
      "Water bottles and protein bars are provided, so just bring yourself and comfortable shoes."
    ],
    highlight: "This walk is weather permitting. If it rains, we'll move it to another day.",
    buttonText: "",
    buttonLink: ""
  },
  {
    name: "Quarterly Celebrations: Q3",
    date: "2026-10-22",
    endDate: "",
    dateText: "",
    repeat: "",
    time: "3:00 PM",
    location: "Screening Room (B2 Level)",
    organiser: "",
    teaser: "Come together to celebrate the achievements of Quarter 3 and find out who our Colleague and Leader of the Quarter are.",
    link: "",
    details: [
      "Now that we have successfully completed Quarter 3, it's time to come together for our Quarterly Celebration. This is a wonderful opportunity to connect with colleagues and recognise the fantastic achievements, dedication and hard work demonstrated across the hotel.",
      "It will also be a chance to hear key updates and learn more about our plans and priorities for the quarter ahead.",
      "As part of the celebration, we'll be announcing our Colleague and Leader of the Quarter, recognising some truly outstanding contributions.",
      "We look forward to celebrating with you and recognising the many successes of the past quarter."
    ],
    highlight: "Nominations are now closed. Thank you to everyone who voted! Come along to find out who our Colleague and Leader of the Quarter are.",
    buttonText: "",
    buttonLink: "",
    photosTitle: "Moments from our Q2 celebration",
    photos: [
      "q3-10.jpg",
      "q3-01.jpg", "q3-04.jpg", "q3-05.jpg",
      "q3-02.jpg", "q3-03.jpg", "q3-06.jpg",
      "q3-07.jpg", "q3-08.jpg", "q3-09.jpg"
    ]
  },
  {
    name: "Halloween Movie Night",
    date: "2026-10-29",
    endDate: "",
    dateText: "",
    repeat: "",
    time: "5:30 PM",
    location: "Bvlgari Cinema (B2 Level)",
    organiser: "La Dolce Vita",
    teaser: "A spooktacular evening of film and treats, launching our new Colleague Cinema Club. Friends welcome!",
    link: "",
    details: [
      "We are delighted to invite you to a spooktacular Halloween Movie Night, hosted by our La Dolce Vita Committee in the Bvlgari Cinema.",
      "This special evening also marks the launch of our new Colleague Cinema Club, a monthly screening for colleagues to unwind, share a film and enjoy an evening together. Following October's Halloween feature, we will be welcoming you back for a film in November, and a festive Christmas screening in December.",
      "• Popcorn and drinks",
      "• Halloween sweets",
      "• Ice cream",
      "You choose the film! Five Halloween classics are up for the vote (see below), so keep an eye on your inbox for the voting form.",
      "Friends are more than welcome to join you; the more, the merrier! When you book, please include the full name of any guests you would like to bring, so that we can share these with Security ahead of the evening.",
      "A screening with a purpose: each Colleague Cinema Club screening supports Save the Children, the charity Bvlgari is proud to work with. We simply ask that everyone attending contributes as little as £1, a small gesture which, together, can make a meaningful difference to children around the world. Contributions can be made by cash or card on the evening.",
      "We look forward to welcoming you, and your friends, for an evening of Halloween thrills and cinematic treats."
    ],
    highlight: "Please book your place by Tuesday 27 October, including the full names of any guests you're bringing.",
    buttonText: "Book your place",
    buttonLink: "https://forms.cloud.microsoft/e/g6v5JjmiPy",
    image: "halloween-movie-night.png",
    theme: "halloween",
    filmsTitle: "You choose the film",
    filmsIntro: "Which one will it be? Here are the five Halloween classics up for the vote.",
    films: [
      { title: "Hocus Pocus", rating: "PG", blurb: "Witchy, nostalgic fun.", poster: "film-hocus-pocus.jpg" },
      { title: "Beetlejuice", rating: "PG", blurb: "Quirky and hilarious.", poster: "film-beetlejuice.jpg" },
      { title: "Ghostbusters", rating: "PG", blurb: "A classic everyone loves.", poster: "film-ghostbusters.jpg" },
      { title: "The Others", rating: "PG-13", blurb: "A creepy old house with a brilliant twist.", poster: "film-the-others.jpg" },
      { title: "The Sixth Sense", rating: "PG-13", blurb: "Properly chilling, with an unforgettable ending.", poster: "film-sixth-sense.jpg" }
    ]
  },
  {
    name: "International Men's Day",
    date: "2026-11-19",
    endDate: "",
    dateText: "",
    repeat: "",
    time: "From 12:00 PM",
    location: "Screening Room (B2 Level) & Nolita",
    organiser: "",
    teaser: "An afternoon of short films on living well, followed by beer and pizza in Nolita.",
    link: "https://hr-bhl.github.io/International-Mens-Day/",
    details: [],
    highlight: "",
    buttonText: "",
    buttonLink: ""
  },
  {
    name: "Children's Christmas Wish List",
    date: "2026-11-16",
    endDate: "2026-11-22",
    dateText: "",
    repeat: "",
    time: "",
    location: "",
    organiser: "",
    teaser: "Santa's elves need to know what your little ones are wishing for. Share their wish list by Sunday 22 November.",
    link: "",
    details: [
      "Ahead of our Children's Christmas Party, Santa's elves are busy preparing a gift for every child, and they would love to know what your little ones are wishing for this year.",
      "If you have children aged 0 to 12, please complete the Christmas Wish List form for each child by Sunday 22 November, so the elves have plenty of time to prepare every gift.",
      "The wish list is open to colleagues' own children only."
    ],
    highlight: "Please submit your child's wish list by Sunday 22 November 2026.",
    buttonText: "Fill in the wish list",
    buttonLink: "https://forms.cloud.microsoft/e/Q04zPcTSKp",
    theme: "kids",
    eyebrow: "Psst… Santa needs your help"
  },
  {
    name: "Children's Christmas Party",
    date: "2026-12-19",
    endDate: "",
    dateText: "",
    repeat: "",
    time: "2:00 PM",
    location: "Screening Room (B2 Level)",
    organiser: "",
    teaser: "Lights down, Christmas on! A festive film afternoon for colleagues' children aged 0 to 12, and the kids get to pick the film.",
    link: "",
    details: [
      "Calling all little elves! Our Children's Christmas Party is nearly here, and on Saturday 19 December at 2:00 PM the Screening Room (B2 Level) becomes a cosy Christmas cinema, just for them.",
      "And here's the best bit: the children choose the film! Ask your little one to pick their favourite from the three below. Will it be the Grinch, Arthur or Klaus?",
      "Coming along? Fill in the party form to tell us how many children are joining, which grown-ups are coming with them, and your child's film vote. Can't make it this time? Please still fill in the form so we know.",
      "Nobody misses out on a present: every child of a Bvlgari colleague aged 0 to 12 receives a Christmas gift, whether or not they come to the party. So please make sure their wish list reaches Santa's elves too!",
      "The party is for colleagues' own children. Any questions? The People & Culture team is always happy to help.",
      "We can't wait to see all the little ones (and their grown-ups) there!"
    ],
    highlight: "Elf deadline: party forms and wish lists by Sunday 29 November, so the elves can plan the snacks, the seats and a few festive surprises.",
    buttonText: "RSVP & pick the film",
    buttonLink: "https://forms.cloud.microsoft/e/R3zvqbieMM",
    button2Text: "Send the wish list",
    button2Link: "https://forms.cloud.microsoft/e/Q04zPcTSKp",
    theme: "kids",
    eyebrow: "Now showing",
    filmsTitle: "Pick the movie",
    filmsIntro: "Three festive favourites are up for the vote. Which one gets your child's ticket?",
    films: [
      { title: "The Grinch", rating: "", blurb: "Can a grumpy green grouch learn to love Christmas?", poster: "" },
      { title: "Arthur Christmas", rating: "", blurb: "Santa's youngest son on a mission to deliver one last present.", poster: "" },
      { title: "Klaus", rating: "", blurb: "A postman, a toymaker and the very first letters to Santa.", poster: "" }
    ]
  },
  {
    name: "Christmas Celebrations",
    date: "2026-12-16",
    endDate: "",
    dateText: "",
    repeat: "",
    time: "12:00 PM to 7:00 PM",
    location: "Ballroom",
    organiser: "",
    teaser: "Christmas Lunch, our final Quarterly Celebration of the year and Christmas Dinner, all in the Ballroom.",
    link: "",
    details: [
      "As the year draws to a close, we are delighted to share the celebrations planned for December, a wonderful opportunity to come together and mark the end of a remarkable year.",
      "• Christmas Lunch | 12:00 to 15:00",
      "• Quarterly Celebration | 15:30 to 16:30",
      "• Christmas Dinner | 17:00 to 19:00",
      "Our final Quarterly Celebration of 2026 takes place between our Christmas Lunch and Dinner, and is a wonderful opportunity to recognise the colleagues and leaders who have made a difference this quarter.",
      "We warmly invite you to nominate those who have gone above and beyond through their hard work, dedication and commitment. Nominations close on Monday 7 December at 12:00 PM, and posters with QR codes are displayed in the lifts and the heart of house areas for easy access.",
      "We look forward to celebrating with you all in December."
    ],
    highlight: "Colleague & Leader of the Quarter nominations close on Monday 7 December 2026 at 12:00 PM.",
    buttonText: "Nominate a colleague or leader",
    buttonLink: "https://www.surveymonkey.com/r/P968VJG",
    image: "christmas-celebrations.jpg"
  },
];
