// Empty strings and arrays are editable placeholders. Asset paths are relative to index.html.
// A photograph is { src, alt }; a social link is { label, url }.
export const portfolio = {
  fullName: 'Vusal Muxtarov',
  profilePhoto: './assets/images/profile.jpg',
  home: {
    photo: './assets/images/profile.jpg',
    repositoryUrl: 'https://github.com/vusal08aze/vusal08aze.github.io',
  },
  introduction: "Hi, I'm Vusal Muxtarov, a first-year Electrical and Electronics Engineering student at ADA University. I am passionate about programming, technology, and engineering. My goal is to become a skilled electrical engineer and contribute to innovative technological solutions. Explore my interactive portfolio to learn more about me, my projects, and my interests.",
  university: 'ADA University',
  major: 'Electrical and Electronics Engineering',
  year: 'First year',
  biography: 'I am a first-year Electrical and Electronics Engineering student at ADA University. I enjoy working with electronic devices, exploring technology, and understanding how electronic systems work.',
  education: [
    { school: 'School No. 19', period: 'Grades 1–4' },
    { school: 'TET Gymnasium', period: 'Grades 5–9' },
    { school: 'School No. 16', period: 'Grades 9–11' },
    { school: 'ADA University', period: 'Present' },
  ],
  qualifications: [],
  skills: [
    { label: 'Working with electronic devices', icon: 'chip' },
    { label: 'Mathematics and problem-solving', icon: 'math' },
    { label: 'Interest in programming and technology', icon: 'code' },
  ],
  achievements: ['Certificates earned in mathematics competitions.'],
  certificatePhotos: [], // Add { src, alt } entries when certificate photographs are available.
  languages: [
    { name: 'Azerbaijani', flag: 'az' },
    { name: 'Spanish', flag: 'es' },
    { name: 'English', flag: 'eng' },
  ],
  activities: [],
  projects: [
    {
      title: 'Logic Gates',
      course: 'SITE 1101 — Principles of Information Systems',
      team: 'Group 21',
      role: 'Team Captain',
      images: [{ src: './assets/images/not-and-or-gate.webp', alt: 'Logic Gates project video thumbnail' }],
      videoUrl: 'https://youtu.be/SdROZ8tNWIM',
      technologies: ['AND Gate', 'OR Gate', 'NOT Gate', 'Breadboard', 'LEDs', 'Digital Logic'],
      sections: [
        {
          title: 'Project Overview',
          icon: 'chip',
          text: 'The main objective of this project was to understand how AND, OR, and NOT logic gates work by building electronic circuits and observing how different input combinations affect an LED. Through practical experimentation with breadboards and electronic components, we explored the fundamentals of digital logic.',
        },
        {
          title: 'Teamwork',
          icon: 'user',
          text: 'Our team worked together to construct all three logic gates. We also collaborated with another team, shared ideas, and supported each other throughout the project. After completing the practical work, we edited a video demonstrating our circuits and explaining their functionality.',
        },
        {
          title: 'My Contribution',
          icon: 'block',
          text: 'As the team captain, I helped coordinate our work and supported my teammates throughout the construction of all three logic gates. My main individual contribution was building the OR gate. I also assisted my teammates with circuit connections and the construction of the other gates.',
        },
        {
          title: 'What I Learned',
          icon: 'map',
          text: 'This project helped me understand how connections inside a breadboard work and how different circuit configurations can produce different outputs. I gained practical experience with electronic components and improved my understanding of digital logic, teamwork, leadership, and problem-solving.',
        },
      ],
    },
    {
      title: 'Hour of Code',
      course: 'SITE 1101 — Principles of Information Systems',
      team: 'Group 21',
      location: 'School No. 144',
      roles: ['Team Captain', 'Instructor'],
      images: [{ src: './assets/images/hour-of-code.jpg.jpeg', alt: 'Hour of Code project video thumbnail' }],
      videoUrl: 'https://youtu.be/3lVPz2VHW4g',
      technologies: ['Programming Fundamentals', 'Education', 'Leadership', 'Communication', 'Teamwork'],
      sections: [
        {
          title: 'Project Overview',
          icon: 'code',
          text: 'The objective of this project was to introduce schoolchildren to programming fundamentals and prepare them for more advanced coding concepts. Our team visited School No. 144, where we helped students understand basic programming commands in an accessible and engaging way.',
        },
        {
          title: 'Teamwork',
          icon: 'user',
          text: 'Our team worked together to organize the educational session. My teammates introduced the topic, recorded the event, and edited the final project video. We distributed responsibilities among team members to ensure the session ran smoothly.',
        },
        {
          title: 'My Contribution',
          icon: 'flag',
          text: 'As the team captain, I coordinated my teammates and assigned responsibilities to each member. During the session, I explained the purpose and functionality of basic programming commands, helping students understand what each command does and why it is used.',
        },
        {
          title: 'What I Learned',
          icon: 'map',
          text: 'This project taught me how to explain technical concepts to children in a simple and understandable way. I learned how to adapt my explanations to their level of understanding while improving my communication, teaching, leadership, and team management skills.',
        },
      ],
    },
    {
      title: 'Robotics',
      subtitle: 'From Code to Motion',
      course: 'SITE 1101 — Principles of Information Systems',
      team: 'Group 21',
      roles: ['Team Captain', 'Robot Programmer'],
      technology: 'LEGO Mindstorms EV3',
      images: [{ src: './assets/images/robotics.png', alt: 'Robotics project video thumbnail' }],
      videoUrl: 'https://youtu.be/hZxpAvRRypg',
      technologies: ['Robotics', 'LEGO Mindstorms EV3', 'Programming', 'Sensors', 'Problem Solving', 'Teamwork'],
      sections: [
        {
          title: 'Project Overview',
          icon: 'chip',
          text: 'The objective of this project was to program an autonomous LEGO Mindstorms EV3 robot capable of detecting and following a predefined line. The project focused on connecting programming logic with physical movement through sensors and motors.',
        },
        {
          title: 'Teamwork',
          icon: 'user',
          text: "Our team collaborated on the development of the robot's program, adjusted the code to improve its behavior, recorded the robot's performance, and edited the final project video.",
        },
        {
          title: 'My Contribution',
          icon: 'code',
          text: "My main responsibility was programming the robot. I developed its movement logic and helped my teammates throughout the project, contributing to the adjustment of the code and supporting the team's overall progress.",
        },
        {
          title: 'What I Learned',
          icon: 'map',
          text: 'Through this project, I learned how robots use sensors to distinguish between different surface colors and follow a predefined path. I gained a better understanding of how programming instructions interact with physical hardware and control robotic movement.',
        },
      ],
    },
  ],
  contact: {
    introduction: 'Feel free to connect with me through my social platforms. I am always interested in discussing technology, engineering, programming, and new opportunities.',
    location: 'Baku, Azerbaijan',
    email: 'Vmukhtarli27092@ada.edu.az',
  },
  githubProfileUrl: 'https://github.com/vusal08aze',
  githubRepositoryUrl: '',
  socialLinks: [
    { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/muxtarov9162/' },
  ],
  interestsIntroduction: 'Beyond my academic studies, I enjoy exploring different areas of technology, developing new skills, and spending time on activities that challenge me both mentally and physically.',
  interests: [
    {
      title: 'Electronics', icon: 'circuit', color: '#e889b3',
      description: 'I enjoy working with electronic devices and understanding how their components and systems function.',
    },
    {
      title: 'Programming', icon: 'code', color: '#a68ae8',
      description: 'I am interested in developing my coding skills and using programming to solve practical problems.',
    },
    {
      title: 'Technology', icon: 'chip', color: '#67b9ef',
      description: 'I enjoy exploring technological innovations and learning how modern technologies influence everyday life.',
    },
    {
      title: 'Learning Languages', icon: 'languages', color: '#f1ae70',
      description: 'I enjoy learning different languages and discovering new ways to communicate with people from different cultures.',
    },
    {
      title: 'Fitness', icon: 'dumbbell', color: '#6fc3a5',
      description: 'I value physical activity and enjoy maintaining an active lifestyle.',
    },
    {
      title: 'Gaming', icon: 'gamepad', color: '#9aa5e8',
      description: 'I enjoy playing video games and exploring their interactive worlds, mechanics, and creative designs.',
    },
    {
      title: 'Mathematics', icon: 'math', color: '#edbf60',
      description: 'I enjoy mathematical challenges, logical thinking, and problem-solving.',
    },
  ],
  personalPhotographs: [],
  resumeUrl: '',
};
