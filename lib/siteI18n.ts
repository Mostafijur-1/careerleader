/** Site-wide UI copy: English & Bangla (বাংলা) */
export type SiteLang = "en" | "bn"

export const SITE_LANG_STORAGE_KEY = "careerleader_lang"

export type SiteMessages = {
  common: {
    language: string
    english: string
    bangla: string
    guest: string
    loading: string
  }
  nav: {
    home: string
    exploreCareers: string
    mentors: string
    admin: string
    mentorInbox: string
    toggleMenu: string
    msgNotifications: string
    noNewNotifications: string
    dashboard: string
    assessment: string
    goals: string
    roadmap: string
    resources: string
    messages: string
    profile: string
    settings: string
  }
  home: {
    welcomeBadge: string
    heroTitleBefore: string
    heroTitleHighlight: string
    heroTitleAfter: string
    heroSub: string
    ctaAssessment: string
    hello: (name: string) => string
    readyFuture: string
    cardAssessmentTitle: string
    cardAssessmentBody: string
    cardAssessmentCta: string
    cardRecommendedTitle: string
    cardRecommendedBody: string
    cardRecommendedCta: string
    cardProgressTitle: string
    cardProgressBody: string
    cardProgressView: string
    mbtiSectionTitle: string
    mbtiSectionSub: string
    mbtiMissing: string
    takeAssessment: string
    viewHomeRecommendations: string
    hideHomeRecommendations: string
    loadingRecommendations: string
    noRecommendations: string
    careerPathTitle: string
    careerPathSub: string
    tabJob: string
    tabHigher: string
    tabEnt: string
    previewInterested: string
    previewGuidance: string
    learningResources: string
    seeAll: string
    resourceTypes: string[]
    learnersLabel: (n: string) => string
    mentorsTrackTitle: string
    mentorsTrackSub: (track: string) => string
    mentorTrackJob: string
    mentorTrackHigher: string
    mentorTrackEnt: string
    sample: string
    highlyRecommended: string
    viewProfile: string
    sampleProfileHint: string
    loginToConnect: string
    chatNow: string
    requestPending: string
    requestAgain: string
    sending: string
    requestToConnect: string
    noMentors: string
    footerTagline: string
    footerRights: string
    careerPreview: {
      job: { title: string; subtitle: string; icon: string; fit: number }[]
      higher: { title: string; subtitle: string; icon: string; fit: number }[]
      ent: { title: string; subtitle: string; icon: string; fit: number }[]
    }
    resources: { id: number; title: string; icon: string; type: string[]; learners: string }[]
    mentorModal: {
      reviews: (n: number) => string
      education: string
      currentRole: string
      experience: string
      about: string
      expertise: string
      sampleBanner: string
      chatRegistered: string
      loginStudentChat: string
      chatAfterAccept: string
      loadingMessages: string
      noMessages: string
      you: string
      placeholderChat: string
      placeholderLogin: string
      send: string
      sending: string
    }
  }
  careerOptions: {
    back: string
    title: string
    jobOpportunities: string
    higherStudies: string
    bangladesh: string
    abroad: string
    entrepreneurship: string
    jobs: { id: string; title: string; points: string[] }[]
    bd: { id: string; title: string; points: string[] }[]
    abroadItems: { id: string; title: string; points: string[] }[]
    ent: { id: string; title: string; points: string[] }[]
  }
  mentorPage: {
    loginRequired: string
    goHome: string
    title: string
    subtitle: string
    backHome: string
    students: string
    studentsSub: string
    pending: string
    accept: string
    reject: string
    loadingConversations: string
    noConversations: string
    noMessages: string
    selectStudent: string
    chatWith: (name: string) => string
    selectFromLeft: string
    loadingMessages: string
    noMessagesThread: string
    replyPlaceholder: string
    selectFirst: string
    sending: string
    send: string
    studentMbti: (v: string) => string
  }
  auth: {
    welcomeBack: string
    welcomeBackSub: string
    dontHaveAccount: string
    signUpHere: string
    signUpTitle: string
    alreadyHaveAccount: string
    logInHere: string
    rememberMe: string
    forgotPassword: string
    loginWithFacebook: string
    loginWithGoogle: string
    signupWithFacebook: string
    signupWithGoogle: string
    loginTerms: string
    privacyPolicy: string
    termsConditions: string
    agreeToTerms: string
    receiveUpdates: string
    emailPlaceholder: string
    passwordPlaceholder: string
    fullNamePlaceholder: string
    joinUs: string
    signIn: string
    createAccount: string
    login: string
    register: string
    adminNote: string
    adminNoteBody: string
    userType: string
    student: string
    mentor: string
    admin: string
    fullName: string
    expertise: string
    zoomOptional: string
    meetOptional: string
    adminRole: string
    email: string
    password: string
    processing: string
    signInBtn: string
    createAccountBtn: string
    mentorSuccess: string
    mentorPending: string
    logout: string
    loginRegister: string
  }
  assessment: {
    loading: string
    careerAssessment: string
    questionOf: (cur: number, total: number) => string
    complete: string
    scaleHint: string
    agreeSide: string
    disagreeSide: string
    previous: string
    next: string
    submit: string
    analyzing: string
    errorTitle: string
    mbtiLabel: string
    mbtiSub: string
    interestsTitle: string
    careersTitle: string
    careersSub: (type: string) => string
    viewRecommendations: string
    hideRecommendations: string
    retake: string
    backHome: string
    likert: [string, string, string, string, string]
  }
}

const en: SiteMessages = {
  common: {
    language: "Language",
    english: "English",
    bangla: "বাংলা",
    guest: "Guest",
    loading: "Loading...",
  },
  nav: {
    home: "Home",
    exploreCareers: "Explore Careers",
    mentors: "Mentors",
    admin: "⚙️ Admin",
    mentorInbox: "💬 Mentor Inbox",
    toggleMenu: "Toggle menu",
    msgNotifications: "Message Notifications",
    noNewNotifications: "No new message notifications.",
    dashboard: "Dashboard",
    assessment: "Assessment",
    goals: "Goals",
    roadmap: "Roadmap",
    resources: "Resources",
    messages: "Messages",
    profile: "Profile",
    settings: "Settings",
  },
  home: {
    welcomeBadge: "Welcome to Career Leader!",
    heroTitleBefore: "Find Your",
    heroTitleHighlight: "Ideal Career",
    heroTitleAfter: "Path",
    heroSub:
      "Discover personalized career recommendations based on your personality, interests, and goals in just 5 minutes.",
    ctaAssessment: "🚀 Take Assessment Now",
    hello: name => `Hello, ${name}! 👋`,
    readyFuture: "Ready to discover your future?",
    cardAssessmentTitle: "Complete Assessment",
    cardAssessmentBody: "Take a 5-minute personality & interest test to find careers that fit you.",
    cardAssessmentCta: "Start Now",
    cardRecommendedTitle: "Recommended Careers",
    cardRecommendedBody: "Get personalized career suggestions based on your assessment.",
    cardRecommendedCta: "View Careers",
    cardProgressTitle: "Track Your Progress",
    cardProgressBody: "Monitor your skill development and career progress.",
    cardProgressView: "View",
    mbtiSectionTitle: "Your MBTI & Recommendations",
    mbtiSectionSub: "Your latest assessment result appears here.",
    mbtiMissing: "You have not completed the assessment yet.",
    takeAssessment: "Take Assessment",
    viewHomeRecommendations: "View Recommendations",
    hideHomeRecommendations: "Hide Recommendations",
    loadingRecommendations: "Loading recommendations...",
    noRecommendations: "No recommendations found for this MBTI yet.",
    careerPathTitle: "Career Path Preview",
    careerPathSub: "Pick a track to preview it, then open full guidance for step-by-step details.",
    tabJob: "💼 Job",
    tabHigher: "🎓 Higher Study",
    tabEnt: "🚀 Entrepreneurship",
    previewInterested: "✓ Interested",
    previewGuidance: "Full Guidance →",
    learningResources: "Learning Resources",
    seeAll: "See All →",
    resourceTypes: ["Courses", "Articles", "Videos"],
    learnersLabel: n => `👥 ${n} learners`,
    mentorsTrackTitle: "Mentors for this track",
    mentorsTrackSub: track =>
      `Showing mentors aligned with ${track}. Switch tabs in Career Path Preview above to see different mentors.`,
    mentorTrackJob: "Job paths",
    mentorTrackHigher: "Higher study paths",
    mentorTrackEnt: "Entrepreneurship",
    sample: "Sample",
    highlyRecommended: "⭐ Highly Recommended",
    viewProfile: "👁 View Profile",
    sampleProfileHint: "Sample profile — connect with registered mentors after they sign up.",
    loginToConnect: "Login to Connect",
    chatNow: "Chat Now",
    requestPending: "Request Pending",
    requestAgain: "Request Again",
    sending: "Sending...",
    requestToConnect: "Request to Connect",
    noMentors: "No active mentors available right now.",
    footerTagline: "Discover your ideal career path based on your personality and interests.",
    footerRights: "Career Leader © 2026. All rights reserved.",
    careerPreview: {
      job: [
        { title: "Software Engineer", subtitle: "Product, web, and platform development", icon: "💻", fit: 96 },
        { title: "Network Engineer", subtitle: "Infrastructure, cloud, and security", icon: "🌐", fit: 86 },
      ],
      higher: [
        { title: "Govt. Universities", subtitle: "Admission, requirements, and preparation", icon: "🏛️", fit: 88 },
        { title: "Scholarship (Abroad)", subtitle: "Eligibility, documents, and process", icon: "🎓", fit: 84 },
      ],
      ent: [
        { title: "Startup Foundation", subtitle: "How to begin and validate ideas", icon: "🚀", fit: 90 },
        { title: "Roles & Growth", subtitle: "Skills, challenges, and success strategy", icon: "📈", fit: 82 },
      ],
    },
    resources: [
      { id: 1, title: "Python Programming", icon: "🐍", type: ["Courses", "Articles", "Videos"], learners: "10K+" },
      { id: 2, title: "Web Development", icon: "🌐", type: ["Courses", "Articles", "Videos"], learners: "25K+" },
      { id: 3, title: "Mobile App Developer", icon: "📱", type: ["Courses", "Articles", "Videos"], learners: "15K+" },
    ],
    mentorModal: {
      reviews: n => `(${n} reviews)`,
      education: "Education",
      currentRole: "Current role",
      experience: "Experience",
      about: "About",
      expertise: "Expertise",
      sampleBanner:
        "Sample profile for this career track. Messaging and video links apply to registered mentors.",
      chatRegistered: "Chat is available with registered mentors after you connect.",
      loginStudentChat: "Login as a student to chat with this mentor.",
      chatAfterAccept: "Chat unlocks after mentor accepts your connection request.",
      loadingMessages: "Loading messages...",
      noMessages: "No messages yet. Start a conversation.",
      you: "You",
      placeholderChat: "Type your message...",
      placeholderLogin: "Login to chat",
      send: "Send",
      sending: "Sending...",
    },
  },
  careerOptions: {
    back: "← Back Home",
    title: "Career Options",
    jobOpportunities: "Job Opportunities",
    higherStudies: "Higher Studies",
    bangladesh: "Bangladesh",
    abroad: "Abroad",
    entrepreneurship: "Entrepreneurship",
    jobs: [
      {
        id: "gov",
        title: "Government Jobs",
        points: ["Job sectors", "Requirements", "Application process", "Preparation guidelines"],
      },
      {
        id: "pvt",
        title: "Private Jobs",
        points: ["Company types", "Required skills", "Job opportunities", "Career growth"],
      },
    ],
    bd: [
      {
        id: "gov-uni",
        title: "Govt. Universities",
        points: ["Admission process", "Requirements", "Preparation tips"],
      },
      {
        id: "pvt-uni",
        title: "Private Universities",
        points: ["Admission system", "Costs", "Facilities"],
      },
    ],
    abroadItems: [
      {
        id: "scholarship",
        title: "Scholarship",
        points: ["Types of scholarships", "Eligibility", "Application process"],
      },
      {
        id: "self",
        title: "Self-Finance",
        points: ["Cost estimation", "Visa process", "University selection"],
      },
    ],
    ent: [
      { id: "how", title: "How to Be an Entrepreneur", points: ["How to become an entrepreneur"] },
      { id: "roles", title: "Roles & Skills", points: ["Required skills", "Roles and responsibilities"] },
      { id: "chal", title: "Challenges & Success", points: ["Challenges and risks", "Success strategies"] },
    ],
  },
  mentorPage: {
    loginRequired: "Mentor login required.",
    goHome: "Go to Home",
    title: "Mentor Inbox",
    subtitle: "View and reply to students under your mentorship.",
    backHome: "Back Home",
    students: "Students",
    studentsSub: "Active mentorship conversations",
    pending: "Pending Requests",
    accept: "Accept",
    reject: "Reject",
    loadingConversations: "Loading conversations...",
    noConversations: "No student conversations yet.",
    noMessages: "No messages",
    selectStudent: "Select a student",
    chatWith: name => `Chat with ${name}`,
    selectFromLeft: "Choose a student conversation from the left.",
    loadingMessages: "Loading messages...",
    noMessagesThread: "No messages in this conversation.",
    replyPlaceholder: "Reply to student...",
    selectFirst: "Select a student first",
    sending: "Sending...",
    send: "Send",
    studentMbti: v => `Student MBTI: ${v}`,
  },
  auth: {
    welcomeBack: "Welcome back! 👋",
    welcomeBackSub: "Log in to Career Leader",
    dontHaveAccount: "Don't have an account?",
    signUpHere: "Sign up here.",
    signUpTitle: "Sign up to Career Leader, we'd be stoked to have you! 🎉",
    alreadyHaveAccount: "Already have an account?",
    logInHere: "Log in here.",
    rememberMe: "Remember me",
    forgotPassword: "Forgot password?",
    loginWithFacebook: "Login with Facebook",
    loginWithGoogle: "Login with Google",
    signupWithFacebook: "Signup with Facebook",
    signupWithGoogle: "Signup with Google",
    loginTerms: "By logging in, you're agreeing to Career Leader's",
    privacyPolicy: "privacy policy",
    termsConditions: "terms & conditions",
    agreeToTerms: "I agree to the privacy policy & terms & conditions",
    receiveUpdates: "Receive updates, competitions and special Rewards offers. Unsubscribe anytime.",
    emailPlaceholder: "Email address*",
    passwordPlaceholder: "Password*",
    fullNamePlaceholder: "Full name*",
    joinUs: "Join Us",
    signIn: "Sign in to your account",
    createAccount: "Create a new account",
    login: "Login",
    register: "Register",
    adminNote: "ℹ️ Admin accounts",
    adminNoteBody: "are managed by system administrators only.",
    userType: "User Type",
    student: "👨‍🎓 Student",
    mentor: "👨‍🏫 Mentor",
    admin: "👨‍💼 Admin",
    fullName: "Full Name",
    expertise: "Expertise",
    zoomOptional: "Zoom Link (optional)",
    meetOptional: "Google Meet Link (optional)",
    adminRole: "Admin Role",
    email: "Email Address",
    password: "Password",
    processing: "Processing...",
    signInBtn: "Sign In",
    createAccountBtn: "Create Account",
    mentorSuccess: "✅ Account created successfully!",
    mentorPending: "⚠️ Your mentor account will be inactive until approved by an admin.",
    logout: "Logout",
    loginRegister: "Login / Register",
  },
  assessment: {
    loading: "Loading assessment questions...",
    careerAssessment: "Career Assessment",
    questionOf: (cur, total) => `Question ${cur} of ${total}`,
    complete: "Complete",
    scaleHint: "Scale: Strongly Disagree to Strongly Agree",
    agreeSide: "Agree side:",
    disagreeSide: "Disagree side:",
    previous: "← Previous",
    next: "Next →",
    submit: "🎯 Submit Assessment",
    analyzing: "⏳ Analyzing...",
    errorTitle: "❌ Error Processing Results",
    mbtiLabel: "Your MBTI Personality Type",
    mbtiSub:
      "Based on your answers, discover your unique personality profile and ideal career paths.",
    interestsTitle: "Your Key Interests",
    careersTitle: "🎯 Recommended Careers",
    careersSub: type => `Perfect career paths for personality type ${type}`,
    viewRecommendations: "Show Recommendations",
    hideRecommendations: "Hide Recommendations",
    retake: "🔄 Retake Assessment",
    backHome: "← Back Home",
    likert: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
  },
}

const bn: SiteMessages = {
  common: {
    language: "ভাষা",
    english: "English",
    bangla: "বাংলা",
    guest: "গেস্ট",
    loading: "লোড হচ্ছে...",
  },
  nav: {
    home: "হোম",
    exploreCareers: "ক্যারিয়ার এক্সপ্লোর",
    mentors: "মেন্টর",
    admin: "⚙️ অ্যাডমিন",
    mentorInbox: "💬 মেন্টর ইনবক্স",
    toggleMenu: "মেনু খুলুন",
    msgNotifications: "মেসেজ নোটিফিকেশন",
    noNewNotifications: "নতুন কোনো মেসেজ নোটিফিকেশন নেই।",
    dashboard: "ড্যাশবোর্ড",
    assessment: "অ্যাসেসমেন্ট",
    goals: "গোলস",
    roadmap: "রোডম্যাপ",
    resources: "লার্নিং রিসোর্স",
    messages: "মেসেজ",
    profile: "প্রোফাইল",
    settings: "সেটিংস",
  },
  home: {
    welcomeBadge: "ক্যারিয়ার লিডারে স্বাগতম!",
    heroTitleBefore: "আপনার",
    heroTitleHighlight: "সঠিক ক্যারিয়ার",
    heroTitleAfter: "পথ খুঁজে নিন",
    heroSub:
      "মাত্র ৫ মিনিটে আপনার পার্সোনালিটি, আগ্রহ আর গোলের ওপর ভিত্তি করে পার্সোনাল ক্যারিয়ার সাজেশন পান।",
    ctaAssessment: "🚀 এখনই অ্যাসেসমেন্ট দিন",
    hello: name => `হ্যালো, ${name}! 👋`,
    readyFuture: "আপনার ভবিষ্যৎ পরিকল্পনা করতে প্রস্তুত?",
    cardAssessmentTitle: "অ্যাসেসমেন্ট শেষ করুন",
    cardAssessmentBody:
      "৫ মিনিটের পার্সোনালিটি আর আগ্রহের টেস্ট দিয়ে আপনার জন্য সেরা ক্যারিয়ার খুঁজুন।",
    cardAssessmentCta: "শুরু করুন",
    cardRecommendedTitle: "সাজেস্টেড ক্যারিয়ার",
    cardRecommendedBody: "অ্যাসেসমেন্টের ওপর ভিত্তি করে আপনার জন্য সেরা ক্যারিয়ার সাজেশন পান।",
    cardRecommendedCta: "ক্যারিয়ার দেখুন",
    cardProgressTitle: "প্রোগ্রেস ট্র্যাক করুন",
    cardProgressBody: "আপনার স্কিল আর ক্যারিয়ারের প্রোগ্রেস নিয়মিত দেখুন।",
    cardProgressView: "দেখুন",
    mbtiSectionTitle: "আপনার MBTI ও সাজেশন",
    mbtiSectionSub: "আপনার সর্বশেষ অ্যাসেসমেন্টের রেজাল্ট এখানে দেখা যাবে।",
    mbtiMissing: "আপনি এখনো অ্যাসেসমেন্ট দেননি।",
    takeAssessment: "অ্যাসেসমেন্ট দিন",
    viewHomeRecommendations: "সাজেশন দেখুন",
    hideHomeRecommendations: "সাজেশন লুকান",
    loadingRecommendations: "সাজেশন লোড হচ্ছে...",
    noRecommendations: "এই MBTI-এর জন্য এখনো কোনো সাজেশন পাওয়া যায়নি।",
    careerPathTitle: "ক্যারিয়ার পাথ প্রিভিউ",
    careerPathSub:
      "যেকোনো একটা ট্র্যাক বেছে নিন, তারপর বিস্তারিত ধাপ জানতে পুরো গাইড দেখুন।",
    tabJob: "💼 চাকরি",
    tabHigher: "🎓 উচ্চশিক্ষা",
    tabEnt: "🚀 উদ্যোক্তা",
    previewInterested: "✓ আগ্রহী",
    previewGuidance: "বিস্তারিত গাইড →",
    learningResources: "লার্নিং রিসোর্স",
    seeAll: "সব দেখুন →",
    resourceTypes: ["কোর্স", "আর্টিকেল", "ভিডিও"],
    learnersLabel: n => `👥 ${n} শিক্ষার্থী`,
    mentorsTrackTitle: "এই ট্র্যাকের মেন্টর",
    mentorsTrackSub: track =>
      `${track} অনুযায়ী মেন্টর দেখানো হচ্ছে। অন্য মেন্টর দেখতে উপরের ক্যারিয়ার পাথের ট্যাব বদলান।`,
    mentorTrackJob: "চাকরির পথ",
    mentorTrackHigher: "উচ্চশিক্ষার পথ",
    mentorTrackEnt: "উদ্যোক্তা",
    sample: "স্যাম্পল",
    highlyRecommended: "⭐ হাইলি রেকমেন্ডেড",
    viewProfile: "👁 প্রোফাইল দেখুন",
    sampleProfileHint:
      "স্যাম্পল প্রোফাইল — রেজিস্টার্ড মেন্টরদের সাথে কানেক্ট করতে তারা সাইন আপ করার পর রিকোয়েস্ট পাঠান।",
    loginToConnect: "কানেক্ট করতে লগইন করুন",
    chatNow: "চ্যাট করুন",
    requestPending: "রিকোয়েস্ট পেন্ডিং",
    requestAgain: "আবার রিকোয়েস্ট পাঠান",
    sending: "পাঠানো হচ্ছে...",
    requestToConnect: "কানেক্ট রিকোয়েস্ট",
    noMentors: "এখন কোনো অ্যাক্টিভ মেন্টর নেই।",
    footerTagline:
      "আপনার পার্সোনালিটি আর আগ্রহের ওপর ভিত্তি করে সঠিক ক্যারিয়ার পথ খুঁজে নিন।",
    footerRights: "ক্যারিয়ার লিডার © ২০২৬। সর্বস্বত্ব সংরক্ষিত।",
    careerPreview: {
      job: [
        { title: "সফটওয়্যার ইঞ্জিনিয়ার", subtitle: "প্রোডাক্ট, ওয়েব ও প্ল্যাটফর্ম ডেভেলপমেন্ট", icon: "💻", fit: 96 },
        { title: "নেটওয়ার্ক ইঞ্জিনিয়ার", subtitle: "ইনফ্রাস্ট্রাকচার, ক্লাউড ও সিকিউরিটি", icon: "🌐", fit: 86 },
      ],
      higher: [
        { title: "পাবলিক বিশ্ববিদ্যালয়", subtitle: "ভর্তি, যোগ্যতা ও প্রস্তুতি", icon: "🏛️", fit: 88 },
        { title: "স্কলারশিপ (বিদেশ)", subtitle: "যোগ্যতা, কাগজপত্র ও আবেদন", icon: "🎓", fit: 84 },
      ],
      ent: [
        { title: "স্টার্টআপের শুরু", subtitle: "ব্যবসা শুরু ও আইডিয়া যাচাই", icon: "🚀", fit: 90 },
        { title: "রোল ও গ্রোথ", subtitle: "স্কিল, চ্যালেঞ্জ ও সাফল্যের কৌশল", icon: "📈", fit: 82 },
      ],
    },
    resources: [
      { id: 1, title: "পাইথন প্রোগ্রামিং", icon: "🐍", type: ["কোর্স", "আর্টিকেল", "ভিডিও"], learners: "১০হাজার+" },
      { id: 2, title: "ওয়েব ডেভেলপমেন্ট", icon: "🌐", type: ["কোর্স", "আর্টিকেল", "ভিডিও"], learners: "২৫হাজার+" },
      { id: 3, title: "মোবাইল অ্যাপ ডেভেলপার", icon: "📱", type: ["কোর্স", "আর্টিকেল", "ভিডিও"], learners: "১৫হাজার+" },
    ],
    mentorModal: {
      reviews: n => `(${n} রিভিউ)`,
      education: "শিক্ষা",
      currentRole: "বর্তমান পদবি",
      experience: "এক্সপেরিয়েন্স",
      about: "সম্পর্কে",
      expertise: "স্কিলস",
      sampleBanner:
        "এই ক্যারিয়ার ট্র্যাকের জন্য স্যাম্পল প্রোফাইল। মেসেজ ও ভিডিও লিংক শুধু রেজিস্টার্ড মেন্টরদের জন্য।",
      chatRegistered: "রেজিস্টার্ড মেন্টরদের সাথে কানেক্ট হওয়ার পর চ্যাট করা যাবে।",
      loginStudentChat: "এই মেন্টরের সাথে চ্যাট করতে স্টুডেন্ট হিসেবে লগইন করুন।",
      chatAfterAccept: "মেন্টর রিকোয়েস্ট অ্যাকসেপ্ট করলে চ্যাট শুরু হবে।",
      loadingMessages: "মেসেজ লোড হচ্ছে...",
      noMessages: "এখনো কোনো মেসেজ নেই। কথা বলা শুরু করুন।",
      you: "আপনি",
      placeholderChat: "মেসেজ লিখুন...",
      placeholderLogin: "চ্যাটে লগইন করুন",
      send: "পাঠান",
      sending: "পাঠানো হচ্ছে...",
    },
  },
  careerOptions: {
    back: "← হোম পেজ",
    title: "ক্যারিয়ার অপশন",
    jobOpportunities: "চাকরির সুযোগ",
    higherStudies: "উচ্চশিক্ষা",
    bangladesh: "বাংলাদেশ",
    abroad: "বিদেশ",
    entrepreneurship: "উদ্যোক্তা",
    jobs: [
      {
        id: "gov",
        title: "সরকারি চাকরি",
        points: ["সেক্টর", "যোগ্যতা", "আবেদন প্রক্রিয়া", "প্রস্তুতির গাইড"],
      },
      {
        id: "pvt",
        title: "বেসরকারি চাকরি",
        points: ["কোম্পানির ধরন", "প্রয়োজনীয় স্কিল", "সুযোগ", "ক্যারিয়ার গ্রোথ"],
      },
    ],
    bd: [
      {
        id: "gov-uni",
        title: "পাবলিক বিশ্ববিদ্যালয়",
        points: ["ভর্তি প্রক্রিয়া", "যোগ্যতা", "প্রস্তুতির টিপস"],
      },
      {
        id: "pvt-uni",
        title: "প্রাইভেট বিশ্ববিদ্যালয়",
        points: ["ভর্তি সিস্টেম", "খরচ", "সুবিধা"],
      },
    ],
    abroadItems: [
      {
        id: "scholarship",
        title: "স্কলারশিপ",
        points: ["স্কলারশিপের ধরন", "যোগ্যতা", "আবেদন প্রক্রিয়া"],
      },
      {
        id: "self",
        title: "সেলফ ফান্ডিং",
        points: ["খরচের হিসাব", "ভিসা প্রসেস", "বিশ্ববিদ্যালয় বাছাই"],
      },
    ],
    ent: [
      { id: "how", title: "উদ্যোক্তা হওয়ার উপায়", points: ["শুরু করার ধাপ"] },
      { id: "roles", title: "রোল ও স্কিল", points: ["প্রয়োজনীয় স্কিল", "দায়িত্ব"] },
      { id: "chal", title: "চ্যালেঞ্জ ও সাফল্য", points: ["চ্যালেঞ্জ ও রিস্ক", "সফল হওয়ার কৌশল"] },
    ],
  },
  mentorPage: {
    loginRequired: "মেন্টর হিসেবে লগইন করতে হবে।",
    goHome: "হোম পেজে যান",
    title: "মেন্টর ইনবক্স",
    subtitle: "আপনার স্টুডেন্টদের মেসেজ দেখুন আর রিপ্লাই দিন।",
    backHome: "হোম পেজে যান",
    students: "স্টুডেন্ট",
    studentsSub: "অ্যাক্টিভ মেন্টরশিপ চ্যাট",
    pending: "পেন্ডিং রিকোয়েস্ট",
    accept: "অ্যাকসেপ্ট",
    reject: "বাতিল",
    loadingConversations: "চ্যাট লোড হচ্ছে...",
    noConversations: "এখনো কোনো চ্যাট নেই।",
    noMessages: "কোনো মেসেজ নেই",
    selectStudent: "একজন স্টুডেন্ট সিলেক্ট করুন",
    chatWith: name => `${name}-এর সাথে চ্যাট`,
    selectFromLeft: "বাম দিক থেকে একজন স্টুডেন্ট সিলেক্ট করুন।",
    loadingMessages: "মেসেজ লোড হচ্ছে...",
    noMessagesThread: "এই চ্যাটে কোনো মেসেজ নেই।",
    replyPlaceholder: "স্টুডেন্টকে রিপ্লাই দিন...",
    selectFirst: "আগে একজন স্টুডেন্ট সিলেক্ট করুন",
    sending: "পাঠানো হচ্ছে...",
    send: "পাঠান",
    studentMbti: v => `স্টুডেন্টের MBTI: ${v}`,
  },
  auth: {
    welcomeBack: "আবার স্বাগতম! 👋",
    welcomeBackSub: "ক্যারিয়ার লিডারে লগইন করুন",
    dontHaveAccount: "অ্যাকাউন্ট নেই?",
    signUpHere: "এখানে সাইন আপ করুন।",
    signUpTitle: "ক্যারিয়ার লিডারে সাইন আপ করুন, আপনাকে পেয়ে আমরা আনন্দিত! 🎉",
    alreadyHaveAccount: "আগে থেকেই অ্যাকাউন্ট আছে?",
    logInHere: "এখানে লগইন করুন।",
    rememberMe: "আমাকে মনে রাখুন",
    forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
    loginWithFacebook: "ফেসবুক দিয়ে লগইন",
    loginWithGoogle: "গুগল দিয়ে লগইন",
    signupWithFacebook: "ফেসবুক দিয়ে সাইনআপ",
    signupWithGoogle: "গুগল দিয়ে সাইনআপ",
    loginTerms: "লগইন করলে আপনি ক্যারিয়ার লিডারের",
    privacyPolicy: "প্রাইভেসি পলিসি",
    termsConditions: "শর্তাবলী ও নিয়মের সাথে একমত হচ্ছেন",
    agreeToTerms: "আমি প্রাইভেসি পলিসি এবং শর্তাবলীতে একমত",
    receiveUpdates: "আপডেট, প্রতিযোগিতা এবং বিশেষ পুরস্কারের অফার পেতে চাই। যেকোনো সময় আনসাবস্ক্রাইব করতে পারবেন।",
    emailPlaceholder: "ইমেইল ঠিকানা*",
    passwordPlaceholder: "পাসওয়ার্ড*",
    fullNamePlaceholder: "পুরো নাম*",
    joinUs: "যোগ দিন",
    signIn: "আপনার অ্যাকাউন্টে সাইন ইন করুন",
    createAccount: "নতুন অ্যাকাউন্ট তৈরি করুন",
    login: "লগইন",
    register: "রেজিস্টার",
    adminNote: "ℹ️ অ্যাডমিন অ্যাকাউন্ট",
    adminNoteBody: "শুধুমাত্র সিস্টেম অ্যাডমিনদের জন্য।",
    userType: "অ্যাকাউন্টের ধরন",
    student: "👨‍🎓 স্টুডেন্ট",
    mentor: "👨‍🏫 মেন্টর",
    admin: "👨‍💼 অ্যাডমিন",
    fullName: "পুরো নাম",
    expertise: "স্কিলস",
    zoomOptional: "জুম লিংক (অপশনাল)",
    meetOptional: "গুগল মিট লিংক (অপশনাল)",
    adminRole: "অ্যাডমিন রোল",
    email: "ইমেইল",
    password: "পাসওয়ার্ড",
    processing: "প্রসেস হচ্ছে...",
    signInBtn: "সাইন ইন",
    createAccountBtn: "অ্যাকাউন্ট তৈরি করুন",
    mentorSuccess: "✅ অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!",
    mentorPending: "⚠️ অ্যাডমিন অ্যাপ্রুভ না করা পর্যন্ত মেন্টর অ্যাকাউন্ট ইনঅ্যাক্টিভ থাকবে।",
    logout: "লগআউট",
    loginRegister: "লগইন / রেজিস্টার",
  },
  assessment: {
    loading: "অ্যাসেসমেন্টের প্রশ্ন লোড হচ্ছে...",
    careerAssessment: "ক্যারিয়ার অ্যাসেসমেন্ট",
    questionOf: (cur, total) => `প্রশ্ন ${cur} / ${total}`,
    complete: "সম্পন্ন",
    scaleHint: "স্কেল: একদমই একমত নই থেকে পুরোপুরি একমত",
    agreeSide: "একমত দিক:",
    disagreeSide: "ভিন্নমত দিক:",
    previous: "← আগের প্রশ্ন",
    next: "পরের প্রশ্ন →",
    submit: "🎯 অ্যাসেসমেন্ট জমা দিন",
    analyzing: "⏳ অ্যানালাইজ হচ্ছে...",
    errorTitle: "❌ রেজাল্ট প্রসেস করতে সমস্যা হয়েছে",
    mbtiLabel: "আপনার MBTI পার্সোনালিটি টাইপ",
    mbtiSub: "আপনার উত্তরের ওপর ভিত্তি করে আপনার পার্সোনালিটি আর উপযুক্ত ক্যারিয়ার পথ জানুন।",
    interestsTitle: "আপনার মূল আগ্রহ",
    careersTitle: "🎯 সাজেস্টেড ক্যারিয়ার",
    careersSub: type => `${type} টাইপের জন্য উপযুক্ত ক্যারিয়ার`,
    viewRecommendations: "সাজেশন দেখুন",
    hideRecommendations: "সাজেশন লুকান",
    retake: "🔄 আবার অ্যাসেসমেন্ট দিন",
    backHome: "← হোম পেজে ফিরুন",
    likert: ["একদমই একমত নই", "একমত নই", "নিরপেক্ষ", "একমত", "পুরোপুরি একমত"],
  },
}

export const siteI18n: Record<SiteLang, SiteMessages> = { en, bn }

export function getSiteMessages(lang: SiteLang): SiteMessages {
  return siteI18n[lang] ?? siteI18n.en
}
