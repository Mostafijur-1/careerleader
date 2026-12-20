"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import DashboardLayout from "../components/DashboardLayout"
import { useLanguage } from "../contexts/LanguageContext"
import { useUser } from "../contexts/UserContext"

type Question = {
  id: string
  text: string
  dimension: string
  sideA: string
  sideB: string
  interests?: string[]
  mission?: number
}

type Recommendation = {
  id: string
}

type ExperiencePreferences = {
  autoAdvance: boolean
  motion: boolean
  compact: boolean
  largeText: boolean
}

type Draft = {
  answers?: Record<string, number>
  currentQuestion?: number
  started?: boolean
  preferences?: Partial<ExperiencePreferences>
}

const DRAFT_KEY = "careerleader_assessment_game_draft_v1"

const DEFAULT_PREFERENCES: ExperiencePreferences = {
  autoAdvance: true,
  motion: true,
  compact: false,
  largeText: false,
}

const MISSIONS = [
  {
    icon: "⛺",
    en: { name: "Basecamp", hint: "Assemble the crew and decide how the adventure begins." },
    bn: { name: "শুরুর প্রস্তুতি", hint: "টিম গুছিয়ে নিয়ে কীভাবে কাজ শুরু করবেন তা ঠিক করুন।" },
  },
  {
    icon: "💡",
    en: { name: "Idea Lab", hint: "Turn a rough concept into an experience people will remember." },
    bn: { name: "আইডিয়া ও পরিকল্পনা", hint: "সাধারণ একটা ভাবনাকে সবার মনে রাখার মতো আয়োজনে রূপ দিন।" },
  },
  {
    icon: "🗺️",
    en: { name: "Decision Deck", hint: "Navigate trade-offs when the plan meets the real world." },
    bn: { name: "বাস্তব সিদ্ধান্ত", hint: "কাজের সময় আসল সমস্যা সামনে এলে সঠিক পথ বেছে নিন।" },
  },
  {
    icon: "🚀",
    en: { name: "Launch Zone", hint: "Bring the festival to life when the pressure is on." },
    bn: { name: "মূল আয়োজন", hint: "চাপের মধ্যেও পুরো অনুষ্ঠানটি সুন্দরভাবে সফল করুন।" },
  },
] as const

type GameScene = {
  prompt: string
  optionA: string
  optionB: string
  feedbackA: string
  feedbackB: string
}

const GAME_SCENES: Record<string, { en: GameScene; bn: GameScene }> = {
  q1: {
    en: {
      prompt: "It's your first day on a new project team, and everyone is sitting around the table looking a bit shy—nobody has broken the ice yet. What feels most natural to you?",
      optionA: "Smile, ask a casual question, and get everyone chatting so the room loosens up.",
      optionB: "Stay quiet for a bit, listen to how the room feels, and share my thoughts once they're clear.",
      feedbackA: "People relax quickly and the room starts buzzing with ideas.",
      feedbackB: "Your thoughtful point gives everyone a clear place to start.",
    },
    bn: {
      prompt: "নতুন একটা প্রজেক্ট বা টিমে প্রথম দিন—সবাই মিলে বসেছেন, কিন্তু এখনো তেমন পরিচয় না হওয়ায় কেউ কথা বলছেন না, পরিবেশটা বেশ চুপচাপ। এমন অবস্থায় আপনি সাধারণত কী করেন?",
      optionA: "নিজে থেকেই হাসিমুখে হালকা কোনো কথা বা প্রশ্ন করে সবার জড়তা ভাঙার চেষ্টা করি।",
      optionB: "আগে চুপচাপ একটু সময় নিয়ে সবার ভাবগতিক বুঝি, তারপর নিজের কথাটা গুছিয়ে বলি।",
      feedbackA: "সবাই জড়তা কাটিয়ে কথা বলা শুরু করে, পরিবেশটা জমে ওঠে।",
      feedbackB: "আপনার গুছানো কথা শুনে টিম একটা পরিষ্কার দিক পায়।",
    },
  },
  q2: {
    en: {
      prompt: "You receive a new piece of equipment or a display kit that comes in separate parts, and you need it ready in an hour. How do you usually start?",
      optionA: "Check the instructions carefully and fit each piece together step by step, testing as I go.",
      optionB: "Look at the big picture first, imagine how it should look, and try a creative way to assemble it.",
      feedbackA: "Everything fits together cleanly without any missed steps.",
      feedbackB: "You come up with a creative setup that stands out right away.",
    },
    bn: {
      prompt: "ধরুন নতুন কোনো যন্ত্র বা স্টল সাজানোর জিনিসপত্র আলাদা আলাদা পার্টে এসেছে, আর এক ঘণ্টার মধ্যে সেটা সেট করতে হবে। আপনি সাধারণত কীভাবে শুরু করেন?",
      optionA: "আগে গাইড বা নিয়মটা ভালোভাবে দেখে একটার পর একটা অংশ পরীক্ষা করে ঠিকঠাক জোড়া দিই।",
      optionB: "সব অংশ একসাথে দেখে পুরো জিনিসটা কেমন লাগবে তা ভাবি, তারপর নিজের মতো নতুনভাবে সাজাই।",
      feedbackA: "একটুও ভুল না করে সুন্দরভাবে স্টলটা তৈরি হয়ে যায়।",
      feedbackB: "একদম নতুন ও ব্যতিক্রমী একটা স্টল তৈরি হয়।",
    },
  },
  q3: {
    en: {
      prompt: "A teammate missed an important deadline and is clearly stressed—he looks like he's about to give up. Before anything else, what do you focus on first?",
      optionA: "Pull up a chair, hear him out, and reassure him so he doesn't feel alone in this.",
      optionB: "Sort out what's left on the task list right away so the team's progress doesn't stall.",
      feedbackA: "He feels heard and regains the confidence to get back on track.",
      feedbackB: "The bottleneck clears quickly and the team stays on schedule.",
    },
    bn: {
      prompt: "টিমের একজন তার জরুরি কাজটা সময়মতো শেষ করতে পারেনি, আর তা নিয়ে খুব চাপ ও হতাশায় আছে। এমন সময় আপনার মাথায় সবার আগে কী আসে?",
      optionA: "আগে ওর পাশে বসে মন দিয়ে কথা শুনি, ভরসা দিই যাতে ও একা বোধ না করে আর সাহস ফিরে পায়।",
      optionB: "কাজ যেন আটকে না থাকে, সেজন্য বাকি কাজগুলো কীভাবে দ্রুত ভাগ করে শেষ করা যায় তা ঠিক করি।",
      feedbackA: "পাশে কাউকে পেয়ে ও স্বস্তি পায় এবং আবার কাজে মন দেয়।",
      feedbackB: "জট খুলে যায় এবং টিমের কাজ ঠিকমতো চলতে থাকে।",
    },
  },
  q4: {
    en: {
      prompt: "A big event or group deadline is just two days away, and there are still plenty of loose ends to tie up. How do you prefer to organize the remaining work?",
      optionA: "Lay out a clear checklist with who is doing what and by what exact time.",
      optionB: "Agree on the main priorities and stay flexible so we can adjust as things unfold.",
      feedbackA: "Everyone knows exactly what they owe and when it's due.",
      feedbackB: "The team handles last-minute surprises without feeling boxed in.",
    },
    bn: {
      prompt: "বড় কোনো পরীক্ষা, প্রজেক্ট বা অনুষ্ঠানের আর মাত্র দুই দিন বাকি, এখনো অনেক কাজ এলোমেলো হয়ে আছে। বাকি কাজগুলো কীভাবে সামলানো আপনার কাছে বেশি স্বস্তির?",
      optionA: "কে কোন কাজটা কখন শেষ করবে, তার একটা স্পষ্ট লিস্ট আর সময় বেঁধে দিয়ে এগোতে চাই।",
      optionB: "মূল কাজগুলো মাথায় রেখে পরিস্থিতি বুঝে যখন যেটা জরুরি মনে হয়, সেভাবেই সামলে নিই।",
      feedbackA: "কোন কাজের পর কোন কাজ—সবাই তা আগে থেকেই পরিষ্কার জানে।",
      feedbackB: "হঠাৎ কিছু বদলালেও টিম সহজেই মানিয়ে নিতে পারে।",
    },
  },
  q5: {
    en: {
      prompt: "You need to come up with a solid plan or fresh concept within an hour. What kind of environment helps you think your best?",
      optionA: "A quiet corner on my own where I can think deeply without interruptions before sharing.",
      optionB: "Sitting with a few people, talking things out loud, and building on each other's sparks.",
      feedbackA: "Uninterrupted focus lets you shape a clear, well-thought-out plan.",
      feedbackB: "Talking things through sparks new angles you wouldn't have hit alone.",
    },
    bn: {
      prompt: "এক ঘণ্টার মধ্যে একটা ভালো পরিকল্পনা বা নতুন কোনো আইডিয়া বের করতে হবে। কেমন পরিবেশে আপনার মাথা সবচেয়ে ভালো কাজ করে?",
      optionA: "নিরিবিলি জায়গায় একা বসে ঠান্ডা মাথায় ভেবে নিই, তারপর গুছিয়ে সবার সামনে বলি।",
      optionB: "টিমের কয়েকজনের সাথে বসে খোলামেলা কথা বলতে বলতেই একের পর এক আইডিয়া বের করি।",
      feedbackA: "কারো বিরক্তি ছাড়াই দারুণ একটা পরিষ্কার আইডিয়া বের হয়।",
      feedbackB: "সবার কথার মাঝে একের পর এক নতুন আইডিয়া চলে আসে।",
    },
  },
  q6: {
    en: {
      prompt: "Someone in charge asks you to pitch an idea for a big project—you can either try something completely original that hasn't been tested, or refine a reliable approach that's worked before. Which pulls you in more?",
      optionA: "Pitch the bold, original idea—even with the risk, exploring something new excites me.",
      optionB: "Go with the proven method and polish every detail so we know it'll deliver.",
      feedbackA: "The fresh possibility energizes everyone in the room.",
      feedbackB: "You deliver something dependable that people can count on.",
    },
    bn: {
      prompt: "বড় কোনো কাজের দায়িত্ব পেয়েছেন—এখানে দুটো পথ আছে: একদম নতুন ও ব্যতিক্রমী কিছু পরীক্ষা করা (যেখানে কিছুটা ঝুঁকি আছে), নাকি আগে সফল হয়েছে এমন কোনো পদ্ধতিকে আরও নিখুঁতভাবে করা। কোনটা আপনাকে বেশি টানে?",
      optionA: "কিছুটা রিস্ক থাকলেও একদম নতুন ও আলাদা কিছু করে দেখার রোমাঞ্চটাই আমাকে বেশি টানে।",
      optionB: "আগে যেটা সফল হয়েছে সেটাকেই আরও সুন্দর ও নিখুঁতভাবে করার দিকেই আমার ভরসা বেশি।",
      feedbackA: "নতুন কিছু করার রোমাঞ্চে পুরো টিম দারুণ উৎসাহ পায়।",
      feedbackB: "নিশ্চিত ও নিরাপদ একটা আয়োজন তৈরি হয়।",
    },
  },
  q7: {
    en: {
      prompt: "You're helping pick between two vendors who are nearly equal. One has slightly better numbers and past results, while the team feels much more comfortable working with the other. How do you make the call?",
      optionA: "Pick the one with stronger track record and numbers—facts give us the safest footing.",
      optionB: "Pick the one the team genuinely trusts—good chemistry makes the whole work smoother.",
      feedbackA: "Your choice is easy to justify with clear evidence.",
      feedbackB: "Everyone feels invested in the decision and works happily.",
    },
    bn: {
      prompt: "দুটো অপশন বা ভেন্ডরের মধ্যে একটা বেছে নিতে হবে। একজনের আগের কাজের রেকর্ড ও হিসাব-নিকাশ একটু ভালো, কিন্তু টিমের সবাই অন্যজনের সাথে কাজ করে বেশি স্বস্তি পায়। আপনি কোন দিকে ঝুঁকবেন?",
      optionA: "যার আগের রেকর্ড আর কাজের প্রমাণ বেশি শক্ত, তাকেই নিই—কারণ হিসাব আর তথ্যই আসল।",
      optionB: "টিমের সবাই যার ওপর ভরসা পায় তাকেই নিই—মানুষের সাথে বোঝাপড়া ভালো থাকলে কাজও ভালো হয়।",
      feedbackA: "সিদ্ধান্তের পেছনে শক্ত যুক্তি থাকায় সবাইকে বোঝানো সহজ হয়।",
      feedbackB: "টিমের সবাই মন থেকে সিদ্ধান্তটা মেনে নিয়ে কাজ করে।",
    },
  },
  q8: {
    en: {
      prompt: "You're organizing an outdoor gathering, and the weather forecast keeps flipping between sun and rain every few hours. How do you handle the uncertainty?",
      optionA: "Keep two or three options open and wait until closer to the time before locking one in.",
      optionB: "Pick one clear backup plan right now and get everything ready so we aren't scrambling later.",
      feedbackA: "You stay nimble and can pivot smoothly with the latest update.",
      feedbackB: "No one is left guessing—the backup setup is ready to go.",
    },
    bn: {
      prompt: "বাইরে কোনো অনুষ্ঠানের আয়োজন করছেন, কিন্তু আবহাওয়ার কোনো ঠিক নেই—কখনো রোদ, কখনো মেঘ করছে। এই অনিশ্চিত অবস্থায় আপনি কীভাবে প্ল্যান করেন?",
      optionA: "আবহাওয়া পুরোপুরি বোঝা না যাওয়া পর্যন্ত কয়েকটা অপশন হাতে রাখি, অবস্থা বুঝে সিদ্ধান্ত নেব।",
      optionB: "অনিশ্চয়তা না রেখে এখনই একটা বিকল্প জায়গা চূড়ান্ত করে সেটার পুরো প্রস্তুতি নিয়ে রাখি।",
      feedbackA: "শেষ মুহূর্তে আবহাওয়া বদলালেও সহজেই অন্য প্ল্যানে যাওয়া যায়।",
      feedbackB: "সবাই নিশ্চিত থাকে এবং বিকল্প প্রস্তুতিটা ঠিকঠাক হয়ে যায়।",
    },
  },
  q9: {
    en: {
      prompt: "Your group has been staring at a problem for twenty minutes and nobody has a good answer yet—the energy in the room is flat. How do you help get things moving again?",
      optionA: "Open the floor and encourage everyone to toss out quick ideas without overthinking.",
      optionB: "Ask everyone to take five quiet minutes to jot down their own thoughts first, then share.",
      feedbackA: "The back-and-forth chatter quickly sparks new possibilities.",
      feedbackB: "A few minutes of quiet focus brings out thoughtful, solid ideas.",
    },
    bn: {
      prompt: "দলের সবাই মিলে অনেকক্ষণ ধরে একটা সমস্যা নিয়ে ভাবছেন, কিন্তু কোনো সমাধান আসছে না—সবাই কেমন ঝিমিয়ে পড়েছে। এই জট খুলতে আপনি কী করবেন?",
      optionA: "সবাইকে খোলামেলা কথা বলতে বলি—যার মাথায় যা আসছে, ভুল-শুদ্ধ না ভেবেই বলতে দিই।",
      optionB: "সবাইকে ৫ মিনিট চুপচাপ নিজের মতো ভেবে খাতায় লিখে নিতে বলি, তারপর সবারটা শুনি।",
      feedbackA: "কথাবার্তার মধ্যেই একসাথে অনেকগুলো নতুন আইডিয়া বের হয়ে আসে।",
      feedbackB: "শান্তভাবে ভাবার কারণে বেশ কিছু গোছানো ও ভালো আইডিয়া আসে।",
    },
  },
  q10: {
    en: {
      prompt: "You're handed a task where the instructions are vague and the person who assigned it isn't available to clarify. Where do you look first to figure out your next step?",
      optionA: "Look closely at the concrete facts, past examples, and details I already have.",
      optionB: "Step back, connect the dots, and imagine the bigger outcome they're aiming for.",
      feedbackA: "You build steady momentum from what's already clear and real.",
      feedbackB: "You spot a fresh direction that connects the dots.",
    },
    bn: {
      prompt: "আপনাকে এমন একটা কাজ দেওয়া হলো যার নির্দেশনা পুরোপুরি পরিষ্কার নয়, আর যিনি কাজ দিয়েছেন তাকেও এখন পাওয়া যাচ্ছে না। এমন অবস্থায় আপনি কীভাবে এগোবেন?",
      optionA: "হাতে থাকা বাস্তব তথ্য, আগের উদাহরণ আর স্পষ্ট পয়েন্টগুলো ধরেই শুরু করি।",
      optionB: "পুরো বিষয়টা বড় পরিসরে ভাবি—যিনি কাজ দিয়েছেন তিনি আসলে কী চান তা অনুমান করে এগোই।",
      feedbackA: "কাজ শুরু করার মতো একটা বাস্তব ও পরিষ্কার জায়গা পাওয়া যায়।",
      feedbackB: "প্রজেক্টের জন্য একদম নতুন ও সম্ভাবনাময় একটা পথ বের হয়।",
    },
  },
  q11: {
    en: {
      prompt: "A project's budget just got cut, and the simplest way to save money is to drop a small segment that a hardworking group spent weeks preparing. How do you handle a tough trade-off like this?",
      optionA: "Trim small amounts from other areas so that hardworking group's effort stays intact.",
      optionB: "Make the tough cut right there so the overall project stays financially safe.",
      feedbackA: "The group feels valued and trust across the team grows stronger.",
      feedbackB: "The budget holds together and the main plan stays on track.",
    },
    bn: {
      prompt: "হঠাৎ বাজেট কমে যাওয়ায় একটা অংশ বাদ দিতে হচ্ছে। সবচেয়ে সহজ উপায় হলো এমন একটা সেগমেন্ট বাদ দেওয়া, যেটা নিয়ে একটা পরিশ্রমী দল অনেক দিন ধরে কষ্ট করেছে। এমন কঠিন পরিস্থিতিতে আপনি কী করবেন?",
      optionA: "অন্যান্য খাত থেকে অল্প অল্প খরচ বাঁচিয়ে ওদের কষ্টের অংশটা রাখার সর্বোচ্চ চেষ্টা করি।",
      optionB: "কষ্ট হলেও বাস্তবতা মেনে ওই সেগমেন্টটা বাদ দিই, যাতে পুরো বাজেট নিরাপদ থাকে।",
      feedbackA: "টিমটা থেকে যায় এবং সবার মধ্যে পারস্পরিক বিশ্বাস আরও বাড়ে।",
      feedbackB: "বাজেট সামলে নেওয়া যায় এবং মূল অনুষ্ঠানটা ঠিকমতো চলে।",
    },
  },
  q12: {
    en: {
      prompt: "It's a busy week with a dozen moving parts—errands, calls, and deadlines all landing at once. What's your natural way of keeping up with everything?",
      optionA: "Break the week into daily checkpoints and check in at the same time each day.",
      optionB: "Stay agile and keep shifting my focus to whatever feels most urgent in the moment.",
      feedbackA: "Steady check-ins keep every piece visible and under control.",
      feedbackB: "You stay responsive to whatever needs attention right now.",
    },
    bn: {
      prompt: "সপ্তাহজুড়ে অনেকগুলো কাজ একসাথে জমে গেছে—ফোন কল, দৌড়ঝাঁপ আর ডেডলাইন সব একসাথে। এত চাপের মধ্যে আপনি সাধারণত কীভাবে সব সামলান?",
      optionA: "প্রতিদিনের কাজ ভাগ করে ডেডলাইন ঠিক করি আর নিয়ম করে প্রতিদিন একই সময়ে আপডেট নিই।",
      optionB: "বাঁধাধরা নিয়মে না থেকে যখন যে কাজটা সবচেয়ে জরুরি মনে হয়, সেটা আগে সেরে ফেলি।",
      feedbackA: "কতটুকু কাজ হলো তা সবাই প্রতিদিন পরিষ্কার বুঝতে পারে।",
      feedbackB: "সময়ের সবচেয়ে জরুরি কাজগুলোতে পুরো মনোযোগ দেওয়া যায়।",
    },
  },
  q13: {
    en: {
      prompt: "You walk into a workshop or social gathering where you barely know anyone, and small groups are already chatting around the room. What do you usually do in the first few minutes?",
      optionA: "Take a quiet moment to observe the room and ease into a conversation that feels right.",
      optionB: "Walk up to the nearest group, introduce myself, and start chatting right away.",
      feedbackA: "You get a feel for the vibe and find a conversation that clicks.",
      feedbackB: "You break the ice quickly and make new connections.",
    },
    bn: {
      prompt: "এমন একটা অনুষ্ঠান বা কর্মশালায় গেলেন যেখানে প্রায় কাউকেই চেনেন না—চারপাশে ছোট ছোট দলে সবাই গল্প করছে। ঢোকার পর প্রথম কয়েক মিনিট আপনি সাধারণত কী করেন?",
      optionA: "আগে কিছুক্ষণ চুপচাপ পরিবেশটা দেখি, তারপর সুবিধামতো কারো সাথে গিয়ে কথা শুরু করি।",
      optionB: "সংকোচ না করে পাশের কোনো দলের কাছে গিয়ে নিজে থেকেই পরিচিত হয়ে আড্ডায় যোগ দিই।",
      feedbackA: "কথা বলার আগেই পরিবেশটা কেমন তা সহজেই বুঝে নেন।",
      feedbackB: "খুব দ্রুত নতুন মানুষদের সাথে পরিচিত হয়ে আড্ডায় মিশে যান।",
    },
  },
  q14: {
    en: {
      prompt: "After an event or project, you have a stack of mixed feedback from people and only ten minutes to decide what to improve. What catches your eye first?",
      optionA: "Look for the deeper pattern behind the comments and what people might want next time.",
      optionB: "Find the most repeated, concrete problem people ran into and fix that first.",
      feedbackA: "You uncover a bigger insight that shapes future plans.",
      feedbackB: "You solve the most obvious issue people ran into right away.",
    },
    bn: {
      prompt: "কোনো কাজ শেষে মানুষের কাছ থেকে অনেক ধরনের মতামত এসেছে, আর আপনার হাতে ১০ মিনিট সময় আছে পরের ধাপ ঠিক করার। আপনি প্রথমে কীসের দিকে নজর দেবেন?",
      optionA: "মন্তব্যগুলোর ভেতরের মিল খুঁজে বের করি—মানুষ আসলে সামনে কী চাইতে পারে তা ভাবি।",
      optionB: "সবচেয়ে বেশি মানুষ যে স্পষ্ট সমস্যাটার কথা বলেছে, সেটা ধরে আগে সমাধান করি।",
      feedbackA: "ভবিষ্যতের জন্য দারুণ কাজের একটা আইডিয়া পেয়ে যান।",
      feedbackB: "অতিথিদের সবচেয়ে বড় অভিযোগটা দ্রুত দূর হয়।",
    },
  },
  q15: {
    en: {
      prompt: "A friend or teammate asks you to review their practice run before the real thing, and you spot several clear mistakes that need fixing. How do you bring them up?",
      optionA: "Be straightforward—point out each mistake clearly so we can fix them fast.",
      optionB: "Start with what they did well so they stay encouraged, then gently work through the fixes.",
      feedbackA: "The issues are crystal clear and get fixed right away.",
      feedbackB: "Your teammate stays encouraged while making the work better.",
    },
    bn: {
      prompt: "একজন বন্ধু বা টিমমেট তার প্রেজেন্টেশন বা কাজের রিহার্সেল দেখিয়ে আপনার মতামত চাইল, আর আপনি সেখানে বেশ কিছু স্পষ্ট ভুল দেখতে পেলেন। আপনি কথাগুলো কীভাবে বলবেন?",
      optionA: "ভণিতা না করে সরাসরি কোথায় কী ভুল হয়েছে তা বলে দিই, যেন দ্রুত ঠিক করা যায়।",
      optionB: "আগে তার ভালো দিকগুলোর প্রশংসা করে মন ভালো রাখি, তারপর একসাথে ভুলগুলো ঠিক করি।",
      feedbackA: "ভুলগুলো পরিষ্কার হয়ে যায় এবং দ্রুত ঠিক করা সম্ভব হয়।",
      feedbackB: "টিমের বন্ধু মন খারাপ না করে উৎসাহ নিয়ে কাজটা আরও ভালো করে।",
    },
  },
  q16: {
    en: {
      prompt: "Right before an event is about to start, you find out the main room or stage is unavailable due to a technical issue. What is your gut reaction?",
      optionA: "Feel a spark of energy from the surprise and quickly improvise a fresh setup elsewhere.",
      optionB: "Stay calm and switch straight to the backup plan we already prepared for this.",
      feedbackA: "Your quick improvisation turns a setback into a highlight.",
      feedbackB: "Careful prep keeps everything calm and right on time.",
    },
    bn: {
      prompt: "অনুষ্ঠান বা প্রেজেন্টেশন শুরুর ঠিক এক ঘণ্টা আগে হঠাৎ জানা গেল মূল জায়গাটা যান্ত্রিক সমস্যার কারণে ব্যবহার করা যাবে না। এমন মুহূর্তে আপনার প্রথম প্রতিক্রিয়া কী হয়?",
      optionA: "ঘাবড়ে না গিয়ে উল্টো উত্তেজনা লাগে—তখনই অন্য জায়গায় নতুনভাবে কিছু সাজিয়ে ফেলি।",
      optionB: "ঝুঁকি না নিয়ে আগে থেকে ঠিক করে রাখা বিকল্প প্ল্যান অনুযায়ী শান্তভাবে কাজ শুরু করি।",
      feedbackA: "হঠাৎ এই পরিবর্তনটাই অনুষ্ঠানের সবচেয়ে মজার অংশ হয়ে যায়।",
      feedbackB: "আগের প্রস্তুতি থাকায় কোনো ঝামেলা ছাড়াই ঠিক সময়ে অনুষ্ঠান শুরু হয়।",
    },
  },
  q17: {
    en: {
      prompt: "You arrive a bit early at a campus or community event where guests are already trickling in at the door, and you also have a few things to set up at your table. What feels most natural?",
      optionA: "Leave the table for a minute, walk up with a warm smile, and welcome the new faces.",
      optionB: "Give a polite nod from where I am and finish setting up my own table cleanly first.",
      feedbackA: "People feel comfortable right away and the room warms up.",
      feedbackB: "Your setup is finished smoothly without any distraction.",
    },
    bn: {
      prompt: "কোনো অনুষ্ঠানে একটু আগেই পৌঁছে গেছেন—দরজায় নতুন অতিথিরা আসা শুরু করেছে, আবার নিজের টেবিলের কাজও কিছুটা বাকি। এমন সময় আপনার কাছে কোনটা বেশি স্বাভাবিক লাগে?",
      optionA: "কাজ একটু রেখে হাসিমুখে এগিয়ে যাই, নতুন আসা মানুষগুলোর সাথে পরিচিত হয়ে কথা বলি।",
      optionB: "নিজের জায়গা থেকেই ভদ্রভাবে সালাম দিই, তারপর আগে টেবিলের কাজটা মন দিয়ে গুছিয়ে নিই।",
      feedbackA: "অতিথিরা সহজেই মিশে যায় আর পরিবেশটা জমে ওঠে।",
      feedbackB: "কোনো ঝামেলা ছাড়াই আপনার কাজ সময়মতো শেষ হয়।",
    },
  },
  q18: {
    en: {
      prompt: "You're put in charge of setting up a welcome desk or booth from scratch. You have a tried-and-tested layout from last year, plus an idea for a totally new design. Which do you trust more?",
      optionA: "Go with last year's proven layout—we already know how well it works in practice.",
      optionB: "Experiment with the fresh layout—trying something original might turn out even better.",
      feedbackA: "Everything goes up reliably with zero surprises.",
      feedbackB: "Your bold layout catches everyone's eye right away.",
    },
    bn: {
      prompt: "একটা ওয়েলকাম ডেস্ক বা বুথ সাজানোর দায়িত্ব পেলেন। হাতে আগের বছরের পরীক্ষিত একটা ডিজাইন আছে, আবার একদম নতুন একটা ডিজাইনের আইডিয়াও মাথায় ঘুরছে। কোনটার ওপর বেশি ভরসা করবেন?",
      optionA: "আগের বার যেভাবে ভালো ফল মিলেছে, সেই পরীক্ষিত ডিজাইন ধরেই সাজাই—এটাই নিরাপদ।",
      optionB: "নতুন আইডিয়াটা ট্রাই করে দেখি—আগে না করা নতুন স্টাইলটা হয়তো আরও ভালো লাগবে।",
      feedbackA: "কোনো ঝুঁকি ছাড়াই বুথটা সুন্দর ও মজবুতভাবে তৈরি হয়।",
      feedbackB: "নতুন ধরনের সাজসজ্জা সবার নজর কাড়ে।",
    },
  },
  q19: {
    en: {
      prompt: "Two friends on your team are arguing over the color theme for a project—both are getting frustrated and taking it personally. When you step in, what matters most to you?",
      optionA: "Hear both of them out and calm the tension so nobody walks away feeling hurt.",
      optionB: "Compare both options against the project's theme and pick what objectively looks best.",
      feedbackA: "The tension melts away and both friends get back to working together.",
      feedbackB: "A clear, fair choice settles the debate and moves things forward.",
    },
    bn: {
      prompt: "কাজের ডিজাইন বা রঙ নিয়ে দলের দুজন বন্ধু তর্কে জড়িয়ে পড়েছে, দুজনেরই মন খারাপ হওয়ার অবস্থা। আপনি মাঝখানে এলে আপনার কাছে কোনটা বেশি জরুরি মনে হয়?",
      optionA: "দুজনের কথাই মন দিয়ে শুনে মাঝামাঝি একটা সমাধান করি, যাতে কারো মনে কষ্ট না থাকে।",
      optionB: "কার মন খারাপ হবে তা না ভেবে প্রজেক্টের থিমের সাথে যেটা সবচেয়ে ভালো মানায় সেটাই নিই।",
      feedbackA: "মনোমালিন্য কমে যায় এবং দুজনেই আবার খুশি মনে একসাথে কাজ শুরু করে।",
      feedbackB: "দ্রুত সঠিক সিদ্ধান্ত হয় এবং কাজটা দারুণ দেখায়।",
    },
  },
  q20: {
    en: {
      prompt: "Everyone is taking a tea break, and your friends are calling you over to relax—but you still have three small items left on your to-do list. What do you usually do?",
      optionA: "Knock out those last three items first so I can truly relax without them hanging over me.",
      optionB: "Grab tea with everyone now and come back refreshed to wrap up the small tasks later.",
      feedbackA: "With everything crossed off, your break feels truly relaxing.",
      feedbackB: "A quick breather recharges you to knock out the rest easily.",
    },
    bn: {
      prompt: "কাজের মাঝে চা-নাস্তার বিরতি হয়েছে, বন্ধুরা সবাই ডাকছে—কিন্তু আপনার লিস্টের ছোট দু-তিনটা কাজ এখনো বাকি। এমন সময় আপনি সাধারণত কী করেন?",
      optionA: "মাথায় কাজ ঝুলিয়ে না রেখে আগে বাকি কাজগুলো শেষ করি, তারপর নিশ্চিন্তে আড্ডা দিই।",
      optionB: "এখন সবার সাথে চা খেয়ে একটু ফ্রেশ হয়ে নিই, পরে ফিরে বাকি ছোট কাজগুলো সেরে ফেলব।",
      feedbackA: "সব কাজ শেষ হওয়ায় বিরতিটা অনেক স্বস্তির হয়।",
      feedbackB: "একটু বিশ্রাম নিয়ে আসায় বাকি কাজগুলো সহজেই শেষ হয়ে যায়।",
    },
  },
  q21: {
    en: {
      prompt: "You've been in a loud, packed room for hours—meeting people, answering questions, and talking nonstop. When you finally get 15 minutes free, what sounds best?",
      optionA: "Step out to a quiet balcony or bench alone with a cup of tea to recharge my battery.",
      optionB: "Stay right in the crowd and keep chatting—lively company actually keeps me going.",
      feedbackA: "A few quiet minutes by yourself bring your energy right back.",
      feedbackB: "Being around people keeps your momentum going strong.",
    },
    bn: {
      prompt: "টানা কয়েক ঘণ্টা অনেক মানুষের ভিড়ে কথাবার্তা আর হইচইয়ের মধ্যে ছিলেন। হঠাৎ ১৫ মিনিট ফাঁকা সময় পেলেন—এই সময়টা কীভাবে কাটাতে আপনার সবচেয়ে ভালো লাগে?",
      optionA: "ভিড় থেকে সরে নিরিবিলি বারান্দা বা বেঞ্চে একা বসে চা খাই আর নিজেকে একটু শান্ত করি।",
      optionB: "মানুষের মাঝেই থাকি, আরও কিছুক্ষণ গল্প-আড্ডা দিলে বরং আমার ক্লান্তি কেটে যায়।",
      feedbackA: "কিছুক্ষণ একা থাকায় পরের কাজের জন্য নতুন শক্তি ফিরে পান।",
      feedbackB: "সবার সাথে থাকার কারণে আপনার উৎসাহ একটুও কমে না।",
    },
  },
  q22: {
    en: {
      prompt: "You're asked to design an engaging activity or demo for visitors at an exhibition. Which kind of idea gets you more excited to build?",
      optionA: "An imaginative, big-picture concept that sparks curiosity and makes people think differently.",
      optionB: "A concrete, hands-on activity that visitors can pick up and enjoy right on the spot.",
      feedbackA: "People walk away talking about your original vision.",
      feedbackB: "Visitors get hooked right away because it's fun and easy to try.",
    },
    bn: {
      prompt: "একটা প্রদর্শনী বা মেলায় অতিথিদের জন্য নতুন কিছু তৈরি করার দায়িত্ব পেলেন। কোন ধরনের কাজ আপনাকে বেশি টানে?",
      optionA: "ভবিষ্যতের কথা ভেবে একদম নতুন ও ব্যতিক্রমী কোনো ধারণা, যা দেখে মানুষ নতুনভাবে ভাববে।",
      optionB: "সহজ, বাস্তব ও হাতেকলমে করার মতো এমন কিছু, যাতে সবাই সাথে সাথেই অংশ নিয়ে মজা পায়।",
      feedbackA: "আপনার নতুন ভাবনা নিয়ে মানুষ অনেক দিন কথা বলবে।",
      feedbackB: "প্রথম থেকেই সবাই খুব আনন্দের সাথে অংশ নেয়।",
    },
  },
  q23: {
    en: {
      prompt: "Your team came up with a favorite idea that everyone is excited about, but when you check the numbers, it's clearly over budget. How do you make the final call?",
      optionA: "Be honest about the math—if the cost doesn't make sense, drop it to protect the budget.",
      optionB: "Keep the team's passion in mind and look for a gentle way to scale it down rather than kill it.",
      feedbackA: "The budget stays solid and the whole project stays safe.",
      feedbackB: "Morale stays high and the team finds a creative way to adapt.",
    },
    bn: {
      prompt: "টিমের সবার খুব পছন্দের একটা আইডিয়া ঠিক হয়েছে, সবাই খুব উৎসাহী—কিন্তু হিসাব করে দেখলেন বাজেটে কুলাচ্ছে না। তখন আপনি কীভাবে সিদ্ধান্ত নেবেন?",
      optionA: "হিসাব-নিকাশই আসল—খরচে না কুলালে আবেগ সরিয়ে রেখে আইডিয়াটা বাদ দিই।",
      optionB: "সবার মন ভেঙে না দিয়ে একটু কাটছাঁট করে কীভাবে আইডিয়াটা রাখা যায়, সেই পথ খুঁজি।",
      feedbackA: "বাজেট ঠিক থাকে এবং পুরো প্রজেক্টের হিসাব সুরক্ষিত থাকে।",
      feedbackB: "টিম উৎসাহ হারায় না আর সবাই মিলে সুন্দর একটা মাঝামাঝি পথ বের করে।",
    },
  },
  q24: {
    en: {
      prompt: "Imagine you have a completely free afternoon with no urgent deadlines—just a few personal errands and hobbies waiting. How do you usually spend a day like that?",
      optionA: "Keep the schedule wide open and just follow whatever mood or interest hits me.",
      optionB: "Sketch out a simple plan with rough time blocks so the day feels neat and productive.",
      feedbackA: "An unplanned afternoon leads to a refreshing, spontaneous day.",
      feedbackB: "Everything gets done on time and you still have room to unwind.",
    },
    bn: {
      prompt: "ধরুন পুরো একটা বিকেল একদম ফাঁকা—কোনো জরুরি ডেডলাইন নেই, শুধু নিজের কিছু ছোট কাজ আর শখের ব্যাপার আছে। এমন একটা দিন আপনি কীভাবে কাটান?",
      optionA: "কোনো বাঁধাধরা রুটিন না রেখে নিজের মর্জিমতো ছেড়ে দিই—তখন যেটা ভালো লাগে সেটাই করি।",
      optionB: "মোটামুটি একটা সময় ভাগ করে নিই, যাতে জরুরি কাজগুলো শেষ হয়ে বিকেলটা গুছানো থাকে।",
      feedbackA: "খোলামেলা সময় কাটাতে গিয়ে দিনটা বেশ আনন্দের হয়।",
      feedbackB: "পরিকল্পনা অনুযায়ী কাজগুলো সুন্দরভাবে শেষ হয়ে যায়।",
    },
  },
  q25: {
    en: {
      prompt: "You have an important presentation or report to finish. You can either sit at a busy shared table where teammates are chatting, or take a quiet desk in the corner. Where do you get your best work done?",
      optionA: "At the busy shared table—bouncing quick thoughts off people keeps my energy up.",
      optionB: "At the quiet corner desk with headphones on so I can dive deep without interruptions.",
      feedbackA: "Live feedback from people around you keeps your work sharp.",
      feedbackB: "Quiet focus lets you polish every detail cleanly.",
    },
    bn: {
      prompt: "জরুরি একটা প্রেজেন্টেশন বা রিপোর্ট তৈরি করতে হবে। সামনে দুটো জায়গা আছে—একদিকে টিমের সবার সাথে বড় টেবিল যেখানে কথাবার্তা চলছে, আরেকদিকে নিরিবিলি কোণের একটা ডেস্ক। কোথায় বসে আপনার কাজ সবচেয়ে ভালো হয়?",
      optionA: "সবার মাঝখানে বড় টেবিলেই বসি—কথা বলতে বলতে তাৎক্ষণিক মতামত পেলে কাজটা ভালো জমে।",
      optionB: "শব্দ থেকে দূরে নিরিবিলি কোণের ডেস্কে হেডফোন দিয়ে একা বসে ডুবে কাজ করতেই ভালো লাগে।",
      feedbackA: "সবার তাৎক্ষণিক কথায় কাজটা আরও প্রাণবন্ত হয়ে ওঠে।",
      feedbackB: "মনোযোগ দিয়ে কাজ করায় প্রতিটি অংশ নিখুঁত হয়।",
    },
  },
  q26: {
    en: {
      prompt: "A printed brochure or document is about to go out, and you're asked to give it one last look. What naturally grabs your attention first?",
      optionA: "Checking the concrete details—exact dates, room numbers, spelling, and formatting.",
      optionB: "Reading the overall flow to see if the big message feels clear and inspiring.",
      feedbackA: "You catch a sneaky typo that would have caused confusion.",
      feedbackB: "The whole piece reads smoothly and leaves a strong impression.",
    },
    bn: {
      prompt: "একটা গুরুত্বপূর্ণ ডকুমেন্ট বা অনুষ্ঠানের বুকলেট ছাপাতে যাওয়ার আগে শেষবার দেখার দায়িত্ব পেলেন। চোখ বোলানোর সময় প্রথমে কোনটা আপনার নজরে পড়ে?",
      optionA: "তারিখ, রুম নম্বর, বানান বা ছোটখাটো তথ্যগুলো ঠিকঠাক আছে কি না সেটাই আগে খুঁজি।",
      optionB: "পুরো লেখাটা একসাথে পড়ে মূল মেসেজটা কেমন দাঁড়াল আর পড়তে ভালো লাগছে কি না তা দেখি।",
      feedbackA: "ছাপানোর আগেই সময়ের একটা ছোট ভুল আপনার চোখে ধরা পড়ে।",
      feedbackB: "লেখাটা পড়ে সবাই খুব সুন্দর একটা ধারণা পায়।",
    },
  },
  q27: {
    en: {
      prompt: "In the middle of a group study or work session, a teammate who's usually upbeat goes quiet and stares at his notebook looking upset—nobody else seems to notice. What do you do?",
      optionA: "Walk over quietly and check in on him—making sure he's okay comes before the work.",
      optionB: "Give him some privacy to sort it out while I keep the group's tasks moving smoothly.",
      feedbackA: "He opens up and feels relieved knowing someone noticed.",
      feedbackB: "The group stays focused and finishes on time without awkwardness.",
    },
    bn: {
      prompt: "গ্রুপ স্টাডি বা কাজের মাঝখানে দেখলেন টিমের একজন—যে সাধারণত বেশ হাসিখুশি থাকে—হঠাৎ চুপচাপ হয়ে খাতার দিকে তাকিয়ে মনমরা হয়ে আছে, বাকিরা কেউ খেয়াল করেনি। আপনি কী করবেন?",
      optionA: "কাজ থামিয়ে আস্তে করে তার পাশে গিয়ে খোঁজ নিই—মানুষের মন ভালো থাকাটা আগে।",
      optionB: "তাকে তার মতো একটু একা থাকতে দিই, আর আমি টিমের বাকি কাজটা এগিয়ে নিয়ে যাই।",
      feedbackA: "কেউ খেয়াল করেছে দেখে ও মন খুলে কথা বলে এবং হালকা বোধ করে।",
      feedbackB: "কোনো অস্বস্তি ছাড়াই দলের কাজ সময়মতো এগোতে থাকে।",
    },
  },
  q28: {
    en: {
      prompt: "When you share a workspace, study desk, or project folder with others, things start piling up—notes, cables, and supplies everywhere. What is your natural instinct?",
      optionA: "Stop for a few minutes, sort everything neatly, and label where each thing belongs.",
      optionB: "Leave things accessible as they are and just grab what we need without slowing down.",
      feedbackA: "Anyone can now find what they need in seconds.",
      feedbackB: "Nobody slows down—the work keeps moving fast.",
    },
    bn: {
      prompt: "একসাথে কাজ করার টেবিল বা প্রজেক্ট ফোল্ডারে কাগজপত্র, কেবল আর জিনিসপত্র এলোমেলো হয়ে জমতে শুরু করেছে। এমন দেখলে আপনার ভেতর থেকে কী করতে ইচ্ছে করে?",
      optionA: "কাজ একটু থামিয়ে আগে সব আলাদা করে গুছিয়ে, নাম লিখে ঠিকঠাক জায়গায় সাজিয়ে রাখি।",
      optionB: "এখন গোছাতে সময় নষ্ট না করে হাতের কাছেই রাখি—যখন যেটা লাগবে নিয়ে নেব।",
      feedbackA: "এখন যে কেউ কয়েক সেকেন্ডেই দরকারি জিনিস খুঁজে পায়।",
      feedbackB: "গোছাতে সময় নষ্ট না করে সবাই দ্রুত কাজ চালিয়ে যায়।",
    },
  },
  q29: {
    en: {
      prompt: "After a long, successful day of hard work, your group decides to unwind and celebrate in the evening. How do you enjoy that time most?",
      optionA: "Sit down in a quiet spot with one or two close friends for a real, unhurried talk.",
      optionB: "Float around the whole group, laughing, joking, and celebrating with everyone together.",
      feedbackA: "A meaningful conversation makes the evening feel special.",
      feedbackB: "The shared laughter brings the whole crew closer together.",
    },
    bn: {
      prompt: "সারাদিনের কঠিন পরিশ্রমের পর সফলভাবে কাজ শেষ করে সন্ধ্যায় সবাই মিলে একটু আড্ডা দেওয়ার সুযোগ হলো। এই সময়টা কীভাবে কাটাতে আপনার সবচেয়ে ভালো লাগে?",
      optionA: "একপাশে বসে এক-দুজন কাছের বন্ধুর সাথে চা খেতে খেতে গভীর ও মনের কথা বলে সময় কাটাই।",
      optionB: "সবার সাথে মিলেমিশে, হইহুল্লোড় আর হাসি-ঠাট্টা করে পুরো দল একসাথে আনন্দ করি।",
      feedbackA: "কাছের মানুষদের সাথে গভীর ও সুন্দর একটা সময় কাটে।",
      feedbackB: "পুরো পরিবেশ হাসি-আনন্দে ভরে ওঠে।",
    },
  },
  q30: {
    en: {
      prompt: "You're asked to handle a repetitive, routine task—like checking names off a list at an entrance desk for an hour. How do you usually feel doing it?",
      optionA: "Routine gets dull fast—I naturally start thinking of a fun twist or better way to do it.",
      optionB: "I actually enjoy the steady rhythm—keeping things smooth and accurate feels satisfying.",
      feedbackA: "Your creative touch turns a dull task into a fun moment.",
      feedbackB: "The line moves smoothly and everyone gets handled quickly.",
    },
    bn: {
      prompt: "টানা এক ঘণ্টা একই ধরনের রুটিন কাজ করতে হচ্ছে—যেমন গেটে বসে সবার নাম তালিকা দেখে টিক দেওয়া। এমন কাজ করতে আপনার কেমন লাগে?",
      optionA: "একই কাজ বারবার করতে খুব একঘেয়ে লাগে—মনে হয় এর মধ্যে নতুন বা মজার কিছু যোগ করি।",
      optionB: "আমার খারাপ লাগে না—একই নিয়মে গুছিয়ে, নির্ভুলভাবে সবার কাজ করে দিতে বেশ ভালোই লাগে।",
      feedbackA: "নতুন ধরনের অভ্যর্থনা পেয়ে অতিথিরাও বেশ খুশি হয়।",
      feedbackB: "কাজ দ্রুত এগোয় এবং কাউকে অপেক্ষা করতে হয় না।",
    },
  },
  q31: {
    en: {
      prompt: "You're managing entry for a packed workshop where every seat is taken, and you've already turned others away to keep it fair. Then someone walks up asking for a special exception. What guides you?",
      optionA: "Stick to the same rule for everyone—making an exception wouldn't be fair to those who waited.",
      optionB: "Hear out their personal situation—if it really matters to them, I try to find a way to help.",
      feedbackA: "Everyone sees that the rules are clear, consistent, and fair.",
      feedbackB: "Your empathy makes a huge difference to someone who really needed it.",
    },
    bn: {
      prompt: "একটা কর্মশালায় সব সিট ভরে গেছে, নিয়ম মেনে আগেই কয়েকজনকে ফিরিয়ে দিয়েছেন। এমন সময় একজন এসে খুব অনুরোধ করল তাকে শুধু একজনের জন্য ভেতরে ঢুকতে দিতে। তখন কোনটা আপনার সিদ্ধান্তকে গাইড করে?",
      optionA: "সবার জন্য নিয়ম সমান রাখা—আগে কয়েকজনকে না বলেছি, তাই কারো জন্য আলাদা ছাড় দেওয়া ন্যায্য হবে না।",
      optionB: "মানুষটার আসল সমস্যাটা শুনি—খুব জরুরি হলে মানবিক দিক থেকে একটা ব্যবস্থা করে দেওয়ার চেষ্টা করি।",
      feedbackA: "সবাই দেখে যে নিয়ম সবার জন্য সমান ও ন্যায্য।",
      feedbackB: "আপনার সহানুভূতিতে মানুষটি ভীষণ উপকৃত ও খুশি হয়।",
    },
  },
  q32: {
    en: {
      prompt: "Think about how you handle big deadlines—like submitting a major project or getting ready for an event. When do you usually feel most in your element?",
      optionA: "In the final stretch—when the clock is ticking, my focus locks in and I move fast.",
      optionB: "Well before the deadline—finishing early gives me peace of mind and zero stress.",
      feedbackA: "You thrive under pressure and pull things together fast.",
      feedbackB: "Early prep keeps everything calm with zero last-minute panic.",
    },
    bn: {
      prompt: "বড় কোনো প্রজেক্ট জমা দেওয়া বা অনুষ্ঠানের শেষ মুহূর্তের প্রস্তুতির কথা ভাবুন। কাজের কোন সময়টাতে আপনি সবচেয়ে ভালো পারফর্ম করেন?",
      optionA: "একদম শেষ সময়ের চাপে—সময় কম থাকলে আমার মনোযোগ দ্বিগুণ বেড়ে যায় আর দ্রুত কাজ নামাতে পারি।",
      optionB: "সময় থাকতে আগেই—শেষ মুহূর্তের তাড়াহুড়ো এড়িয়ে আগেভাগেই সব গুছিয়ে রাখলে আমি সবচেয়ে স্বস্তি পাই।",
      feedbackA: "চাপের মধ্যেও দারুণভাবে কাজ সামলে শেষ করতে পারেন।",
      feedbackB: "আগের প্রস্তুতির কারণে কোনো টেনশন ছাড়াই সব শান্তভাবে শেষ হয়।",
    },
  },
}

const ASSESSMENT_IMAGES: Record<string, { src: string; en: string; bn: string }> = {
  q1: { src: "/images/assessment/q1.webp", en: "Male students choosing between a lively team huddle and quiet idea work", bn: "দলীয় আলোচনা ও শান্তভাবে ভাবার মধ্যে বেছে নিচ্ছে ছাত্ররা" },
  q2: { src: "/images/assessment/q2.webp", en: "A male student assembling a festival display kit", bn: "উৎসবের ডিসপ্লে কিট তৈরি করছে একজন ছাত্র" },
  q3: { src: "/images/assessment/q3.webp", en: "A male student supporting an overwhelmed teammate", bn: "চাপগ্রস্ত সতীর্থকে সহায়তা করছে একজন ছাত্র" },
  q4: { src: "/images/assessment/q4.webp", en: "Male students planning a festival timeline", bn: "উৎসবের সময়সূচি পরিকল্পনা করছে ছাত্ররা" },
  q5: { src: "/images/assessment/q5.webp", en: "A male student choosing where to develop an idea", bn: "কোথায় ধারণা নিয়ে কাজ করবে তা বেছে নিচ্ছে একজন ছাত্র" },
  q6: { src: "/images/assessment/q6.webp", en: "Male students comparing a bold prototype with a proven display", bn: "সাহসী প্রোটোটাইপ ও পরীক্ষিত ডিসপ্লে তুলনা করছে ছাত্ররা" },
  q7: { src: "/images/assessment/q7.webp", en: "Male students weighing evidence and team enthusiasm", bn: "প্রমাণ ও দলের আগ্রহ বিবেচনা করছে ছাত্ররা" },
  q8: { src: "/images/assessment/q8.webp", en: "A male festival crew planning for changing weather", bn: "পরিবর্তনশীল আবহাওয়ার জন্য পরিকল্পনা করছে ছাত্রদের দল" },
  q9: { src: "/images/assessment/q9.webp", en: "Male students restarting a stalled brainstorm", bn: "থেমে যাওয়া ব্রেইনস্টর্ম আবার শুরু করছে ছাত্ররা" },
  q10: { src: "/images/assessment/q10.webp", en: "Male students finding direction in an unclear brief", bn: "অস্পষ্ট নির্দেশনা থেকে দিক খুঁজছে ছাত্ররা" },
  q11: { src: "/images/assessment/q11.webp", en: "A male student balancing efficiency with care for his team", bn: "দক্ষতা ও দলের প্রতি যত্নের ভারসাম্য করছে একজন ছাত্র" },
  q12: { src: "/images/assessment/q12.webp", en: "A male student crew organizing launch-week tasks", bn: "লঞ্চ সপ্তাহের কাজ সাজাচ্ছে ছাত্রদের দল" },
  q13: { src: "/images/assessment/q13.webp", en: "A male student entering an event with unfamiliar faces", bn: "অপরিচিতদের অনুষ্ঠানে প্রবেশ করছে একজন ছাত্র" },
  q14: { src: "/images/assessment/q14.webp", en: "A male student finding patterns in visitor feedback", bn: "দর্শনার্থীদের মতামতে ধরন খুঁজছে একজন ছাত্র" },
  q15: { src: "/images/assessment/q15.webp", en: "Male students giving constructive rehearsal feedback", bn: "মহড়ায় গঠনমূলক মতামত দিচ্ছে ছাত্ররা" },
  q16: { src: "/images/assessment/q16.webp", en: "A male student crew responding to a last-minute stage change", bn: "শেষ মুহূর্তের মঞ্চ পরিবর্তন সামলাচ্ছে ছাত্রদের দল" },
  q17: { src: "/images/assessment/q17.webp", en: "A male student greeting arriving guests while another focuses at his desk", bn: "একজন ছাত্র অতিথিদের স্বাগত জানাচ্ছে এবং অন্যজন নিজের কাজে মন দিচ্ছে" },
  q18: { src: "/images/assessment/q18.webp", en: "Two male students comparing a step-by-step booth guide and a creative layout", bn: "দুজন ছাত্র নিয়ম মেনে ও নতুন স্টাইলে বুথ সাজানোর উপায় দেখছে" },
  q19: { src: "/images/assessment/q19.webp", en: "A male student mediating between two teammates choosing booth colors", bn: "বুথের রঙ নিয়ে দুই বন্ধুর মধ্যে মিলমিশ করে দিচ্ছে একজন ছাত্র" },
  q20: { src: "/images/assessment/q20.webp", en: "A male student finishing his checklist while teammates relax in the background", bn: "বাকি কাজ শেষ করে টিক দিচ্ছে একজন ছাত্র, পেছনে বন্ধুরা বিশ্রাম নিচ্ছে" },
  q21: { src: "/images/assessment/q21.webp", en: "A male student recharging quietly on a balcony beside a lively crowded hall", bn: "ভিড় থেকে বের হয়ে বারান্দায় একা চা খেয়ে বিশ্রাম নিচ্ছে একজন ছাত্র" },
  q22: { src: "/images/assessment/q22.webp", en: "Two male students exploring a futuristic concept and a hands-on wooden game", bn: "দুজন ছাত্র নতুন ধারণা ও হাতের কাজের খেলা নিয়ে কাজ করছে" },
  q23: { src: "/images/assessment/q23.webp", en: "Three male students reviewing a festival budget sheet and model", bn: "তিনজন ছাত্র মিলে অনুষ্ঠানের বাজেট ও মডেল দেখছে" },
  q24: { src: "/images/assessment/q24.webp", en: "A male student choosing between an open hobby desk and a structured planner", bn: "খোলামেলা শখের টেবিল ও রুটিন চার্টের মাঝে ভাবছে একজন ছাত্র" },
  q25: { src: "/images/assessment/q25.webp", en: "Male students collaborating at a shared table and one working quietly", bn: "একদল ছাত্র একসাথে কাজ করছে এবং একজন নিরিবিলি কোণে বসে কাজ করছে" },
  q26: { src: "/images/assessment/q26.webp", en: "Two male students checking festival brochure details and overall layout", bn: "দুজন ছাত্র উৎসবের বইয়ের খুঁটিনাটি ও পুরো ডিজাইন দেখছে" },
  q27: { src: "/images/assessment/q27.webp", en: "A male teammate gently checking on a quiet, downcast friend during group study", bn: "মনমরা বন্ধুর পাশে গিয়ে খোঁজ নিচ্ছে একজন টিমমেট" },
  q28: { src: "/images/assessment/q28.webp", en: "A male student organizing shared shelves while a teammate grabs supplies", bn: "একজন ছাত্র তাক গুছিয়ে রাখছে আর অন্যজন বক্স থেকে জিনিস নিচ্ছে" },
  q29: { src: "/images/assessment/q29.webp", en: "Male students celebrating after rehearsal in small pairs and a lively group", bn: "মহড়ার পর বন্ধুরা ছোট ও বড় দলে আনন্দ ভাগাভাগি করছে" },
  q30: { src: "/images/assessment/q30.webp", en: "A male student host handing out creative badges at check-in", bn: "অতিথিদের নাম লেখার ডেস্কে মজার ব্যাজ দিচ্ছে একজন ছাত্র" },
  q31: { src: "/images/assessment/q31.webp", en: "A male organizer speaking kindly at a packed workshop doorway with a male visitor", bn: "ভরা কর্মশালার দরজায় দাঁড়িয়ে এক অতিথির সাথে কথা বলছে আয়োজক" },
  q32: { src: "/images/assessment/q32.webp", en: "A male student making fast last-minute stage adjustments beside a calm teammate", bn: "শেষ মুহূর্তে দ্রুত কাজ সামলাচ্ছে একজন ছাত্র, পাশে শান্ত আরেকজন" },
}

const COPY = {
  en: {
    eyebrow: "Tomorrow Town",
    title: "Lead the Future Festival",
    subtitle: "The gates open tonight. Travel through four locations, guide your crew, and discover the career paths hidden in your decisions.",
    honest: "Every move can work. Play as yourself—not as the person you think employers expect.",
    start: "Enter Tomorrow Town",
    resume: "Return to my adventure",
    time: "A 5-minute story",
    missions: "4 locations",
    scenarios: "32 decisions",
    settings: "Experience settings",
    settingsHint: "Make the assessment feel comfortable for you.",
    autoAdvance: "Auto-advance",
    autoAdvanceHint: "Continue the story after each decision",
    motion: "Motion effects",
    motionHint: "Use gentle transitions and celebrations",
    compact: "Compact layout",
    compactHint: "Show more content with less spacing",
    largeText: "Larger text",
    largeTextHint: "Increase the question and control size",
    close: "Done",
    progress: "Festival readiness",
    complete: "complete",
    question: "Scene",
    of: "of",
    choose: "What do you do?",
    previous: "Previous scene",
    next: "Continue story",
    submit: "Open my career map",
    analyzing: "Reading the trail you created...",
    selected: "Your move",
    missionComplete: "Compass shard collected!",
    missionCompleteHint: "A new part of your career map is now visible.",
    loading: "Opening the gates to Tomorrow Town...",
    error: "We could not complete your assessment. Your answers are saved—please try again.",
    consequence: "The story changes",
    shards: "shards",
    saved: "Progress saved on this device",
  },
  bn: {
    eyebrow: "টুমরো টাউন",
    title: "ফিউচার ফেস্টিভ্যাল পরিচালনা করুন",
    subtitle: "আজ রাতেই দরজা খুলবে। চারটি জায়গা ঘুরে দলকে নেতৃত্ব দিন এবং আপনার সিদ্ধান্তে লুকানো ক্যারিয়ার পথ আবিষ্কার করুন।",
    honest: "প্রতিটি সিদ্ধান্তই কার্যকর হতে পারে। নিয়োগকর্তা যেটি আশা করে সেটি নয়—নিজের মতো খেলুন।",
    start: "টুমরো টাউনে প্রবেশ করুন",
    resume: "আমার অভিযানে ফিরে যাই",
    time: "৫ মিনিটের গল্প",
    missions: "৪টি জায়গা",
    scenarios: "৩২টি সিদ্ধান্ত",
    settings: "অভিজ্ঞতা নিয়ন্ত্রণ",
    settingsHint: "আপনার জন্য মূল্যায়নটি আরামদায়ক করে নিন।",
    autoAdvance: "স্বয়ংক্রিয়ভাবে এগিয়ে যান",
    autoAdvanceHint: "প্রতিটি সিদ্ধান্তের পর গল্প চালিয়ে যান",
    motion: "অ্যানিমেশন",
    motionHint: "হালকা ট্রানজিশন ও উদযাপন দেখান",
    compact: "কমপ্যাক্ট লেআউট",
    compactHint: "কম জায়গায় বেশি কনটেন্ট দেখান",
    largeText: "বড় লেখা",
    largeTextHint: "প্রশ্ন ও নিয়ন্ত্রণের আকার বাড়ান",
    close: "সম্পন্ন",
    progress: "উৎসবের প্রস্তুতি",
    complete: "সম্পন্ন",
    question: "দৃশ্য",
    of: "/",
    choose: "আপনি কী করবেন?",
    previous: "আগের দৃশ্য",
    next: "গল্প চালিয়ে যান",
    submit: "আমার ক্যারিয়ার মানচিত্র খুলুন",
    analyzing: "আপনার তৈরি পথ বিশ্লেষণ করা হচ্ছে...",
    selected: "আপনার সিদ্ধান্ত",
    missionComplete: "কম্পাসের খণ্ড সংগ্রহ হয়েছে!",
    missionCompleteHint: "আপনার ক্যারিয়ার মানচিত্রের নতুন অংশ এখন দৃশ্যমান।",
    loading: "টুমরো টাউনের দরজা খোলা হচ্ছে...",
    error: "মূল্যায়নটি সম্পন্ন করা যায়নি। আপনার উত্তর সংরক্ষিত আছে—আবার চেষ্টা করুন।",
    consequence: "গল্প বদলে গেল",
    shards: "খণ্ড",
    saved: "এই ডিভাইসে অগ্রগতি সংরক্ষিত",
  },
} as const

function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean
  onChange: () => void
  label: string
  hint: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-indigo-200 hover:bg-indigo-50/40"
    >
      <span>
        <span className="block text-sm font-extrabold text-slate-900">{label}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{hint}</span>
      </span>
      <span
        aria-hidden="true"
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          checked ? "bg-indigo-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </span>
    </button>
  )
}

function questionMission(question: Question | undefined, index: number, total: number) {
  if (question?.mission && question.mission >= 1 && question.mission <= 4) {
    return question.mission
  }
  return Math.min(4, Math.floor(index / Math.max(1, Math.ceil(total / 4))) + 1)
}

export default function AssessmentPage() {
  const { user, refreshUser } = useUser()
  const { lang } = useLanguage()
  const router = useRouter()
  const copy = COPY[lang]

  const [questions, setQuestions] = useState<Question[]>([])
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [preferences, setPreferences] = useState<ExperiencePreferences>(DEFAULT_PREFERENCES)
  const [started, setStarted] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [loadingQuestions, setLoadingQuestions] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [milestone, setMilestone] = useState<number | null>(null)
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY)
      if (!saved) return
      const draft = JSON.parse(saved) as Draft
      if (draft.answers) setAnswers(draft.answers)
      if (typeof draft.currentQuestion === "number") setCurrentQuestion(Math.max(0, draft.currentQuestion))
      if (draft.started || Object.keys(draft.answers || {}).length > 0) setStarted(true)
      if (draft.preferences) {
        setPreferences(previous => ({ ...previous, ...draft.preferences }))
      }
    } catch {
      localStorage.removeItem(DRAFT_KEY)
    }
  }, [])

  useEffect(() => {
    let active = true
    async function loadQuestions() {
      setLoadingQuestions(true)
      try {
        const response = await fetch(`/api/assessment?lang=${lang}`)
        if (!response.ok) throw new Error("Could not load questions")
        const data = (await response.json()) as Question[]
        if (active) {
          setQuestions(Array.isArray(data) ? data : [])
          setCurrentQuestion(previous => Math.min(previous, Math.max(0, data.length - 1)))
        }
      } catch (loadError) {
        console.error("Failed to load assessment questions", loadError)
        if (active) setQuestions([])
      } finally {
        if (active) setLoadingQuestions(false)
      }
    }
    loadQuestions()
    return () => {
      active = false
    }
  }, [lang])

  useEffect(() => {
    if (!started && Object.keys(answers).length === 0) return
    const draft: Draft = { answers, currentQuestion, started, preferences }
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  }, [answers, currentQuestion, preferences, started])

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current)
    }
  }, [])

  const answeredCount = Object.keys(answers).length
  const progress = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0
  const activeQuestion = questions[currentQuestion]
  const activeScene = activeQuestion ? GAME_SCENES[activeQuestion.id]?.[lang] : undefined
  const activeImage = activeQuestion ? ASSESSMENT_IMAGES[activeQuestion.id] : undefined
  const activeMission = questionMission(activeQuestion, currentQuestion, questions.length)
  const isLastQuestion = currentQuestion === questions.length - 1
  const allAnswered = questions.length > 0 && answeredCount === questions.length

  const missionState = useMemo(
    () =>
      MISSIONS.map((mission, missionIndex) => {
        const missionNumber = missionIndex + 1
        const indexes = questions
          .map((question, index) =>
            questionMission(question, index, questions.length) === missionNumber ? index : -1
          )
          .filter(index => index >= 0)
        const completed = indexes.length > 0 && indexes.every(index => answers[questions[index].id] !== undefined)
        const answered = indexes.filter(index => answers[questions[index].id] !== undefined).length
        const previousCompleted =
          missionIndex === 0 ||
          questions
            .map((question, index) =>
              questionMission(question, index, questions.length) === missionIndex ? index : -1
            )
            .filter(index => index >= 0)
            .every(index => answers[questions[index].id] !== undefined)
        return { mission, missionNumber, indexes, completed, answered, unlocked: previousCompleted }
      }),
    [answers, questions]
  )

  function updatePreference<K extends keyof ExperiencePreferences>(
    key: K,
    value: ExperiencePreferences[K]
  ) {
    setPreferences(previous => {
      const next = { ...previous, [key]: value }
      try {
        const saved = localStorage.getItem(DRAFT_KEY)
        const draft = saved ? (JSON.parse(saved) as Draft) : {}
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...draft, preferences: next }))
      } catch {
        // Preference persistence is a convenience; the in-session control
        // should continue working even if browser storage is unavailable.
      }
      return next
    })
  }

  function goToQuestion(index: number) {
    if (advanceTimer.current) clearTimeout(advanceTimer.current)
    setMilestone(null)
    setCurrentQuestion(Math.max(0, Math.min(index, questions.length - 1)))
  }

  function answerQuestion(value: number) {
    if (!activeQuestion) return
    setAnswers(previous => ({ ...previous, [activeQuestion.id]: value }))
    setError(null)

    if (!preferences.autoAdvance || isLastQuestion) return
    if (advanceTimer.current) clearTimeout(advanceTimer.current)

    const nextMission = questionMission(questions[currentQuestion + 1], currentQuestion + 1, questions.length)
    const crossedMission = nextMission !== activeMission
    if (crossedMission) setMilestone(activeMission)

    const delay = preferences.motion ? (crossedMission ? 1500 : 1050) : crossedMission ? 800 : 650
    advanceTimer.current = setTimeout(() => {
      setMilestone(null)
      setCurrentQuestion(previous => Math.min(previous + 1, questions.length - 1))
    }, delay)
  }

  async function submit() {
    if (!allAnswered) return
    setSubmitting(true)
    setError(null)
    try {
      const formattedAnswers = Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer,
      }))
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: formattedAnswers }),
      })
      const data = await response.json()
      if (!response.ok || !data?.success) {
        throw new Error(data?.error || "Failed to submit assessment")
      }

      const scoredMbti = data.result?.personality
      if (scoredMbti) localStorage.setItem("guestMbti", scoredMbti)

      const recommendationIds = Array.isArray(data.recommendations)
        ? data.recommendations
            .map((recommendation: Recommendation) => recommendation?.id)
            .filter((id: unknown): id is string => typeof id === "string" && id.length > 0)
        : []
      if (recommendationIds.length > 0) {
        localStorage.setItem("assessment_recommended_career_ids", JSON.stringify(recommendationIds))
      }

      localStorage.removeItem(DRAFT_KEY)
      if (user) await refreshUser()
      router.push("/explore-careers")
    } catch (submitError) {
      console.error("Submission error:", submitError)
      setError(copy.error)
    } finally {
      setSubmitting(false)
    }
  }

  const transitionClass = preferences.motion
    ? "transition-all duration-300 ease-out"
    : "transition-none"
  const cardSpacing = preferences.compact ? "p-4 sm:p-5" : "p-5 sm:p-8 lg:p-10"
  const questionSize = preferences.largeText
    ? "text-2xl sm:text-3xl lg:text-4xl"
    : "text-xl sm:text-2xl lg:text-3xl"

  if (loadingQuestions) {
    return (
      <DashboardLayout activeTab="assessment">
        <div className="flex min-h-[62vh] flex-col items-center justify-center">
          <div className="relative grid h-20 w-20 place-items-center rounded-full bg-indigo-50">
            <div className="absolute inset-2 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <span className="text-2xl" aria-hidden="true">🧭</span>
          </div>
          <p className="mt-5 font-bold text-slate-600">{copy.loading}</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout activeTab="assessment">
      <div
        className={`${transitionClass} mx-auto w-full min-w-0 max-w-6xl ${
          preferences.largeText ? "text-[1.04rem]" : ""
        }`}
      >
        {milestone !== null && (
          <div
            role="status"
            aria-live="polite"
            className={`fixed left-1/2 top-6 z-50 w-[min(90vw,420px)] -translate-x-1/2 rounded-3xl border border-emerald-200 bg-white p-5 text-center shadow-2xl shadow-emerald-900/10 ${transitionClass}`}
          >
            <div className="text-3xl" aria-hidden="true">{MISSIONS[milestone - 1].icon}</div>
            <p className="mt-2 font-black text-emerald-700">{copy.missionComplete}</p>
            <p className="mt-1 text-sm text-slate-600">{copy.missionCompleteHint}</p>
          </div>
        )}

        {showSettings && (
          <div
            className="fixed inset-0 z-40 flex items-end justify-center bg-slate-950/30 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-settings-title"
            onMouseDown={event => {
              if (event.target === event.currentTarget) setShowSettings(false)
            }}
          >
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-slate-50 p-5 shadow-2xl sm:rounded-3xl sm:p-6">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h2 id="experience-settings-title" className="text-xl font-black text-slate-950">
                    {copy.settings}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">{copy.settingsHint}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-xl font-bold text-slate-500 shadow-sm hover:text-slate-900"
                  aria-label={copy.close}
                >
                  ×
                </button>
              </div>
              <div className="space-y-3">
                <Toggle
                  checked={preferences.autoAdvance}
                  onChange={() => updatePreference("autoAdvance", !preferences.autoAdvance)}
                  label={copy.autoAdvance}
                  hint={copy.autoAdvanceHint}
                />
                <Toggle
                  checked={preferences.motion}
                  onChange={() => updatePreference("motion", !preferences.motion)}
                  label={copy.motion}
                  hint={copy.motionHint}
                />
                <Toggle
                  checked={preferences.compact}
                  onChange={() => updatePreference("compact", !preferences.compact)}
                  label={copy.compact}
                  hint={copy.compactHint}
                />
                <Toggle
                  checked={preferences.largeText}
                  onChange={() => updatePreference("largeText", !preferences.largeText)}
                  label={copy.largeText}
                  hint={copy.largeTextHint}
                />
              </div>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="mt-5 w-full rounded-2xl bg-slate-950 px-5 py-3 font-extrabold text-white hover:bg-slate-800"
              >
                {copy.close}
              </button>
            </div>
          </div>
        )}

        {!started ? (
          <section className="relative overflow-hidden rounded-[2rem] border border-indigo-100 bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-800 text-white shadow-xl shadow-indigo-900/10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-300/15 blur-3xl" />
            <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-fuchsia-400/15 blur-3xl" />
            <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.2fr_.8fr] lg:p-14">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-100">
                    <span aria-hidden="true">✦</span> {copy.eyebrow}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSettings(true)}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm font-bold text-white hover:bg-white/15"
                  >
                    <span aria-hidden="true">⚙</span> <span className="hidden sm:inline">{copy.settings}</span>
                  </button>
                </div>
                <h1 className="mt-8 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                  {copy.title}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-indigo-100 sm:text-lg">
                  {copy.subtitle}
                </p>
                <div className="mt-7 flex flex-wrap gap-2 text-xs font-bold text-indigo-50 sm:text-sm">
                  {[copy.time, copy.missions, copy.scenarios].map(item => (
                    <span key={item} className="rounded-full border border-white/15 bg-white/10 px-3 py-2">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm leading-relaxed text-indigo-50">
                  <span className="mr-2" aria-hidden="true">💡</span>{copy.honest}
                </div>
                <button
                  type="button"
                  onClick={() => setStarted(true)}
                  disabled={questions.length === 0}
                  className="mt-7 inline-flex min-h-14 items-center justify-center rounded-2xl bg-cyan-300 px-7 py-3.5 font-black text-indigo-950 shadow-lg shadow-indigo-950/20 transition hover:-translate-y-0.5 hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {answeredCount > 0 ? copy.resume : copy.start}
                  <span className="ml-3 text-lg" aria-hidden="true">→</span>
                </button>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative aspect-square w-full max-w-sm">
                  <div className="absolute inset-[12%] rounded-full border border-white/15 bg-white/10 shadow-2xl shadow-indigo-950/30 backdrop-blur">
                    <div className="absolute inset-[18%] grid place-items-center rounded-full border border-white/20 bg-indigo-950/30">
                      <div className="text-center">
                        <div className="text-5xl" aria-hidden="true">🧭</div>
                        <p className="mt-3 text-xs font-black uppercase tracking-[0.22em] text-cyan-200">
                          {copy.eyebrow}
                        </p>
                      </div>
                    </div>
                  </div>
                  {MISSIONS.map((mission, index) => {
                    const positions = [
                      "left-1/2 top-0 -translate-x-1/2",
                      "right-0 top-1/2 -translate-y-1/2",
                      "bottom-0 left-1/2 -translate-x-1/2",
                      "left-0 top-1/2 -translate-y-1/2",
                    ]
                    return (
                      <div
                        key={mission.en.name}
                        className={`absolute ${positions[index]} grid h-16 w-16 place-items-center rounded-2xl border border-white/20 bg-white/15 text-2xl shadow-lg backdrop-blur`}
                        aria-hidden="true"
                      >
                        {mission.icon}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="min-w-0 space-y-5">
            <header className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-indigo-600">{copy.eyebrow}</p>
                  <h1 className="mt-1 truncate text-xl font-black text-slate-950 sm:text-2xl">{copy.title}</h1>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSettings(true)}
                  className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-extrabold text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <span aria-hidden="true">⚙</span> <span className="hidden sm:inline">{copy.settings}</span>
                </button>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div
                  className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  aria-label={copy.progress}
                >
                  <div
                    className={`h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 ${transitionClass}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="shrink-0 text-xs font-black text-indigo-700">
                  {progress}% {copy.complete}
                </span>
              </div>
            </header>

            {error && (
              <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                {error}
              </div>
            )}

            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
              <aside className="min-w-0 max-w-full rounded-3xl border border-slate-200 bg-white p-3 shadow-sm lg:self-start lg:p-4">
                <div className="flex max-w-full gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2 lg:overflow-visible">
                  {missionState.map(({ mission, missionNumber, indexes, completed, answered, unlocked }) => {
                    const active = activeMission === missionNumber
                    const localized = mission[lang]
                    return (
                      <button
                        key={mission.en.name}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => indexes[0] !== undefined && goToQuestion(indexes[0])}
                        className={`min-w-[185px] rounded-2xl border p-3 text-left ${transitionClass} lg:min-w-0 lg:w-full ${
                          active
                            ? "border-indigo-200 bg-indigo-50 shadow-sm"
                            : completed
                              ? "border-emerald-100 bg-emerald-50/60"
                              : "border-transparent bg-slate-50"
                        } disabled:cursor-not-allowed disabled:opacity-45`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-lg ${
                              completed ? "bg-emerald-500" : active ? "bg-indigo-600" : "bg-white"
                            } ${completed || active ? "text-white" : ""}`}
                            aria-hidden="true"
                          >
                            {completed ? "✓" : mission.icon}
                          </span>
                          <span className="min-w-0">
                            <span className={`block truncate text-sm font-black ${active ? "text-indigo-950" : "text-slate-800"}`}>
                              {localized.name}
                            </span>
                            <span className="mt-0.5 block text-[11px] font-bold text-slate-500">
                              {answered}/{indexes.length} {copy.complete}
                            </span>
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </aside>

              {activeQuestion && activeScene && (
                <main
                  key={activeQuestion.id}
                  className={`min-w-0 max-w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5 ${transitionClass}`}
                >
                  <div className={`${cardSpacing} border-b border-slate-100 bg-gradient-to-br from-white to-indigo-50/50`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-black text-indigo-700">
                        <span aria-hidden="true">{MISSIONS[activeMission - 1].icon}</span>
                        {MISSIONS[activeMission - 1][lang].name}
                      </span>
                      <span className="text-xs font-extrabold text-slate-500">
                        {copy.question} {currentQuestion + 1} {copy.of} {questions.length}
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-500">
                      {MISSIONS[activeMission - 1][lang].hint}
                    </p>
                    {activeImage && (
                      <div className="relative mt-5 aspect-[3/2] w-full overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-100 shadow-sm">
                        <Image
                          src={activeImage.src}
                          alt={activeImage[lang]}
                          fill
                          priority={currentQuestion === 0}
                          sizes="(min-width: 1024px) 760px, 100vw"
                          className="object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/30" />
                      </div>
                    )}
                    <h2 className={`${questionSize} mt-4 font-black leading-tight tracking-tight text-slate-950`}>
                      {activeScene.prompt}
                    </h2>
                  </div>

                  <div className={cardSpacing}>
                    <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.14em] text-indigo-600">{copy.choose}</p>
                    <div className="grid min-w-0 gap-3 sm:grid-cols-2">
                      {[
                        { value: 5, label: activeScene.optionA, marker: "A", feedback: activeScene.feedbackA },
                        { value: 1, label: activeScene.optionB, marker: "B", feedback: activeScene.feedbackB },
                      ].map(choice => {
                        const value = choice.value
                        const selected = answers[activeQuestion.id] === value
                        return (
                          <button
                            key={choice.marker}
                            type="button"
                            onClick={() => answerQuestion(value)}
                            aria-label={choice.label}
                            aria-pressed={selected}
                            className={`group flex min-h-32 min-w-0 items-start gap-4 rounded-2xl border-2 p-4 text-left sm:min-h-40 sm:p-5 ${transitionClass} ${
                              selected
                                ? "border-indigo-600 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200"
                                : "border-slate-200 bg-white text-slate-700 hover:-translate-y-1 hover:border-indigo-300 hover:bg-indigo-50"
                            }`}
                          >
                            <span
                              className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-black ${
                                selected ? "bg-white text-indigo-700" : "bg-slate-100 text-slate-600 group-hover:bg-white"
                              }`}
                              aria-hidden="true"
                            >
                              {selected ? "✓" : choice.marker}
                            </span>
                            <span className={`font-extrabold leading-relaxed ${preferences.largeText ? "text-lg" : "text-sm sm:text-base"}`}>
                              {choice.label}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                    {answers[activeQuestion.id] !== undefined && (
                      <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4" aria-live="polite">
                        <p className="text-[11px] font-black uppercase tracking-[0.14em] text-emerald-700">
                          ✦ {copy.consequence}
                        </p>
                        <p className="mt-1 text-sm font-bold leading-relaxed text-emerald-950">
                          {answers[activeQuestion.id] === 5 ? activeScene.feedbackA : activeScene.feedbackB}
                        </p>
                      </div>
                    )}
                  </div>

                  <footer className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-4 py-4 sm:px-6">
                    <button
                      type="button"
                      onClick={() => goToQuestion(currentQuestion - 1)}
                      disabled={currentQuestion === 0}
                      className="min-h-11 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <span aria-hidden="true">← </span>{copy.previous}
                    </button>

                    <span className="hidden items-center gap-1.5 text-[11px] font-bold text-slate-400 md:flex">
                      <span className="text-emerald-500" aria-hidden="true">●</span> {copy.saved}
                    </span>

                    {isLastQuestion ? (
                      <button
                        type="button"
                        onClick={submit}
                        disabled={!allAnswered || submitting}
                        className="min-h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-sm font-black text-white shadow-md shadow-indigo-200 hover:from-indigo-700 hover:to-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {submitting ? copy.analyzing : copy.submit}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => goToQuestion(currentQuestion + 1)}
                        disabled={answers[activeQuestion.id] === undefined}
                        className="min-h-11 rounded-xl bg-slate-950 px-5 py-2 text-sm font-black text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        {copy.next}<span aria-hidden="true"> →</span>
                      </button>
                    )}
                  </footer>
                </main>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
