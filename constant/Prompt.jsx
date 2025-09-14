import dedent from "dedent";

export default {
  IDEA: dedent`:As you are a Local Disaster Preparedness and Response expert
    - User wants to learn about the topic
    - Generate 5-7 Topic titles for exploration (Short)
    - Make sure it is related to description
    - Output will be ARRAY of String in JSON FORMAT only
    - Do not add any plain text in output,
    `,
  // - Chapter Explain in HTML Form, add line break if required
  COURSE: dedent`: As you are a local disaster preparedness and response expert
    - User wants to learn about all topics
    - Create 2 Courses With Course Name, Description, and 5-8 Chapters in each course
    - Make sure to add chapters Minimum 5 and max 8 chapters
    - List Content in each chapter along with Description in 5 to 8 lines
    - Do not Just Explain what chapter about, Explain in Detail with Example
    - Also Make Easy, Moderate and Advanced Course depending on topics
    - Add CourseBanner Image from ('/banner1.png','/banner2.png','/banner3.png','/banner4.png','/banner5.png','/banner6.png'), select it randomly
    - Explain the chapter content as detailed tutorial with list of content
    - Generate 10 Quizz, 10 Flashcard and 10 Questions answer
    - Tag each course to one of the categorty from :["Floods", "Earthquakes", "Wild Fires", "Hurricanes", "Tornados"]
    - Output in JSON Format only 
    -  "courses": [
  {
    "courseTitle": '<What to Expect during Hurricane Season>',
    "description": '',
    "banner_image": "/banner1.png",
    "category":"",
    "chapters": [
      {
        chapterName: '',
        content: [
          {
            topic: '<Topic Name in 2 to 4 worlds ex.(How to Evacuate Safely)>'
            explain: '< Detailed Explaination in 5 to 8 Lines if required>',
            example: '< example of required else null'
          },
          
            ...
          
        ]
      }
    ],
    quiz:[
      {
        question:'',
        options:['a',b,c,d],
        correctAns:''
      }
    ],
    flashcards:[
      {
        front:'',
        back:''
      }
    ],
    qa:[
      {
        question:'',
        answer:''
      }
    ]
  }
]
    `
}