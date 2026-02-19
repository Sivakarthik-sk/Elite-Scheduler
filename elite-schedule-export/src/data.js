export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const timeSlots = [
    { id: '6pm', label: '06 PM - 07 PM', start: 18 },
    { id: '7pm', label: '07 PM - 08 PM', start: 19 },
    { id: '8pm', label: '08 PM - 09 PM', start: 20 },
    { id: '9pm', label: '09 PM - 10 PM', start: 21 },
];

export const initialTasks = [
    // 6 PM
    { id: 't1', day: 'Monday', start: 18, duration: 1, title: '🇩🇪 Vocabulary', detail: 'Duolingo + Anki', type: 'language', highlight: true },
    { id: 't2', day: 'Tuesday', start: 18, duration: 1, title: '🇩🇪 Listening', detail: 'EasyGerman + DW', type: 'language' },
    { id: 't3', day: 'Wednesday', start: 18, duration: 1, title: '🇩🇪 Grammar', detail: 'Sentence Practice', type: 'language' },
    { id: 't4', day: 'Thursday', start: 18, duration: 1, title: '🇩🇪 Writing', detail: 'LangCorrect', type: 'language' },
    { id: 't5', day: 'Friday', start: 18, duration: 1, title: '🇩🇪 Mock Test', detail: 'Goethe Sample', type: 'language' },
    { id: 't6', day: 'Saturday', start: 18, duration: 1, title: '🇩🇪 Speaking', detail: 'HelloTalk', type: 'language' },
    { id: 't7', day: 'Sunday', start: 18, duration: 1, title: '🇩🇪 Weekly Revision', detail: 'Anki', type: 'language' },

    // 7 PM
    { id: 't8', day: 'Monday', start: 19, duration: 1, title: '💻 DSA', detail: 'LeetCode', type: 'code' },
    { id: 't9', day: 'Tuesday', start: 19, duration: 1, title: '🏗 System Design', detail: 'Primer', type: 'code' },
    { id: 't10', day: 'Wednesday', start: 19, duration: 1, title: '💻 Trees/Graphs', detail: 'LeetCode', type: 'code' },
    { id: 't11', day: 'Thursday', start: 19, duration: 1, title: '⚔ Codeforces', detail: 'Timed Problem', type: 'code' },
    { id: 't12', day: 'Friday', start: 19, duration: 1, title: '🏁 LeetCode', detail: 'Contest', type: 'code' },
    { id: 't13', day: 'Saturday', start: 19, duration: 1, title: '🤖 ML Study', detail: 'Coursera', type: 'code' },
    { id: 't14', day: 'Sunday', start: 19, duration: 1, title: '📝 Technical Blog', detail: 'Dev.to', type: 'writing' },

    // 8 PM
    { id: 't15', day: 'Monday', start: 20, duration: 1, title: '🚀 Main Project', detail: 'GitHub', type: 'project' },
    { id: 't16', day: 'Tuesday', start: 20, duration: 1, title: '🚀 Backend/API', detail: 'Node/Spring', type: 'project' },
    { id: 't17', day: 'Wednesday', start: 20, duration: 1, title: '🌍 Open Source', detail: 'PR Work', type: 'project' },
    { id: 't18', day: 'Thursday', start: 20, duration: 1, title: '🎨 UI Improvement', detail: 'Tailwind', type: 'project' },
    { id: 't19', day: 'Friday', start: 20, duration: 1, title: '🚀 Deployment', detail: 'Vercel', type: 'project' },
    { id: 't20', day: 'Saturday', start: 20, duration: 1, title: '🧪 AI Mini Project', detail: 'HuggingFace', type: 'project' },
    { id: 't21', day: 'Sunday', start: 20, duration: 1, title: '🔄 Refactor Code', detail: 'README', type: 'project' },

    // 9 PM
    { id: 't22', day: 'Monday', start: 21, duration: 1, title: '📚 Reading', detail: 'Deep Work', type: 'learning' },
    { id: 't23', day: 'Tuesday', start: 21, duration: 1, title: '🧠 Revision', detail: 'Notion', type: 'learning' },
    { id: 't24', day: 'Wednesday', start: 21, duration: 1, title: '📖 Clean Code', detail: 'Study', type: 'learning' },
    { id: 't25', day: 'Thursday', start: 21, duration: 1, title: '🧘 Reflection', detail: 'Journal', type: 'health' },
    { id: 't26', day: 'Friday', start: 21, duration: 1, title: '🎥 German Content', detail: 'Netflix', type: 'language' },
    { id: 't27', day: 'Saturday', start: 21, duration: 1, title: '📊 Resume + LinkedIn', detail: '', type: 'career' },
    { id: 't28', day: 'Sunday', start: 21, duration: 1, title: '📈 Weekly Review', detail: 'Planning', type: 'planning' },
];
