(function (global) {
  "use strict";

  var STORAGE_KEY = "examflow_selected_dept";

  var DEPARTMENTS = [
    { id: "cs", name: "PG Dept. of Computer Science (BCA)", shortCode: "CS", programLabel: "BCA Internal Examinations" },
    { id: "sociology", name: "BA Sociology Honours", shortCode: "SOC", programLabel: "BA Sociology Honours Internal Examinations" },
    { id: "english", name: "BA English Honours", shortCode: "ENG", programLabel: "BA English Honours Internal Examinations" },
    { id: "economics", name: "BA Economics Honours", shortCode: "ECO", programLabel: "BA Economics Honours Internal Examinations" },
    { id: "commerce", name: "Commerce Honours", shortCode: "COM", programLabel: "B.Com Honours Internal Examinations" },
    { id: "psychology", name: "BSc Psychology Honours", shortCode: "PSY", programLabel: "BSc Psychology Honours Internal Examinations" }
  ];

  var DEPT_DATA = {
    cs: {
      id: "cs",
      name: "PG Dept. of Computer Science",
      selectName: "PG Dept. of Computer Science (BCA)",
      shortCode: "CS",
      programLabel: "BCA Internal Examinations",
      roomRange: "Rooms 101–105",
      dashboard: {
        kpis: {
          assignedInvigilators: 12,
          invigilatorsNote: "CS Dept. Faculty",
          roomsAllocated: "5 Rooms",
          roomsNote: "Rooms 101–105 · Max 30/Room",
          pendingSubstitutions: 2,
          substitutionsNote: "Needs Swap Action"
        },
        overviewRows: [
          { room: "Room 101", seated: "30 / 30 students", subject: "Problem Solving using C", codeAndClass: "BCA Sem I · CS1CRT01", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Dr. Ananya Nair", status: "Confirmed" },
          { room: "Room 102", seated: "28 / 30 students", subject: "Data Structures & Algorithms", codeAndClass: "BCA Sem III · CS3CRT04", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Prof. Rajesh Menon", status: "Needs Swap" },
          { room: "Room 103", seated: "30 / 30 students", subject: "Database Management Systems", codeAndClass: "BCA Sem III · CS3CRT05", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Ms. Priya Krishnan", status: "Confirmed" },
          { room: "Room 104", seated: "26 / 30 students", subject: "Operating Systems", codeAndClass: "BCA Sem V · CS5CRT08", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Mr. Arjun Verma", status: "Needs Swap" },
          { room: "Room 105", seated: "29 / 30 students", subject: "Computer Networks", codeAndClass: "BCA Sem V · CS5CRT09", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Dr. Kavitha S.", status: "Confirmed" }
        ]
      },
      invigilators: {
        dates: [
          { value: "2026-12-07", label: "07 Dec 2026 (Today)" },
          { value: "2026-12-08", label: "08 Dec 2026" }
        ],
        rows: [
          { id: 1, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 101", seated: "Max 30/Room (30 seated)", subject: "Problem Solving using C", semLabel: "BCA Sem I", teacher: "Dr. Ananya Nair", roleTag: "Primary - Timetable", duties: 2, status: "Confirmed" },
          { id: 2, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 102", seated: "Max 30/Room (28 seated)", subject: "Data Structures & Algorithms", semLabel: "BCA Sem III", teacher: "Prof. Rajesh Menon", roleTag: "Primary - Timetable", duties: 4, status: "Needs Swap" },
          { id: 3, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 103", seated: "Max 30/Room (30 seated)", subject: "Database Management Systems", semLabel: "BCA Sem III", teacher: "Ms. Priya Krishnan", roleTag: "Primary - Timetable", duties: 3, status: "Confirmed" },
          { id: 4, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 104", seated: "Max 30/Room (26 seated)", subject: "Operating Systems", semLabel: "BCA Sem V", teacher: "Mr. Arjun Verma", roleTag: "Primary - Timetable", duties: 5, status: "Needs Swap" },
          { id: 5, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 105", seated: "Max 30/Room (29 seated)", subject: "Computer Networks", semLabel: "BCA Sem V", teacher: "Dr. Kavitha S.", roleTag: "Substitute", duties: 2, status: "Confirmed" }
        ],
        freeTeachers: [
          { name: "Ms. Ananya Nair", duties: 1 },
          { name: "Mr. Rahul K", duties: 2 },
          { name: "Ms. Fathima S", duties: 3 },
          { name: "Dr. Vivek Menon", duties: 3 },
          { name: "Mr. Siddharth P", duties: 4 }
        ]
      },
      reports: {
        summary: { dutiesCompleted: 18, substitutionsHandled: 3, absenteesRecorded: 7 },
        dates: [
          { value: "2026-12-05", label: "05 Dec 2026" },
          { value: "2026-12-06", label: "06 Dec 2026" },
          { value: "2026-12-07", label: "07 Dec 2026" }
        ],
        rows: [
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 101", invigilator: "Dr. Ananya Nair", dutyType: "Primary", presentAbsent: "29 / 1", status: "Completed" },
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 102", invigilator: "Ms. Fathima S", dutyType: "Substitute", presentAbsent: "28 / 2", status: "Completed" },
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 3-4 (AN)", room: "Room 103", invigilator: "Ms. Priya Krishnan", dutyType: "Primary", presentAbsent: "30 / 0", status: "Completed" },
          { date: "2026-12-06", dateLabel: "2026-12-06", period: "Period 1-2 (FN)", room: "Room 104", invigilator: "Mr. Rahul K", dutyType: "Substitute", presentAbsent: "27 / 3", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 3-4 (AN)", room: "Room 105", invigilator: "Dr. Kavitha S.", dutyType: "Primary", presentAbsent: "29 / 1", status: "Completed" },
          { date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2 (FN)", room: "Room 101", invigilator: "Prof. Rajesh Menon", dutyType: "Primary", presentAbsent: "-- / --", status: "Scheduled" },
          { date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 3-4 (AN)", room: "Room 102", invigilator: "Dr. Vivek Menon", dutyType: "Substitute", presentAbsent: "-- / --", status: "Scheduled" }
        ]
      },
      notifications: [
        { id: "cs-1", category: "Duty Alerts", read: false, icon: "bi-envelope-check-fill", iconBg: "bg-primary-subtle text-primary", title: "1-Day Advance Duty Alerts Sent", message: "Automated 24-hour advance reminders were sent to 12 CS invigilators for tomorrow's BCA Sem I, III & V internal exams across Rooms 101–105.", timestamp: "Today, 06:00 PM", linkHref: "invigilators.html", linkText: "View Allocations" },
        { id: "cs-2", category: "Substitutions", read: false, icon: "bi-exclamation-triangle-fill", iconBg: "bg-warning-subtle text-warning-emphasis", title: "Substitution Needed — Room 102", message: "Primary invigilator Prof. Rajesh Menon is unavailable for Period 1-2 (Data Structures & Algorithms, BCA Sem III). Lowest-duty free teacher suggested: Ms. Ananya Nair (1 duty).", timestamp: "Today, 04:15 PM", linkHref: "invigilators.html", linkText: "Assign Substitute" },
        { id: "cs-3", category: "Exam Schedules", read: false, icon: "bi-geo-alt-fill", iconBg: "bg-info-subtle text-info-emphasis", title: "Student Seating Alerts Queued", message: "15-minute pre-exam room & seat notifications are queued for 143 BCA students across Rooms 101–105 (max 30 students/room).", timestamp: "Today, 02:30 PM", linkHref: "dashboard.html", linkText: "View Room Overview" },
        { id: "cs-4", category: "Exam Schedules", read: true, icon: "bi-calendar2-week-fill", iconBg: "bg-secondary-subtle text-secondary-emphasis", title: "Internal Exam Timetable Published", message: "Main Convenor published the December BCA Internal Examination timetable for PG Dept. of Computer Science. All 6 exam slots are active.", timestamp: "Yesterday, 11:20 AM", linkHref: "", linkText: "" },
        { id: "cs-5", category: "Substitutions", read: true, icon: "bi-arrow-left-right", iconBg: "bg-success-subtle text-success", title: "Duty Swap Confirmed", message: "Substitute invigilator Dr. Kavitha S. confirmed replacement duty for Room 105 (BCA Sem V — Computer Networks, Period 3-4).", timestamp: "Yesterday, 09:45 AM", linkHref: "", linkText: "" },
        { id: "cs-6", category: "Duty Alerts", read: true, icon: "bi-clipboard2-check-fill", iconBg: "bg-success-subtle text-success", title: "Morning Session Attendance Synced", message: "Dr. Ananya Nair (Room 101) and Ms. Fathima S (Room 102) submitted student attendance logs. 3 absentees recorded in total.", timestamp: "05 Dec 2026, 11:50 AM", linkHref: "reports.html", linkText: "View Duty Reports" }
      ]
    },

    sociology: {
      id: "sociology",
      name: "BA Sociology Honours",
      selectName: "BA Sociology Honours",
      shortCode: "SOC",
      programLabel: "BA Sociology Honours Internal Examinations",
      roomRange: "Rooms 201–204",
      dashboard: {
        kpis: {
          assignedInvigilators: 10,
          invigilatorsNote: "Sociology Dept. Faculty",
          roomsAllocated: "4 Rooms",
          roomsNote: "Rooms 201–204 · Max 30/Room",
          pendingSubstitutions: 1,
          substitutionsNote: "Needs Swap Action"
        },
        overviewRows: [
          { room: "Room 201", seated: "29 / 30 students", subject: "Foundations of Sociological Thought", codeAndClass: "BA Soc Sem I · SO1CRT01", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Dr. Meera Devi", status: "Confirmed" },
          { room: "Room 202", seated: "27 / 30 students", subject: "Social Research Methods", codeAndClass: "BA Soc Sem III · SO3CRT03", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Mr. Harikrishnan P.", status: "Needs Swap" },
          { room: "Room 203", seated: "30 / 30 students", subject: "Indian Society & Culture", codeAndClass: "BA Soc Sem III · SO3CRT04", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Ms. Jasmine Mariam", status: "Confirmed" },
          { room: "Room 204", seated: "25 / 30 students", subject: "Urban & Rural Sociology", codeAndClass: "BA Soc Sem V · SO5CRT07", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Dr. Nithin Raj", status: "Confirmed" }
        ]
      },
      invigilators: {
        dates: [
          { value: "2026-12-07", label: "07 Dec 2026 (Today)" },
          { value: "2026-12-08", label: "08 Dec 2026" }
        ],
        rows: [
          { id: 1, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 201", seated: "Max 30/Room (29 seated)", subject: "Foundations of Sociological Thought", semLabel: "BA Soc Sem I", teacher: "Dr. Meera Devi", roleTag: "Primary - Timetable", duties: 2, status: "Confirmed" },
          { id: 2, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 202", seated: "Max 30/Room (27 seated)", subject: "Social Research Methods", semLabel: "BA Soc Sem III", teacher: "Mr. Harikrishnan P.", roleTag: "Primary - Timetable", duties: 4, status: "Needs Swap" },
          { id: 3, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 203", seated: "Max 30/Room (30 seated)", subject: "Indian Society & Culture", semLabel: "BA Soc Sem III", teacher: "Ms. Jasmine Mariam", roleTag: "Primary - Timetable", duties: 3, status: "Confirmed" },
          { id: 4, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 204", seated: "Max 30/Room (25 seated)", subject: "Urban & Rural Sociology", semLabel: "BA Soc Sem V", teacher: "Dr. Nithin Raj", roleTag: "Substitute", duties: 2, status: "Confirmed" }
        ],
        freeTeachers: [
          { name: "Ms. Shabana Begum", duties: 1 },
          { name: "Mr. Vineeth Kumar", duties: 2 },
          { name: "Dr. Deepa Varghese", duties: 2 },
          { name: "Ms. Reshma Nair", duties: 3 }
        ]
      },
      reports: {
        summary: { dutiesCompleted: 14, substitutionsHandled: 2, absenteesRecorded: 5 },
        dates: [
          { value: "2026-12-05", label: "05 Dec 2026" },
          { value: "2026-12-06", label: "06 Dec 2026" },
          { value: "2026-12-07", label: "07 Dec 2026" }
        ],
        rows: [
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 201", invigilator: "Dr. Meera Devi", dutyType: "Primary", presentAbsent: "28 / 2", status: "Completed" },
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 3-4 (AN)", room: "Room 202", invigilator: "Ms. Shabana Begum", dutyType: "Substitute", presentAbsent: "27 / 1", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 1-2 (FN)", room: "Room 203", invigilator: "Ms. Jasmine Mariam", dutyType: "Primary", presentAbsent: "29 / 1", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 3-4 (AN)", room: "Room 204", invigilator: "Dr. Nithin Raj", dutyType: "Substitute", presentAbsent: "24 / 1", status: "Completed" },
          { date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2 (FN)", room: "Room 201", invigilator: "Mr. Harikrishnan P.", dutyType: "Primary", presentAbsent: "-- / --", status: "Scheduled" }
        ]
      },
      notifications: [
        { id: "soc-1", category: "Duty Alerts", read: false, icon: "bi-envelope-check-fill", iconBg: "bg-primary-subtle text-primary", title: "1-Day Advance Duty Alerts Sent", message: "Automated reminders sent to 10 Sociology faculty members for tomorrow's BA Sociology Honours exams across Rooms 201–204.", timestamp: "Today, 05:45 PM", linkHref: "invigilators.html", linkText: "View Allocations" },
        { id: "soc-2", category: "Substitutions", read: false, icon: "bi-exclamation-triangle-fill", iconBg: "bg-warning-subtle text-warning-emphasis", title: "Substitution Needed — Room 202", message: "Mr. Harikrishnan P. requested relief for Social Research Methods (Period 1-2). Lowest-duty free teacher suggested: Ms. Shabana Begum (1 duty).", timestamp: "Today, 03:20 PM", linkHref: "invigilators.html", linkText: "Assign Substitute" },
        { id: "soc-3", category: "Exam Schedules", read: true, icon: "bi-geo-alt-fill", iconBg: "bg-info-subtle text-info-emphasis", title: "Student Seating Alerts Queued", message: "15-minute pre-exam room & seat notifications queued for 111 BA Sociology students in Rooms 201–204 (max 30/room).", timestamp: "Today, 01:15 PM", linkHref: "dashboard.html", linkText: "View Room Overview" },
        { id: "soc-4", category: "Exam Schedules", read: true, icon: "bi-calendar2-week-fill", iconBg: "bg-secondary-subtle text-secondary-emphasis", title: "Internal Exam Timetable Published", message: "Main Convenor published the BA Sociology Honours Internal Exam timetable for Semesters I, III & V.", timestamp: "Yesterday, 10:30 AM", linkHref: "", linkText: "" },
        { id: "soc-5", category: "Duty Alerts", read: true, icon: "bi-clipboard2-check-fill", iconBg: "bg-success-subtle text-success", title: "Attendance Logs Verified", message: "Rooms 201–204 attendance verified with 5 total absentees recorded.", timestamp: "05 Dec 2026, 04:00 PM", linkHref: "reports.html", linkText: "View Duty Reports" }
      ]
    },

    english: {
      id: "english",
      name: "BA English Honours",
      selectName: "BA English Honours",
      shortCode: "ENG",
      programLabel: "BA English Honours Internal Examinations",
      roomRange: "Rooms 301–305",
      dashboard: {
        kpis: {
          assignedInvigilators: 14,
          invigilatorsNote: "English Dept. Faculty",
          roomsAllocated: "5 Rooms",
          roomsNote: "Rooms 301–305 · Max 30/Room",
          pendingSubstitutions: 2,
          substitutionsNote: "Needs Swap Action"
        },
        overviewRows: [
          { room: "Room 301", seated: "30 / 30 students", subject: "British Literature: Chaucer to Milton", codeAndClass: "BA Eng Sem I · EN1CRT01", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Dr. Lakshmi Menon", status: "Confirmed" },
          { room: "Room 302", seated: "29 / 30 students", subject: "Literary Criticism & Theory", codeAndClass: "BA Eng Sem III · EN3CRT04", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Ms. Aparna Krishnan", status: "Needs Swap" },
          { room: "Room 303", seated: "28 / 30 students", subject: "American Literature", codeAndClass: "BA Eng Sem III · EN3CRT05", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Mr. Mathews George", status: "Confirmed" },
          { room: "Room 304", seated: "27 / 30 students", subject: "Postcolonial Literatures", codeAndClass: "BA Eng Sem V · EN5CRT08", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Ms. Safiya K.M.", status: "Needs Swap" },
          { room: "Room 305", seated: "30 / 30 students", subject: "Indian Writing in English", codeAndClass: "BA Eng Sem V · EN5CRT09", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Dr. Sreedevi R.", status: "Confirmed" }
        ]
      },
      invigilators: {
        dates: [
          { value: "2026-12-07", label: "07 Dec 2026 (Today)" },
          { value: "2026-12-08", label: "08 Dec 2026" }
        ],
        rows: [
          { id: 1, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 301", seated: "Max 30/Room (30 seated)", subject: "British Literature: Chaucer to Milton", semLabel: "BA Eng Sem I", teacher: "Dr. Lakshmi Menon", roleTag: "Primary - Timetable", duties: 2, status: "Confirmed" },
          { id: 2, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 302", seated: "Max 30/Room (29 seated)", subject: "Literary Criticism & Theory", semLabel: "BA Eng Sem III", teacher: "Ms. Aparna Krishnan", roleTag: "Primary - Timetable", duties: 4, status: "Needs Swap" },
          { id: 3, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 303", seated: "Max 30/Room (28 seated)", subject: "American Literature", semLabel: "BA Eng Sem III", teacher: "Mr. Mathews George", roleTag: "Primary - Timetable", duties: 3, status: "Confirmed" },
          { id: 4, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 304", seated: "Max 30/Room (27 seated)", subject: "Postcolonial Literatures", semLabel: "BA Eng Sem V", teacher: "Ms. Safiya K.M.", roleTag: "Primary - Timetable", duties: 5, status: "Needs Swap" },
          { id: 5, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 305", seated: "Max 30/Room (30 seated)", subject: "Indian Writing in English", semLabel: "BA Eng Sem V", teacher: "Dr. Sreedevi R.", roleTag: "Substitute", duties: 2, status: "Confirmed" }
        ],
        freeTeachers: [
          { name: "Ms. Nimisha Thomas", duties: 1 },
          { name: "Mr. Faisal Rahman", duties: 2 },
          { name: "Dr. Geetha Pillai", duties: 2 },
          { name: "Ms. Revathi S.", duties: 3 }
        ]
      },
      reports: {
        summary: { dutiesCompleted: 21, substitutionsHandled: 4, absenteesRecorded: 6 },
        dates: [
          { value: "2026-12-05", label: "05 Dec 2026" },
          { value: "2026-12-06", label: "06 Dec 2026" },
          { value: "2026-12-07", label: "07 Dec 2026" }
        ],
        rows: [
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 301", invigilator: "Dr. Lakshmi Menon", dutyType: "Primary", presentAbsent: "29 / 1", status: "Completed" },
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 302", invigilator: "Ms. Nimisha Thomas", dutyType: "Substitute", presentAbsent: "28 / 2", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 3-4 (AN)", room: "Room 303", invigilator: "Mr. Mathews George", dutyType: "Primary", presentAbsent: "28 / 0", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 3-4 (AN)", room: "Room 304", invigilator: "Mr. Faisal Rahman", dutyType: "Substitute", presentAbsent: "26 / 3", status: "Completed" },
          { date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2 (FN)", room: "Room 305", invigilator: "Dr. Sreedevi R.", dutyType: "Primary", presentAbsent: "-- / --", status: "Scheduled" }
        ]
      },
      notifications: [
        { id: "eng-1", category: "Duty Alerts", read: false, icon: "bi-envelope-check-fill", iconBg: "bg-primary-subtle text-primary", title: "1-Day Advance Duty Alerts Sent", message: "Automated reminders sent to 14 English faculty members for tomorrow's BA English Honours exams in Rooms 301–305.", timestamp: "Today, 05:50 PM", linkHref: "invigilators.html", linkText: "View Allocations" },
        { id: "eng-2", category: "Substitutions", read: false, icon: "bi-exclamation-triangle-fill", iconBg: "bg-warning-subtle text-warning-emphasis", title: "Substitution Needed — Room 302", message: "Ms. Aparna Krishnan is on university valuation duty. Lowest-duty free teacher suggested: Ms. Nimisha Thomas (1 duty).", timestamp: "Today, 03:55 PM", linkHref: "invigilators.html", linkText: "Assign Substitute" },
        { id: "eng-3", category: "Exam Schedules", read: false, icon: "bi-geo-alt-fill", iconBg: "bg-info-subtle text-info-emphasis", title: "Student Seating Alerts Queued", message: "15-minute pre-exam room & seat alerts queued for 144 BA English Honours students across Rooms 301–305.", timestamp: "Today, 02:10 PM", linkHref: "dashboard.html", linkText: "View Room Overview" },
        { id: "eng-4", category: "Substitutions", read: true, icon: "bi-arrow-left-right", iconBg: "bg-success-subtle text-success", title: "Duty Swap Confirmed", message: "Dr. Sreedevi R. confirmed substitute invigilation for Room 305 (Indian Writing in English, Period 3-4).", timestamp: "Yesterday, 04:10 PM", linkHref: "", linkText: "" },
        { id: "eng-5", category: "Exam Schedules", read: true, icon: "bi-calendar2-week-fill", iconBg: "bg-secondary-subtle text-secondary-emphasis", title: "Internal Exam Timetable Published", message: "Main Convenor published the BA English Honours Internal Examination schedule.", timestamp: "Yesterday, 11:00 AM", linkHref: "", linkText: "" }
      ]
    },

    economics: {
      id: "economics",
      name: "BA Economics Honours",
      selectName: "BA Economics Honours",
      shortCode: "ECO",
      programLabel: "BA Economics Honours Internal Examinations",
      roomRange: "Rooms 401–404",
      dashboard: {
        kpis: {
          assignedInvigilators: 9,
          invigilatorsNote: "Economics Dept. Faculty",
          roomsAllocated: "4 Rooms",
          roomsNote: "Rooms 401–404 · Max 30/Room",
          pendingSubstitutions: 1,
          substitutionsNote: "Needs Swap Action"
        },
        overviewRows: [
          { room: "Room 401", seated: "30 / 30 students", subject: "Microeconomic Theory", codeAndClass: "BA Eco Sem I · EC1CRT01", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Dr. Suresh Babu", status: "Confirmed" },
          { room: "Room 402", seated: "27 / 30 students", subject: "Macroeconomics & Policy", codeAndClass: "BA Eco Sem III · EC3CRT03", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Ms. Haseena K.", status: "Needs Swap" },
          { room: "Room 403", seated: "28 / 30 students", subject: "Quantitative Methods for Economics", codeAndClass: "BA Eco Sem III · EC3CRT04", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Mr. Pradeep Nair", status: "Confirmed" },
          { room: "Room 404", seated: "26 / 30 students", subject: "Public Finance & Indian Economy", codeAndClass: "BA Eco Sem V · EC5CRT07", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Dr. Bindhu Joseph", status: "Confirmed" }
        ]
      },
      invigilators: {
        dates: [
          { value: "2026-12-07", label: "07 Dec 2026 (Today)" },
          { value: "2026-12-08", label: "08 Dec 2026" }
        ],
        rows: [
          { id: 1, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 401", seated: "Max 30/Room (30 seated)", subject: "Microeconomic Theory", semLabel: "BA Eco Sem I", teacher: "Dr. Suresh Babu", roleTag: "Primary - Timetable", duties: 2, status: "Confirmed" },
          { id: 2, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 402", seated: "Max 30/Room (27 seated)", subject: "Macroeconomics & Policy", semLabel: "BA Eco Sem III", teacher: "Ms. Haseena K.", roleTag: "Primary - Timetable", duties: 4, status: "Needs Swap" },
          { id: 3, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 403", seated: "Max 30/Room (28 seated)", subject: "Quantitative Methods for Economics", semLabel: "BA Eco Sem III", teacher: "Mr. Pradeep Nair", roleTag: "Primary - Timetable", duties: 3, status: "Confirmed" },
          { id: 4, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 404", seated: "Max 30/Room (26 seated)", subject: "Public Finance & Indian Economy", semLabel: "BA Eco Sem V", teacher: "Dr. Bindhu Joseph", roleTag: "Substitute", duties: 2, status: "Confirmed" }
        ],
        freeTeachers: [
          { name: "Ms. Athira Mohan", duties: 1 },
          { name: "Mr. Shafeek Ali", duties: 2 },
          { name: "Dr. Vinod Kumar", duties: 3 },
          { name: "Ms. Ranjini P.", duties: 3 }
        ]
      },
      reports: {
        summary: { dutiesCompleted: 15, substitutionsHandled: 2, absenteesRecorded: 4 },
        dates: [
          { value: "2026-12-05", label: "05 Dec 2026" },
          { value: "2026-12-06", label: "06 Dec 2026" },
          { value: "2026-12-07", label: "07 Dec 2026" }
        ],
        rows: [
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 401", invigilator: "Dr. Suresh Babu", dutyType: "Primary", presentAbsent: "29 / 1", status: "Completed" },
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 3-4 (AN)", room: "Room 402", invigilator: "Ms. Athira Mohan", dutyType: "Substitute", presentAbsent: "26 / 1", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 1-2 (FN)", room: "Room 403", invigilator: "Mr. Pradeep Nair", dutyType: "Primary", presentAbsent: "27 / 1", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 3-4 (AN)", room: "Room 404", invigilator: "Dr. Bindhu Joseph", dutyType: "Primary", presentAbsent: "25 / 1", status: "Completed" },
          { date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2 (FN)", room: "Room 401", invigilator: "Ms. Haseena K.", dutyType: "Primary", presentAbsent: "-- / --", status: "Scheduled" }
        ]
      },
      notifications: [
        { id: "eco-1", category: "Duty Alerts", read: false, icon: "bi-envelope-check-fill", iconBg: "bg-primary-subtle text-primary", title: "1-Day Advance Duty Alerts Sent", message: "Automated reminders sent to 9 Economics faculty members for tomorrow's BA Economics Honours exams in Rooms 401–404.", timestamp: "Today, 05:30 PM", linkHref: "invigilators.html", linkText: "View Allocations" },
        { id: "eco-2", category: "Substitutions", read: false, icon: "bi-exclamation-triangle-fill", iconBg: "bg-warning-subtle text-warning-emphasis", title: "Substitution Needed — Room 402", message: "Ms. Haseena K. has a department seminar clash during Period 1-2. Suggested lowest-duty teacher: Ms. Athira Mohan (1 duty).", timestamp: "Today, 03:10 PM", linkHref: "invigilators.html", linkText: "Assign Substitute" },
        { id: "eco-3", category: "Exam Schedules", read: true, icon: "bi-geo-alt-fill", iconBg: "bg-info-subtle text-info-emphasis", title: "Student Seating Alerts Queued", message: "Pre-exam seating alerts queued for 111 BA Economics Honours students across Rooms 401–404 (max 30/room).", timestamp: "Today, 01:00 PM", linkHref: "dashboard.html", linkText: "View Room Overview" },
        { id: "eco-4", category: "Exam Schedules", read: true, icon: "bi-calendar2-week-fill", iconBg: "bg-secondary-subtle text-secondary-emphasis", title: "Internal Exam Timetable Published", message: "Main Convenor published the BA Economics Honours Internal Exam timetable.", timestamp: "Yesterday, 10:15 AM", linkHref: "", linkText: "" },
        { id: "eco-5", category: "Duty Alerts", read: true, icon: "bi-clipboard2-check-fill", iconBg: "bg-success-subtle text-success", title: "Attendance Logs Synced", message: "Rooms 401–404 attendance logs synced with 4 absentees recorded.", timestamp: "05 Dec 2026, 04:30 PM", linkHref: "reports.html", linkText: "View Duty Reports" }
      ]
    },

    commerce: {
      id: "commerce",
      name: "Commerce Honours",
      selectName: "Commerce Honours",
      shortCode: "COM",
      programLabel: "B.Com Honours Internal Examinations",
      roomRange: "Rooms 501–505",
      dashboard: {
        kpis: {
          assignedInvigilators: 15,
          invigilatorsNote: "Commerce Dept. Faculty",
          roomsAllocated: "5 Rooms",
          roomsNote: "Rooms 501–505 · Max 30/Room",
          pendingSubstitutions: 2,
          substitutionsNote: "Needs Swap Action"
        },
        overviewRows: [
          { room: "Room 501", seated: "30 / 30 students", subject: "Financial Accounting", codeAndClass: "B.Com Sem I · CM1CRT01", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Dr. Abdul Rasheed", status: "Confirmed" },
          { room: "Room 502", seated: "30 / 30 students", subject: "Corporate Law & Governance", codeAndClass: "B.Com Sem III · CM3CRT04", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Ms. Divya Menon", status: "Needs Swap" },
          { room: "Room 503", seated: "29 / 30 students", subject: "Cost & Management Accounting", codeAndClass: "B.Com Sem III · CM3CRT05", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Mr. Ashraf Ali", status: "Confirmed" },
          { room: "Room 504", seated: "28 / 30 students", subject: "Income Tax Law & Practice", codeAndClass: "B.Com Sem V · CM5CRT08", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Ms. Sneha Varghese", status: "Needs Swap" },
          { room: "Room 505", seated: "30 / 30 students", subject: "Auditing & Assurance", codeAndClass: "B.Com Sem V · CM5CRT09", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Prof. Thomas Kurian", status: "Confirmed" }
        ]
      },
      invigilators: {
        dates: [
          { value: "2026-12-07", label: "07 Dec 2026 (Today)" },
          { value: "2026-12-08", label: "08 Dec 2026" }
        ],
        rows: [
          { id: 1, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 501", seated: "Max 30/Room (30 seated)", subject: "Financial Accounting", semLabel: "B.Com Sem I", teacher: "Dr. Abdul Rasheed", roleTag: "Primary - Timetable", duties: 2, status: "Confirmed" },
          { id: 2, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 502", seated: "Max 30/Room (30 seated)", subject: "Corporate Law & Governance", semLabel: "B.Com Sem III", teacher: "Ms. Divya Menon", roleTag: "Primary - Timetable", duties: 4, status: "Needs Swap" },
          { id: 3, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 503", seated: "Max 30/Room (29 seated)", subject: "Cost & Management Accounting", semLabel: "B.Com Sem III", teacher: "Mr. Ashraf Ali", roleTag: "Primary - Timetable", duties: 3, status: "Confirmed" },
          { id: 4, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 504", seated: "Max 30/Room (28 seated)", subject: "Income Tax Law & Practice", semLabel: "B.Com Sem V", teacher: "Ms. Sneha Varghese", roleTag: "Primary - Timetable", duties: 5, status: "Needs Swap" },
          { id: 5, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 505", seated: "Max 30/Room (30 seated)", subject: "Auditing & Assurance", semLabel: "B.Com Sem V", teacher: "Prof. Thomas Kurian", roleTag: "Substitute", duties: 2, status: "Confirmed" }
        ],
        freeTeachers: [
          { name: "Ms. Ruksana P.", duties: 1 },
          { name: "Mr. Jithin Das", duties: 2 },
          { name: "Ms. Nisha Krishnan", duties: 2 },
          { name: "Dr. Sajith Kumar", duties: 3 }
        ]
      },
      reports: {
        summary: { dutiesCompleted: 24, substitutionsHandled: 4, absenteesRecorded: 8 },
        dates: [
          { value: "2026-12-05", label: "05 Dec 2026" },
          { value: "2026-12-06", label: "06 Dec 2026" },
          { value: "2026-12-07", label: "07 Dec 2026" }
        ],
        rows: [
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 501", invigilator: "Dr. Abdul Rasheed", dutyType: "Primary", presentAbsent: "29 / 1", status: "Completed" },
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 502", invigilator: "Ms. Ruksana P.", dutyType: "Substitute", presentAbsent: "28 / 2", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 3-4 (AN)", room: "Room 503", invigilator: "Mr. Ashraf Ali", dutyType: "Primary", presentAbsent: "27 / 2", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 3-4 (AN)", room: "Room 504", invigilator: "Mr. Jithin Das", dutyType: "Substitute", presentAbsent: "25 / 3", status: "Completed" },
          { date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2 (FN)", room: "Room 505", invigilator: "Prof. Thomas Kurian", dutyType: "Primary", presentAbsent: "-- / --", status: "Scheduled" }
        ]
      },
      notifications: [
        { id: "com-1", category: "Duty Alerts", read: false, icon: "bi-envelope-check-fill", iconBg: "bg-primary-subtle text-primary", title: "1-Day Advance Duty Alerts Sent", message: "Automated duty alerts dispatched to 15 Commerce faculty invigilators for Rooms 501–505.", timestamp: "Today, 06:05 PM", linkHref: "invigilators.html", linkText: "View Allocations" },
        { id: "com-2", category: "Substitutions", read: false, icon: "bi-exclamation-triangle-fill", iconBg: "bg-warning-subtle text-warning-emphasis", title: "Substitution Needed — Room 502", message: "Ms. Divya Menon requested leave during Period 1-2 (Corporate Law). Lowest-duty free teacher suggested: Ms. Ruksana P. (1 duty).", timestamp: "Today, 04:00 PM", linkHref: "invigilators.html", linkText: "Assign Substitute" },
        { id: "com-3", category: "Exam Schedules", read: false, icon: "bi-geo-alt-fill", iconBg: "bg-info-subtle text-info-emphasis", title: "Student Seating Alerts Queued", message: "15-minute pre-exam room & seat notifications queued for 147 B.Com Honours students (Rooms 501–505, max 30/room).", timestamp: "Today, 02:00 PM", linkHref: "dashboard.html", linkText: "View Room Overview" },
        { id: "com-4", category: "Substitutions", read: true, icon: "bi-arrow-left-right", iconBg: "bg-success-subtle text-success", title: "Duty Swap Confirmed", message: "Prof. Thomas Kurian confirmed substitute invigilation for Room 505 (Auditing & Assurance).", timestamp: "Yesterday, 03:30 PM", linkHref: "", linkText: "" },
        { id: "com-5", category: "Duty Alerts", read: true, icon: "bi-clipboard2-check-fill", iconBg: "bg-success-subtle text-success", title: "Attendance Synced — Rooms 501–504", message: "Attendance logs synced for morning and afternoon sessions with 8 total absentees recorded.", timestamp: "05 Dec 2026, 04:45 PM", linkHref: "reports.html", linkText: "View Duty Reports" }
      ]
    },

    psychology: {
      id: "psychology",
      name: "BSc Psychology Honours",
      selectName: "BSc Psychology Honours",
      shortCode: "PSY",
      programLabel: "BSc Psychology Honours Internal Examinations",
      roomRange: "Rooms 601–604",
      dashboard: {
        kpis: {
          assignedInvigilators: 10,
          invigilatorsNote: "Psychology Dept. Faculty",
          roomsAllocated: "4 Rooms",
          roomsNote: "Rooms 601–604 · Max 30/Room",
          pendingSubstitutions: 1,
          substitutionsNote: "Needs Swap Action"
        },
        overviewRows: [
          { room: "Room 601", seated: "28 / 30 students", subject: "Basic Psychological Processes", codeAndClass: "BSc Psy Sem I · PY1CRT01", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Dr. Nandini Menon", status: "Confirmed" },
          { room: "Room 602", seated: "30 / 30 students", subject: "Developmental Psychology", codeAndClass: "BSc Psy Sem III · PY3CRT03", session: "FN Session", time: "09:30 AM – 11:30 AM", invigilator: "Ms. Arya Krishnan", status: "Needs Swap" },
          { room: "Room 603", seated: "26 / 30 students", subject: "Abnormal Psychology", codeAndClass: "BSc Psy Sem V · PY5CRT06", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Mr. Rohan Mathew", status: "Confirmed" },
          { room: "Room 604", seated: "29 / 30 students", subject: "Counseling & Guidance", codeAndClass: "BSc Psy Sem V · PY5CRT07", session: "AN Session", time: "01:30 PM – 03:30 PM", invigilator: "Dr. Fathima Z.", status: "Confirmed" }
        ]
      },
      invigilators: {
        dates: [
          { value: "2026-12-07", label: "07 Dec 2026 (Today)" },
          { value: "2026-12-08", label: "08 Dec 2026" }
        ],
        rows: [
          { id: 1, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 601", seated: "Max 30/Room (28 seated)", subject: "Basic Psychological Processes", semLabel: "BSc Psy Sem I", teacher: "Dr. Nandini Menon", roleTag: "Primary - Timetable", duties: 2, status: "Confirmed" },
          { id: 2, date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2", time: "09:30 AM – 11:30 AM", room: "Room 602", seated: "Max 30/Room (30 seated)", subject: "Developmental Psychology", semLabel: "BSc Psy Sem III", teacher: "Ms. Arya Krishnan", roleTag: "Primary - Timetable", duties: 4, status: "Needs Swap" },
          { id: 3, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 603", seated: "Max 30/Room (26 seated)", subject: "Abnormal Psychology", semLabel: "BSc Psy Sem V", teacher: "Mr. Rohan Mathew", roleTag: "Primary - Timetable", duties: 3, status: "Confirmed" },
          { id: 4, date: "2026-12-08", dateLabel: "08 Dec 2026", period: "Period 3-4", time: "01:30 PM – 03:30 PM", room: "Room 604", seated: "Max 30/Room (29 seated)", subject: "Counseling & Guidance", semLabel: "BSc Psy Sem V", teacher: "Dr. Fathima Z.", roleTag: "Substitute", duties: 2, status: "Confirmed" }
        ],
        freeTeachers: [
          { name: "Ms. Devika Nair", duties: 1 },
          { name: "Mr. Amal Jose", duties: 2 },
          { name: "Dr. Shyni Paul", duties: 2 },
          { name: "Ms. Mariya K.", duties: 3 }
        ]
      },
      reports: {
        summary: { dutiesCompleted: 16, substitutionsHandled: 2, absenteesRecorded: 3 },
        dates: [
          { value: "2026-12-05", label: "05 Dec 2026" },
          { value: "2026-12-06", label: "06 Dec 2026" },
          { value: "2026-12-07", label: "07 Dec 2026" }
        ],
        rows: [
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 1-2 (FN)", room: "Room 601", invigilator: "Dr. Nandini Menon", dutyType: "Primary", presentAbsent: "27 / 1", status: "Completed" },
          { date: "2026-12-05", dateLabel: "05 Dec 2026", period: "Period 3-4 (AN)", room: "Room 602", invigilator: "Ms. Devika Nair", dutyType: "Substitute", presentAbsent: "29 / 1", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 1-2 (FN)", room: "Room 603", invigilator: "Mr. Rohan Mathew", dutyType: "Primary", presentAbsent: "26 / 0", status: "Completed" },
          { date: "2026-12-06", dateLabel: "06 Dec 2026", period: "Period 3-4 (AN)", room: "Room 604", invigilator: "Dr. Fathima Z.", dutyType: "Primary", presentAbsent: "28 / 1", status: "Completed" },
          { date: "2026-12-07", dateLabel: "07 Dec 2026", period: "Period 1-2 (FN)", room: "Room 601", invigilator: "Ms. Arya Krishnan", dutyType: "Primary", presentAbsent: "-- / --", status: "Scheduled" }
        ]
      },
      notifications: [
        { id: "psy-1", category: "Duty Alerts", read: false, icon: "bi-envelope-check-fill", iconBg: "bg-primary-subtle text-primary", title: "1-Day Advance Duty Alerts Sent", message: "Automated reminders sent to 10 Psychology faculty members for tomorrow's BSc Psychology Honours exams in Rooms 601–604.", timestamp: "Today, 05:40 PM", linkHref: "invigilators.html", linkText: "View Allocations" },
        { id: "psy-2", category: "Substitutions", read: false, icon: "bi-exclamation-triangle-fill", iconBg: "bg-warning-subtle text-warning-emphasis", title: "Substitution Needed — Room 602", message: "Ms. Arya Krishnan has a practical viva schedule overlap. Suggested lowest-duty free teacher: Ms. Devika Nair (1 duty).", timestamp: "Today, 03:35 PM", linkHref: "invigilators.html", linkText: "Assign Substitute" },
        { id: "psy-3", category: "Exam Schedules", read: true, icon: "bi-geo-alt-fill", iconBg: "bg-info-subtle text-info-emphasis", title: "Student Seating Alerts Queued", message: "15-minute pre-exam room & seat notifications queued for 113 BSc Psychology students across Rooms 601–604.", timestamp: "Today, 01:45 PM", linkHref: "dashboard.html", linkText: "View Room Overview" },
        { id: "psy-4", category: "Exam Schedules", read: true, icon: "bi-calendar2-week-fill", iconBg: "bg-secondary-subtle text-secondary-emphasis", title: "Internal Exam Timetable Published", message: "Main Convenor published the BSc Psychology Honours Internal Examination timetable.", timestamp: "Yesterday, 10:45 AM", linkHref: "", linkText: "" },
        { id: "psy-5", category: "Duty Alerts", read: true, icon: "bi-clipboard2-check-fill", iconBg: "bg-success-subtle text-success", title: "Attendance Logs Verified", message: "Rooms 601–604 attendance logs verified with 3 absentees recorded.", timestamp: "05 Dec 2026, 04:15 PM", linkHref: "reports.html", linkText: "View Duty Reports" }
      ]
    }
  };

  function getSelectedDeptId() {
    try {
      var saved = global.localStorage ? global.localStorage.getItem(STORAGE_KEY) : null;
      if (saved && DEPT_DATA[saved]) {
        return saved;
      }
    } catch (e) {
      // Ignore storage access errors in restricted contexts
    }
    return "cs";
  }

  function setSelectedDeptId(deptId) {
    var validId = DEPT_DATA[deptId] ? deptId : "cs";
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, validId);
      }
    } catch (e) {
      // Ignore storage access errors
    }
    return validId;
  }

  function getDeptData(deptId) {
    return DEPT_DATA[deptId] || DEPT_DATA.cs;
  }

  function populateDeptSwitcher(selectEl, onChangeCallback) {
    if (!selectEl) return;

    selectEl.innerHTML = "";
    DEPARTMENTS.forEach(function (dept) {
      var opt = document.createElement("option");
      opt.value = dept.id;
      opt.textContent = dept.name;
      selectEl.appendChild(opt);
    });

    var currentId = getSelectedDeptId();
    selectEl.value = currentId;

    selectEl.addEventListener("change", function () {
      var chosenId = setSelectedDeptId(selectEl.value);
      if (typeof onChangeCallback === "function") {
        onChangeCallback(chosenId);
      }
    });
  }

  global.ExamFlowDept = {
    DEPARTMENTS: DEPARTMENTS,
    DEPT_DATA: DEPT_DATA,
    getSelectedDeptId: getSelectedDeptId,
    setSelectedDeptId: setSelectedDeptId,
    getDeptData: getDeptData,
    populateDeptSwitcher: populateDeptSwitcher
  };
})(window);
