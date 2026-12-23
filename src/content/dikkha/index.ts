import type { Lang } from "./lang.ts"
import type { CheckoutCopy } from "@/components/checkout/brand"

// English is the complete source and defines the shape. Bangla may be partial:
// any key missing in `bn` falls back to the English text, so an English
// placeholder ships until the Bangla is supplied.
const checkout: CheckoutCopy = {
  title: "Buy Coins",
  account: "Coins will be added to {name}'s Dikkha account.",
  pickPackage: "Choose a Coin package",
  coins: "{coins} Coins",
  bonus: "includes {bonus} bonus Coins",
  partnerLine: "Payment goes to our partner Apon Bazaar's verified bKash merchant account.",
  scanQr: "Scan the QR code in the bKash app, or send the exact amount to the merchant number.",
  qrAlt: "bKash QR code",
  merchantNumber: "Merchant number",
  orderCode: "Order code",
  payBefore: "Pay before {time}.",
  payHint: "After you pay, enter the TrxID from the bKash message. A parent can pay from a different bKash number.",
  trxLabel: "bKash TrxID",
  payerLabel: "bKash number you paid from",
  submit: "I have paid",
  changePackage: "Choose a different package",
  openOrder: "You already have an unpaid order, shown here. For a different pack, use the link at the bottom.",
  expiredTitle: "This order expired",
  expiredBody: "If you have not paid, nothing was charged. If you already sent money, do not pay again. Keep your TrxID.",
  newOrder: "Start a new order",
  doneAddedTitle: "Your Coins are added",
  doneAddedBody: "The Coins are in your balance. We are still checking your payment.",
  donePendingTitle: "We have your payment",
  donePendingBody: "Your Coins will be added once we verify the payment.",
  balance: "Balance: {coins} Coins",
  backHome: "Back to Dikkha",
  loading: "Loading...",
  step: "Step {n}/3",
  balanceNow: "You have {coins} Coins",
  suggested: "Suggested",
  continue: "৳{amount} · Continue",
  once: "One payment. Nothing renews by itself.",
  copy: "Copy",
  copied: "Copied",
  heads: { packs: "Take only what you need", pay: "Check once before you pay", added: "Your Coins are in your account", pending: "We are checking the payment", expired: "Time ran out" },
  retry: "Try again",
  errors: {
    invalidPayer: "Enter the bKash number you paid from, like 01XXXXXXXXX.",
    invalidTrx: "That TrxID does not look right. Check the bKash message and try again.",
    duplicateTrx: "This TrxID has already been used.",
    paymentInProgress: "You already have a payment waiting to be verified.",
    tooManyAttempts: "Too many tries. Wait a while and try again.",
    orderNotOpen: "That order is already closed.",
    orderNotFound: "We could not find that order.",
    invalidPackage: "That package is not available. Choose another.",
    payNotReady: "Payment is not ready yet. Please do not send any money. Try again later.",
    network: "No connection. Check your internet and try again.",
    generic: "Something went wrong. Try again.",
  },
}

export const en = {
  brand: "Dikkha",
  lang: { switchTo: "বাংলা", switchLabel: "Switch to Bangla" },
  footer: { privacy: "Privacy", terms: "Terms", privacyFull: "Privacy policy", termsFull: "Terms of use", deleteAccount: "Delete account", policies: "Policies", tagline: "An AI study app for SSC students, in Bangla." },
  meta: {
    title: "Dikkha: AI study assistant in Bangla for Class 9–10 (SSC 2027)",
    description: "Dikkha explains your Class 9–10 NCTB book in Bangla, chapter by chapter, with practice and model tests. Built for SSC 2027. Start free.",
    ogAlt: "Dikkha, the AI study assistant, with Baghu",
  },
  nav: { how: "How Dikkha teaches", map: "Chapter map", today: "Today", prices: "Pricing", parents: "Parents", account: "Log in / Sign up", buyCoins: "Buy Coins" },
  checkout,
  home: {
    hero: {
      eyebrow: "For SSC 2027",
      daysLeft: "{n} days left",
      // One entry per line of the headline; `highlight` is the green one.
      title: ["Stuck while studying?", "Get it from", "your own book."],
      highlight: 2,
      body: "Explanations that follow your NCTB book, chapter by chapter. Dikkha sets your tasks each day, and you can see exactly where your preparation stands.",
      playLabel: "Get Dikkha on Google Play",
      buy: "Have the app? Sign in to buy Coins",
    },
    ask: { kicker: "Bangla, English, or both?", title: "Ask it however it comes to you", label: "Sample student questions" },
    story: {
      kicker: "What happens when you get stuck",
      title: "From question to answer, from answer to marks",
      steps: [
        { n: "1 · In the book", title: "Stuck on a line? Ask right there", body: "Select the line and tap Explain. You never have to leave the book." },
        { n: "2 · With a photo", title: "Snap a question, understand it step by step", body: "From your textbook or a guide, it doesn't matter. Every step gets explained." },
        { n: "3 · In Chat", title: "Answers in your book's own language", body: "You also see which chapter and Topic the answer came from." },
        { n: "4 · On your paper", title: "Write it, photograph it, see your marks", body: "Answer a CQ on paper. Dikkha shows, point by point, where you earned and lost marks." },
      ],
    },
    style: { kicker: "Your way", title: "Same problem, explained the way you like", lead: "Pick from a few samples at the start. Dikkha then explains things the way that works for you." },
    map: { kicker: "Where I stand", title: "Your whole syllabus, on one map", lead: "A bigger box means more marks in the board exam. The colours show what's strong and what needs more time." },
    today: {
      kicker: "Today",
      title: "No more wondering what to study",
      lead: "Tasks picked for you every day, with the reason each one matters. Try ticking them yourself.",
      habits: [
        { title: "At your own pace", body: "Light, normal or more. You choose your daily load." },
        { title: "Reminders on time", body: "Pick the time that suits you to study." },
        { title: "Streaks and Coins", body: "Study in a row to grow your Streak, and earn Coins when you finish." },
      ],
    },
    features: {
      kicker: "There's more",
      title: "From studying to the exam, in one place",
      items: [
        { icon: "Mb", name: "Mistake book", body: "Wrong answers come back on time, and leave after two right in a row." },
        { icon: "Mt", name: "Model test", body: "Timed like the real exam. You see marks, never a guessed GPA." },
        { icon: "Bq", name: "Board Questions", body: "Past board questions, sorted by chapter. Practice is always free." },
        { icon: "Su", name: "Suggestion", body: "Important topics for your exam year, by chapter." },
        { icon: "In", name: "Infographics", body: "A Topic at a glance, as a visual summary." },
        { icon: "Fc", name: "Flashcards", body: "Make cards from the part you want to remember." },
        { icon: "f", name: "Formula Sheet", body: "The syllabus formulas, with plain explanations." },
        { icon: "Kh", name: "Your Khata", body: "Notes, saved answers and quiz history, all in one place." },
      ],
    },
    groups: {
      kicker: "Study Group",
      title: "Whichever group you're in",
      lead: "Your subjects and chapters follow your group. Everything is laid out by chapter, just like your book.",
    },
    prices: {
      pack: "{coins} Coins",
      bonus: "+{bonus} bonus",
      payNoteSoon: "Coin packs will be available on this website soon. You will pay with bKash.",
    },
    parents: {
      kicker: "For parents",
      title: "See how far their preparation has come, every week",
      points: [
        { title: "A weekly SMS report", body: "How many days your child studied and how preparation is going, in plain words." },
        { title: "Chat is never shown", body: "A student's questions stay their own." },
        { title: "Coins go to your child's account", body: "Pay with your bKash, and the Coins are added to your child's account.", bodySoon: "Soon you can pay with your bKash here, and the Coins go to your child's account." },
      ],
      smsLabel: "Sample SMS · Friday",
      sms: "Dikkha: Rafi studied 5 days this week. Readiness is 54%, up 3% from last week.",
    },
    faq: {
      kicker: "FAQ",
      title: "What you might ask",
      items: [
        { q: "What is Dikkha?", a: "An AI study app for SSC students. It explains your NCTB book in Bangla, chapter by chapter, with practice and model tests." },
        { q: "Which classes and groups is it for?", a: "Class 9 and 10 students in Science, Business Studies and Humanities." },
        { q: "Is Dikkha free?", a: "Today's tasks and practice are always free. AI help is free up to a weekly amount, then it uses Coins." },
        { q: "What are Coins, and how do I buy them?", a: "Coins pay for AI features after your weekly free amount. You can buy them in the app, or on this website with bKash.", aSoon: "Coins pay for AI features after your weekly free amount. Buying them on this website with bKash is coming soon." },
        { q: "Are app and website accounts separate?", a: "No. One account and the same Coins. Sign in here the way you do in the app." },
        { q: "Can my parent see my Chat?", a: "No. Their report only shows study progress, never Chat." },
        { q: "Which phones does it run on?", a: "Android phones. It is built with low-cost Android phones in mind." },
      ],
    },
    cta: { title: "Next time you're stuck, open Dikkha", body: "Get the app and start free with practice.", foxAlt: "Professor Foxie" },
  },
  auth: {
    signIn: "Sign in",
    signOut: "Sign out",
    title: "Sign in with your Dikkha account",
    heads: { signin: "Sign in with your app account", code: "We sent a code to your phone" },
    phoneLabel: "Mobile number",
    sendCode: "Send code",
    otpLabel: "Code from the SMS",
    verify: "Verify",
    sendAgain: "Send the code again",
    sendAgainIn: "Send again in {n}s",
    changeNumber: "Use a different number",
    needsSetupTitle: "Finish setup in the app first",
    needsSetupBody: "Your Dikkha account is not set up yet. Open the Dikkha app, finish setup, then come back to buy Coins.",
    getApp: "Get the app",
    or: "or",
    errors: {
      invalidPhone: "Enter a valid Bangladesh mobile number, like 01XXXXXXXXX.",
      invalidOtp: "That code is not right. Check the SMS and try again.",
      otpExpired: "That code has expired. Send a new one.",
      otpLocked: "Too many wrong codes. Wait a while and try again.",
      tooManyRequests: "Too many tries. Wait a while and try again.",
      smsFailed: "We could not send the SMS. Try again in a moment.",
      googleFailed: "Google sign-in did not work. Try again or use your mobile number.",
      googleUnavailable: "Google sign-in is not available right now. Use your mobile number instead.",
      network: "No connection. Check your internet and try again.",
      generic: "Something went wrong. Try again.",
    },
  },
}

export type Content = typeof en
type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] }

// "গোপনীয়তা ও শর্ত" (Privacy and terms) is the only footer wording in the app copy deck.
export const bn: DeepPartial<Content> = {
  lang: { switchTo: "English", switchLabel: "ইংরেজিতে দেখো" },
  footer: { privacy: "গোপনীয়তা", terms: "শর্ত", privacyFull: "গোপনীয়তা নীতি", termsFull: "ব্যবহারের শর্তাবলি", deleteAccount: "অ্যাকাউন্ট মুছে ফেলো", policies: "নীতি", tagline: "SSC পরীক্ষার্থীদের জন্য বাংলায় AI স্টাডি অ্যাপ।" },
  meta: {
    title: "Dikkha: SSC ২০২৭-এর জন্য বাংলায় AI পড়ার সহকারী",
    description: "তোমার বইয়ের অধ্যায় ধরে বাংলায় ব্যাখ্যা, প্র্যাকটিস আর মডেল টেস্ট। ক্লাস ৯–১০, SSC ২০২৭। বিনামূল্যে শুরু করো।",
    ogAlt: "Dikkha: AI পড়ার সহকারী, সঙ্গে বাঘু",
  },
  nav: { how: "Dikkha যেভাবে শেখায়", map: "চ্যাপ্টার ম্যাপ", today: "আজকের কাজ", prices: "প্রাইসিং", parents: "অভিভাবক", account: "লগইন / সাইন আপ", buyCoins: "কয়েন কেনো" },
  home: {
    hero: {
      eyebrow: "SSC ২০২৭-এর জন্য",
      daysLeft: "{n} দিন বাকি",
      title: ["পড়ায় আটকে গেছ?", "তোমার বই থেকেই", "বুঝে নাও।"],
      highlight: 1,
      body: "NCTB বইয়ের অধ্যায় ধরে বাংলায় ব্যাখ্যা। প্রতিদিন কী পড়বে, Dikkha সাজিয়ে দেয়। প্রস্তুতি কতদূর, সেটাও দেখতে পাবে।",
      playLabel: "Google Play থেকে Dikkha নামাও",
      buy: "অ্যাপ আছে? সাইন ইন করে কয়েন কেনো",
    },
    ask: { kicker: "বাংলা, English, না মিশিয়ে?", title: "যেভাবে মাথায় আসে, সেভাবেই জিজ্ঞেস করো", label: "শিক্ষার্থীর নমুনা প্রশ্ন" },
    story: {
      kicker: "আটকে গেলে যা হয়",
      title: "প্রশ্ন থেকে উত্তর, উত্তর থেকে নম্বর",
      steps: [
        { n: "১ · বইয়ের লাইনে", title: "যে লাইনে আটকে যাও, সেখানেই জিজ্ঞেস করো", body: "লাইনটা বেছে নাও, “ব্যাখ্যা করো” চাপো। বই ছেড়ে কোথাও যেতে হবে না।" },
        { n: "২ · ছবি তুলে", title: "প্রশ্নের ছবি তোলো, ধাপে ধাপে বুঝে নাও", body: "বইয়ের অঙ্ক বা গাইডের প্রশ্ন, যাই হোক। প্রতিটি ধাপ বুঝিয়ে দেবে।" },
        { n: "৩ · চ্যাটে", title: "উত্তর আসে তোমার বইয়ের ভাষায়", body: "কোন অধ্যায়ের কোন টপিক থেকে এলো, সেটাও দেখতে পাবে।" },
        { n: "৪ · খাতার ছবিতে", title: "লিখে ছবি দাও, নম্বর দেখো", body: "CQ কাগজে লেখো। কোথায় নম্বর পেলে আর কোথায় হারালে, পয়েন্ট ধরে দেখাবে।" },
      ],
    },
    style: { kicker: "তোমার মতো করে", title: "একই অঙ্ক, তোমার পছন্দের ব্যাখ্যায়", lead: "শুরুতে কয়েকটি উদাহরণ থেকে বেছে নাও কোনটা তোমার মাথায় ভালো ঢোকে। Dikkha সেভাবেই বোঝাবে।" },
    map: { kicker: "আমার প্রস্তুতি কোথায়", title: "পুরো সিলেবাস, এক নজরে, এক ম্যাপে", lead: "বড় ঘর মানে বোর্ডে বেশি নম্বর। কোন অধ্যায় ভালোভাবে পারো আর কোনটায় আরও সময় দরকার, রঙ দেখেই বুঝবে।" },
    today: {
      kicker: "আজকের কাজ",
      title: "কী পড়ব, এই চিন্তাটা আর নেই",
      lead: "প্রতিদিন তোমার জন্য বাছাই করা কাজ, আর কেন সেটা আজ দরকার তার কারণও। কাজগুলো নিজে টিক দিয়ে দেখো।",
      habits: [
        { title: "নিজের গতিতে", body: "হালকা, স্বাভাবিক না বেশি, রোজের কাজ তুমিই ঠিক করো।" },
        { title: "সময়মতো মনে করিয়ে দেবে", body: "যে সময়ে পড়তে সুবিধা, সেই সময়টা বেছে নাও।" },
        { title: "স্ট্রিক আর কয়েন", body: "টানা পড়লে স্ট্রিক বাড়ে, সব কাজ শেষে কয়েন উপহার।" },
      ],
    },
    features: {
      kicker: "আরও যা পাবে",
      title: "পড়া থেকে পরীক্ষা পর্যন্ত, এক জায়গায়",
      items: [
        { icon: "ভু", name: "ভুলের খাতা", body: "ভুল করা প্রশ্ন সময়মতো ফিরে আসে। পরপর দুবার ঠিক হলে সরে যায়।" },
        { icon: "ম", name: "মডেল টেস্ট", body: "পরীক্ষার মতো সময় ধরে। ফলাফলে নম্বর দেখবে, GPA অনুমান নয়।" },
        { icon: "বো", name: "বোর্ড প্রশ্ন", body: "আগের বোর্ড প্রশ্ন অধ্যায় ধরে সাজানো। অনুশীলন সবসময় ফ্রি।" },
        { icon: "সা", name: "সাজেশন", body: "পরীক্ষার বছরের জন্য গুরুত্বপূর্ণ টপিক, অধ্যায় ধরে।" },
        { icon: "ই", name: "ইনফোগ্রাফিক", body: "একটা টপিক এক নজরে, ছবিতে সাজানো সারাংশে।" },
        { icon: "ফ্ল", name: "ফ্ল্যাশকার্ড", body: "যে অংশ মনে রাখতে চাও, সেটা থেকেই কার্ড বানিয়ে নাও।" },
        { icon: "f", name: "সূত্রের তালিকা", body: "সিলেবাসের সূত্র সহজ বাংলা ব্যাখ্যাসহ।" },
        { icon: "খা", name: "তোমার খাতা", body: "নোট, খাতায় রাখা উত্তর আর আগের ফল, সব এক জায়গায়।" },
      ],
    },
    groups: {
      kicker: "Study Group",
      title: "তুমি যে গ্রুপেরই হও",
      lead: "তোমার বিভাগ অনুযায়ী বিষয় আর অধ্যায় সাজানো থাকে, ঠিক তোমার বইয়ের মতো।",
    },
    prices: {
      pack: "{coins} কয়েন",
      bonus: "+{bonus} বোনাস",
      payNoteSoon: "শিগগিরই এই ওয়েবসাইটে কয়েন প্যাক পাওয়া যাবে। দাম দেবে বিকাশে।",
    },
    parents: {
      kicker: "অভিভাবকদের জন্য",
      title: "সন্তানের প্রস্তুতি কতদূর, প্রতি সপ্তাহে জানুন",
      points: [
        { title: "প্রতি সপ্তাহে একটি SMS রিপোর্ট", body: "সন্তান কত দিন পড়েছে আর প্রস্তুতি কেমন, সহজ ভাষায় জানবেন।" },
        { title: "চ্যাট কখনো দেখানো হয় না", body: "শিক্ষার্থীর ব্যক্তিগত প্রশ্ন তার নিজেরই থাকে।" },
        { title: "সন্তানের অ্যাকাউন্টেই কয়েন", body: "আপনার বিকাশ দিয়ে পেমেন্ট করলে কয়েন যোগ হবে সন্তানের অ্যাকাউন্টে।", bodySoon: "শিগগিরই আপনার বিকাশ দিয়ে এখানে পেমেন্ট করা যাবে, কয়েন যোগ হবে সন্তানের অ্যাকাউন্টে।" },
      ],
      smsLabel: "নমুনা SMS · শুক্রবার",
      sms: "Dikkha: এই সপ্তাহে রাফি ৫ দিন পড়েছে। প্রস্তুতি ৫৪%, গত সপ্তাহের চেয়ে ৩% বেশি।",
    },
    faq: {
      kicker: "প্রশ্নোত্তর",
      title: "যা জানতে চাও",
      items: [
        { q: "Dikkha কী?", a: "SSC পরীক্ষার্থীদের জন্য একটি AI স্টাডি অ্যাপ। NCTB বইয়ের অধ্যায় ধরে বাংলায় ব্যাখ্যা, অনুশীলন আর মডেল টেস্ট দেয়।" },
        { q: "কোন ক্লাস আর গ্রুপের জন্য?", a: "নবম ও দশম শ্রেণির শিক্ষার্থীদের জন্য, বিজ্ঞান, ব্যবসায় শিক্ষা আর মানবিক গ্রুপে।" },
        { q: "Dikkha কি ফ্রি?", a: "আজকের কাজ আর অনুশীলন সবসময় ফ্রি। AI সাহায্য প্রতি সপ্তাহে নির্দিষ্ট পরিমাণ পর্যন্ত ফ্রি, তারপর কয়েন লাগে।" },
        { q: "কয়েন কী, আর কীভাবে কিনব?", a: "সাপ্তাহিক ফ্রি পরিমাণের পরের AI কাজে কয়েন লাগে। অ্যাপ থেকে কেনা যায়, আর এই ওয়েবসাইটে বিকাশ দিয়েও কেনা যায়।", aSoon: "সাপ্তাহিক ফ্রি পরিমাণের পরের AI কাজে কয়েন লাগে। শিগগিরই এই ওয়েবসাইটে বিকাশ দিয়ে কেনা যাবে।" },
        { q: "অ্যাপ আর ওয়েবসাইটের অ্যাকাউন্ট কি আলাদা?", a: "না। একই অ্যাকাউন্ট, একই কয়েন। অ্যাপে যেভাবে সাইন ইন করো, এখানেও সেভাবেই করো।" },
        { q: "আমার চ্যাট কি অভিভাবক দেখতে পাবেন?", a: "না। রিপোর্টে শুধু পড়াশোনার অগ্রগতি থাকে, চ্যাট কখনো থাকে না।" },
        { q: "কোন ফোনে চলবে?", a: "Android ফোনে। কম দামের Android ফোনের কথা মাথায় রেখে বানানো।" },
      ],
    },
    cta: { title: "পড়ায় আটকে গেছ? Dikkha খোলো।", body: "অ্যাপ ডাউনলোড করো, অনুশীলন দিয়ে ফ্রিতে শুরু করো।", foxAlt: "Professor Foxie" },
  },
  checkout: {
    title: "কয়েন কেনো",
    account: "কয়েন যোগ হবে {name}-এর Dikkha অ্যাকাউন্টে।",
    pickPackage: "একটা কয়েন প্যাক বেছে নাও",
    coins: "{coins} কয়েন",
    bonus: "এর মধ্যে {bonus} কয়েন বোনাস",
    partnerLine: "টাকা যাবে আমাদের পার্টনার Apon Bazaar-এর ভেরিফায়েড বিকাশ মার্চেন্ট অ্যাকাউন্টে।",
    scanQr: "বিকাশ অ্যাপে QR কোড স্ক্যান করো, অথবা মার্চেন্ট নম্বরে ঠিক এই পরিমাণ টাকা পাঠাও।",
    qrAlt: "বিকাশ QR কোড",
    merchantNumber: "মার্চেন্ট নম্বর",
    orderCode: "অর্ডার কোড",
    payBefore: "{time}-এর আগে টাকা পাঠাও।",
    payHint: "টাকা পাঠানোর পর বিকাশের মেসেজ থেকে TrxID লেখো। অভিভাবক অন্য বিকাশ নম্বর থেকেও টাকা পাঠাতে পারেন।",
    trxLabel: "বিকাশ TrxID",
    payerLabel: "যে বিকাশ নম্বর থেকে টাকা পাঠিয়েছ",
    submit: "টাকা পাঠিয়েছি",
    changePackage: "অন্য প্যাক বেছে নাও",
    openOrder: "তোমার আগের একটা অর্ডার এখনো বাকি আছে, সেটাই দেখানো হচ্ছে। অন্য প্যাক চাইলে নিচের লিংকে চাপো।",
    expiredTitle: "অর্ডারের সময় শেষ",
    expiredBody: "টাকা না পাঠিয়ে থাকলে কিছুই কাটা হয়নি। টাকা পাঠিয়ে থাকলে আবার পাঠিও না। TrxID রেখে দাও।",
    newOrder: "নতুন অর্ডার করো",
    doneAddedTitle: "কয়েন যোগ হয়েছে",
    doneAddedBody: "কয়েন তোমার ব্যালেন্সে আছে। আমরা এখনো পেমেন্ট যাচাই করছি।",
    donePendingTitle: "তোমার পেমেন্টের তথ্য পেয়েছি",
    donePendingBody: "পেমেন্ট যাচাই হলেই কয়েন যোগ হবে।",
    balance: "ব্যালেন্স: {coins} কয়েন",
    backHome: "Dikkha-তে ফিরে যাও",
    loading: "লোড হচ্ছে...",
    step: "ধাপ {n}/৩",
    balanceNow: "এখন আছে {coins} কয়েন",
    suggested: "প্রস্তাবিত",
    continue: "৳{amount} · চালিয়ে যাও",
    once: "একবারই টাকা। নিজে থেকে আর কাটবে না।",
    copy: "কপি করো",
    copied: "কপি হয়েছে",
    heads: { packs: "যতটুকু দরকার, ততটুকুই নাও", pay: "টাকা দেওয়ার আগে একবার দেখে নাও", added: "কয়েন তোমার অ্যাকাউন্টে", pending: "টাকাটা মিলিয়ে দেখছি", expired: "সময় শেষ হয়ে গেছে" },
    retry: "আবার চেষ্টা করো",
    errors: {
      invalidPayer: "যে বিকাশ নম্বর থেকে টাকা পাঠিয়েছ সেটা দাও, যেমন 01XXXXXXXXX।",
      invalidTrx: "TrxID ঠিক মনে হচ্ছে না। বিকাশের মেসেজ দেখে আবার লেখো।",
      duplicateTrx: "এই TrxID আগেই ব্যবহার হয়েছে।",
      paymentInProgress: "তোমার একটা পেমেন্ট এখনো যাচাইয়ের অপেক্ষায় আছে।",
      tooManyAttempts: "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করো।",
      orderNotOpen: "এই অর্ডার আগেই বন্ধ হয়ে গেছে।",
      orderNotFound: "অর্ডারটা খুঁজে পাওয়া যায়নি।",
      invalidPackage: "এই প্যাক এখন নেই। অন্যটা বেছে নাও।",
      payNotReady: "পেমেন্ট এখনো চালু হয়নি। কোনো টাকা পাঠিও না। পরে আবার চেষ্টা করো।",
      network: "ইন্টারনেট নেই। ইন্টারনেট কানেকশন দেখে আবার চেষ্টা করো।",
      generic: "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করো।",
    },
  },
  auth: {
    signIn: "সাইন ইন",
    signOut: "সাইন আউট",
    title: "তোমার Dikkha অ্যাকাউন্টে সাইন ইন করো",
    heads: { signin: "অ্যাপের অ্যাকাউন্টেই সাইন ইন", code: "ফোনে একটা কোড গেছে" },
    phoneLabel: "মোবাইল নম্বর",
    sendCode: "কোড পাঠাও",
    otpLabel: "SMS-এ আসা কোড",
    verify: "যাচাই করো",
    sendAgain: "কোড আবার পাঠাও",
    sendAgainIn: "{n} সেকেন্ড পর আবার পাঠাতে পারবে",
    changeNumber: "অন্য নম্বর দাও",
    needsSetupTitle: "আগে অ্যাপে সেটআপ শেষ করো",
    needsSetupBody: "তোমার Dikkha অ্যাকাউন্টের সেটআপ এখনো বাকি। Dikkha অ্যাপ খুলে সেটআপ শেষ করো, তারপর কয়েন কিনতে ফিরে এসো।",
    getApp: "অ্যাপ ডাউনলোড করো",
    or: "অথবা",
    errors: {
      invalidPhone: "সঠিক মোবাইল নম্বর দাও, যেমন 01XXXXXXXXX।",
      invalidOtp: "কোডটা মেলেনি। SMS দেখে আবার দাও।",
      otpExpired: "কোডের মেয়াদ শেষ। নতুন কোড পাঠাও।",
      otpLocked: "অনেকবার ভুল কোড দেওয়া হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করো।",
      tooManyRequests: "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করো।",
      smsFailed: "SMS পাঠানো যায়নি। একটু পর আবার চেষ্টা করো।",
      googleFailed: "Google দিয়ে সাইন ইন হয়নি। আবার চেষ্টা করো, অথবা মোবাইল নম্বর দাও।",
      googleUnavailable: "এখন Google দিয়ে সাইন ইন করা যাচ্ছে না। মোবাইল নম্বর দিয়ে করো।",
      network: "ইন্টারনেট নেই। ইন্টারনেট কানেকশন দেখে আবার চেষ্টা করো।",
      generic: "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করো।",
    },
  },
}

function merge<T extends object>(base: T, over: DeepPartial<T>): T {
  const out = { ...base } as Record<string, unknown>
  for (const [k, v] of Object.entries(over)) {
    const b = (base as Record<string, unknown>)[k]
    out[k] = v && typeof v === "object" && !Array.isArray(v) && b && typeof b === "object" ? merge(b, v) : (v ?? b)
  }
  return out as T
}

export function getContent(lang: Lang): Content {
  return lang === "en" ? en : merge(en, bn)
}

/** Language of the sign-in form text: Bangla only once its Bangla title exists, otherwise English. */
export function formLang(lang: Lang): Lang {
  return lang === "bn" && bn.auth?.title ? "bn" : "en"
}

/** Language of the checkout text: Bangla only once its Bangla title exists, otherwise English. */
export function checkoutLang(lang: Lang): Lang {
  return lang === "bn" && bn.checkout?.title ? "bn" : "en"
}
