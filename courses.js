/* SS-Courses: the list of courses on this site. Each course has its own data file (window.SSC),
 * screenshots folder and materials folder, written by tools/import.py --course <id>.
 * Only the chosen course's data is loaded (it is large); the choice is kept in localStorage
 * ("ssc_course") and can be set with ?course=<id> in the address.
 */
window.SSC_COURSES = [
  {
    id: "office",
    data: "data/course.js",            // window.SSC
    base: "data/",                     // screenshots: base + image.file
    files: "materials/",               // decks, homework, answers, checks, practice files, projects
    title: "MS Office Mastery",
    titleUz: "MS Office: noldan ustagacha",
    titleEn: "MS Office: from zero to expert",
    blurbUz: "12 hafta, 36 dars: Word, Excel, PowerPoint, Outlook va Teams. Har bir koʻnikma rasmli qadamlar bilan, har bir darsda mashqlar, amaliy ish va uy vazifasi.",
    blurbEn: "12 weeks, 36 lessons: Word, Excel, PowerPoint, Outlook and Teams. Every skill shown step by step with screenshots, with practice, a hands-on task and homework in every lesson.",
    apps: ["word", "excel", "ppt", "outlook", "teams"],
    color: "#2F3BD9",
  },
  {
    id: "adobe",
    data: "data/adobe/course.js",
    base: "data/adobe/",
    files: "materials-adobe/",
    title: "Adobe Creative Mastery",
    titleUz: "Adobe: noldan ustagacha",
    titleEn: "Adobe: from zero to expert",
    blurbUz: "12 hafta, 36 dars: Photoshop, Illustrator, Premiere Pro va After Effects. Har bir koʻnikma rasmli qadamlar bilan, har bir darsda mashqlar, amaliy ish va uy vazifasi.",
    blurbEn: "12 weeks, 36 lessons: Photoshop, Illustrator, Premiere Pro and After Effects. Every skill shown step by step with screenshots, with practice, a hands-on task and homework in every lesson.",
    apps: ["ps", "ai", "pr", "ae"],
    color: "#FA0F00",
    hero: "linear-gradient(135deg,#E3261E 0%,#7A1430 55%,#0B1030 100%)",
  },
  {
    id: "1c",
    data: "data/1c/course.js",
    base: "data/1c/",
    files: "materials-1c/",
    title: "1C: Buxgalteriya",
    titleUz: "1C: Buxgalteriya noldan ustagacha",
    titleEn: "1C: Accounting from zero to expert",
    blurbUz: "12 hafta, 36 dars: buxgalteriya asoslari, kassa va bank, xarid va sotuv, ombor, asosiy vositalar, ish haqi, ishlab chiqarish, oy va yil yopilishi. Har bir hujjat rasmli qadamlar bilan.",
    blurbEn: "12 weeks, 36 lessons: accounting basics, cash and bank, purchases and sales, warehouse, fixed assets, payroll, production, month and year close. Every document shown step by step with screenshots.",
    apps: ["1c"],
    color: "#E8A500",
    hero: "linear-gradient(135deg,#F2B705 0%,#C0392B 60%,#3A1010 100%)",
    // the program's menus are in Russian: terms are Russian, read aloud in Russian
    term: { code: "RU", uz: "ruscha", en: "Russian", say: "ru-RU", menus: "ruscha", menusEn: "Russian" },
  },
  {
    id: "figma",
    data: "data/figma/course.js",
    base: "data/figma/",
    files: "materials-figma/",
    title: "Figma UI/UX Design",
    titleUz: "Figma: UI/UX dizayn noldan ustagacha",
    titleEn: "Figma: UI/UX design from zero to expert",
    blurbUz: "12 hafta, 36 dars: Figma va FigJam. Auto layout, komponentlar, oʻzgaruvchilar va dizayn tizimi, UX tadqiqot, prototiplash, test va developerga topshirish. Har bir koʻnikma rasmli qadamlar bilan.",
    blurbEn: "12 weeks, 36 lessons: Figma and FigJam. Auto layout, components, variables and design systems, UX research, prototyping, testing and developer handoff. Every skill shown step by step with screenshots.",
    apps: ["fg", "fj"],
    color: "#A259FF",
    hero: "linear-gradient(135deg,#F24E1E 0%,#A259FF 55%,#1ABCFE 100%)",
  },
  {
    id: "smm",
    data: "data/smm/course.js",
    base: "data/smm/",
    files: "materials-smm/",
    title: "Canva + CapCut: SMM Content",
    titleUz: "Canva + CapCut: SMM kontent noldan ustagacha",
    titleEn: "Canva + CapCut: SMM content from zero to expert",
    blurbUz: "12 hafta, 36 dars: Canva’da post, karusel, Stories va brend; CapCut’da Reels, ovoz, rang, trend va AI; kontent reja va yakuniy kampaniya. Har bir koʻnikma rasmli qadamlar bilan.",
    blurbEn: "12 weeks, 36 lessons: posts, carousels, Stories and branding in Canva; Reels, sound, colour, trends and AI in CapCut; a content plan and a final campaign. Every skill shown step by step with screenshots.",
    apps: ["cv", "cp", "smm"],
    color: "#7D2AE8",
    hero: "linear-gradient(135deg,#00C4CC 0%,#7D2AE8 55%,#111111 100%)",
  },
  {
    id: "robotics",
    data: "data/robotics/course.js",
    base: "data/robotics/",
    files: "materials-robotics/",
    title: "Robototexnika: Python, 3D va Elektronika",
    titleUz: "Robototexnika: Python, 3D va elektronika",
    titleEn: "Robotics: Python, 3D and electronics",
    blurbUz: "12 hafta, 36 dars: Wokwi’da MicroPython bilan sensor, motor va robotlar, Tinkercad’da 3D model va elektr sxemalar. Hammasi brauzerda, qurilma shart emas. Har bir qadam rasm bilan.",
    blurbEn: "12 weeks, 36 lessons: sensors, motors and robots with MicroPython in Wokwi, 3D models and circuits in Tinkercad. All in the browser, no hardware needed. Every step shown with screenshots.",
    apps: ["wk", "tc", "tcc", "robo"],
    color: "#00979D",
    hero: "linear-gradient(135deg,#00979D 0%,#1F6FEB 55%,#0B1030 100%)",
  },
];
(function(){
  var list = window.SSC_COURSES, id = null;
  try {
    var m = /[?&]course=([a-z0-9-]+)/.exec(location.search);
    if (m) { id = m[1]; localStorage.setItem("ssc_course", id); history.replaceState(null, "", location.pathname + location.hash); }
    else id = localStorage.getItem("ssc_course");
  } catch (e) {}
  var c = list.filter(function(x){ return x.id === id; })[0] || list[0];
  window.SSC_COURSE = c;
  document.write('<script src="' + c.data + '?v=' + (c.v || 2) + '"><\/script>');
})();
