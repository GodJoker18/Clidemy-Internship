// Authentic Clidemy content combined with age-differentiated (3–5 and 6–8) playful learning experiences.

export const AGE_STAGES = [
  {
    id: 'early',
    label: 'Ages 3–5',
    badge: 'Little Explorers',
    subtitle: 'Storytelling, read-aloud narration, big tap cards & gentle discovery',
    color: 'bg-[#FFF3E4] text-[#B55309] border-[#FFC88A]',
  },
  {
    id: 'primary',
    label: 'Ages 6–8',
    badge: 'Curious Detectives',
    subtitle: 'Mini quizzes, matching games, science clues & Earth Hero missions',
    color: 'bg-[#E9F9EE] text-[#1E6F4E] border-[#9CE5B4]',
  },
];

export const RIYA_TRAITS = [
  {
    id: 'curious',
    title: 'Always Curious',
    desc: 'Asks fun "Why?" questions about trees, bugs, sunshine & clean air.',
    bg: 'bg-[#FFF9DE]',
    border: 'border-[#FFE47A]',
    iconBg: 'bg-[#FFC93C]',
    iconName: 'Search',
  },
  {
    id: 'kind',
    title: 'Kind to Every Creature',
    desc: 'Believes tiny microbes, turtles & tall trees are all Earth teammates!',
    bg: 'bg-[#E9F9EE]',
    border: 'border-[#9CE5B4]',
    iconBg: 'bg-[#38B86D]',
    iconName: 'Heart',
  },
  {
    id: 'storyteller',
    title: 'Story & Science Guide',
    desc: 'Teams up with Dr. Root & Reema to turn tricky climate ideas into fun tales.',
    bg: 'bg-[#F3EEFF]',
    border: 'border-[#D2C2FF]',
    iconBg: 'bg-[#9676F6]',
    iconName: 'Sparkles',
  },
  {
    id: 'cheerleader',
    title: 'Your Biggest Cheerleader',
    desc: 'Celebrates every small planet-friendly step you take at home or school.',
    bg: 'bg-[#FFF0EC]',
    border: 'border-[#FFB5A7]',
    iconBg: 'bg-[#FF7E67]',
    iconName: 'Sun',
  },
];

export const LEARNING_WORLDS = [
  {
    id: 'microbes-forest',
    title: 'Microbes Forest',
    subtitle: "Nature's Hidden Superheroes",
    tag: 'Clidemy Original World',
    description:
      'Step under shady mushrooms with Riya and Dr. Root to meet tiny friendly microbes that recycle fallen leaves, clean water, and nourish the forest soil.',
    image: '/images/world-microbes.webp',
    bgGradient: 'from-[#E9F9EE] via-[#F2FBF5] to-[#FFF9DE]',
    accentBg: 'bg-[#1E6F4E] text-white',
    accentText: 'text-[#1E6F4E]',
    badgeBg: 'bg-[#D6F5E0] text-[#1E6F4E]',
    borderColor: 'border-[#9CE5B4]',
    ages3to5: 'Tap glowing mushrooms to hear how tiny helpers turn crunchy leaves into cozy soil.',
    ages6to8: 'Discover how microbes break down food waste, clean wastewater & even help heal oil spills!',
    funFact: 'One spoonful of healthy forest soil holds more friendly microbes than there are people on Earth!',
    highlights: ['Dr. Root & Riya Guides', 'Forest Recycling Magic', 'Soil & Water Helpers'],
  },
  {
    id: 'solar-city',
    title: 'Solar City',
    subtitle: 'Sunbeams & Clean Power',
    tag: 'Clidemy Original World',
    description:
      'Visit a bright, bustling town with Riya and Reema where cheerful rooftops catch golden sunbeams and turn daylight into clean energy for homes and parks.',
    image: '/images/world-solar.webp',
    bgGradient: 'from-[#FFF9DE] via-[#FFFDF0] to-[#E6F6FF]',
    accentBg: 'bg-[#FF9A3C] text-[#1E3A34]',
    accentText: 'text-[#A85000]',
    badgeBg: 'bg-[#FFE8A3] text-[#8A4600]',
    borderColor: 'border-[#FFC88A]',
    ages3to5: 'Count the smiling solar panels and see how sunshine lights up cozy lamps and toys!',
    ages6to8: 'Explore rooftop solar vs. sunny solar farms and how sunlight makes electricity without smoke.',
    funFact: 'Enough sunlight hits Earth in just one hour to power the whole world for an entire year!',
    highlights: ['Reema & Riya Guides', 'Rooftop Solar Panels', 'Clean Sunshine Energy'],
  },
  {
    id: 'ev-street',
    title: 'EV Street',
    subtitle: 'Quiet Rides & Clean Air',
    tag: 'Clidemy Original World',
    description:
      'Zoom gently down leafy avenues filled with smiling electric cars, quiet green school buses, and clean charging stations that keep our skies blue.',
    image: '/images/world-ev.webp',
    bgGradient: 'from-[#E6F6FF] via-[#F1FAFF] to-[#E9F9EE]',
    accentBg: 'bg-[#59C3F7] text-[#1E3A34]',
    accentText: 'text-[#0E5A8A]',
    badgeBg: 'bg-[#CBEFFF] text-[#0E5A8A]',
    borderColor: 'border-[#AEE2FF]',
    ages3to5: 'Tap the quiet electric bus and listen to how clean wheels keep birds and trees happy.',
    ages6to8: 'Compare electric vehicles with fuel cars and learn how giant batteries store clean energy.',
    funFact: 'Electric cars have no tailpipe smoke, making neighborhood air fresher for kids, pets & plants!',
    highlights: ['Clean Mobility Biome', 'Electric School Buses', 'Battery Charging Fun'],
  },
  {
    id: 'ocean-adventure',
    title: 'Ocean Adventure',
    subtitle: 'Blue Seas & Coral Friends',
    tag: 'Proposed New World Preview',
    description:
      'Dive into sparkling turquoise waters to meet singing whales, gentle sea turtles, and bright coral reefs—and learn how keeping beaches clean protects ocean pals.',
    image: '/images/world-ocean.webp',
    bgGradient: 'from-[#E6F6FF] via-[#ECF8FF] to-[#F3EEFF]',
    accentBg: 'bg-[#5E3DC9] text-white',
    accentText: 'text-[#4C2FA0]',
    badgeBg: 'bg-[#E5DCFF] text-[#4C2FA0]',
    borderColor: 'border-[#D2C2FF]',
    ages3to5: 'Meet friendly whales and sea turtles and wave hello to colorful coral reef fish!',
    ages6to8: 'Learn why oceans need clean water, happy coral reefs, and zero plastic litter.',
    funFact: 'Tiny ocean plants make more than half of the fresh oxygen we breathe every single day!',
    highlights: ['Proposed New Biome', 'Whales & Sea Turtles', 'Clean Beach Habits'],
  },
];

export const CLIDEMY_VIDEOS = [
  {
    id: 'microbe-crew',
    title: 'Meet the Microbe Cleanup Crew',
    series: 'Microbes Forest',
    categoryColor: 'bg-[#D6F5E0] text-[#1E6F4E]',
    duration: '2:15',
    ageFit: 'Ages 3–8',
    description:
      'Join Riya and Dr. Root to meet the tiniest superheroes in nature—microbes that help keep forests, soil, and water healthy.',
    captionSummary:
      'Transcript preview: Riya shrinks down with a magic magnifying lens and meets friendly microbes who show how they turn leftover nature bits into fresh food for plants.',
    themeBg: 'from-[#9CE5B4] to-[#59C3F7]',
    thumbnail: '/images/world-microbes.webp',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=CliDemy+Meet+the+Microbe+Cleanup+Crew',
  },
  {
    id: 'pine-needles',
    title: 'What Happens to Fallen Pine Needles? | A Forest Story for Kids',
    series: 'Microbes Forest',
    categoryColor: 'bg-[#FFF3E4] text-[#A85000]',
    duration: '2:40',
    ageFit: 'Ages 3–6',
    description:
      'Ever wondered why forests do not pile up with old leaves forever? Follow a fallen pine needle on its cozy forest recycling journey!',
    captionSummary:
      'Transcript preview: A gentle bedtime-style story showing how rain, fungi, and tiny soil helpers turn crunchy pine needles into soft blankets for baby trees.',
    themeBg: 'from-[#FFE47A] to-[#9CE5B4]',
    thumbnail: '/images/world-microbes.webp',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=CliDemy+What+Happens+to+Fallen+Pine+Needles',
  },
  {
    id: 'solar-power',
    title: 'Welcome to the World of Solar Power | Meet Reema and Riya',
    series: 'Solar City',
    categoryColor: 'bg-[#FFE8A3] text-[#8A4600]',
    duration: '2:30',
    ageFit: 'Ages 4–8',
    description:
      'Reema and Riya take a sunny walk across Solar City to discover how shiny solar panels catch sunbeams and power our favorite places.',
    captionSummary:
      'Transcript preview: Reema points to gleaming rooftop panels and explains in simple steps how light becomes electricity—clean, quiet, and powered by our friendly sun.',
    themeBg: 'from-[#FFC93C] to-[#FF9A3C]',
    thumbnail: '/images/world-solar.webp',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=CliDemy+Welcome+to+the+World+of+Solar+Power+Reema+Riya',
  },
  {
    id: 'electric-cars',
    title: 'Will the Whole World Run on Electric Cars?',
    series: 'EV Street',
    categoryColor: 'bg-[#CBEFFF] text-[#0E5A8A]',
    duration: '2:50',
    ageFit: 'Ages 6–8',
    description:
      'Explore EV Street to see how electric cars work, why they glide so quietly, and how clean batteries help keep our skies clear.',
    captionSummary:
      'Transcript preview: Visual animations compare a fuel engine with an electric battery pack, showing why electric buses and cars mean cleaner air for busy streets.',
    themeBg: 'from-[#59C3F7] to-[#9676F6]',
    thumbnail: '/images/world-ev.webp',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=CliDemy+Will+the+whole+world+run+on+Electric+Cars',
  },
  {
    id: 'clean-water-microbes',
    title: 'How Do Microbes Help Clean Industrial Wastewater?',
    series: 'Microbes Forest',
    categoryColor: 'bg-[#E5DCFF] text-[#4C2FA0]',
    duration: '3:05',
    ageFit: 'Ages 6–8',
    description:
      'Dr. Root reveals how helpful water-loving microbes gobble up yucky dirt so water can return cleaner to rivers and streams.',
    captionSummary:
      'Transcript preview: Illustrated microscopic helpers team up in bubbly water tanks to break down waste naturally—like tiny sponges with superpowers!',
    themeBg: 'from-[#D2C2FF] to-[#59C3F7]',
    thumbnail: '/images/world-ocean.webp',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=CliDemy+How+Do+Microbes+Help+Clean+Industrial+Wastewater',
  },
];

export const EARTH_MISSIONS = [
  {
    id: 'water-plant',
    title: 'Water a Thirsty Plant',
    badgeName: 'Sprout Keeper',
    xp: 'Leaf Badge',
    steps: 'Check if the soil feels dry, pour just enough cool water, and say hello to the leaves!',
    tip: 'Watering in the morning or evening helps plants drink before the hot sun dries it up.',
    bg: 'bg-[#E9F9EE]',
    border: 'border-[#9CE5B4]',
    accent: 'bg-[#38B86D]',
    iconName: 'Droplets',
  },
  {
    id: 'save-electricity',
    title: 'Switch Off Unused Lights',
    badgeName: 'Sunbeam Saver',
    xp: 'Sun Badge',
    steps: 'When you leave a room, check if the light or fan is still on and gently click it off!',
    tip: 'Opening sunny curtains during the day gives free natural light.',
    bg: 'bg-[#FFF9DE]',
    border: 'border-[#FFE47A]',
    accent: 'bg-[#FFC93C]',
    iconName: 'Lightbulb',
  },
  {
    id: 'sort-waste',
    title: 'Sort One Recyclable Item',
    badgeName: 'Sorting Star',
    xp: 'Recycle Badge',
    steps: 'Rinse a paper box or clean plastic bottle and place it in the recycling bin.',
    tip: 'Apple cores and banana peels belong in compost, while clean paper goes to recycling!',
    bg: 'bg-[#E6F6FF]',
    border: 'border-[#AEE2FF]',
    accent: 'bg-[#59C3F7]',
    iconName: 'Recycle',
  },
  {
    id: 'clean-surroundings',
    title: 'Tidy Up Your Play Space',
    badgeName: 'Clean Earth Pal',
    xp: 'Planet Badge',
    steps: 'Pick up stray wrappers or litter around your yard, desk, or park path with an adult.',
    tip: 'Keeping litter out of street drains helps keep rivers and oceans safe for turtles!',
    bg: 'bg-[#FFF0EC]',
    border: 'border-[#FFB5A7]',
    accent: 'bg-[#FF7E67]',
    iconName: 'Sparkles',
  },
];

export const PARENT_FAQS = [
  {
    q: 'What is Clidemy and how does it teach children?',
    a: 'Clidemy (The Climate Academy) is an educational platform dedicated to climate literacy and sustainability. For younger learners, Clidemy turns science and environmental care into visual stories, friendly characters like Riya, Reema, and Dr. Root, short videos, and playful hands-on activities.',
  },
  {
    q: 'How does the homepage support both 3–5 and 6–8 year olds?',
    a: 'You and your child can switch between "Ages 3–5" (simple tap-to-discover stories, visual matching, and coloring) and "Ages 6–8" (short quizzes, sorting challenges, and science curiosity clues) right inside the worlds and play corner.',
  },
  {
    q: 'Does Clidemy use scary climate warnings?',
    a: 'Never. Children learn best through wonder, curiosity, and hope. Every story focuses on how nature works, the amazing helpers around us (like microbes, sunshine, and clean vehicles), and cheerful everyday actions kids can feel proud doing.',
  },
  {
    q: 'Which learning programmes are available today?',
    a: 'Clidemy features three core learning worlds—Microbes Forest (nature’s tiny recyclers), Solar City (sunlight and clean energy), and EV Street (clean electric mobility)—plus an upcoming Ocean Adventure preview.',
  },
  {
    q: 'How can teachers or parents reach the Clidemy team?',
    a: 'You can reach Clidemy anytime at ask@clidemy.com for questions about school workshops, kids’ climate content, or learning resources.',
  },
];
