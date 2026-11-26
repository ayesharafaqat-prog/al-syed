"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Star,
  ArrowRight,
  BookOpen,
  Target,
  Users,
  Award,
  CheckCircle2,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  TrendingUp,
  FileText,
  Sparkles,
} from "lucide-react";

const h = React.createElement;

export default function AlSyedWebsite() {
  const [activeTab, setActiveTab] = useState("fsc");
  const [studentName, setStudentName] = useState("");
  const [program, setProgram] = useState("FSc Pre-Medical / Pre-Engineering");
  const [mode, setMode] = useState("Evening Coaching Batch");
  const [subjects, setSubjects] = useState("");

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const phone = "923000000000"; // Al-Syed Academy ka WhatsApp number yahan likhein
    const msg = `Assalam-o-Alaikum Al-Syed Science Academy!%0A%0AI want to inquire about admission.%0A*Student Name:* ${studentName}%0A*Program:* ${program}%0A*Shift:* ${mode}%0A*Subjects:* ${subjects || "Full Group"}`;
    window.open(`https://wa.me{phone}?text=${msg}`, "_blank");
  };

  const courses = {
    fsc: [
      {
        title: "FSc Pre-Medical (1st & 2nd Year)",
        fee: "Board Toppers Track",
        list: ["Biology, Physics & Chemistry", "MDCAT Conceptual Foundation", "Weekly Full-Book Test Series", "Board Paper Presentation Drills"],
      },
      {
        title: "FSc Pre-Engineering & ICS",
        fee: "Math & Computer Focus",
        list: ["Mathematics, Physics & Chemistry", "ICS Computer Science & Statistics", "ECAT / NET Entry Test Basics", "Daily Numerical & Lab Practice"],
      },
      {
        title: "I.Com & Intermediate Arts",
        fee: "Commerce & Humanities",
        list: ["Principles of Accounting & Economics", "Business Math & Commerce", "English & Urdu Board Prep", "Individual Doubt Clearing"],
      },
    ],
    matric: [
      {
        title: "Matric Science (9th & 10th)",
        fee: "Bio & Computer Groups",
        list: ["Physics, Chemistry & Biology / Comp", "Mathematics & English Grammar", "Chapter-Wise Grand Assessments", "Gujranwala Board Past Papers"],
      },
      {
        title: "Middle & Junior Wing (6th – 8th)",
        fee: "Strong Foundation",
        list: ["Daily School Homework Supervision", "Core Math & Science Concepts", "English Writing & Spoken Skills", "Monthly Parent-Teacher Review"],
      },
      {
        title: "Crash Revision & Test Session",
        fee: "Exam Booster Batch",
        list: ["Full Syllabus Quick Revision", "15+ Board Pattern Mock Papers", "Time Management Techniques", "Targeted Weak-Area Coaching"],
      },
    ],
  };

  return h(
    "main",
    { className: "min-h-screen" },

    // TOP ANNOUNCEMENT STRIP
    h(
      "div",
      { className: "top-bar" },
      "Admissions Open for Session 2026 • Matric, FSc, ICS & Entry Test Preparation in Kharian"
    ),

    // NAVBAR
    h(
      "header",
      { className: "sticky" },
      h(
        "div",
        null,
        h(
          "a",
          { href: "#" },
          h("span", null, h(ShieldCheck, { className: "w-6 h-6" })),
          h("span", null, h("strong", null, "AL-SYED ACADEMY"), h("small", null, "Science & Commerce • Kharian"))
        ),
        h(
          "nav",
          null,
          h("a", { href: "#programs" }, "Academic Programs"),
          h("a", { href: "#portal" }, "Result Portal"),
          h("a", { href: "#contact" }, "Contact Us")
        ),
        h("a", { href: "#admission" }, "Register Now")
      )
    ),
    // SPLIT HERO SECTION (Bilkul Naya Layout)
    h(
      "section",
      { className: "hero-split" },
      h(
        "div",
        { className: "hero-left" },
        h("p", { className: "badge" }, h(Star, { className: "w-3.5 h-3.5" }), h("span", null, "Trusted Academic Excellence in Kharian")),
        h("h1", null, "Shaping Future Doctors, Engineers & ", h("span", null, "Board Toppers")),
        h("p", { className: "hero-desc" }, "Disciplined coaching, experienced subject specialists, and a proven weekly test system for 9th, 10th, FSc, ICS, and Entry Test aspirants in Kharian."),
        h(
          "div",
          { className: "hero-btns" },
          h("a", { href: "#admission", className: "btn-primary" }, "Apply for Admission ", h(ArrowRight, { className: "w-4 h-4" })),
          h("a", { href: "#programs", className: "btn-secondary" }, "View Class Streams")
        )
      ),
      h(
        "div",
        { className: "hero-right" },
        h("h3", null, "Why Al-Syed Stands Apart"),
        [
          { label: "Classes Covered", val: "6th to FSc / ICS" },
          { label: "Testing System", val: "Weekly Grand Tests" },
          { label: "Faculty", val: "Subject Specialists" },
          { label: "Batch Discipline", val: "Separate Boys & Girls" },
        ].map((s, i) =>
          h(
            "article",
            { key: i, className: "stat-row" },
            h("span", null, s.label),
            h("strong", null, s.val)
          )
        )
      )
    ),

    // 4 PILLARS SECTION
    h(
      "section",
      { className: "pillars-sec" },
      h(
        "div",
        { className: "container" },
        h("h2", null, "Our Academic Pillars"),
        h(
          "div",
          { className: "pillars-grid" },
          [
            { icon: Users, title: "Experienced Faculty", desc: "Dedicated M.Phil & MSc teachers focused on deep conceptual clarity." },
            { icon: Target, title: "Board-Pattern Test Series", desc: "Regular chapter-wise and half-book tests checked with strict board rubrics." },
            { icon: BookOpen, title: "Comprehensive Notes", desc: "Updated, exam-oriented study notes and solved past papers for every subject." },
            { icon: Award, title: "Parent-Teacher Liaison", desc: "Direct SMS/WhatsApp attendance alerts and monthly performance reviews." },
          ].map((item, idx) =>
            h(
              "article",
              { key: idx, className: "pillar-card" },
              h(item.icon, { className: "w-7 h-7" }),
              h("h3", null, item.title),
              h("p", null, item.desc)
            )
          )
        )
      )
    ),
    // PROGRAMS SECTION
    h(
      "section",
      { id: "programs", className: "programs-sec" },
      h(
        "div",
        { className: "container" },
        h(
          "header",
          { className: "sec-head" },
          h("span", null, "Academic Streams"),
          h("h2", null, "Classes & Specialized Groups"),
          h(
            "nav",
            { className: "tab-bar" },
            h("button", { type: "button", onClick: () => setActiveTab("fsc"), className: activeTab === "fsc" ? "tab-active" : "" }, "Intermediate (FSc / ICS / I.Com)"),
            h("button", { type: "button", onClick: () => setActiveTab("matric"), className: activeTab === "matric" ? "tab-active" : "" }, "Matric & Junior Wing (6th–10th)")
          )
        ),
        h(
          "div",
          { className: "cards-grid" },
          courses[activeTab].map((course, idx) =>
            h(
              "article",
              { key: idx, className: "course-card" },
              h(
                "section",
                null,
                h("h3", null, course.title),
                h("p", { className: "course-tag" }, course.fee),
                h(
                  "ul",
                  null,
                  course.list.map((sub, i) =>
                    h("li", { key: i }, h(CheckCircle2, { className: "w-4 h-4 shrink-0" }), h("span", null, sub))
                  )
                )
              ),
              h("a", { href: "#admission", className: "card-btn" }, "Apply for This Group")
            )
          )
        )
      )
    ),

    // RESULT PORTAL SECTION
    h(
      "section",
      { id: "portal", className: "portal-sec" },
      h(
        "div",
        { className: "container" },
        h(
          "header",
          { className: "sec-head" },
          h("span", null, "Digital Performance Tracking"),
          h("h2", null, "Weekly Grand Test & Notes Portal"),
          h("p", null, "Transparent result tracking so parents stay updated on every weekly test.")
        ),
        h(
          "div",
          { className: "portal-grid" },
          h(
            "article",
            { className: "portal-box" },
            h("h3", null, h(TrendingUp, { className: "w-5 h-5" }), h("span", null, "Sample Grand Test Result Sheet")),
            h(
              "ul",
              null,
              [
                { sub: "Biology (FSc Part-II Grand Test)", marks: "81 / 85", grade: "95%" },
                { sub: "Physics (Numerical & Theory)", marks: "79 / 85", grade: "93%" },
                { sub: "Chemistry (Organic & Physical)", marks: "78 / 85", grade: "92%" },
              ].map((r, i) =>
                h("li", { key: i }, h("span", null, r.sub), h("strong", null, `${r.marks} (${r.grade})`))
              )
            )
          ),
          h(
            "article",
            { className: "portal-box" },
            h("h3", null, h(FileText, { className: "w-5 h-5" }), h("span", null, "Board Exam Prep Resources")),
            h(
              "ul",
              null,
              h("li", null, "FSc & Matric — Important Long Questions & Guess Papers"),
              h("li", null, "Physics & Math — Formula Booklets & Past Paper Keys"),
              h("li", null, "MDCAT / ECAT — Chapter-Wise MCQ Practice Banks")
            )
          )
        )
      )
    ),

    // ADMISSION & CONTACT SECTION
    h(
      "section",
      { id: "admission", className: "admission-sec" },
      h(
        "div",
        { className: "container admission-grid" },
        h(
          "article",
          { className: "form-card" },
          h("p", { className: "form-badge" }, h(Sparkles, { className: "w-4 h-4" }), " Session 2026 Registrations"),
          h("h2", null, "Online Admission Inquiry"),
          h("p", { className: "form-sub" }, "Submit your details to connect directly with Al-Syed Academy on WhatsApp."),
          h(
            "form",
            { onSubmit: handleWhatsApp },
            h("label", null, h("span", null, "Student Full Name *"), h("input", { type: "text", required: true, placeholder: "Enter full name", value: studentName, onChange: (e) => setStudentName(e.target.value) })),
            h(
              "label",
              null,
              h("span", null, "Select Class / Group"),
              h(
                "select",
                { value: program, onChange: (e) => setProgram(e.target.value) },
                h("option", { value: "Middle Wing (6th – 8th)" }, "Middle Wing (6th – 8th)"),
                h("option", { value: "Matric Science (9th & 10th)" }, "Matric Science (9th & 10th)"),
                h("option", { value: "FSc Pre-Medical / Pre-Engineering" }, "FSc Pre-Medical / Pre-Engineering"),
                h("option", { value: "ICS / I.Com Intermediate" }, "ICS / I.Com Intermediate"),
                h("option", { value: "MDCAT / ECAT Entry Test" }, "MDCAT / ECAT Entry Test")
              )
            ),
            h(
              "label",
              null,
              h("span", null, "Preferred Batch"),
              h(
                "select",
                { value: mode, onChange: (e) => setMode(e.target.value) },
                h("option", { value: "Evening Coaching Batch" }, "Evening Coaching Batch"),
                h("option", { value: "Sunday / Grand Test Session" }, "Sunday / Grand Test Session")
              )
            ),
            h("label", null, h("span", null, "Subjects / Previous School"), h("input", { type: "text", placeholder: "e.g. 2nd Year Pre-Medical", value: subjects, onChange: (e) => setSubjects(e.target.value) })),
            h("button", { type: "submit" }, "Send Inquiry on WhatsApp →")
          )
        ),
        h(
          "article",
          { id: "contact", className: "contact-card" },
          h("h3", null, "Campus Details & Timings"),
          h("p", null, h(MapPin, { className: "w-5 h-5 shrink-0" }), h("span", null, "Al-Syed Science Academy, Kharian, District Gujrat, Punjab")),
          h("p", null, h(Clock, { className: "w-5 h-5 shrink-0" }), h("span", null, "Monday – Saturday: 3:00 PM – 7:30 PM")),
          h("p", null, h(Phone, { className: "w-5 h-5 shrink-0" }), h("span", null, "+92 300 0000000 (Update Official Number)")),
          h("a", { href: "https://wa.me", target: "_blank", rel: "noreferrer" }, h(MessageCircle, { className: "w-4 h-4" }), " Chat on WhatsApp")
        )
      )
    ),

    // FOOTER
    h("footer", null, `© ${new Date().getFullYear()} Al-Syed Science Academy Kharian. All rights reserved.`)
  );
}
