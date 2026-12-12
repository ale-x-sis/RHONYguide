const seasons = window.GUIDE_DATA || [];
const allEpisodes = seasons.flatMap((season) => season.episodes);

const seasonYears = {
  1: 2008,
  2: 2009,
  3: 2010,
  4: 2011,
  5: 2012,
  6: 2014,
  7: 2015,
  8: 2016,
  9: 2017,
  10: 2018,
  11: 2019,
  12: 2020,
  13: 2021,
  14: 2023,
  15: 2024,
  16: 2026
};

const castArchetypes = {
  "Alex McCord": {
    verificationNote: "Episode attribution awaiting video confirmation.",
    astro: "October 1, 1973 • Libra",
    seasons: "1-4",
    type: "Main",
    knownFor: ["Brooklyn social-climbing era"],
    quotes: [{"text":"And while you are in high school, I am in Brooklyn, trying to survive in this economy!","context":"Confronting Jill about their conflict.","episodeId":"s3e11"}]
  },
  "Aviva Drescher": {
    astro: "September 9, 1970 • Virgo",
    seasons: "5-6",
    type: "Main",
    knownFor: ["Throwing her prosthetic leg at Le Cirque"],
    quotes: [{"text":"The only thing artificial or fake about me is THIS.","context":"Removing her prosthetic leg during the Le Cirque confrontation.","episodeId":"s6e20"}]
  },
  "Bethenny Frankel": {
    astro: "November 4, 1970 • Scorpio",
    seasons: "1-3, 7-11",
    type: "Main",
    knownFor: ["Selling Skinnygirl to Beam Suntory", "The 'Mention It All' fight"],
    quotes: [{"text":"Go to sleep!","context":"Reacting to Kelly during the Scary Island dinner.","episodeId":"s3e12"}, {"text":"Mention it all!","context":"Challenging Ramona during their Berkshires argument.","episodeId":"s9e9"}]
  },
  "Brynn Whitfield": {
    astro: "February 8, 1987 • Aquarius",
    seasons: "14-15",
    type: "Main",
    knownFor: ["Quick-witted one-liners • Aggressive flirting "],
    quotes: [{"text":"Like, Olive Garden to me is chicer.","context":"Explaining why she skipped Erin’s restaurant choice.","episodeId":"s14e1"}]
  },
  "Cindy Barshop": {
    astro: "October 11, 1964 • Libra",
    seasons: "4",
    type: "Main",
    knownFor: ["Quogue tension with Sonja and Ramona"],
    quotes: [{"text": "In her world.", "context": "Responding to Sonja’s lecture about Ramona and the pecking order.", "episodeId": "s4e5"}]
  },
  "Dorinda Medley": {
    astro: "December 13, 1964 • Sagittarius",
    seasons: "7-12",
    type: "Main",
    knownFor: ["Bluestone Manor", "Berkshires blowups"],
    quotes: [{"text":"Clip!","context":"Cutting off Sonja during a group lunch.","episodeId":"s9e14"}, {"text":"I made it nice!","context":"After the fighting at her Berkshires holiday gathering.","episodeId":"s8e9"}]
  },
  "Eboni K. Williams": {
    astro: "September 9, 1983 • Virgo",
    seasons: "13",
    type: "Main",
    knownFor: ["Becoming RHONY’s first Black Housewife"],
    quotes: [{"text":"I don’t subscribe to the fact that to use those words means you’re unclassy or not a lady.","context":"Rejecting the idea that using certain words makes a woman unladylike.","episodeId":"s13e5"}]
  },
  "Erin Lichy": {
    astro: "July 1, 1987 • Cancer",
    seasons: "14-present",
    type: "Main",
    knownFor: ["Cheese controversies and Tribeca hospitality hosting"],
    quotes: [{text: "I would trade [my husband] for a rent controlled apartment.", context: "Joking about Daisy’s apartment during the Seder.", episodeId: "s16e4"}]
  },
  "Heather Thomson": {
    astro: "January 20, 1971 • Aquarius",
    seasons: "5-7",
    type: "Main",
    knownFor: ["Standing up to Aviva and Ramona"],
    quotes: [{"text":"Deck me.","context":"Daring Amanda to hit her during the Hamptons argument.","episodeId":"s6e4"}]
  },
  "Jenna Lyons": {
    astro: "June 8, 1968 • Gemini",
    seasons: "14-15",
    type: "Main",
    knownFor: ["Anguilla flight drama"],
    quotes: [{"text":"I didn’t want to fly coach.","context":"Admitting to Erin why she chose an earlier flight to Anguilla.","episodeId":"s14e8"}]
  },
  "Jessel Taank": {
    astro: "October 23, 1979 • Scorpio",
    seasons: "14-present",
    type: "Main",
    knownFor: ["Calling Tribeca an \"up and coming\" neighborhood", "Keeping a detailed grievance list about one of the women on her phone"],
    quotes: [{"text":"Up and coming.","context":"Describing Tribeca to Erin during their coffee meeting.","episodeId":"s14e5"}]
  },
  "Jill Zarin": {
    astro: "November 30, 1963 • Sagittarius",
    seasons: "1-4",
    type: "Main",
    knownFor: ["her surprise Scary Island arrival"],
    quotes: [{"text":"Hiiiiiiiiiiiiiiiiii!","context":"Arriving uninvited on the Scary Island trip.","episodeId":"s3e13"}]
  },
  "Jules Wainstein": {
    verificationNote: "Quote wording awaiting caption confirmation.",
    astro: "February 13, 1981 • Aquarius",
    seasons: "8",
    type: "Main",
    knownFor: ["Opening up about identity and body image"],
    quotes: [{"text": "Like my Dad is DYING, and I’m not even there.", "context": "Trying to tell Luann about her father’s illness in the Berkshires.", "episodeId": "s8e9"}]
  },
  "Kelly Bensimon": {
    astro: "May 1, 1968 • Taurus",
    seasons: "2-4",
    type: "Main",
    knownFor: ["Scary Island"],
    quotes: [{"text":"Al Sharpton. Al Sharpton came to my house. He sat on my couch.","context":"During the Scary Island dinner.","episodeId":"s3e12"}, {"text":"I'm up here, and you're down here.","context":"Explaining her perceived hierarchy to Bethenny at the Brass Monkey.","episodeId":"s2e7"}]
  },
  "Kristen Taekman": {
    astro: "April 21, 1977 • Taurus",
    seasons: "6-7",
    type: "Main",
    knownFor: ["Ramona throwing a wine glass at her face"],
    quotes: [{"text":"What are you the wicked witch of the Hamptons? You gonna melt?","context":"Responding to Ramona’s reaction to getting splashed on the Berkshires outing.","episodeId":"s6e10"}]
  },
  "Leah McSweeney": {
    astro: "August 27, 1982 • Virgo",
    seasons: "12-13",
    type: "Main",
    knownFor: ["Newport chaos", "Generational clashes with Ramona"],
    quotes: [{"text":"Where did good time Luann go?","context":"Reacting to Luann’s anger after the cabaret-pay argument with Sonja.","episodeId":"s12e13"}]
  },
  "Luann de Lesseps": {
    astro: "May 17, 1965 • Taurus",
    seasons: "1-13",
    type: "Main",
    knownFor: ["The pirate hookup in St. Barts", "her Cabaret era"],
    quotes: [{"text":"Be cool. Don’t be all, like, uncool.","context":"Responding to Heather over the overnight guests in Turks and Caicos.","episodeId":"s7e15"}]
  },
  "Racquel Chevremont": {
    astro: "October 31, 1971 • Scorpio",
    seasons: "15",
    type: "Main",
    knownFor: ["Art-world and queer representation in the reboot"],
    quotes: [{"text": "It’s an art piece on my hand.", "context": "Describing her engagement ring.", "episodeId": "s15e3"}]
  },
  "Ramona Singer": {
    astro: "November 17, 1956 • Scorpio",
    seasons: "1-13",
    type: "Main",
    knownFor: ["Being called White Trash and then Googling \"What is white trash?\"", "Drunken chaos"],
    quotes: [{"text":"Who are you to get me wet?","context":"After Kristen splashes her during the Berkshires outing.","episodeId":"s6e10"}]
  },
    "Rebecca Minkoff": {
    astro: "December 4, 1980 • Sagittarius",
    seasons: "15",
    type: "Friend",
    knownFor: ["Nordstrom Rack shady drama", "Scientology"],
    quotes: [{"text":"I built a $100 million company.","context":"Responding to Brynn’s digs at her fashion brand.","episodeId":"s15e7"}]
  },
  "Sai De Silva": {
    astro: "November 22, 1980 • Sagittarius",
    seasons: "14-present",
    type: "Main",
    knownFor: ["Food complaints and conflicts with Jessel"],
    quotes: [{"text":"Did I not have a mouth full of cheese and champagne?","context":"Recalling what she actually ate during the cheese argument.","episodeId":"s14e1"}]
  },
  "Sonja Morgan": {
    astro: "November 25, 1963 • Sagittarius",
    seasons: "3-13",
    type: "Main",
    knownFor: ["Being Ramona's ride-or-die", "Party-girl lore"],
    quotes: [{"text":"I party with John John Kennedy and Madonna all the time.","context":"Invoking her famous friends during the Atlantic City trip.","episodeId":"s7e6"}]
  },
  "Tinsley Mortimer": {
    astro: "August 11, 1975 • Leo",
    seasons: "9-12",
    type: "Main",
    knownFor: ["Scott relationship", "Crying over frozen eggs in clown makeup"],
    quotes: [{"text":"Yeah, I’m drinking, Luann.","context":"Responding to Luann’s criticism of the group’s drinking in Miami.","episodeId":"s11e15"}]
  },
  "Ubah Hassan": {
    astro: "August 27, 1983 • Virgo",
    seasons: "14-15",
    type: "Main",
    knownFor: ["Phone privacy fight with Erin"],
    quotes: [{"text": "We’re in New York, there are a lot of rats here.", "context": "Her confessional response to the cheese argument.", "episodeId": "s14e1"}]
  }
};

// Season 16 cast additions; retain existing quotes for returning women.
castArchetypes["Carole Radziwill"] = {
  "astro": "August 20, 1963 • Leo",
  "seasons": "5-10, 16-present",
  "type": "Main",
  "knownFor": [
    "Journalism and memoir writing",
    "Her fallout friendship with Bethenny",
    "Running the NYC Marathon on the show",
    "Returning to the cast in Season 16"
  ],
  "quotes": [{"text":"I was awoken in the middle of the night by two male voices. One was Luann’s.","context":"Recalling the overnight voices during the St. Barts trip.","episodeId":"s5e13"}]
};
castArchetypes["Hailey Glassman"] = {
  "astro": "February 18, 1987 • Aquarius",
  "seasons": "16-present",
  "type": "Main",
  "knownFor": [
    "Public relations and tabloid history",
    "Discussing her unconventional marriage"
  ],
  "quotes": [
    {
      "text": "Lying-ass snake.",
      "context": "Confronting Erin during the Seder fallout.",
      "episodeId": "s16e4",
      "sourceUrl": "https://tasteofreality.com/the-real-housewives-of-new-york-live-discussion-gloves-off-at-the-gala-season-16-episode-4/"
    }
  ]
};
castArchetypes["Erika Hammond"] = {
  "astro": "April 29, 1991 • Taurus",
  "seasons": "16-present",
  "type": "Main",
  "knownFor": [
    "Former WWE performer and Rumble Boxing entrepreneur",
    "Inviting the group on an island getaway"
  ],
  "quotes": [
    {
      "text": "Should we go in and f**king scrape them and fix them?",
      "context": "Offering to fix Daisy’s popcorn ceilings during the Seder.",
      "episodeId": "s16e4"
    }
  ]
};
castArchetypes["Daisy Toye"] = {
  "astro": "September 25, 1980 • Libra",
  "seasons": "16-present",
  "type": "Main",
  "knownFor": [
    "Martha Stewart's longtime makeup artist",
    "Hosting the Brooklyn Seder"
  ],
  "quotes": [{
    "text": "This is winning the lottery in New York City.",
    "context": "Defending her rent-controlled apartment after Jessel comments on the popcorn ceilings.",
    "episodeId": "s16e3"
  }]
};

// Season 16 quote additions; retain prior quotes and their context.
castArchetypes["Daisy Toye"].astro = "Sep 25, 1980(?) • Libra";
castArchetypes["Devyn Simone"] = {
  astro: "February 6, 1988 • Aquarius",
  seasons: "16-present",
  type: "Friend",
  knownFor: ["Television personality and relationship expert"],
  quotes: [{ text: "Some people in this group's relationship with the truth is estranged.", context: "Speaking about Daisy on Virtual Reali-Tea, November 18, 2026." }]
};
castArchetypes["Carole Radziwill"].quotes.push({ text: "Onions are thin-skinned yet sharp—they can dish it out, but they can't take it.", context: "From her Substack essay, discussed in Episode 11.", episodeId: "s16e11" });
castArchetypes["Daisy Toye"].quotes.push(
  { text: "I think you should give an apology for everybody for us fucking traveling 17 hours. No private plane.", context: "Complaining about the return from Moskito Island.", episodeId: "s16e8" },
  { text: "Erin, you're not saying anything, and now I look like the asshole.", context: "Addressing Erin during the group conflict.", episodeId: "s16e11" }
);
castArchetypes["Erika Hammond"].quotes.push({ text: "You might want to look into Prevagen. It's a brain supplement. It's for memory loss.", context: "Text message to Daisy.", episodeId: "s16e10" });
castArchetypes["Hailey Glassman"].quotes.push({ text: "Talk to the hand because the face ain't listening.", context: "During the fallout at Jessel’s birthday party.", episodeId: "s16e11" });
castArchetypes["Sai De Silva"].quotes.push({ text: "I don't give a rat's cock if anyone likes me.", context: "During the post-trip conflict.", episodeId: "s16e8" });

// Editorial display selections: one aired quote per profile.
const castEditorial = {
  "Alex McCord": { quote:{...castArchetypes["Alex McCord"].quotes[0],episodeId:"s3e10"} },
  "Bethenny Frankel": { quote:castArchetypes["Bethenny Frankel"].quotes[1] },
  "Brynn Whitfield": { knownFor:["Quick-witted one-liners","Flirting","Stirring the pot"] },
  "Dorinda Medley": { quote:castArchetypes["Dorinda Medley"].quotes[1] },
  "Erin Lichy": { knownFor:["Cheese controversy","Hamptons hosting","Spreading rumors"] },
  "Heather Thomson": { knownFor:["Standing up to Aviva and Ramona","Toaster oven branding saga"] },
  "Jill Zarin": { knownFor:["Surprise Scary Island arrival"] },
  "Jules Wainstein": { knownFor:["Candid conversations about body image"], quote:{text:"I'm not perfect, just, you know, close to it.",context:"Joking about her self-confidence during dinner with Dorinda and Carole.",episodeId:"s8e5",sourceUrl:"https://www.bustle.com/articles/186024-jules-wainstein-quotes-to-remember-her-time-on-real-housewives-of-new-york-city"} },
  "Kelly Bensimon": { quote:castArchetypes["Kelly Bensimon"].quotes[1] },
  "Luann de Lesseps": { knownFor:["St. Barts pirate storyline","Cabaret era"] },
  "Sai De Silva": { knownFor:["Food complaints","Blunt commentary","Navigating her divorce"], quote:castArchetypes["Sai De Silva"].quotes[1] },
  "Carole Radziwill": { knownFor:["NYC Marathon","Friendship fallout with Bethenny"],quote:castArchetypes["Carole Radziwill"].quotes[0] },
  "Hailey Glassman": { knownFor:["Unapologetic stoner","Unconventional marriage"],quote:{text:"Gucci's not expensive.",context:"Responding to Daisy's questions about her lifestyle.",episodeId:"s16e7"} },
  "Daisy Toye": { knownFor:["Private plane expectations","Putting her foot in her mouth"],quote:castArchetypes["Daisy Toye"].quotes[1] },
  "Erika Hammond": { knownFor:["Billionaire lifestyle","Frugal spending habits"],quote:{text:"You might want to look into Prevagen.",context:"Texting Daisy after their birthday invitation dispute.",episodeId:"s16e10"} },
  "Devyn Simone": { knownFor:["Bringing receipts","Quick-witted clapbacks"],quote:{text:"Bitch, I'm perceptive!",context:"Responding to Daisy questioning her knowledge of the group's drama at Jessel's birthday party.",episodeId:"s16e11"} },
  "Jessel Taank": { knownFor:["Up-and-coming Tribeca","Pavit's international food trips","Grievance lists"] },
  "Sonja Morgan": { knownFor:["Ramona's ride-or-die","Party-girl antics"] },
  "Tinsley Mortimer": { knownFor:["Relationship with Scott","Crying over frozen eggs in clown makeup"] }
};
for (const [name,raw] of Object.entries(castArchetypes)) {
  const editorial = castEditorial[name] || {};
  raw.knownFor = (editorial.knownFor || raw.knownFor || []).flatMap(v=>v.split("•")).map(v=>v.trim()).filter(Boolean);
  raw.quotes = [editorial.quote || raw.quotes?.[0]].filter(Boolean);
}
castArchetypes["Alex McCord"].verificationNote = "Episode attribution corrected to S3E10.";
castArchetypes["Jules Wainstein"].verificationNote = "Quote wording documented by Bustle; S8E5 attribution supplied by Lex.";

const biasThemes = {
  "social-fatigue": ["exhaust", "draining", "drain", "fatigue", "defensiveness", "interrupt", "group dynamic", "socially"],
  "class-elitism": ["class", "elitist", "status", "privilege", "judgment", "etiquette", "upper", "hosting"],
  "race-identity": ["race", "racial", "tokenization", "invalid", "culture", "political", "education", "resistance", "privilege", "harlem", "eboni"],
  "gender-body": ["gender", "misogyny", "body", "food", "eating disorder", "sexuality"],
  "bullying": ["bullying", "mean-girl", "cruel", "isolation", "dismissive", "hostility"]
};

const biasThemeLabels = {
  "social-fatigue": "Social fatigue",
  "class-elitism": "Class / elitism",
  "race-identity": "Race / identity",
  "gender-body": "Gender / body",
  bullying: "Bullying / mean-girl"
};

const darkThemes = {
  "grief-death": ["grief", "death", "loss", "widow", "memorial", "pet death", "late husband"],
  "addiction-recovery": ["addiction", "sobriety", "sober", "recovery", "rehab", "relapse", "drinking"],
  legal: ["legal", "arrest", "custody", "lawsuit"],
  relationship: ["divorce", "separation", "marriage", "relationship", "fertility", "intimacy", "wedding"],
  "illness-panic": ["illness", "panic", "anxiety", "medical", "health"],
  "trauma-family": ["trauma", "family", "childhood", "assault", "isolation"],
  "body-food": ["body", "food", "eating disorder", "body-image", "image"]
};

const darkThemeLabels = {
  "grief-death": "Grief / death",
  "addiction-recovery": "Addiction / recovery",
  legal: "Legal issues",
  relationship: "Divorce / relationship",
  "illness-panic": "Illness / panic",
  "trauma-family": "Trauma / family",
  "body-food": "Body / food"
};

const destinationPatterns = [
  { name: "Anguilla", patterns: ["Anguilla"] },
  { name: "Atlantic City", patterns: ["Atlantic City", "Casinos", "Gambling"] },
  { name: "Berkshires", patterns: ["Berkshires"] },
  { name: "Cartagena, Colombia", patterns: ["Cartagena", "Colombia"] },
  { name: "Cancun, Mexico", patterns: ["Cancun"] },
  { name: "Connecticut", patterns: ["Connecticut"] },
  { name: "Hamptons", patterns: ["Hamptons"] },
  { name: "Miami", patterns: ["Miami"] },
  { name: "Mexico", patterns: ["Mexico", "Puerto Vallarta", "Cancun", "Tulum", "Tequila", "Villas"] },
  { name: "Montana", patterns: ["Montana", "Cabins", "Mountains", "Fishing", "Cattle", "Hatchets"] },
  { name: "Newport", patterns: ["Newport"] },
  { name: "Puerto Rico", patterns: ["Puerto Rico"] },
  { name: "Salem", patterns: ["Salem"] },
  { name: "Saratoga Springs", patterns: ["Saratoga"] },
  { name: "Turks and Caicos", patterns: ["Turks", "Caicos"] },
  { name: "Upstate New York", patterns: ["Upstate New York"] },
  { name: "Vermont", patterns: ["Vermont", "Snow", "Blizzard"] }
];

const tripArcs = [
  {
    season: 16,
    location: "Moskito Island, British Virgin Islands",
    episodes: ["s16e5", "s16e6", "s16e7"],
    why: "A luxurious getaway becomes an intense test of the group's relationships and trust.",
    mood: "Island. Rumors. Fallout."
  },
  {
    season: 2,
    location: "Hamptons",
    episodes: ["s2e1", "s2e2", "s2e3"],
    why: "Early Hamptons group orbit: Kelly enters, Jill/Bethenny’s alliance is still intact, and the late-2000s status map gets sharper.",
    mood: "Hamptons Summer. Kelly Arrives. Status Rules."
  },
  {
    season: 3,
    location: "Hamptons",
    episodes: ["s3e1", "s3e2", "s3e8"],
    why: "The season’s Hamptons beats track the Jill/Bethenny cold war, Labor Day social lines, and Bethenny’s engagement milestone.",
    mood: "Cold War. Labor Day. Milestone Envy."
  },
  {
    season: 3,
    location: "St. John, USVI",
    episodes: ["s3e11", "s3e12", "s3e13"],
    why: "The Scary Island arc: St. John becomes the setting for one of RHONY’s defining group fractures.",
    mood: "Scary Island. Jelly Beans. Hiiii."
  },
  {
    season: 4,
    location: "Quogue",
    episodes: ["s4e4"],
    why: "Cindy hosts the women at her horse farm, giving the season a Hamptons-adjacent pecking-order pressure test.",
    mood: "Horse Farm. Lunch Tantrum. Pecking Order."
  },
  {
    season: 4,
    location: "Marrakesh, Morocco",
    episodes: ["s4e8", "s4e9", "s4e10"],
    why: "The Morocco arc is major Season 4 canon: Fortune Teller prophecy, camel panic, and clique warfare. It also carries clear 2011-era cultural-tourism/orientalist framing, so the guide should flag the trip as iconic but not frictionless.",
    mood: "Fortune Teller. Camels. Riad Warfare."
  },
  {
    season: 5,
    location: "London",
    episodes: ["s5e6", "s5e7"],
    why: "Heather hosts part of the group in London, exposing gratitude, class, and trip-manners tension.",
    mood: "London. Penthouse Hospitality. Trip Manners."
  },
  {
    season: 5,
    location: "Miami",
    episodes: ["s5e9"],
    why: "Carole and Sonja meet Aviva and Ramona in Miami, where George’s boundary-crossing behavior shifts the group chemistry.",
    mood: "Miami. George Arrives. Boundary Problems."
  },
  {
    season: 5,
    location: "St. Barts",
    episodes: ["s5e13", "s5e14", "s5e15"],
    why: "The Pirate trip arc: St. Barts starts as vacation fun, then turns into alibis, reputation policing, Aviva’s arrival, and the “white trash” rupture.",
    mood: "Pirate. Alibi Building. White Trash."
  },
  {
    season: 6,
    location: "Hamptons",
    episodes: ["s6e4", "s6e5"],
    why: "The women head east for Sonja’s performance, Luann’s barbecue, and early-season sniping.",
    mood: "Hamptons. Cabaret. Barbecue."
  },
  {
    season: 6,
    location: "Berkshires",
    episodes: ["s6e9"],
    why: "A smaller group outing with Sonja business-plan material, Carole’s matchmaker beat, and canoe texture.",
    mood: "Business Plans. Matchmaking. Canoes."
  },
  {
    season: 6,
    location: "Saratoga Springs",
    episodes: ["s6e13"],
    why: "A race-track trip with George/Ramona reconciliation context and Saratoga social texture.",
    mood: "Saratoga. George. Reconciliation."
  },
  {
    season: 6,
    location: "Montana",
    episodes: ["s6e15", "s6e16", "s6e17"],
    why: "A full outdoor group trip with cattle, fishing, mountains, and the Kristen/Heather feud forcing sides.",
    mood: "Cattle. Mountains. Hatchets."
  },
  {
    season: 7,
    location: "Atlantic City",
    episodes: ["s7e6"],
    why: "The women celebrate Ramona’s first birthday without Mario, turning Atlantic City into a post-divorce pressure cooker.",
    mood: "Atlantic City. Birthday. Divorce."
  },
  {
    season: 7,
    location: "Berkshires",
    episodes: ["s7e9", "s7e10"],
    why: "Dorinda’s Berkshires birthday introduces Bluestone Manor as a country-house pressure cooker.",
    mood: "Berkshires. Birthday. Screaming."
  },
  {
    season: 7,
    location: "Turks and Caicos",
    episodes: ["s7e12", "s7e13", "s7e14", "s7e15"],
    why: "The Turks and Caicos arc: island room politics, yacht vulnerability, nightlife, and the “don’t be all, like, uncool” boundary breach.",
    mood: "Turks. Yacht. Uncool."
  },
  {
    season: 7,
    location: "London",
    episodes: ["s7e17"],
    why: "Carole and Dorinda travel to London for Anthony’s ashes, giving the season a quieter friendship-and-grief travel chapter.",
    mood: "London. Ashes. Friendship."
  },
  {
    season: 8,
    location: "Berkshires",
    episodes: ["s8e9", "s8e10"],
    why: "A colder, sharper Berkshires chapter built around Dorinda’s hosting, Luann/Bethenny conflict, and holiday blowback.",
    mood: "Berkshires. Meltdown. Holidays."
  },
  {
    season: 8,
    location: "Mohegan Sun",
    episodes: ["s8e15", "s8e16"],
    why: "A casino micro-trip where dinner-party grievances move into gambling, dancing, and Countess engagement energy.",
    mood: "Casino. Dinner. Gambling."
  },
  {
    season: 8,
    location: "Miami",
    episodes: ["s8e17"],
    why: "The women finally get to Miami, where Bethenny’s information about Tom changes the season’s emotional temperature.",
    mood: "Miami. Tom. Evidence."
  },
  {
    season: 9,
    location: "Hamptons",
    episodes: ["s9e3"],
    why: "The group heads east for Ramona-hosted birthday energy and early-season Hamptons social weather.",
    mood: "Hamptons. Birthdays. Status."
  },
  {
    season: 9,
    location: "Berkshires",
    episodes: ["s9e8"],
    why: "Dorinda reopens the Berkshires and the group stages an intervention-like confrontation.",
    mood: "Berkshires. Intervention. Vodka."
  },
  {
    season: 9,
    location: "Washington, D.C.",
    episodes: ["s9e12"],
    why: "Carole and Dorinda travel to D.C., giving the season political texture and friendship-canon movement.",
    mood: "Washington. Politics. Friendship."
  },
  {
    season: 9,
    location: "Vermont",
    episodes: ["s9e13", "s9e14"],
    why: "A snowy trip with Bronx fallout, emotional breakdowns, slopes, headlines, and truth-or-dare tension.",
    mood: "Vermont. Slopes. Headlines."
  },
  {
    season: 9,
    location: "Mexico",
    lexChoice: true,
    episodes: ["s9e16", "s9e17", "s9e18"],
    why: "The Mexico arc is high-rewatch vacation nonsense: room politics, tequila, Luann going horizontal, and villa chaos.",
    mood: "Mexico. Tequila. Villa."
  },
  {
    season: 10,
    location: "Hamptons",
    episodes: ["s10e3"],
    why: "A Hamptons brunch trip where the Carole/Bethenny fracture starts feeling harder to ignore.",
    mood: "Hamptons. Brunch. Distance."
  },
  {
    season: 10,
    location: "Puerto Rico",
    episodes: ["s10e7"],
    why: "Bethenny and Dorinda travel to Puerto Rico for hurricane-relief work, giving the season a rare serious field-trip chapter.",
    mood: "Puerto Rico. Relief. Fences."
  },
  {
    season: 10,
    location: "Berkshires",
    episodes: ["s10e8"],
    why: "A Berkshires chapter with costumes, fritters, and the familiar Bluestone pressure-cooker effect.",
    mood: "Berkshires. Costumes. Fritters."
  },
  {
    season: 10,
    location: "Connecticut",
    episodes: ["s10e12"],
    why: "A smaller Connecticut/spa trip built around Luann’s rehab transition and the group’s fragile handling of it.",
    mood: "Connecticut. Spa. Fragility."
  },
  {
    season: 10,
    location: "Cartagena, Colombia",
    episodes: ["s10e15", "s10e16", "s10e17"],
    why: "The Cartagena arc: international glam, body/health stress, dinner unraveling, and the infamous boat ride.",
    mood: "Cartagena. Dinner. Boat Panic."
  },
  {
    season: 10,
    location: "Hamptons",
    episodes: ["s10e18"],
    why: "A post-Cartagena Hamptons landing with renovation, pricing, and return-to-New-York social texture.",
    mood: "Hamptons. Renovation. Price."
  },
  {
    season: 11,
    location: "Southampton",
    episodes: ["s11e2"],
    why: "A Southampton clambake chapter where the women carry city chaos into a Hamptons-adjacent setting.",
    mood: "Southampton. Clambake. Spiral."
  },
  {
    season: 11,
    location: "Berkshires",
    episodes: ["s11e6"],
    why: "A Bluestone Manor episode with mansion lore, family history, and ghostly country-house texture.",
    mood: "Berkshires. Mansion. Ghosts."
  },
  {
    season: 11,
    location: "Upstate New York",
    episodes: ["s11e11", "s11e12"],
    why: "An upstate run built around baby talk, family expectations, Luann’s cabaret focus, and group exhaustion.",
    mood: "Upstate. Baby-Talk. Cabaret."
  },
  {
    season: 11,
    location: "Miami",
    episodes: ["s11e13", "s11e14", "s11e15"],
    why: "A Miami trip where ex dynamics, alcohol-heavy conflict, and Luann’s recovery/cabaret tunnel vision collide.",
    mood: "Miami. Exes. Cabaret."
  },
  {
    season: 12,
    location: "Hamptons",
    episodes: ["s12e3", "s12e4"],
    why: "A Hamptons run with winery seating, tennis, and early-season grudges.",
    mood: "Hamptons. Winery. Tennis."
  },
  {
    season: 12,
    location: "Newport, Rhode Island",
    episodes: ["s12e9", "s12e10"],
    why: "A Newport trip shaped by Leah’s family conflict, alcohol-heavy energy, and group pile-on dynamics.",
    mood: "Newport. Sister. Brewing."
  },
  {
    season: 12,
    location: "Berkshires",
    episodes: ["s12e13", "s12e14"],
    why: "Bluestone Manor becomes cozy pressure cooker: Jovani, manners, exits, and hangover energy.",
    mood: "Bluestone. Jovani. Exit."
  },
  {
    season: 12,
    location: "Cancun, Mexico",
    episodes: ["s12e16", "s12e17", "s12e18", "s12e19"],
    why: "A long Cancun arc with mariachi, camels, beaches, men, group texts, and alcohol-heavy anger.",
    mood: "Cancun. Camels. Group-Text."
  },
  {
    season: 13,
    location: "Hamptons",
    episodes: ["s13e2", "s13e3"],
    why: "A Hamptons-area run where oversharing, winery talk, and language accountability define the season’s early friction.",
    mood: "Hamptons. Winery. Accountability."
  },
  {
    season: 13,
    location: "Salem, Massachusetts",
    episodes: ["s13e9", "s13e10", "s13e11"],
    why: "The Salem arc uses witch-trial framing for matchmaker tension, history tourism, boredom, and group fallout.",
    mood: "Salem. Witch Trials. Fallout."
  },
  {
    season: 14,
    location: "Hamptons",
    episodes: ["s14e3"],
    why: "The reboot cast heads to the Hamptons, where Jenna’s absence and the shakshuka issue become early trust tests.",
    mood: "Hamptons. Jenna. Shakshuka."
  },
  {
    season: 14,
    location: "Anguilla",
    episodes: ["s14e9", "s14e10", "s14e11"],
    why: "The Anguilla trip gives the reboot cast its first major destination arc: villa dynamics, Sai/Jessel conflict, and the Ubah phone fallout.",
    mood: "Anguilla. Villas. Phone."
  },
  {
    season: 14,
    location: "Connecticut",
    episodes: ["s14e14"],
    why: "A smaller finale travel beat that helps close the reboot season’s early group fault lines.",
    mood: "Connecticut. Closure. Dots."
  },
  {
    season: 15,
    location: "Hamptons",
    episodes: ["s15e2", "s15e3", "s15e4"],
    why: "A Hamptons run with guarded dynamics, Dramamine drama, and scorekeeping.",
    mood: "Hamptons. Dramamine. Scorekeeping."
  },
  {
    season: 15,
    location: "Puerto Rico",
    episodes: ["s15e11", "s15e12", "s15e13", "s15e14", "s15e15"],
    why: "The Puerto Rico arc: room politics, family vulnerability, dinner disasters, beach routines, and the finale’s severe interpersonal fallout.",
    mood: "Puerto Rico. Dinner. Fallout."
  }
];


// ── PICK MY EPISODE (MVP) ──
// A small set of hand-written prescriptions. Each is tagged against the picker
// questions and matched by overlap. Keep this curated so results feel intentional.
const prescriptions = [
  // Lex's Choice follows expressed viewing preferences, not an official ranking.
  {lexChoice: true, lexOnly: true, goal: "Quick Episode", mess: ["Lex's Recs", "Low-Stakes Nonsense"], time: "Single Episode", atmosphere: ["High-Energy Urban", "Surprise Me"], episodes: ["s5e10"], why: "Sonja’s toaster-oven ambitions, branding-meeting friction, and wonderfully sincere business delusion."},
  {lexChoice: true, lexOnly: true, goal: "Quick Episode", mess: ["Lex's Recs", "Low-Stakes Nonsense"], time: "Single Episode", atmosphere: ["Tropical & Chaotic", "Surprise Me"], episodes: ["s9e18"], why: "Affectionate Mexico bonding, tequila, and bad decisions—with Bethenny as part of the ensemble."},
  {lexChoice: true, lexOnly: true, goal: "Quick Episode", mess: ["Lex's Recs", "Low-Stakes Nonsense"], time: "Single Episode", atmosphere: ["High-Energy Urban", "Surprise Me"], episodes: ["s6e19"], why: "Carole’s birthday, Sonja/Harry absurdity, and city-party chemistry, with a little vulnerability."},
  {lexChoice: true, lexOnly: true, goal: "Short Arc", mess: ["Lex's Recs", "Low-Stakes Nonsense"], time: "Two-Episode Taste", atmosphere: ["Tropical & Chaotic", "Surprise Me"], episodes: ["s9e16", "s9e18"], why: "A Mexico sampler: the arrival and Luann’s fall, then the villa’s bonding and bad decisions. This skips Episode 17’s heavier sniping; it is a sampler, not a complete story arc."},
  {goal: "Short Arc", mess: ["Emotional Fallout"], time: "Two-Episode Taste", atmosphere: ["High-Energy Urban", "Cozy & Insular", "Surprise Me"], episodes: ["s16e3", "s16e4"], why: "A Brooklyn Seder becomes a two-episode conflict arc, with fallout carrying into Carole’s gala. Includes discussion of distressing tabloid history and relationship conflict."},
  {
    goal: "Quick Episode",
    mess: ["Iconic Canon"],
    time: "Single Episode",
    atmosphere: ["High-Energy Urban", "Surprise Me"],
    episodes: ["s6e20"],
    why: "One self-contained canon bomb: Aviva returns, the table combusts, and the leg enters franchise history. Minimal homework, maximum payoff.",
    alsoConsider: "S2E7 — “Kelly vs. Bethenny” for an earlier one-episode hierarchy classic."
  },
  {
    goal: "Quick Episode",
    mess: ["Low-Stakes Nonsense"],
    time: "Single Episode",
    atmosphere: ["High-Energy Urban", "Surprise Me"],
    episodes: ["s2e8"],
    why: "Tennis egos, partner politics, and the early Skinnygirl logo all in one compact early-RHONY capsule.",
    alsoConsider: "S8E12 — “Always the Bitch, Never the Bride” if you want stranger city-calendar nonsense."
  },
  {
    goal: "Quick Episode",
    mess: ["Emotional Fallout"],
    time: "Single Episode",
    atmosphere: ["Cozy & Insular", "Surprise Me"],
    episodes: ["s3e6"],
    why: "A Brooklyn Bridge walk becomes an emotional ambush. It is sharp, personal, and easy to drop into without watching the whole season first.",
    alsoConsider: "S9E10 — “Black Out and Get Out” if you want a later Bethenny/Ramona explosion."
  },
  {
    goal: "Quick Episode",
    mess: ["Low-Stakes Nonsense"],
    time: "Single Episode",
    atmosphere: ["Surprise Me", "High-Energy Urban"],
    episodes: ["s7e15"],
    why: "A clean, quotable boundary-breach episode: tropical setting, naked man fallout, and one of the best RHONY lines ever.",
    alsoConsider: "S6E20 — “The Last Leg” if you want a finale-level canon hit instead."
  },
  {
    goal: "Short Arc",
    mess: ["Iconic Canon"],
    time: "Story Arc",
    atmosphere: ["High-Energy Urban", "Surprise Me"],
    episodes: ["s3e9", "s3e10", "s3e14"],
    why: "A city sampler of the Jill/Bethenny collapse: messenger warfare, charity-event confrontation, and the final failed lunch.",
    alsoConsider: "S2E6–S2E8 if you want the Kelly/Bethenny and early Skinnygirl foundation instead."
  },
  {
    goal: "Short Arc",
    mess: ["Low-Stakes Nonsense"],
    time: "Two-Episode Taste",
    atmosphere: ["High-Energy Urban", "Cozy & Insular", "Surprise Me"],
    episodes: ["s2e7", "s2e8"],
    why: "Two episodes of classic early-RHONY absurdity: Kelly’s “I’m up here” sit-down, then tennis warfare and Skinnygirl logo plotting.",
    alsoConsider: "S5E10 — “You Want to What Me in the Where?” for Toaster Oven business delusion in one hit."
  },
  {
    goal: "Short Arc",
    mess: ["Emotional Fallout"],
    time: "Story Arc",
    atmosphere: ["Cozy & Insular", "Surprise Me"],
    episodes: ["s8e8", "s8e19", "s8e20"],
    why: "The Tom problem in three movements: introduction, investigation, and devastation. It is not quiet sadness; it is relationship fallout with receipts.",
    alsoConsider: "S9E9–S9E11 if you want the wedding-denial continuation."
  },
  {
    goal: "Short Arc",
    mess: ["Low-Stakes Nonsense"],
    time: "Story Arc",
    atmosphere: ["High-Energy Urban", "Surprise Me"],
    episodes: ["s5e10", "s5e11", "s5e12"],
    why: "A very RHONY city run: Toaster Oven mythology, holiday-party weirdness, and loyalty exams before St. Barts takes over.",
    alsoConsider: "S4E5–S4E6 for Sonja finances, masquerade energy, and social-team formation."
  },
  {
    goal: "Catch Me Up Before I Jump Ahead",
    mess: ["Iconic Canon"],
    time: "Full Season / Binge Mode",
    atmosphere: ["Surprise Me", "High-Energy Urban"],
    episodes: ["s5e1", "s5e10", "s5e13", "s5e14", "s5e15", "s5e18"],
    why: "The tight Season 5 bridge into Season 6: cast reset, Toaster Oven canon, St. Barts/Pirate/Aviva fallout, and the finale posture.",
    alsoConsider: "Read the Season 5 reunion footer after watching if you want the cleanest handoff into Season 6."
  },
  {
    goal: "Catch Me Up Before I Jump Ahead",
    mess: ["Emotional Fallout"],
    time: "Full Season / Binge Mode",
    atmosphere: ["Cozy & Insular", "Surprise Me"],
    episodes: ["s3e1", "s3e6", "s3e9", "s3e11", "s3e12", "s3e13", "s3e14"],
    why: "The essential Season 3 spine: Jill/Bethenny cold war, Brooklyn Bridge, messenger chaos, Scary Island, Jill’s arrival, and the final lunch.",
    alsoConsider: "S2E7 and S2E8 first if you want more context for Kelly and Bethenny before Scary Island."
  },
  {
    goal: "Catch Me Up Before I Jump Ahead",
    mess: ["Low-Stakes Nonsense"],
    time: "Two-Episode Taste",
    atmosphere: ["High-Energy Urban", "Surprise Me"],
    episodes: ["s1e4", "s1e6"],
    why: "The shortest useful early-RHONY foundation: private-school/social-climbing dinner energy plus Luann’s Countess etiquette canon.",
    alsoConsider: "S2E4 — “If You Have Nothing Nice to Say...” if you want more Luann title politics."
  },
  {
    goal: "Catch Me Up Before I Jump Ahead",
    mess: ["Low-Stakes Nonsense"],
    time: "Story Arc",
    atmosphere: ["Surprise Me"],
    episodes: ["s4e5", "s4e6", "s4e8", "s4e9", "s4e10"],
    why: "The cleanest Season 4 context path: Sonja’s real-world financial strain, subgroup warfare, and the Morocco trip that closes the original era’s social logic.",
    alsoConsider: "S4E15 — “Video Killed the Countess” if Luann music canon is the priority."
  },
  {
    goal: "Give Me Vacation Chaos",
    mess: ["Iconic Canon"],
    time: "Story Arc",
    atmosphere: ["Tropical & Chaotic", "Surprise Me"],
    episodes: ["s3e11", "s3e12", "s3e13"],
    why: "Scary Island: St. John, jelly beans, group confusion, and Jill’s catastrophic surprise arrival. This is the trip arc that made the format feel dangerous.",
    alsoConsider: "S5E13–S5E15 for the St. Barts Pirate arc."
  },
  {
    goal: "Give Me Vacation Chaos",
    mess: ["Low-Stakes Nonsense"],
    time: "Story Arc",
    atmosphere: ["Tropical & Chaotic", "Surprise Me"],
    lexChoice: true,
    episodes: ["s9e16", "s9e17", "s9e18"],
    why: "Mexico is high-rewatch vacation nonsense: room politics, tequila, Luann falling, and the group getting loose without feeling grim.",
    alsoConsider: "S12E16–S12E19 for another long Mexico run."
  },
  {
    goal: "Give Me Vacation Chaos",
    mess: ["Emotional Fallout"],
    time: "Story Arc",
    atmosphere: ["Tropical & Chaotic", "Surprise Me"],
    episodes: ["s5e13", "s5e14", "s5e15"],
    why: "St. Barts starts playful, then turns into Pirate alibis, Aviva’s late arrival, and the “white trash” rupture.",
    alsoConsider: "S5E16 for the post-trip dinner litigation back in New York."
  },
  {
    goal: "Give Me Vacation Chaos",
    mess: ["Low-Stakes Nonsense"],
    time: "Two-Episode Taste",
    atmosphere: ["Cozy & Insular", "Surprise Me"],
    episodes: ["s12e13", "s12e14"],
    why: "Bluestone Manor is less tropical vacation and more cozy pressure cooker: Jovani, manners, exits, and hangover energy.",
    alsoConsider: "S8E9–S8E10 if you want a colder, meaner Berkshires chapter."
  },
  {
    goal: "Give Me Vacation Chaos",
    mess: ["Iconic Canon", "Emotional Fallout"],
    time: "Story Arc",
    atmosphere: ["Tropical & Chaotic", "Surprise Me"],
    episodes: ["s4e8", "s4e9", "s4e10"],
    why: "Morocco gives you Fortune Teller prophecy, camel panic, and clique warfare, with a needed note for 2011-era cultural-tourism/orientalist framing.",
    alsoConsider: "S10E15–S10E17 for Cartagena, if you want a later international trip with heavier travel stress."
  }
];

// Lex Index: explicit favorites and rewatch candidates; arcs approved as viewing combinations.
const lexLibrary = [
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "favorite",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s9e18"
    ],
    "why": "Mexico villa bonding and uninhibited group silliness.",
    "vibes": [
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "favorite",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Cozy & Insular"
    ],
    "episodes": [
      "s10e8"
    ],
    "why": "A Berkshires murder mystery and costume party.",
    "vibes": [
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "favorite",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s12e11"
    ],
    "why": "Halloween at Blood Manor in New York.",
    "vibes": [
      "nyc",
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "favorite",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s16e1"
    ],
    "why": "Jessel’s Lunar New Year gathering and immediate new-cast drama.",
    "vibes": [
      "nyc",
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s3e7"
    ],
    "why": "Sonja joins the ensemble and introduces her townhouse life.",
    "vibes": [
      "nyc"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "Surprise Me"
    ],
    "episodes": [
      "s5e6"
    ],
    "why": "Heather hosts the women in London.",
    "vibes": [
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s5e8"
    ],
    "why": "Wine pranks and retaliation.",
    "vibes": [
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Iconic Canon"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s5e13"
    ],
    "why": "St. Barts and the pirate storyline.",
    "vibes": [
      "antics",
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "High-Stakes Confrontation"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s6e2"
    ],
    "why": "Carole and Aviva’s literary dispute.",
    "vibes": [
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Surprise Me"
    ],
    "episodes": [
      "s6e15"
    ],
    "why": "Montana activities and group friction.",
    "vibes": [
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Iconic Canon"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s7e15"
    ],
    "why": "Heather challenges Luann over overnight guests.",
    "vibes": [
      "clashes",
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Emotional Fallout"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s8e20"
    ],
    "why": "The Tom revelation and its fallout.",
    "vibes": [
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "High-Stakes Confrontation"
    ],
    "atmosphere": [
      "Cozy & Insular"
    ],
    "episodes": [
      "s9e9"
    ],
    "why": "The group raises Tom rumors with Luann.",
    "vibes": [
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s9e16"
    ],
    "why": "Mexico room politics and Luann’s tumble.",
    "vibes": [
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s10e2"
    ],
    "why": "Carole runs the NYC Marathon amid financial accusations about Tinsley.",
    "vibes": [
      "nyc",
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s11e5"
    ],
    "why": "Dog fashion and Halloween preparations.",
    "vibes": [
      "nyc",
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Cozy & Insular"
    ],
    "episodes": [
      "s12e4"
    ],
    "why": "Hamptons party dynamics and tennis.",
    "vibes": [
      "antics",
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s12e5"
    ],
    "why": "Sonja’s fashion show.",
    "vibes": [
      "nyc"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s12e20"
    ],
    "why": "Leah celebrates Married to the Mob.",
    "vibes": [
      "nyc"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Cozy & Insular"
    ],
    "episodes": [
      "s13e10"
    ],
    "why": "Salem historical excursions.",
    "vibes": [
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s14e1"
    ],
    "why": "The reboot and cheese dispute.",
    "vibes": [
      "nyc",
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s14e13"
    ],
    "why": "Couples night at Swingers.",
    "vibes": [
      "nyc",
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s15e5"
    ],
    "why": "A mystery-themed gathering.",
    "vibes": [
      "nyc",
      "antics"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s15e11"
    ],
    "why": "Puerto Rico room assignments.",
    "vibes": [
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexOnly": false,
    "lexEvidence": "rewatch",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s16e5"
    ],
    "why": "Moskito Island gossip and marriage discussions.",
    "vibes": [
      "clashes"
    ]
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Cozy & Insular",
      "High-Energy Urban"
    ],
    "episodes": [
      "s12e4",
      "s12e5"
    ],
    "why": "Hamptons social dynamics followed by Sonja’s Fashion Week ambitions.",
    "vibes": [
      "nyc",
      "antics"
    ],
    "title": "Hamptons to the runway"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s9e16",
      "s9e18"
    ],
    "why": "Mexico highlights, skipping the heavier middle episode; a sampler.",
    "vibes": [
      "antics"
    ],
    "title": "Mexico highlights"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Iconic Canon"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s5e13",
      "s5e14"
    ],
    "why": "The pirate encounter and subsequent alibis.",
    "vibes": [
      "antics",
      "clashes"
    ],
    "title": "Pirate alibis"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Cozy & Insular"
    ],
    "episodes": [
      "s13e9",
      "s13e10"
    ],
    "why": "Salem and historical excursions.",
    "vibes": [
      "antics"
    ],
    "title": "Witching around Salem"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Emotional Fallout"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s16e5",
      "s16e6"
    ],
    "why": "Moskito Island gossip and escalating tensions.",
    "vibes": [
      "clashes"
    ],
    "title": "Moskito Island gossip"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Iconic Canon"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s5e13",
      "s5e14",
      "s5e15"
    ],
    "why": "St. Barts pirate revelations and vacation fallout.",
    "vibes": [
      "antics",
      "clashes"
    ],
    "title": "The St. Barts pirate saga"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s7e12",
      "s7e13",
      "s7e14",
      "s7e15"
    ],
    "why": "Turks and Caicos villa dynamics and the uncool confrontation.",
    "vibes": [
      "antics",
      "clashes"
    ],
    "title": "Turks and Caicos"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s9e16",
      "s9e17",
      "s9e18"
    ],
    "why": "Mexico room politics, tequila and group bonding; includes heavier arguments.",
    "vibes": [
      "antics"
    ],
    "title": "Tequila in Mexico"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s12e16",
      "s12e17",
      "s12e18",
      "s12e19"
    ],
    "why": "Cancun vacation activities and group friction.",
    "vibes": [
      "antics",
      "clashes"
    ],
    "title": "Cancun antics"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "Cozy & Insular"
    ],
    "episodes": [
      "s13e9",
      "s13e10",
      "s13e11"
    ],
    "why": "Salem historical outings and contrasting personalities.",
    "vibes": [
      "antics",
      "clashes"
    ],
    "title": "Witching around Salem"
  },
  {
    "lexChoice": true,
    "lexEvidence": "approved viewing combination",
    "mess": [
      "Emotional Fallout"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "episodes": [
      "s16e5",
      "s16e6",
      "s16e7"
    ],
    "why": "Moskito Island marriage rumors and loyalty disputes.",
    "vibes": [
      "clashes"
    ],
    "title": "Trouble in paradise"
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s12e3",
      "s12e4",
      "s12e5"
    ],
    "title": "Hamptons to Fashion Week",
    "vibes": [
      "nyc",
      "antics"
    ],
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "Cozy & Insular",
      "High-Energy Urban"
    ],
    "why": "A winery outing, tennis rivalry and Sonja’s runway show offer a mix of weekend antics and city fashion."
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s12e5",
      "s12e20"
    ],
    "title": "New York fashion and business",
    "vibes": [
      "nyc"
    ],
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "why": "A sampler of Sonja’s runway show and Leah’s streetwear anniversary. Lex enjoys professional ventures, fashion and Leah’s brand story."
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s12e5",
      "s12e11",
      "s12e20"
    ],
    "title": "Season 12 city sampler",
    "vibes": [
      "nyc",
      "antics"
    ],
    "mess": [
      "Low-Stakes Nonsense"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "why": "Fashion Week, Halloween at Blood Manor and Married to the Mob’s anniversary. A city-focused sampler rather than a continuous arc."
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s12e9",
      "s12e10",
      "s12e11"
    ],
    "title": "Newport to Halloween",
    "vibes": [
      "antics",
      "clashes"
    ],
    "mess": [
      "Emotional Fallout",
      "High-Stakes Confrontation"
    ],
    "atmosphere": [
      "Cozy & Insular",
      "High-Energy Urban"
    ],
    "why": "Leah invites her sister to Newport, tensions rise at dinner, and the women return to NYC for Blood Manor. Includes conflict as well as playful activities."
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s12e16",
      "s12e17",
      "s12e18"
    ],
    "title": "Cancun beach antics",
    "vibes": [
      "antics",
      "clashes"
    ],
    "mess": [
      "Low-Stakes Nonsense",
      "High-Stakes Confrontation"
    ],
    "atmosphere": [
      "Tropical & Chaotic"
    ],
    "why": "Cancun confrontations, camel rides and Luann and Leah bringing men back to the villa."
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s13e10",
      "s13e11"
    ],
    "title": "Salem after dark",
    "vibes": [
      "clashes"
    ],
    "mess": [
      "High-Stakes Confrontation"
    ],
    "atmosphere": [
      "Cozy & Insular"
    ],
    "why": "The Pioneer Village outing and the continuing Sonja–Bershan argument. Salem is among Lex’s personally recommended trips."
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s16e1",
      "s16e2",
      "s16e3"
    ],
    "title": "A new New York",
    "vibes": [
      "nyc",
      "clashes"
    ],
    "mess": [
      "Petty Social Politics",
      "High-Stakes Confrontation"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "why": "Lunar New Year, Daisy’s brunch and a Brooklyn Seder introduce the new group and its tensions."
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s16e1",
      "s16e3"
    ],
    "title": "New faces, New York tables",
    "vibes": [
      "nyc",
      "clashes"
    ],
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "why": "A sampler of the Lunar New Year gathering and Brooklyn Seder; the premiere is one of Lex’s confirmed favorites."
  },
  {
    "lexChoice": true,
    "lexEvidence": "proposed combination based on Lex Index",
    "episodes": [
      "s16e8",
      "s16e9",
      "s16e10",
      "s16e11"
    ],
    "title": "Back in the city",
    "vibes": [
      "nyc",
      "clashes"
    ],
    "mess": [
      "Petty Social Politics",
      "Emotional Fallout"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "why": "Husband rumors, invitation disputes and birthday-party fallout. Lex enjoys these storylines, not necessarily every individual episode."
  }
];
const moodAdditions = [
  {
    "mess": [
      "Emotional Fallout",
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s16e8",
      "s16e9"
    ],
    "why": "Husband rumors follow the women back to New York, followed by birthday invitation politics."
  },
  {
    "mess": [
      "Petty Social Politics",
      "High-Stakes Confrontation"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s16e10",
      "s16e11"
    ],
    "why": "Comedy-show confrontations, the memory supplement gift and Carole’s essay."
  },
  {
    "mess": [
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s16e9"
    ],
    "why": "Birthday invitations become a dispute over social access."
  },
  {
    "mess": [
      "High-Stakes Confrontation",
      "Petty Social Politics"
    ],
    "atmosphere": [
      "High-Energy Urban"
    ],
    "episodes": [
      "s16e3"
    ],
    "why": "A Brooklyn Seder brings etiquette and interpersonal conflict together."
  },
  {
    "episodes": [
      "s16e2"
    ],
    "mess": [
      "Emotional Fallout",
      "Petty Social Politics"
    ],
    "why": "Daisy’s brunch revives old tensions while Erin faces a home emergency.",
    "atmosphere": [
      "High-Energy Urban"
    ]
  },
  {
    "episodes": [
      "s16e8"
    ],
    "mess": [
      "Emotional Fallout",
      "High-Stakes Confrontation"
    ],
    "why": "Husband rumors follow the group back to New York.",
    "atmosphere": [
      "High-Energy Urban"
    ]
  },
  {
    "episodes": [
      "s16e11"
    ],
    "mess": [
      "Petty Social Politics",
      "High-Stakes Confrontation"
    ],
    "why": "Jessel’s birthday, Erika’s gift and Carole’s essay fuel fresh conflict.",
    "atmosphere": [
      "High-Energy Urban"
    ]
  }
];
const moodLibrary = [...prescriptions.filter(p=>!p.lexOnly && p.episodes.length<=4), ...lexLibrary, ...moodAdditions];

let lastPrescriptionKey = "";

let sortState = { key: "season", direction: "asc" };

const el = {
  seasonFilter: document.querySelector("#seasonFilter"),
  searchFilter: document.querySelector("#searchFilter"),
  essentialFilter: document.querySelector("#essentialFilter"),
  seasonContainer: document.querySelector("#seasonContainer"),
  resultCount: document.querySelector("#resultCount"),
  castGuide: document.querySelector("#castGuide"),
  tripsGuide: document.querySelector("#tripsGuide"),
  pickerForm: document.querySelector("#pickerForm"),
  pickerStart: document.querySelector("#pickerStart"),
  prescription: document.querySelector("#prescription")
};

init();

function init() {
  seasons.forEach((season) => {
    const option = document.createElement("option");
    option.value = season.season;
    option.textContent = `Season ${season.season}`;
    el.seasonFilter.append(option);
  });

  document.querySelector("#filters").addEventListener("input", renderEpisodeGuide);
  const openRatingKey = () => { if (location.hash === "#how") document.querySelector("#guideLegend").open = true; };
  openRatingKey();
  const syncNav = () => {
    const hash = location.hash;
    const links = document.querySelectorAll(".topbar a[href^='#']");
    const selected = Array.from(links).find(link => link.getAttribute("href") === hash) || document.querySelector('.topbar a[href="#guide"]');
    links.forEach(link => { if (link === selected) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); });
  };
  syncNav();
  window.addEventListener("hashchange", syncNav);
  window.addEventListener("hashchange", openRatingKey);
  document.querySelector('a[href="#how"]')?.addEventListener("click", () => { document.querySelector("#guideLegend").open = true; });
  document.querySelector("#filters").addEventListener("change", renderEpisodeGuide);
  el.seasonContainer.addEventListener("click", handleGuideClick);
  document.addEventListener("click", handleEpisodeJump);
  document.addEventListener("click", handlePickerAction);
  renderEpisodeGuide();
  renderCastGuide();
  renderTripsGuide();
  initPicker();
}

// ── PICK MY EPISODE LOGIC ──
function initPicker() {
  if (!el.pickerForm) return;

  if (el.pickerStart) {
    el.pickerStart.addEventListener("click", () => {
      el.pickerForm.hidden = false;
      el.pickerStart.hidden = true;
    });
  }

  setupPickerCardFlow();
  limitMessSelection();

  el.pickerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    lastPrescriptionKey = "";
    renderPrescription(readPickerAnswers());
    el.pickerForm.hidden = true;
    el.prescription.scrollIntoView({behavior:"smooth",block:"nearest"});
  });
}

function setupPickerCardFlow() {
  const allSteps = [...el.pickerForm.querySelectorAll(".picker-q")];
  const actions = el.pickerForm.querySelector(".picker-actions");
  const submitButton = actions?.querySelector('button[type="submit"]');

  if (!allSteps.length || !actions || !submitButton) return;

  let currentStep = 0;

  const progress = document.createElement("div");
  progress.className = "picker-progress";
  el.pickerForm.prepend(progress);

  const flowControls = document.createElement("div");
  flowControls.className = "picker-flow-controls";

  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "button ghost picker-back";
  backButton.textContent = "Back";

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "button primary picker-next";
  nextButton.textContent = "Next";

  flowControls.append(backButton);
  actions.prepend(flowControls);
  actions.insertBefore(nextButton, submitButton);

  submitButton.textContent = "Show my picks";

  function getActiveSteps() {
    const lex = el.pickerForm.querySelector('input[name="mode"]:checked')?.value === "Lex's Recs";
    return allSteps.filter(step => lex ? ['mode','lex-time','lex-vibe'].includes(step.dataset.stepName) : !['lex-time','lex-vibe'].includes(step.dataset.stepName));
  }

  function updateStep() {
    const activeSteps = getActiveSteps();
    if (currentStep >= activeSteps.length) currentStep = activeSteps.length - 1;

    allSteps.forEach((step) => {
      const isActive = step === activeSteps[currentStep];
      const isInFlow = activeSteps.includes(step);
      step.hidden = !isActive || !isInFlow;
      step.classList.toggle("is-active", isActive);
    });

    progress.textContent = `Question ${currentStep + 1} of ${activeSteps.length}`;

    backButton.hidden = currentStep === 0;
    nextButton.hidden = activeSteps[currentStep]?.dataset.stepName !== 'mess';
    submitButton.hidden = currentStep !== activeSteps.length - 1;
  }

  nextButton.addEventListener("click", () => {
    const activeSteps = getActiveSteps();
    currentStep = Math.min(currentStep + 1, activeSteps.length - 1);
    updateStep();
  });

  backButton.addEventListener("click", () => {
    currentStep = Math.max(currentStep - 1, 0);
    updateStep();
  });

  // Radio choices advance on explicit activation, including a previously selected answer.
  // The last question keeps a confirmation button; multi-select keeps Next.
  allSteps.forEach(step => {
    step.addEventListener("click", event => {
      const input = event.target;
      if (!input.matches('input[type="radio"]') || step.hidden) return;
      const activeSteps = getActiveSteps();
      const index = activeSteps.indexOf(step);
      if (index < 0 || index >= activeSteps.length - 1) return;
      currentStep = index + 1;
      updateStep();
      activeSteps[currentStep].querySelector(".picker-question-title")?.focus({preventScroll:true});
    });
    step.addEventListener("keydown", event => {
      if (event.key !== "Enter" || !event.target.matches('input[type="radio"]')) return;
      event.preventDefault();
      event.target.click();
    });
  });
  el.pickerForm.addEventListener("reset", () => {
    currentStep = 0;
    queueMicrotask(updateStep);
  });

  updateStep();
}

// Enforce the "pick up to 2" rule without permanently greying out options.
function limitMessSelection() {
  const boxes = [...el.pickerForm.querySelectorAll('input[name="mess"]')];

  boxes.forEach((box) => {
    box.addEventListener("change", () => {
      const checked = boxes.filter((b) => b.checked);

      if (checked.length > 2) {
        box.checked = false;
      }
    });
  });
}

function readPickerAnswers() {
  const form = el.pickerForm;
  return {
    mode: form.querySelector('input[name="mode"]:checked')?.value || "Match my mood",
    lexTime: form.querySelector('input[name="lexTime"]:checked')?.value || "Surprise Me",
    lexVibe: form.querySelector('input[name="lexVibe"]:checked')?.value || "any",
    mess: [...form.querySelectorAll('input[name="mess"]:checked')].map((input) => input.value),
    time: form.querySelector('input[name="time"]:checked')?.value || "Single Episode",
    atmosphere: form.querySelector('input[name="atmosphere"]:checked')?.value || "Surprise Me"
  };
}

// Episode count is a firm limit; mood and setting rank the eligible selections.
function scorePrescription(prescription, answers) {
  const moodScore = prescription.mess.filter((tag) => answers.mess.includes(tag)).length * 3;
  const settingScore = answers.atmosphere !== "Surprise Me" && prescription.atmosphere.includes(answers.atmosphere) ? 3 : 0;
  return moodScore + settingScore;
}

function matchesEpisodeCount(prescription, time) {
  const count = prescription.episodes.length;
  if (time === "Single Episode") return count === 1;
  if (time === "Two-Episode Taste") return count === 2;
  return count >= 3 && count <= 4;
}

function pickPrescription(answers, excludeKey = "") {
  const wantsLex = answers.mode === "Lex's Recs";
  const key = p => p.episodes.join("|");
  const available = p => p.episodes.every(id => allEpisodes.some(e => e.id === id));
  let candidates = (wantsLex ? lexLibrary.filter(p=>answers.lexTime==="Surprise Me" || matchesEpisodeCount(p, answers.lexTime)) : moodLibrary.filter(p=>matchesEpisodeCount(p, answers.time))).filter(available);
  candidates = [...new Map(candidates.map(p=>[key(p),p])).values()];
  if (wantsLex && answers.lexVibe && answers.lexVibe !== "any") candidates = candidates.filter(p=>p.vibes?.includes(answers.lexVibe));
  if (!wantsLex && answers.atmosphere !== "Surprise Me") {
    const exact = candidates.filter(p=>p.atmosphere.includes(answers.atmosphere));
    if (exact.length) candidates = exact;
  }
  const alternatives = candidates.filter(p=>key(p)!==excludeKey);
  const pool = alternatives.length ? alternatives : candidates;
  if (!pool.length) return null;
  if (wantsLex) return pool[Math.floor(Math.random()*pool.length)];
  const bestScore = Math.max(...pool.map(p=>scorePrescription(p,answers)));
  const best = pool.filter(p=>scorePrescription(p,answers)===bestScore);
  return best[Math.floor(Math.random()*best.length)];
}

function findEpisodeById(id) {
  return allEpisodes.find((episode) => episode.id === id);
}

function episodeCode(episode) {
  return `S${episode.season}E${String(episode.ep).padStart(2, "0")}`;
}

function renderPrescription(answers, options = {}) {
  const match = pickPrescription(answers, options.excludeKey ? lastPrescriptionKey : "");
  const episodes = match ? match.episodes.map(findEpisodeById).filter(Boolean) : [];
  if (!episodes.length) {
    el.prescription.innerHTML = '<div class="empty-state">No matching recommendation yet. <button type="button" class="button ghost" data-picker-action="reset">Reset quiz</button></div>';
    return;
  }
  lastPrescriptionKey = match.episodes.join("|");
  const lex = answers.mode === "Lex's Recs";
  const bucket = episodes.length===1 ? "One and Done" : episodes.length===2 ? "Double Feature" : "Story Arc";
  const continuous = episodes.every((ep,i)=>i===0 || ep.season===episodes[i-1].season && ep.ep===episodes[i-1].ep+1);
  const reason = episodes.length===1 ? "Why this one?" : episodes.length===2 ? "Why these two?" : continuous ? "Why this arc?" : "Why these episodes?";
  el.prescription.innerHTML = `
    <article class="prescription-card editorial-result">
      <div class="prescription-label">${lex ? "Lex’s Recs · " : "Match My Mood · "}${bucket}${lex && answers.lexTime==="Surprise Me" ? " · Surprise Me" : ""}</div>
      ${episodes.length>1 ? `<h3 class="result-heading">${escapeHtml(match.title || (continuous ? "Watch in order" : "A curated sampler"))}</h3>` : ""}
      <div class="result-episodes">
        ${episodes.map(ep=>`<section class="result-episode">
          <div class="result-code">${episodeCode(ep)}</div>
          <h4><a href="#${ep.id}" data-episode-jump="${ep.id}">${escapeHtml(ep.episodeTitle || "Episode "+ep.ep)}</a></h4>
          <p>${escapeHtml(ep.editorialSynopsis || ep.officialSynopsis || ep.synopsis || "")}</p>
        </section>`).join("")}
      </div>
      <div class="result-reason"><h4>${reason}</h4><p>${escapeHtml(match.why)}</p>
      ${lex && match.lexEvidence==="favorite" ? '<p class="result-breadcrumb">One of Lex’s confirmed favorite episodes.</p>' : ""}
      ${!lex && answers.atmosphere!=="Surprise Me" && !match.atmosphere.includes(answers.atmosphere) ? '<p class="result-breadcrumb">Closest available match; the setting differs from your selection.</p>' : ""}
      ${!lex && answers.mess.length && !match.mess.some(tag=>answers.mess.includes(tag)) ? '<p class="result-breadcrumb">The requested mood is not available at this viewing length and setting.</p>' : ""}
      </div>
      <div class="prescription-actions">
        <button type="button" class="button ghost prescription-try" data-picker-action="try-again">Try another recommendation</button>
        <button type="button" class="button ghost prescription-reset" data-picker-action="reset">Reset quiz</button>
      </div>
    </article>`;
}

function handlePickerAction(event) {
  const actionButton = event.target.closest("[data-picker-action]");
  if (!actionButton) return;

  if (actionButton.dataset.pickerAction === "try-again") {
    renderPrescription(readPickerAnswers(), { excludeKey: true });
    return;
  }

  if (actionButton.dataset.pickerAction === "reset") {
    resetPicker();
  }
}

function resetPicker() {
  el.pickerForm.reset();
  lastPrescriptionKey = "";
  el.prescription.innerHTML = "";
  el.pickerForm.hidden = true;
  if (el.pickerStart) el.pickerStart.hidden = false;

  const progress = el.pickerForm.querySelector(".picker-progress");
  const firstStep = el.pickerForm.querySelector(".picker-q");

  el.pickerForm.querySelectorAll(".picker-q").forEach((step) => {
    step.hidden = step !== firstStep;
    step.classList.toggle("is-active", step === firstStep);
  });

  if (progress) progress.textContent = "Question 1 of 4";
}


function getFilteredEpisodes() {
  const selectedSeason = el.seasonFilter.value;
  const searchTerm = el.searchFilter?.value.trim().toLowerCase() || "";

  let result = allEpisodes.filter((episode) => {
    if (selectedSeason !== "all" && episode.season !== Number(selectedSeason)) return false;
    if (el.essentialFilter?.checked && getWatchStatus(episode) !== "essential") return false;

    const searchable = [
      episode.episodeTitle,
      episode.synopsis,
      episode.officialSynopsis,
      episode.editorialSynopsis,
      episode.chaos,
      episode.notes,
      episode.watchStatus,
      episode.enjoymentTier,
      `season ${episode.season}`,
      `s${episode.season}e${episode.ep}`
    ].join(" ").toLowerCase();

    const regex = new RegExp(`\\b${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");

    if (searchTerm && !regex.test(searchable)) return false;
    return true;
  });

  result = [...result].sort((a, b) => compareEpisodes(a, b));
  return result;
}

function compareEpisodes(a, b) {
  const direction = sortState.direction === "asc" ? 1 : -1;
  const key = sortState.key;
  const tierRanks = { good: 1, great: 2, elite: 3 };
  const value = (episode) => key === "episode" ? episode.ep
    : key === "enjoyment" ? (tierRanks[getEnjoymentTier(episode)] ?? null)
    : episode[key];
  const aValue = value(a);
  const bValue = value(b);
  if (aValue == null && bValue != null) return 1;
  if (bValue == null && aValue != null) return -1;
  if (aValue === bValue) return a.season === b.season ? a.ep - b.ep : a.season - b.season;
  return aValue > bValue ? direction : -direction;
}

function renderEpisodeGuide() {
  const hint = document.querySelector("#viewingHint");
  if (hint) hint.textContent = el.essentialFilter.checked ? "The episodes that move the story forward." : "Every episode, including the delightful detours.";
  const episodes = getFilteredEpisodes();
  el.resultCount.textContent = `${episodes.length} of ${allEpisodes.length} rows`;
  const bySeason = new Map();
  episodes.forEach((episode) => {
    if (!bySeason.has(episode.season)) bySeason.set(episode.season, []);
    bySeason.get(episode.season).push(episode);
  });

  if (!episodes.length) {
    el.seasonContainer.innerHTML = `<div class="empty-state">No episode rows match this mood. Loosen one filter and try again.</div>`;
    return;
  }

  const openSeasons = new Set();
  el.seasonContainer.querySelectorAll('.episodes-disclosure[data-season]').forEach((d) => {
    if (d.open) openSeasons.add(d.dataset.season);
  });

  el.seasonContainer.innerHTML = seasons
    .filter((season) => bySeason.has(season.season))
    .map((season) => renderSeasonPanel(season, bySeason.get(season.season)))
    .join("");

  if (openSeasons.size) {
    el.seasonContainer.querySelectorAll('.episodes-disclosure[data-season]').forEach((d) => {
      if (openSeasons.has(d.dataset.season)) d.open = true;
    });
  }
}

function hasActiveFilters() {
  return el.seasonFilter.value !== "all"
    || Boolean(el.searchFilter?.value.trim())
    || Boolean(el.essentialFilter?.checked);
}

function matchesTheme(episode, keywords = []) {
  if (!keywords.length) return false;
  const haystack = `${episode.synopsis} ${episode.officialSynopsis || ""} ${episode.editorialSynopsis || ""} ${episode.chaos} ${episode.notes}`.toLowerCase();
  return keywords.some((keyword) => haystack.includes(keyword.toLowerCase()));
}

function getMatchedThemeLabels(episode, themes, labels) {
  return Object.entries(themes)
    .filter(([, keywords]) => matchesTheme(episode, keywords))
    .map(([key]) => labels[key]);
}

function getBiasLabels(episode) {
  const labels = getMatchedThemeLabels(episode, biasThemes, biasThemeLabels);
  return episode.bias > 0 && !labels.length ? ["General social fatigue"] : labels;
}

function getDarkLabels(episode) {
  const labels = getMatchedThemeLabels(episode, darkThemes, darkThemeLabels);
  return episode.darkness > 0 && !labels.length ? ["General heavy material"] : labels;
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function renderSeasonPanel(season, episodes) {
  const cast = season.cast;
  const verified = season.sourceStatus === "Peacock verified";
  const seasonTitle = `Season ${season.season}${seasonYears[season.season] ? `: ${seasonYears[season.season]}` : ""}`;
  return `
    <article class="season-panel" id="season-${season.season}">
      <div class="season-header">
        <span class="season-title-wrap">
          <span class="season-title">${seasonTitle}</span>
          <span class="source-status ${verified ? "verified" : "provisional"}">${escapeHtml(season.sourceStatus || "Source status pending")}</span>
        </span>
        <span class="season-meta">${episodes.length} visible rows · ${season.episodes.length} ${season.currentlyAiring ? "released · Currently airing" : "total"}</span>
      </div>
      <div class="cast-block">
        ${renderCastColumn("Returning Cast", cast.returning)}
        ${renderCastColumn("Departed Cast", cast.departed)}
        ${renderCastColumn("New Cast", cast.new)}
      </div>
      <details class="episodes-disclosure" data-season="${season.season}">
        <summary>
          <span class="episode-table-toggle-label">Episode table <span aria-hidden="true">click to expand ↓</span></span>
          <span>${episodes.length} visible rows</span>
        </summary>
        <div class="table-wrap">
          <table class="episode-table compact-episode-table">
            <thead>
              <tr>
                ${header("episode", "Episode")}
                ${header("synopsis", "Synopsis")}
                ${header("chaos", "Chaos Agents")}
                ${header("nyc", "NYC texture")}
              </tr>
            </thead>
            <tbody>
              ${episodes.map(renderEpisodeRow).join("")}
            </tbody>
          </table>
        </div>
        ${season.footer ? `<div class="footer-note"><strong>Reunion footer:</strong> ${escapeHtml(season.footer)}</div>` : ""}
      </details>
    </article>
  `;
}

function header(key, label) {
  const marker = sortState.key === key ? (sortState.direction === "asc" ? " ↑" : " ↓") : "";
  const content = key === "nyc"
    ? `${label}${marker}`
    : `${label}${marker}`;
  return `<th><button class="th-button ${key === "nyc" ? "apple-sort-button" : ""}" data-sort="${key}" type="button" aria-label="Sort by ${escapeHtml(label.replace(/[🍎😮‍💨😔]/g, "").trim() || label)}">${content}</button></th>`;
}
function renderCastColumn(title, names) {
  return `
    <div>
      <h4>${title}</h4>
      <p>${names.length ? names.map(escapeHtml).join(", ") : "None listed in source guide."}</p>
    </div>
  `;
}

function renderEpisodeRow(episode) {
  const official = episode.officialSynopsis || episode.synopsis;
  const displaySynopsis = episode.editorialSynopsis || official;
  const note = episode.notes || "";
  const showNote = note && note !== displaySynopsis;

  return `
    <tr id="${episode.id}">
      <td class="ep-cell episode-identity-cell" data-label="Episode">
        <span class="ep-code">S${episode.season} · E${episode.ep}</span>
        ${episode.episodeTitle ? `<span class="ep-title">${escapeHtml(episode.episodeTitle)}</span>` : ""}
        <div class="ep-badges">
          <div class="rating-group"><div class="rating-label">Storyline relevance</div>${renderWatchBadge(episode)}</div>
          <div class="rating-group"><div class="rating-label">Enjoyment</div>${renderEnjoymentBadge(episode)}</div>
        </div>
      </td>
      <td class="synopsis-cell" data-label="Synopsis">
        <p class="editorial-synopsis">${escapeHtml(displaySynopsis)}</p>
        ${showNote ? `<p class="episode-note">${episode.travel ? `<span class="mini-tag">Travel</span>` : ""}${escapeHtml(note)}</p>` : ""}
      </td>
      <td class="chaos-cell chaos-agents-cell" data-label="Chaos Agents">
        ${renderChaosAgents(episode.chaos)}
      </td>
      <td class="score-cell nyc-cell" data-label="NYC texture">${renderNYCTexture(episode.nyc)}</td>
    </tr>
  `;
}

function renderNYCTexture(score, example = false) {
  const rated = score != null && Number.isInteger(Number(score)) && Number(score) >= 1 && Number(score) <= 5;
  const value = rated ? Number(score) : null;
  const apples = Array.from({ length: 5 }, (_, i) => `<svg class="texture-apple ${rated && i < value ? "is-filled" : "is-muted"}" viewBox="0 0 32 34" aria-hidden="true" focusable="false"><path class="apple-body" d="M16 10C5 3 1 15 6 24C10 32 14 28 16 28C19 28 23 32 27 23C32 12 24 4 16 10Z"/><path class="apple-stem" d="M16 10Q15 5 18 2" stroke-width="2" fill="none"/><path class="apple-leaf" d="M17 7Q19 0 26 3Q24 9 17 7Z"/></svg>`).join("");
  return `<div class="nyc-texture-scale" role="img" aria-label="${rated ? `NYC texture: ${value} out of 5${example ? ", example" : ""}` : "NYC texture not yet rated"}">${example ? "" : `<div class="texture-score">${rated ? `${value} <small>/ 5</small>` : '<small>Unrated</small>'}</div>`}<div class="texture-apples" aria-hidden="true">${apples}</div><div class="texture-endpoints" aria-hidden="true"><span>Barely NYC</span><span>Peak NYC</span></div></div>`;
}

const guideTextureExample = document.querySelector("[data-texture-example]");
if (guideTextureExample) guideTextureExample.innerHTML = renderNYCTexture(3, true);

function getWatchStatus(episode) {
  if (episode.watchStatus) return episode.watchStatus;
  return episode.essential ? "essential" : "optional";
}

function getEnjoymentTier(episode) {
  if (episode.enjoymentTier) return episode.enjoymentTier;

  const score = Number(episode.enjoyment || 0);
  if (score >= 95) return "elite";
  if (score >= 90) return "great";
  return "good";
}

function renderWatchBadge(episode) {
  const status = getWatchStatus(episode);
  if (status === "unrated") return `<span class="watch-badge">Not rated yet</span>`;
  const label = status === "essential" ? "Essential" : "Optional";
  return `<span class="watch-badge badge-${escapeHtml(status)}">${label}</span>`;
}

function renderEnjoymentBadge(episode) {
  const tier = getEnjoymentTier(episode);
  if (tier === "unrated") return `<span class="enjoyment-badge">Unrated</span>`;
  const label = tier.charAt(0).toUpperCase() + tier.slice(1);
  return `<span class="enjoyment-badge badge-${escapeHtml(tier)}">${label}</span>`;
}

function renderChaosAgents(value) {
  if (!value) return `<span class="chaos-empty">—</span>`;

  const agents = String(value)
    .split(/[/.·,]+/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (!agents.length) return `<span class="chaos-empty">—</span>`;

  return `
    <div class="chaos-agent-list">
      ${agents.map((agent) => `<span>${escapeHtml(agent)}</span>`).join("")}
    </div>
  `;
}

function handleGuideClick(event) {
  const sortButton = event.target.closest("[data-sort]");

  if (sortButton) {
    const key = sortButton.dataset.sort;
    const numericKeys = ["nyc", "enjoyment", "bias", "darkness"];
    const defaultDir = numericKeys.includes(key) ? "desc" : "asc";
    const flipDir = defaultDir === "desc" ? "asc" : "desc";
    sortState = {
      key,
      direction: sortState.key === key && sortState.direction === defaultDir ? flipDir : defaultDir
    };
    renderEpisodeGuide();
  }
}

function castSeasonNumbers(raw) {
  const latest = Math.max(...seasons.map(s => Number(s.season)));
  const numbers = new Set();
  for (const part of String(raw.seasons || "").split(",")) {
    const m = part.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+|present))?$/i);
    if (!m) continue;
    const first = Number(m[1]), last = m[2] ? (m[2].toLowerCase() === "present" ? latest : Number(m[2])) : first;
    for (let n = first; n <= last; n++) numbers.add(n);
  }
  return [...numbers].sort((a,b) => a-b);
}

function renderCastGuide() {
  if (!el.castGuide) return;
  const seasonSelect = document.querySelector("#castSeason");
  const search = document.querySelector("#castSearch");
  const role = document.querySelector("#castRole");
  const controls = document.querySelector(".cast-controls");
  if (!seasonSelect || !controls) return;
  if (!controls.dataset.initialized) {
    for (const season of seasons) {
      const option = document.createElement("option");
      option.value = season.season;
      option.textContent = `Season ${season.season}`;
      seasonSelect.append(option);
    }
    controls.addEventListener("input", renderCastGuide);
    controls.addEventListener("change", renderCastGuide);
    controls.dataset.initialized = "true";
  }
  const zodiac = [
    ["Capricorn","December 22 – January 19"],["Aquarius","January 20 – February 18"],
    ["Pisces","February 19 – March 20"],["Aries","March 21 – April 19"],
    ["Taurus","April 20 – May 20"],["Gemini","May 21 – June 20"],
    ["Cancer","June 21 – July 22"],["Leo","July 23 – August 22"],
    ["Virgo","August 23 – September 22"],["Libra","September 23 – October 22"],
    ["Scorpio","October 23 – November 21"],["Sagittarius","November 22 – December 21"]
  ];
  const mode = controls.querySelector('input[name="castBrowse"]:checked')?.value || "debut";
  const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const q = normalize(search.value.trim());
  const names = Object.keys(castArchetypes).sort((a,b) => a.localeCompare(b));
  const groups = new Map();
  let count = 0;
  for (const name of names) {
    const raw = castArchetypes[name];
    const years = castSeasonNumbers(raw);
    if (q && !normalize(name).includes(q)) continue;
    if (seasonSelect.value !== "all" && !years.includes(Number(seasonSelect.value))) continue;
    if (role.value !== "all" && raw.type !== role.value) continue;
    const sign = zodiac.find(([sign]) => String(raw.astro || "").trim().endsWith(sign))?.[0] || "Unconfirmed";
    const key = mode === "debut" ? (years[0] ?? "Unknown") : mode === "zodiac" ? sign : "All cast members";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(name);
    count++;
  }
  const keys = [...groups.keys()].sort((a,b) => {
    if (mode === "debut") return (Number(a)||99)-(Number(b)||99);
    if (mode === "zodiac") {
      const rank = x => {const i=zodiac.findIndex(([sign])=>sign===x);return i<0?99:i;};
      return rank(a)-rank(b);
    }
    return String(a).localeCompare(String(b));
  });
  document.querySelector("#castCount").textContent = `${count} of ${names.length} cast members`;
  el.castGuide.innerHTML = keys.map(key => {
    const groupNames = groups.get(key);
    const title = mode === "debut" && key !== "Unknown" ? `Season ${key}` : key;
    const subtitle = mode === "zodiac" ? zodiac.find(([sign])=>sign===key)?.[1] : mode === "debut" ? seasonYears[key] : "";
    return `<section class="cast-directory-group">
      <div class="cast-group-heading"><div><h3>${escapeHtml(title)}</h3>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}</div><span>${groupNames.length} cast member${groupNames.length===1?"":"s"}</span></div>
      <div class="cast-list">${groupNames.map(name => `<article class="cast-card"><h4 class="cast-name">${escapeHtml(name)}</h4>${renderCastMeta(name)}</article>`).join("")}</div>
    </section>`;
  }).join("") || '<p class="cast-empty">No matching cast members.</p>';
}

function renderCastQuote(quote) {
  const episode = findEpisodeById(quote.episodeId);
  const jump = episode ? `<a href="#${episode.id}" data-episode-jump="${episode.id}" class="cast-episode-link">S${episode.season}E${episode.ep}</a>` : "";
  return `<span class="cast-quote">“${escapeHtml(quote.text)}”<small class="quote-context">${escapeHtml(quote.context)} ${jump}</small></span>`;
}

function renderCastMeta(name) {
  const raw = castArchetypes[name];

  if (!raw) {
    return `<div class="cast-meta"><p>RHONY cast member. Details pending.</p></div>`;
  }

  const knownFor = Array.isArray(raw.knownFor) && raw.knownFor.length
    ? raw.knownFor.map((item) => escapeHtml(item)).join(" • ")
    : "<span>Known-for moment pending.</span>";

  const quotes = Array.isArray(raw.quotes) && raw.quotes.length
    ? raw.quotes.map(renderCastQuote).join("")
    : "<span>No major quote logged yet.</span>";

  return `
    <div class="cast-meta">
      ${raw.astro ? `<p class="cast-astro">${escapeHtml(raw.astro)}</p>` : ""}
      <p class="cast-seasons">Seasons ${escapeHtml(raw.seasons || "Pending")} · ${raw.type === "Friend" ? "Friend Of" : escapeHtml(raw.type || "Pending")}</p>
      <div class="cast-known"><div class="cast-label">Known for</div><p>${knownFor}</p></div>
      <div class="cast-quote-section"><div class="cast-label">Quote</div><div class="cast-quotes">${quotes}</div></div>
    </div>
  `;
}

function renderTripsGuide() {
  if (!el.tripsGuide) return;

  const arcsBySeason = tripArcs
    .map((arc) => ({
      ...arc,
      episodes: arc.episodes.map(findEpisodeById).filter(Boolean)
    }))
    .filter((arc) => arc.episodes.length)
    .reduce((grouped, arc) => {
      if (!grouped[arc.season]) grouped[arc.season] = [];
      grouped[arc.season].push(arc);
      return grouped;
    }, {});

  el.tripsGuide.innerHTML = Object.entries(arcsBySeason)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([season, arcs]) => `
      <details class="trip-season" open>
        <summary>
          <span>Season ${season}</span>
          <span>${arcs.length} trip${arcs.length === 1 ? "" : "s"}</span>
        </summary>

        <div class="trip-table">
          <div class="trip-row trip-row-head">
            <span>Location</span>
            <span>Episodes</span>
            <span>Why it matters</span>
            <span>Mood</span>
            <span>Jump</span>
          </div>

          ${arcs.map((arc) => {
            const first = arc.episodes[0];
            const last = arc.episodes[arc.episodes.length - 1];
            const episodeRange = arc.episodes.length === 1
              ? `S${first.season}E${first.ep}`
              : `S${first.season}E${first.ep}–E${last.ep}`;

            return `
              <div class="trip-row">
                <strong>${escapeHtml(arc.location)}</strong>
                <span>${escapeHtml(episodeRange)}</span>
                <span>${escapeHtml(arc.why)}</span>
                <span>${escapeHtml(arc.mood)}</span>
                <span class="trip-jumps">
                  ${arc.episodes.map((ep) => `
                    <a href="#${ep.id}" data-episode-jump="${ep.id}">S${ep.season}E${ep.ep}</a>
                  `).join("")}
                </span>
              </div>
            `;
          }).join("")}
        </div>
      </details>
    `).join("");
}

function jumpToEpisode(id) {
  location.hash = id;

  const target = document.getElementById(id);

  if (target) {
    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

function handleEpisodeJump(event) {
  const link = event.target.closest("[data-episode-jump]");
  if (!link) return;
  event.preventDefault();
  resetFilters();
  renderEpisodeGuide();
 setTimeout(() => {
    const target = document.getElementById(link.dataset.episodeJump);
    if (!target) return;
    const panel = target.closest("details");
    if (panel) panel.open = true;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.style.outline = "2px solid #c9a84c";
    setTimeout(() => { target.style.outline = ""; }, 2000);
    history.replaceState(null, "", `#${link.dataset.episodeJump}`);
  }, 50);
}

function resetFilters() {
  el.seasonFilter.value = "all";
  if (el.searchFilter) el.searchFilter.value = "";
  if (el.essentialFilter) el.essentialFilter.checked = false;
  const full = document.querySelector("#fullExperience");
  if (full) full.checked = true;
}

function average(numbers) {
  if (!numbers.length) return 0;
  return Math.round(numbers.reduce((sum, value) => sum + value, 0) / numbers.length);
}

function repeat(value, count) {
  return Array.from({ length: count }, () => value).join("");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}


