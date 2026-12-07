export const FACULTIES=[
 {id:'computing',name:'Faculty of Computing',dean:'Prof. Adaeze Okonkwo',programmes:[
  {name:'Computer Science',duration:'4 Years',tuition:650000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Physics'},
  {name:'Software Engineering',duration:'4 Years',tuition:680000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Physics'},
  {name:'Cybersecurity',duration:'4 Years',tuition:700000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Physics'},
  {name:'MSc Computer Science',duration:'18 Months',tuition:950000,level:'Postgraduate',req:'BSc 2:2 or above'}]},
 {id:'engineering',name:'Faculty of Engineering',dean:'Prof. Musa Abdullahi',programmes:[
  {name:'Civil Engineering',duration:'5 Years',tuition:720000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Physics, Chemistry'},
  {name:'Electrical & Electronics Engineering',duration:'5 Years',tuition:720000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Physics'},
  {name:'Mechanical Engineering',duration:'5 Years',tuition:720000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Physics'}]},
 {id:'business',name:'Faculty of Business',dean:'Dr. Funke Adeyemi',programmes:[
  {name:'Business Administration',duration:'4 Years',tuition:580000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Economics'},
  {name:'Accounting',duration:'4 Years',tuition:580000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Economics'},
  {name:'MBA',duration:'18 Months',tuition:1200000,level:'Postgraduate',req:'BSc + 2 Years Experience'}]},
 {id:'law',name:'Faculty of Law',dean:'Prof. Chidi Nwosu',programmes:[
  {name:'LLB Law',duration:'5 Years',tuition:750000,level:'Undergraduate',req:'5 Credits incl. English, Literature'}]},
 {id:'health',name:'Faculty of Medicine & Health Sciences',dean:'Prof. Ngozi Eze',programmes:[
  {name:'Medicine & Surgery (MBBS)',duration:'6 Years',tuition:1250000,level:'Undergraduate',req:'5 Credits incl. Biology, Chemistry, Physics'},
  {name:'Nursing Science',duration:'5 Years',tuition:780000,level:'Undergraduate',req:'5 Credits incl. Biology, Chemistry, Physics'},
  {name:'Public Health',duration:'4 Years',tuition:620000,level:'Undergraduate',req:'5 Credits incl. Biology, Chemistry'}]},
 {id:'science',name:'Faculty of Science',dean:'Prof. Ibrahim Bello',programmes:[
  {name:'Biochemistry',duration:'4 Years',tuition:600000,level:'Undergraduate',req:'5 Credits incl. Biology, Chemistry'},
  {name:'Microbiology',duration:'4 Years',tuition:600000,level:'Undergraduate',req:'5 Credits incl. Biology, Chemistry'}]},
 {id:'arts',name:'Faculty of Arts & Humanities',dean:'Dr. Amina Yusuf',programmes:[
  {name:'Mass Communication',duration:'4 Years',tuition:560000,level:'Undergraduate',req:'5 Credits incl. English'},
  {name:'English & Literary Studies',duration:'4 Years',tuition:540000,level:'Undergraduate',req:'5 Credits incl. English, Literature'}]},
 {id:'social',name:'Faculty of Social Sciences',dean:'Prof. Tunde Bakare',programmes:[
  {name:'Economics',duration:'4 Years',tuition:580000,level:'Undergraduate',req:'5 Credits incl. Maths, English, Economics'},
  {name:'Political Science',duration:'4 Years',tuition:560000,level:'Undergraduate',req:'5 Credits incl. English, Govt'},
  {name:'International Relations',duration:'4 Years',tuition:580000,level:'Undergraduate',req:'5 Credits incl. English, Govt'}]},
];
export const COURSES=[
 {code:'CSC 201',title:'Data Structures & Algorithms',units:3,lecturer:'Dr. O. Ade'},
 {code:'CSC 203',title:'Database Systems',units:3,lecturer:'Prof. A. Okonkwo'},
 {code:'CSC 205',title:'Operating Systems',units:3,lecturer:'Dr. K. Musa'},
 {code:'CSC 207',title:'Web Technologies',units:2,lecturer:'Mrs. F. Bello'},
 {code:'MTH 201',title:'Discrete Mathematics',units:3,lecturer:'Dr. S. Ibrahim'},
 {code:'GST 201',title:'Entrepreneurship & Innovation',units:2,lecturer:'Dr. L. Obi'},
 {code:'CSC 209',title:'Computer Networks',units:3,lecturer:'Engr. T. Eze'},
 {code:'STA 201',title:'Probability & Statistics',units:2,lecturer:'Dr. N. Adeyemi'},
];
export const NEWS=[
 {title:'Baba Ahmad University Opens 2026/2027 Admissions - Apply Now',date:'Nov 10, 2026',cat:'Admissions',body:'Applications are now open for all undergraduate and postgraduate programmes. Application fee is ₦25,000.'},
 {title:'Baba Ahmad University Wins National Hackathon 2026',date:'Oct 28, 2026',cat:'Achievements',body:'Our Computing students won first place with an AI health app.'},
 {title:'New Hostel & Sports Complex Commissioned',date:'Oct 12, 2026',cat:'Campus',body:'1,200-bed hostel and new stadium now open for students.'},
 {title:'Convocation 2026: 2,400 Graduates Celebrated',date:'Sep 20, 2026',cat:'Events',body:'Class of 2026 graduated with 96% employment rate within 6 months.'},
];
export const INITIAL_APPLICANTS=[
 {id:'BAU/2026/1001',name:'Chiamaka Obi',programme:'Computer Science',jamb:268,email:'chiamaka@email.com',phone:'+234 803 111 2222',status:'Pending',date:'2026-11-02'},
 {id:'BAU/2026/1002',name:'Yusuf Abdullahi',programme:'Law',jamb:251,email:'yusuf@email.com',phone:'+234 805 333 4444',status:'Under Review',date:'2026-11-03'},
 {id:'BAU/2026/1003',name:'Fatima Bello',programme:'Nursing Science',jamb:282,email:'fatima@email.com',phone:'+234 806 555 6666',status:'Approved',date:'2026-10-28'},
 {id:'BAU/2026/1004',name:'Emeka Nwosu',programme:'Business Administration',jamb:229,email:'emeka@email.com',phone:'+234 807 777 8888',status:'Pending',date:'2026-11-05'},
 {id:'BAU/2026/1005',name:'Aisha Mohammed',programme:'Medicine & Surgery (MBBS)',jamb:295,email:'aisha@email.com',phone:'+234 809 999 0000',status:'Approved',date:'2026-10-25'},
 {id:'BAU/2026/1006',name:'Tobi Adeyemi',programme:'Software Engineering',jamb:244,email:'tobi@email.com',phone:'+234 802 121 3434',status:'Rejected',date:'2026-11-01'},
 {id:'BAU/2026/1007',name:'Grace Eze',programme:'Mass Communication',jamb:238,email:'grace@email.com',phone:'+234 804 565 7878',status:'Pending',date:'2026-11-07'},
 {id:'BAU/2026/1008',name:'Ibrahim Musa',programme:'Civil Engineering',jamb:261,email:'ibrahim@email.com',phone:'+234 801 909 8787',status:'Under Review',date:'2026-11-06'},
];
export const fmt=(n)=>'₦'+Number(n||0).toLocaleString();