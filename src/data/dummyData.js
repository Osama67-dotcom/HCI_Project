export const dummyData = {
  timeline: [
    {
      id: 1,
      period: "Old Kingdom",
      dateRange: "2686 - 2181 BC",
      description: "The Old Kingdom is the period when pyramids were built. Great pharaohs like Khufu ruled Egypt.",
      events: [
        {
          title: "Great Pyramid of Giza Built",
          year: "2589 BC",
          description: "Pharaoh Khufu commissioned the Great Pyramid",
        },
        {
          title: "Pyramid Texts Created",
          year: "2400 BC",
          description: "Religious texts inscribed in pyramid chambers",
        },
      ],
      image: "/Pyramid.webp",
    },
    {
      id: 2,
      period: "Middle Kingdom",
      dateRange: "2055 - 1650 BC",
      description: "The Middle Kingdom was a time of cultural renaissance and artistic achievement in Egypt.",
      events: [
        { title: "Rise of Thebes", year: "2055 BC", description: "Thebes becomes a powerful city in Upper Egypt" },
        { title: "Agricultural Advances", year: "1900 BC", description: "New irrigation techniques improve farming" },
      ],
      image: "/ancient-egyptian-temple.jpg",
    },
    {
      id: 3,
      period: "New Kingdom",
      dateRange: "1550 - 1077 BC",
      description: "The New Kingdom was the height of Egyptian power with great pharaohs like Ramses II.",
      events: [
        { title: "Thutmose III Conquers", year: "1479 BC", description: "Military campaigns expand Egyptian empire" },
        { title: "Ramses II Reign", year: "1279 - 1213 BC", description: "Long reign of construction and power" },
      ],
      image: "/Daily_Life_in_Ancient_Egypt.jpg",
    },
    {
      id: 4,
      period: "Ptolemaic Period",
      dateRange: "305 - 30 BC",
      description:
        "Greek rulers governed Egypt after Alexander the Great conquered it. Cleopatra VII was the last pharaoh.",
      events: [
        { title: "Cleopatra VII Born", year: "69 BC", description: "Future last pharaoh of Egypt born" },
        { title: "Cleopatra Rules", year: "51 - 30 BC", description: "Last independent pharaoh of Egypt" },
      ],
      image: "/Cleopatra.jpg",
    },
  ],
  quizzes: [
    {
      id: 1,
      topic: "Pharaohs of Egypt",
      difficulty: "easy",
      questions: [
        {
          id: 1,
          question: "Who built the Great Pyramid of Giza?",
          options: ["Khufu", "Ramses II", "Thutmose III", "Cleopatra"],
          correct: 0,
          explanation: "Pharaoh Khufu commissioned the Great Pyramid during the Old Kingdom.",
        },
        {
          id: 2,
          question: "Which pharaoh is known for his long reign and monuments?",
          options: ["Khufu", "Ramses II", "Thutmose III", "Menkaure"],
          correct: 1,
          explanation: "Ramses II had one of the longest reigns and built many monuments.",
        },
        {
          id: 3,
          question: "Who was the last pharaoh of Egypt?",
          options: ["Ramses II", "Thutmose III", "Cleopatra VII", "Tutankhamun"],
          correct: 2,
          explanation: "Cleopatra VII was the last independent pharaoh of Egypt.",
        },
      ],
    },
    {
      id: 2,
      topic: "Famous Monuments",
      difficulty: "medium",
      questions: [
        {
          id: 1,
          question: "What is the largest pyramid in Egypt?",
          options: ["Pyramid of Khafre", "Pyramid of Menkaure", "Great Pyramid of Giza", "Pyramid of the Sun"],
          correct: 2,
          explanation: "The Great Pyramid of Giza is the largest and most famous pyramid in Egypt.",
        },
        {
          id: 2,
          question: "Which monument has giant statues of pharaohs?",
          options: ["Karnak Temple", "Abu Simbel", "Sphinx", "Valley of Kings"],
          correct: 1,
          explanation: "Abu Simbel has giant statues of Ramses II carved into the mountainside.",
        },
      ],
    },
    {
      id: 3,
      topic: "Egyptian Gods & Mythology",
      difficulty: "easy",
      questions: [
        {
          id: 1,
          question: "Who is the Egyptian god of the sun?",
          options: ["Osiris", "Ra", "Thoth", "Anubis"],
          correct: 1,
          explanation: "Ra is the Egyptian god of the sun, depicted with a sun disk on his head.",
        },
        {
          id: 2,
          question: "Which god is associated with the afterlife?",
          options: ["Ra", "Osiris", "Isis", "Horus"],
          correct: 1,
          explanation: "Osiris is the god of the afterlife and resurrection.",
        },
      ],
    },
  ],
  stories: [
    {
      id: 1,
      title: "The Construction of the Great Pyramid",
      period: "Old Kingdom",
      difficulty: "easy",
      content: `Pharaoh Khufu had a great vision. He wanted to build a monument that would stand for thousands of years. 
      
Around 4,500 years ago, tens of thousands of workers began building the Great Pyramid. They used copper tools and wooden sledges. The pyramid was built from over 2 million stone blocks, each weighing as much as a car!

Workers moved the heavy stones up ramps, using water to make the sand slippery so the sledges could slide more easily. The pyramid took about 20 years to complete. When finished, it was the tallest building in the world.

The pharaoh wanted his pyramid to be a gateway to the afterlife. Inside were chambers with treasures and texts to help the pharaoh in the next world.`,
      image: "/Pyramid.webp",
      questions: [
        { question: "How long did it take to build the Great Pyramid?", answer: "20 years", difficulty: "easy" },
        { question: "What tool did workers use to move the stones?", answer: "Wooden sledges", difficulty: "easy" },
      ],
    },
    {
      id: 2,
      title: "Daily Life in Ancient Egypt",
      period: "Middle Kingdom",
      difficulty: "easy",
      content: `Life in ancient Egypt was very different from today. Most Egyptians were farmers who lived along the Nile River, the longest river in the world, which provided water and fertile soil for agriculture.

The Nile was the heart of Egyptian life. Every year, it flooded predictably, depositing rich silt that made the land perfect for growing crops. Farmers grew wheat, barley, and flax to make linen. They also raised cattle, sheep, goats, and pigs. Irrigation systems using canals and shadufs helped water the fields.

Families lived in simple mud-brick houses with flat roofs. Women managed the household, wove cloth, and sold goods at markets. Men worked in fields, as craftsmen, or served in the military. Children helped with chores and learned trades from their parents. Education was important for scribes and priests.

Food was simple but nutritious: bread made from wheat, beer brewed from barley, vegetables like onions and garlic, and fish from the Nile. Wealthy families enjoyed more variety, including meat, exotic fruits, and imported spices.

Social structure was hierarchical, with the pharaoh at the top, followed by nobles, priests, scribes, artisans, and farmers. Every person owed taxes to the pharaoh, paid in crops, animals, or labor. Religion played a central role, with gods like Ra, Osiris, and Isis influencing daily life.

Entertainment included board games, music, and festivals. Medicine used herbs and magic, with doctors treating injuries and illnesses. Writing with hieroglyphs was used for records and stories.

Daily life revolved around the Nile's cycles, with work, family, and worship forming the foundation of Egyptian society.`,
      image: "/Daily_Life_in_Ancient_Egypt.jpg",
      questions: [
        { question: "What was the main crop in ancient Egypt?", answer: "Wheat", difficulty: "easy" },
        {
          question: "Why was the Nile important?",
          answer: "It provided water and fertile soil for farming",
          difficulty: "easy",
        },
      ],
    },
    {
      id: 3,
      title: "Cleopatra: The Last Pharaoh",
      period: "Ptolemaic Period",
      difficulty: "medium",
      content: `Cleopatra VII Philopator, known simply as Cleopatra, was the last active ruler of the Ptolemaic Kingdom of Egypt. She was born in 69 BC in Alexandria, the daughter of Ptolemy XII Auletes and a member of the Ptolemaic dynasty, which was of Macedonian Greek origin. The Ptolemies had ruled Egypt since Alexander the Great's conquest in 332 BC.

Cleopatra was highly intelligent and well-educated. She spoke multiple languages, including Egyptian (unlike her predecessors), and was knowledgeable in philosophy, medicine, and the sciences. She presented herself as the living Isis, embracing Egyptian culture to solidify her rule among her subjects.

When Cleopatra became co-ruler with her brother Ptolemy XIII at age 18, Egypt was facing internal strife and external threats from Rome. She formed a legendary alliance with Roman general Julius Caesar in 48 BC, becoming his lover and bearing him a son, Caesarion. After Caesar's assassination in 44 BC, she aligned with Mark Antony, one of the triumvirs of Rome.

Cleopatra and Mark Antony's relationship was both political and romantic. They had three children together and ruled jointly over Egypt and parts of the eastern Mediterranean. However, their ambitions clashed with those of Octavian (later Augustus), Caesar's heir.

The decisive Battle of Actium in 31 BC saw Octavian's forces defeat Antony and Cleopatra's navy. Facing capture, Cleopatra chose death by the bite of an asp (or possibly poison) in 30 BC, at age 39. Mark Antony died by suicide shortly before. This marked the end of the Ptolemaic dynasty and Egypt's independence, as it became a province of the Roman Empire.

Cleopatra remains an enduring symbol of beauty, intelligence, and political acumen. Her story has inspired countless works of art, literature, and film, though much of it is mythologized. She represents the clash between ancient Egyptian traditions and Hellenistic-Roman influences.`,
      image: "/Cleopatra.jpg",
      questions: [
        {
          question: "What was Cleopatra famous for?",
          answer: "Her intelligence, charm, and political skill",
          difficulty: "medium",
        },
      ],
    },
  ],
  puzzles: [
    {
      id: 1,
      type: "matching",
      title: "Match Pharaohs to Their Accomplishments",
      description: "Connect each pharaoh with what they are famous for.",
      pairs: [
        { left: "Khufu", right: "Built the Great Pyramid", correct: true },
        { left: "Ramses II", right: "Built Abu Simbel", correct: true },
        { left: "Thutmose III", right: "Expanded the Egyptian Empire", correct: true },
        { left: "Cleopatra", right: "Last Pharaoh of Egypt", correct: true },
        { left: "Tutankhamun", right: "Child Pharaoh", correct: true },
      ],
      timeLimit: 180,
      points: 20,
    },
    {
      id: 2,
      type: "timeline",
      title: "Arrange Events in Order",
      description: "Put these Egyptian history events in the correct order.",
      events: [
        { text: "Great Pyramid Built", year: 2589 },
        { text: "Middle Kingdom Rise", year: 2055 },
        { text: "New Kingdom Begins", year: 1550 },
        { text: "Cleopatra Rules", year: 51 },
      ],
      timeLimit: 240,
      points: 25,
    },
    {
      id: 3,
      type: "wordsearch",
      title: "Find Egyptian History Words",
      description: "Find words related to ancient Egypt hidden in the grid.",
      words: ["PYRAMID", "PHARAOH", "NILE", "CAIRO", "HIEROGLYPH", "MUMMY", "SPHINX", "RA"],
      grid: [
        ["P", "Y", "R", "A", "M", "I", "D", "X", "X", "X"],
        ["X", "X", "X", "P", "H", "A", "R", "A", "O", "H"],
        ["X", "N", "I", "L", "E", "X", "X", "X", "X", "X"],
        ["X", "C", "A", "I", "R", "O", "X", "X", "X", "X"],
        ["H", "I", "E", "R", "O", "G", "L", "Y", "P", "H"],
        ["M", "U", "M", "M", "Y", "X", "X", "X", "X", "X"],
        ["S", "P", "H", "I", "N", "X", "X", "X", "X", "X"],
        ["R", "A", "X", "X", "X", "X", "X", "X", "X", "X"],
        ["X", "X", "X", "X", "X", "X", "X", "X", "X", "X"],
        ["X", "X", "X", "X", "X", "X", "X", "X", "X", "X"],
      ],
      timeLimit: 180,
      points: 30,
    },
  ],
  children: [
    {
      id: 1,
      name: "Ahmed",
      age: 10,
      gradeLevel: "5th",
      points: 1250,
      badges: ["First Quiz Completed", "Story Reader", "Artifact Collector"],
      activitiesCompleted: 12,
      streak: 7,
      topicMastery: {
        pharaohs: 75,
        monuments: 60,
        battles: 45,
        dailyLife: 85,
      },
      quizzesCompleted: 5,
      storiesRead: 8,
      puzzlesSolved: 10,
      friendsList: ["Fatima", "Omar"],
    },
  ],
  classes: [
    {
      id: 1,
      name: "Grade 5 - History",
      teacher: "Dr. Karim",
      students: 30,
      activeStudents: 25,
      averageScore: 72,
      assignments: 5,
      completionRate: 85,
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Introduction to Old Kingdom",
      type: "timeline",
      dueDate: "2024-11-20",
      description: "Explore the timeline and learn about the Old Kingdom period.",
      difficulty: "easy",
      classId: 1,
      studentsCompleted: 15,
      totalStudents: 30,
    },
  ],
  /* Added global leaderboard with more users for global rankings */
  globalLeaderboard: [
    { rank: 1, name: "Ahmed", points: 1250, badges: 5, avatar: "🧒" },
    { rank: 2, name: "Fatima", points: 1100, badges: 4, avatar: "👧" },
    { rank: 3, name: "Omar", points: 950, badges: 3, avatar: "🧒" },
    { rank: 4, name: "Layla", points: 900, badges: 3, avatar: "👧" },
    { rank: 5, name: "Karim", points: 850, badges: 2, avatar: "🧒" },
    { rank: 6, name: "Noor", points: 800, badges: 2, avatar: "👧" },
    { rank: 7, name: "Hassan", points: 750, badges: 2, avatar: "🧒" },
    { rank: 8, name: "Zainab", points: 700, badges: 1, avatar: "👧" },
    { rank: 9, name: "Mohamed", points: 650, badges: 1, avatar: "🧒" },
    { rank: 10, name: "Hana", points: 600, badges: 1, avatar: "👧" },
  ],
  /* Friends list with same data structure */
  friends: [
    { rank: 1, name: "Fatima", points: 1100, badges: 4, avatar: "👧" },
    { rank: 2, name: "Omar", points: 950, badges: 3, avatar: "🧒" },
    { rank: 3, name: "Layla", points: 900, badges: 3, avatar: "👧" },
  ],
}
