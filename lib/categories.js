import { SITE_URL } from "../site.config";

// Category hub pages: /tools/math, /tools/finance, /tools/health, /tools/text,
// /tools/image, /tools/youtube, /tools/developer, /tools/education.
// Each hub lists the real tools in that category (from lib/tools.js) plus any
// related keyword landing pages. No new tools — hubs only organise the 18
// existing tools and the 9 existing landing pages. Content rewritten fresh
// 20 Dec 2026 (owner-ordered full-site content + design overhaul).
export const CATEGORIES_DATA = [
  {
    "slug": "math",
    "name": "Math",
    "title": "Free Math Calculators — Area, Percentage, Age & MathKit",
    "description": "Free math calculators for area in kanal and marla, percentages, exact age, GCD, LCM, quadratics and statistics. Quick answers in your browser, no sign-up.",
    "intro": [
      "A plot measured in marla. A result card showing 719 out of 1200. A date of birth needed for an application form. Most maths questions in daily life are small, but the answer still has to be right, and getting it wrong on a form can cost you. These free math calculators are made for those moments. Each asks only for the numbers it needs, shows the result straight away, and works as well on a phone as on a laptop. No account, nothing to install. Open the tool, type, read.",
      "Start with shapes and land. The [Area Calculator](/tools/area-calculator) handles rectangles, squares, circles and triangles, then gives the answer in square feet, kanal, marla or acres, so a tape measurement taken in the street can be set against what a property dealer quotes. For marks, discounts and pay rises, the [Percentage Calculator](/tools/percentage-calculator) covers the three ways people actually ask: what percent one number is of another, what a given percent of a number comes to, and how much something grew or shrank between two values. If the question involves a birthday or a deadline, the [Age Calculator](/tools/age-calculator) counts exact age in years, months and days, works out the gap between two people, measures the distance between two dates, and counts down the days left to a date you choose.",
      "For classroom and entry-test work, [MathKit](/tools/mathkit) gathers the heavier sums into one page: trigonometry, powers and roots, GCD and LCM, prime checks, a quadratic solver and basic statistics. Its companion, the [Statistics Calculator](/tools/statistics-calculator), takes any list of numbers, a class's test marks, a week of shop sales, a set of measurements, and summarises it with mean, median and standard deviation. Between them they cover homework through to checking a result before you hand it in.",
      "A few formulas are worth knowing even when a calculator does the arithmetic, because they tell you if an answer looks sensible. A circle's area is πr², so a round tank or garden bed with a radius of 7 feet covers about 153.86 square feet. A triangle's area is half its base times its height: base 10, height 6, area 30. A trapezium, the shape of many real plots, wider at one end than the other, uses half the sum of its two parallel sides times the height, so sides of 8 and 12 with a height of 5 give 50. When numbers scatter around an average, standard deviation says by how much. For 10, 20, 30, 40 and 50 the mean is 30, the population standard deviation is roughly 14.14, and the sample version is about 15.81. Everything here runs in your browser, so the numbers you type never leave your device."
    ],
    "tools": [
      "scientific-calculator",
      "quadratic-solver",
      "lcm-gcf-calculator",
      "unit-converter",
      "base-converter",
      "area-calculator",
      "percentage-calculator",
      "mathkit",
      "age-calculator"
    ],
    "relatedPages": [
      {
        "slug": "statistics-calculator",
        "name": "Statistics Calculator"
      }
    ],
    "faqs": [
      {
        "q": "What free math calculators are on this page?",
        "a": "Nine tools plus one statistics page: a scientific calculator, quadratic solver, LCM & GCF calculator, unit converter and base converter, plus the tools described here. The Area Calculator measures rectangles, squares, circles and triangles and converts between square feet, kanal, marla and acres. The Percentage Calculator answers percent-of-a-number, what-percent-is-this, and increase-or-decrease questions. The Age Calculator gives exact age, age difference, date duration and countdowns. MathKit is the scientific side, trig, powers and roots, GCD, LCM, prime checks, quadratics and statistics, and the Statistics Calculator summarises any list of numbers. All free, no sign-up."
      },
      {
        "q": "Do these calculators upload my numbers anywhere?",
        "a": "No. The maths happens in your browser tab, like a pocket calculator on your desk. Close the tab and the numbers are gone. Nothing is stored on a server and no account is needed."
      },
      {
        "q": "What is the difference between GCD and LCM?",
        "a": "They answer opposite questions. The GCD, also called the GCF or greatest common factor, is the biggest number that divides both of yours exactly. For 24 and 36 that is 12. The LCM, least common multiple, is the smallest number both divide into: 72, since 24 × 3 and 36 × 2 both land there. GCD helps with simplifying fractions and splitting things into equal groups. LCM is what you want for common denominators and repeating schedules. MathKit shows both, with the prime factors behind them."
      },
      {
        "q": "How do I find the area of a circle?",
        "a": "Square the radius, then multiply by π, about 3.1416. A radius of 7 feet gives 3.1416 × 7 × 7, roughly 153.86 square feet. Watch the usual mix-up: if you measured across the whole circle, that is the diameter, so halve it first to get the radius. The Area Calculator does the squaring and unit conversion for you."
      },
      {
        "q": "How is a percentage increase worked out?",
        "a": "Take the change, divide by the starting value, multiply by 100. A notebook that cost 400 rupees and now costs 500 has risen 100 rupees on a base of 400, which is 25%. The base matters: the same 100-rupee rise on a 1,000-rupee item is only 10%. The Percentage Calculator has an increase-and-decrease mode, so enter the old and new values and it keeps the base straight."
      },
      {
        "q": "Which calculator should I open for my question?",
        "a": "Match the tool to the shape of the problem. A room, plot or flat shape points to the Area Calculator. Marks, discounts, tax and salary changes are percentage questions. A date of birth, an age limit, or days remaining belongs in the Age Calculator. Trig, roots, quadratics, GCD and LCM live in MathKit. A whole list of numbers, a class's marks or monthly expenses, goes to the Statistics Calculator."
      },
      {
        "q": "What does standard deviation actually tell me?",
        "a": "How tightly numbers sit around their average. For 10, 20, 30, 40 and 50 the mean is 30 and the population standard deviation is about 14.14, reflecting a fairly wide spread either side of 30. The sample standard deviation for the same list is about 15.81, slightly larger because a sample is treated as an estimate of a bigger group. Two classes can share the same average marks while one is consistent and the other swings between very high and very low. Standard deviation exposes that difference, and the Statistics Calculator reports both versions from any list."
      },
      {
        "q": "Can I check my exact age for a form or an age limit?",
        "a": "Yes, that is one of the most common reasons people open the Age Calculator. Enter your date of birth and it states your age in completed years, months and days as of today, which is what application forms and eligibility rules usually ask for. It can also compare two birthdays, count days between any two dates, and show how many days remain before a birthday, exam or deadline."
      }
    ]
  },
  {
    "slug": "finance",
    "name": "Finance",
    "title": "Free Finance Calculators — Loan, EMI & Discounts",
    "description": "Free finance calculators for loan EMI, compound interest with monthly savings, and sale discounts. See the full cost before you borrow. Estimates only.",
    "intro": [
      "A loan officer quotes a monthly instalment. A shopkeeper announces a sale. A savings account promises a yearly rate. In each case the headline number is the least useful one. What matters is the total you will pay, earn or save by the end. These free finance calculators turn headlines into totals you can compare. Enter amount, rate and time, and you see the monthly payment, the interest and the final figure side by side, before any paperwork is signed.",
      "Borrowing comes first for most visitors. The [Loan Calculator](/tools/loan-calculator) takes a home, car or personal loan amount with its rate and term, and returns the EMI, the fixed monthly instalment, with total interest and total repayment. That total is where loans show themselves. Stretching a loan over more years lowers each instalment but quietly raises the interest across the life of the loan, and comparing five years against ten takes seconds here instead of a second visit to the bank. The companion [EMI Calculator](/tools/emi-calculator) page goes deeper into how each instalment splits between interest and principal.",
      "Saving is the same maths running in your favour. The [Compound Interest Calculator](/tools/compound-interest-calculator) shows how a deposit grows when interest starts earning interest, and because most people do not save in one lump sum, it accepts a monthly contribution on top of the starting amount. A small regular habit is what compounding rewards. Interest here is compounded annually, so growth is credited year by year. To see why the curve bends upward instead of rising in a straight line, read [Compound Interest Explained: How Your Money Grows](/blog/compound-interest-explained). For everyday spending, the [Discount Calculator](/tools/discount-calculator) settles sale arithmetic at once: original price and percentage off in, saving and amount to pay out.",
      "Treat every result here as an estimate for planning, never as a bank's offer or financial advice. A real lender adds its own rate, processing fees, taxes and rounding, and those decide the figure on your agreement. Calculating first still helps. You arrive knowing roughly what the instalment should be, what the loan costs in full, and which questions to ask when quoted numbers differ from yours."
    ],
    "tools": [
      "compound-interest-calculator",
      "loan-calculator",
      "discount-calculator"
    ],
    "relatedPages": [
      {
        "slug": "emi-calculator",
        "name": "EMI Calculator"
      }
    ],
    "faqs": [
      {
        "q": "Are these free finance calculators giving me a bank offer?",
        "a": "No, and that distinction matters. The calculators work from the numbers you type, so the result is an estimate for your own planning. A bank applies its actual rate, adds fees and taxes, and rounds its own way, which is why the instalment on a signed agreement can differ from your calculation. Use the estimate to compare options and spot a quote that looks wrong, then confirm the exact EMI and total cost with the lender before signing."
      },
      {
        "q": "What does EMI mean?",
        "a": "Equated Monthly Instalment: one fixed amount paid every month until the loan is finished. Each instalment has two parts, interest on the balance you still owe and repayment of the amount borrowed, the principal. Early on the interest part is large because the balance is large. Month by month the balance falls, so more of the same payment goes to principal. The Loan Calculator shows EMI with total interest and total repayment, which together describe the true cost."
      },
      {
        "q": "How is an EMI calculated?",
        "a": "With EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1). P is the amount borrowed, r is the monthly interest rate (yearly rate divided by 12), and n is the number of monthly payments. Borrowing 300,000 at 15% a year for 3 years gives r of 0.0125 and n of 36, an instalment of about 10,400 a month. The Loan Calculator applies the formula as soon as you enter the three numbers."
      },
      {
        "q": "Why does compound interest grow faster than simple interest?",
        "a": "Because interest joins the balance and starts earning interest of its own. Put 10,000 away at 10% a year. Simple interest adds a flat 1,000 a year, reaching 20,000 after ten years. Compound interest, credited annually, reaches about 25,937. The extra comes from interest on earlier interest, and the gap widens the longer money stays untouched. Starting early beats starting big. The Compound Interest Calculator also lets you add a monthly contribution."
      },
      {
        "q": "How do I work out what I pay after a discount?",
        "a": "Find the discount amount, then subtract it from the price. Twenty percent off a 2,500-rupee item is 500 rupees off, so you pay 2,000. A quick shortcut: 10% is the price divided by ten, and other percentages are multiples of it. For awkward figures like 17% off 3,850, the Discount Calculator is faster and shows both the saving and the final price."
      },
      {
        "q": "Flat rate or reducing balance — why does the method matter so much?",
        "a": "Because the same rate can describe two very different loans. Borrow 1,000,000 at 10% for 3 years on a flat rate and interest is charged on the full million for all three years: 300,000 in interest, 1,300,000 repaid, roughly 36,111 a month. On a reducing balance, interest is charged only on what you still owe: about 32,267 a month, roughly 1,161,619 repaid, interest of about 161,619, close to half the flat-rate cost. For comparison, 1,000,000 saved and compounding at 10% annually for 3 years grows to 1,331,000. Ask which method a lender uses. The method moves the total more than a small change in rate."
      },
      {
        "q": "When does paying extra toward a loan save the most?",
        "a": "Early, as early as you can. The first instalments are mostly interest, with only a small slice reducing the balance. An extra payment in the first year cuts the balance sooner, so every later month charges interest on less. The same payment near the end saves almost nothing. Ask whether a prepayment fee applies before paying extra. The EMI Calculator page walks through a prepayment example with real numbers."
      },
      {
        "q": "Does the compound interest tool compound daily or monthly?",
        "a": "Annually. Interest is calculated and added once a year, which matches how many savings products credit interest and keeps the estimate honest. You can still add a monthly contribution; money deposited each month joins the balance and earns interest from the next annual crediting. If a bank advertises daily compounding, its final figure will be slightly higher for the same rate, so compare products on the same basis."
      }
    ]
  },
  {
    "slug": "health",
    "name": "Health",
    "title": "Free Health Calculators — BMI & Daily Calorie Needs",
    "description": "Free health calculators to check BMI and your healthy weight range, and estimate BMR and daily calorie needs. General estimates, not medical advice.",
    "intro": [
      "Two numbers sit behind most conversations about weight. BMI relates your weight to your height. Daily calorie needs estimate how much energy your body uses. These free health calculators work out both from a few details, with no account and nothing to install. They are starting points: a figure you can discuss, track over time, and set against how you actually feel, instead of guessing.",
      "The [BMI Calculator](/tools/bmi-calculator) needs height and weight, in metric or US units, whichever you know. It reports your Body Mass Index, the adult category it falls into, underweight, healthy weight, overweight or obese, and the healthy weight range for your height. That range is often more useful than the index itself because it is in kilograms you can aim for. Note what the tool does not ask: no age or sex, because the standard adult BMI formula uses height and weight alone. For a plain-language look at what the categories do and do not mean, read [BMI Calculator: What Your BMI Really Means](/blog/bmi-calculator-what-your-bmi-means).",
      "The [Calorie Calculator](/tools/calorie-calculator) answers the companion question: roughly how much energy do you burn in a day? It asks age, gender, height, weight and activity level, estimates BMR, the calories your body needs at complete rest, using the Mifflin-St Jeor equation, then scales that by activity to give TDEE, total daily energy expenditure. That total is the maintenance level. Eat around it and weight tends to hold steady, which makes it the reference point for change in either direction.",
      "Keep both results in perspective. BMI is a screening tool, not a diagnosis. It cannot tell muscle from fat, so a trained athlete may land in the overweight band while carrying very little fat, and it says nothing about where weight is carried or about pregnancy. Calorie estimates vary with metabolism, health and how honestly activity is reported. Use these pages to get oriented, then take personal decisions, a new diet, a training plan, any worry about weight, to a doctor or registered dietitian who knows your history."
    ],
    "tools": [
      "bmi-calculator",
      "calorie-calculator"
    ],
    "relatedPages": [],
    "faqs": [
      {
        "q": "Can I treat my BMI result as medical advice?",
        "a": "No. These free health calculators give screening numbers, and BMI flags where a closer look might help. It cannot diagnose anything alone. It ignores muscle mass, body composition, pregnancy and medical conditions, all of which change what a healthy weight looks like for a person. If the result concerns you, or you plan a big change to diet or exercise, talk to a doctor or registered dietitian."
      },
      {
        "q": "What is TDEE, in simple words?",
        "a": "Total Daily Energy Expenditure: an estimate of every calorie you burn in a day, keeping your heart beating and body warm at rest plus walking, working, chores and exercise. It is built in two steps. BMR estimates the at-rest portion, then an activity factor scales it up. The Calorie Calculator shows both. TDEE is the one to compare against what you eat, since eating near it generally maintains weight."
      },
      {
        "q": "What is BMR and why does it matter?",
        "a": "Basal Metabolic Rate is the energy your body spends just staying alive: breathing, circulation, temperature, cell repair, before you move at all. For most people it is the largest share of daily calorie use, which is why two people of different sizes can eat quite differently and both maintain weight. The Calorie Calculator estimates BMR from age, gender, height and weight with the Mifflin-St Jeor equation, then applies an activity factor."
      },
      {
        "q": "How many calories should I eat each day?",
        "a": "There is no single figure, because needs depend on age, gender, height, weight and activity. A worked example shows the scale: a 30-year-old man, 70 kg, 175 cm, moderately active, needs roughly 2,550 calories a day to maintain weight. A smaller, less active person needs considerably less; a tall labourer or athlete needs more. Enter your details in the Calorie Calculator for your estimate, and watch your weight trend over a few weeks to find your real maintenance level."
      },
      {
        "q": "What is the Mifflin-St Jeor equation?",
        "a": "The formula the Calorie Calculator uses to estimate BMR from age, gender, height and weight. It is the most widely used BMR equation today because it fits modern body types better than the older Harris-Benedict formula it largely replaced. It gives your at-rest need; an activity factor then gives TDEE."
      },
      {
        "q": "What are the BMI categories?",
        "a": "World Health Organization classes for adults: underweight below 18.5; normal weight 18.5 to 24.9; overweight 25.0 to 29.9; obese class I 30.0 to 34.9; obese class II 35.0 to 39.9; obese class III 40 and above. For Asian populations lower cut-offs are commonly used, overweight from 23 and obese from 27.5, because health risks rise at a lower BMI in Asian bodies. The BMI Calculator reports your WHO category with the healthy weight range for your height."
      },
      {
        "q": "How do I calculate BMR by hand?",
        "a": "Use Mifflin-St Jeor. For men: BMR = 10 × weight in kg + 6.25 × height in cm − 5 × age + 5. For women the same formula ends with − 161 instead of + 5. A 30-year-old man at 70 kg and 175 cm gives 700 + 1,093.75 − 150 + 5, about 1,649 calories a day at rest. A woman with the same age, weight and height comes to about 1,483. Multiply by an activity factor for daily needs: 1,649 × 1.55 for moderate activity is about 2,556, which is why the calculator shows roughly 2,550."
      },
      {
        "q": "Why does the BMI tool not ask my age or sex?",
        "a": "Because the standard adult BMI formula does not use them. It is weight in kilograms divided by height in metres squared, and the category boundaries are the same for adult men and women. Age and sex do affect what a healthy body looks like, one reason BMI is only a screening step, but they are not inputs to the calculation. They do belong in the Calorie Calculator, since energy needs shift with both, and that tool asks for them."
      }
    ]
  },
  {
    "slug": "text",
    "name": "Text",
    "title": "Free Text Tools — Word Counter, Lorem Ipsum & QR Codes",
    "description": "Free text tools online: count words and characters, generate lorem ipsum, repeat text up to 10,000 times, and make QR codes. Text stays in your browser.",
    "intro": [
      "Most writing passes a few mechanical checks before it is finished. Is it within the word limit? Does the layout hold before the real copy arrives? Can this link become something a phone can scan? These free text tools handle those checks in seconds, in the browser tab. Paste your text, read the result, copy it out. No account, no upload, no limit on coming back.",
      "The [Word Counter](/tools/word-counter) is the workhorse. It counts words, characters with and without spaces, sentences and paragraphs, estimates reading time, and shows keyword density with your most-used words, the view that reveals you have repeated the same phrase six times without noticing. A goal tracker and common platform character limits help when you write to a fixed size, an essay ceiling or a social media bio. Our guide [How to Count Words and Characters Correctly](/blog/how-to-count-words-and-characters-correctly) explains why two counters can disagree on the same paragraph and what counts as a word.",
      "Designers and developers reach for the [Lorem Ipsum Generator](/tools/lorem-ipsum-generator) when a page needs realistic filler before the final words exist. Choose paragraphs, sentences or an exact word count, and paste the result into a mock-up to judge spacing, line length and layout. The [Text Repeater](/tools/text-repeater) solves the opposite problem, one line needed many times. It repeats any text up to 10,000 times with a new line, space, comma or your own separator between copies, and can add numbering plus a prefix and suffix. Handy for test data, lists and practice drills.",
      "The [QR Code Generator](/tools/qr-code-generator) turns a link, WiFi details, a contact card, an email, an SMS or a phone number into a code any phone camera can scan, with your choice of colours, an optional logo, and PNG or SVG download. The codes are static, meaning the information lives in the pattern itself, so they never expire and need no subscription. One limit to know: a QR code holds about 3 KB of data, so a photo cannot fit inside one directly. Upload the photo somewhere and encode its link instead. Everything here runs locally, so drafts and WiFi passwords stay on your device."
    ],
    "tools": [
      "word-counter",
      "lorem-ipsum-generator",
      "text-repeater",
      "qr-code-generator"
    ],
    "relatedPages": [],
    "faqs": [
      {
        "q": "Does my text get uploaded anywhere?",
        "a": "No. With these free text tools, counting, generating, repeating and QR creation happen in your browser, on your device. A draft essay, WiFi password or contact details are not sent to a server. Close the tab and the text is gone."
      },
      {
        "q": "What exactly does the word counter measure?",
        "a": "More than the name suggests: word count, characters including and excluding spaces, sentence and paragraph counts, and estimated reading time. Keyword density and a most-used-words list show which terms dominate, useful for essays and web content. A goal tracker lets you write toward a target length, and platform character limits warn you before a post or bio runs over."
      },
      {
        "q": "What is lorem ipsum used for?",
        "a": "Placeholder text, Latin-like filler that designers and developers drop into a layout to see how the finished page will look before real words are ready. It resembles ordinary prose in length and rhythm, so it reveals problems with spacing, headings and line breaks that empty boxes hide. The generator produces it by paragraph, sentence or exact word count. Remember to replace it before anything goes live."
      },
      {
        "q": "How many words fit on one page?",
        "a": "A typical one-page essay runs to about 500 words. College admission essays commonly ask for 250 to 650 words depending on the institution. Assignment limits vary just as widely, so guessing is risky. Paste your draft into the Word Counter and compare it with your limit before you submit."
      },
      {
        "q": "What can I turn into a QR code here?",
        "a": "A website link, WiFi details so guests join without typing a password, a contact card, an email address, a pre-written SMS, or a phone number. Style it with colours, place a logo in the centre, and download PNG for everyday use or SVG for large print. The codes are static, with data baked into the pattern, so they keep working with nothing to renew."
      },
      {
        "q": "Can I put a photo inside a QR code?",
        "a": "Not directly. A QR code holds about 3 KB of data, far less than a small photo needs. Upload the photo to a hosting service, copy its link, and encode that link. Anyone scanning it opens the photo in their browser. The same applies to menus, documents and videos: the code carries the address, not the file."
      },
      {
        "q": "How many times can the text repeater repeat a line?",
        "a": "Up to 10,000 times in one go. Choose what goes between copies, a new line, space, comma or custom separator, switch on numbering so each copy is labelled, and add a prefix and suffix to every repetition. That covers test data, practice lines and long lists without holding down a key."
      }
    ]
  },
  {
    "slug": "image",
    "name": "Image",
    "title": "Free Image Tools — Resize, Compress & Passport Photos",
    "description": "Free image tools to resize photos, compress JPG, PNG or WebP to 20KB, 50KB, 100KB or 200KB, and make passport-size photos. No upload, no watermark.",
    "intro": [
      "A photo straight from a phone is far larger than most places accept. Job portals reject it, admission forms bounce it back, websites load slowly under its weight. These free image tools shrink pictures to the size actually required, in pixels, in kilobytes, or both, without sending them anywhere. The work happens in your browser using canvas, so a personal photo never leaves your device, carries no watermark, and needs no account.",
      "The main tool is the [Image Resizer & Compressor](/tools/image-resizer). Set width and height in pixels when a form or website specifies dimensions, or set a target file size when the limit is in kilobytes. For the limits that come up again and again on Pakistani and Indian portals, dedicated pages do the targeting: [compress an image to 20KB](/tools/compress-image-to-20kb), [to 50KB](/tools/compress-image-to-50kb), [to 100KB](/tools/compress-image-to-100kb) or [to 200KB](/tools/compress-image-to-200kb). Each tries quality levels from high to low and keeps the best-looking result that fits, instead of crushing the picture more than necessary.",
      "Inside the same tool sits a [Passport Photo Maker](/tools/passport-size-photo-maker) with more than 30 country sizes. Pakistan passport 35 × 45 mm, US visa 2 × 2 inches, ID card 30 × 40 mm. Pick the size, position your face in the frame, choose a background colour, and download at the exact dimensions the form expects. For many applications that replaces a trip to a studio, provided your original photo is sharp, front-facing and evenly lit.",
      "One habit makes every result better: resize the dimensions first, then compress. A phone photo 4,000 pixels wide holds so much data that even aggressive compression leaves it heavy and soft. Shrink it to the width it will be displayed at, a few hundred pixels for a profile picture, around 1,200 for a blog image, and gentle compression then reaches the target while keeping the picture clean. Dimensions first, quality second. That order is the whole craft."
    ],
    "tools": [
      "image-resizer",
      "image-to-pdf-converter"
    ],
    "relatedPages": [
      {
        "slug": "compress-image-to-20kb",
        "name": "Compress Image to 20KB"
      },
      {
        "slug": "compress-image-to-50kb",
        "name": "Compress Image to 50KB"
      },
      {
        "slug": "compress-image-to-100kb",
        "name": "Compress Image to 100KB"
      },
      {
        "slug": "compress-image-to-200kb",
        "name": "Compress Image to 200KB"
      },
      {
        "slug": "passport-size-photo-maker",
        "name": "Passport Size Photo Maker"
      }
    ],
    "faqs": [
      {
        "q": "Are my photos uploaded to a server?",
        "a": "No. In these free image tools, resizing, compression and passport photo creation run in your browser, on your device. Your image is not transmitted, stored or tracked, which matters for ID photos and family pictures. No account, and no watermark on downloads."
      },
      {
        "q": "Can I make a passport-size photo from a phone picture?",
        "a": "Yes. Open the Passport Photo Maker inside the Image Resizer, choose your size, Pakistan passport 35 × 45 mm, US visa 2 × 2 inch, ID card 30 × 40 mm, or any of 30+ country sizes, drag the photo until your face sits correctly, pick a background colour, and download at the exact size. Start from a sharp, front-facing photo in even light. The tool handles dimensions and background but cannot fix a blurry or shadowed original."
      },
      {
        "q": "What is the difference between JPG and PNG?",
        "a": "They make opposite trade-offs. JPG is built for photographs: it discards detail your eye barely notices, giving small files, but each re-save loses a little more quality and it cannot do transparency. PNG keeps every pixel exactly and supports transparent backgrounds, right for logos, screenshots and graphics, at the cost of much larger files. The Image Resizer reads and writes both, plus WebP."
      },
      {
        "q": "My form has a size limit — how do I hit it exactly?",
        "a": "Match the limit the form states. Upload limits are commonly 20KB, 50KB, 100KB or 200KB, and there is a dedicated page for each. Those pages search quality levels automatically and keep the best result under your limit. For any other limit, use the target file size option in the Image Resizer and type the number in."
      },
      {
        "q": "JPG, PNG or WebP — which should I download?",
        "a": "For a photograph going into a form or document, JPG, because everything opens it. For a logo, screenshot or anything needing transparency, PNG. For a website you control, WebP usually gives the smallest file at the same quality. When in doubt, check what the receiving form accepts."
      },
      {
        "q": "How do JPEG, PNG, WebP and AVIF compare?",
        "a": "JPEG is the universal photo format: small files, opened everywhere, but lossy and without transparency. PNG is exact and transparent, ideal for graphics, but heavy. WebP is the modern middle ground, typically about 25–35% smaller than JPEG at the same quality, with transparency, accepted by most browsers and apps. AVIF squeezes smaller still, yet older apps and portals may refuse it. Rule of thumb: JPEG for forms and sharing, PNG for graphics, WebP for the web, AVIF only where you know it is supported."
      },
      {
        "q": "What file size should an image be for the web?",
        "a": "It follows the display size. At around 80% JPEG quality, a 600 × 600 avatar or thumbnail typically lands near 20–40 KB; a blog image about 1,200 pixels wide near 100–200 KB; a full 1920 × 1080 banner near 150–250 KB. Busy, detailed photos need more room, flat graphics less. The Image Resizer shows dimensions and file size together before you download."
      },
      {
        "q": "Why does my compressed photo still look blurry?",
        "a": "Usually because compression was asked to do a job resizing should have done. Squeezing a 4,000-pixel photo to 50 KB by quality alone destroys detail. Resize dimensions first to roughly the size it will be shown at, then compress. The same 50 KB over fewer pixels looks far sharper. If a strict limit like 20KB still softens the image, choose a simpler, closer-cropped photo."
      }
    ]
  },
  {
    "slug": "youtube",
    "name": "YouTube",
    "title": "Free YouTube Thumbnail Downloader — HD 1280×720 Images",
    "description": "Free YouTube thumbnail downloader: paste a video, Shorts or embed link and save the cover in 1280x720, 480x360, 320x180 or 120x90. No watermark.",
    "intro": [
      "Every YouTube video wears a cover image, and sooner or later you want that image on its own. To illustrate a blog post, drop into a presentation, share in a class group, or study what made you click. This free YouTube thumbnail downloader fetches it in seconds. Paste the video link, choose a size, save the picture. No account, no watermark, nothing to install.",
      "The [YouTube Thumbnail Downloader](/tools/youtube-thumbnail-downloader) accepts the link in whatever shape you copied it: a normal watch link, a shortened youtu.be link, a Shorts link, or an embed link from a website. It offers the sizes YouTube itself publishes for that video, up to 1280 × 720 for the full HD cover, with 480 × 360, 320 × 180 and 120 × 90 below it when they exist. Very old or very short videos sometimes lack the largest size. Take the biggest one offered. Our guide [How to Download a YouTube Thumbnail in High Quality](/blog/how-to-download-youtube-thumbnail) walks through the sizes and when each is enough.",
      "Be clear about what the tool does. It saves the thumbnail image YouTube already makes public for every video, and nothing else. It does not download the video itself. Thumbnails remain the creator's work, so treat them like any other image. Studying a design, referencing it in coursework with credit, or reusing the cover of your own video are all fair. Passing someone else's thumbnail off as your own cover is not.",
      "Creators get a second use: research. Save the 1280 × 720 covers of videos in your niche and lay them side by side. Patterns repeat quickly. One clear subject rather than a crowd, a face with a readable expression, two or three large words at most, colours that jump out against the pale results page. A thumbnail is judged at a tiny size on a phone, so anything that needs squinting has already lost. Check your own draft at that small size before uploading. If the words dissolve, simplify until they survive.",
      "When your draft is ready, size it exactly. YouTube displays thumbnails at 1280 × 720 in a 16:9 frame, and uploading that exact size stops the platform cropping or stretching your design. JPG, PNG and WebP are all accepted: JPG for the smallest file, PNG when fine text must stay crisp, WebP for a balance. If your image is the wrong shape, run it through the [Image Resizer](/tools/image-resizer) to crop or resize it to precisely 1280 × 720 before uploading, and keep the style consistent across videos so returning viewers recognise your channel at a glance."
    ],
    "tools": [
      "youtube-thumbnail-downloader"
    ],
    "relatedPages": [],
    "faqs": [
      {
        "q": "Which thumbnail sizes can I download?",
        "a": "Up to four, depending on what YouTube holds for that video: 1280 × 720 (the full HD cover), 480 × 360, 320 × 180 and 120 × 90. For a blog header, slide or design reference, take the largest available. Smaller sizes suit documents and previews where the image will be shown tiny."
      },
      {
        "q": "Do I need a YouTube account to use this free YouTube thumbnail downloader?",
        "a": "No. Paste the link and save the image. No sign-in, no sign-up, no watermark added to the file. The tool retrieves the thumbnail picture YouTube already publishes for the video."
      },
      {
        "q": "Is downloading a thumbnail legal?",
        "a": "Saving the image is easy; reusing it needs care. A thumbnail is normally the creator's own work, so fair uses include studying it, referencing it in a school or personal project with credit, and reusing covers from your own channel. Re-uploading another creator's thumbnail as your own cover, or using it to mislead viewers about whose video it is, is not fair. When in doubt, ask the creator or make your own."
      },
      {
        "q": "What is the best size to download?",
        "a": "1280 × 720, whenever the video offers it. That is the size YouTube displays prominently, so it stays sharp in presentations, blog posts and mock-ups, and you can shrink it later. Enlarging a small size only produces blur, so start from the largest."
      },
      {
        "q": "Do Shorts links work too?",
        "a": "Yes. A Shorts link is handled like a watch link: paste it in and the tool shows whichever thumbnail sizes YouTube provides. Shortened youtu.be links and embed links work as well."
      },
      {
        "q": "Can this tool download the video itself?",
        "a": "No, and it is not meant to. The downloader fetches only the public thumbnail image in the sizes YouTube publishes. It cannot save the video, its audio, or anything behind a sign-in. For offline viewing, use the download options inside YouTube's own apps, which respect the creator's settings."
      }
    ]
  },
  {
    "slug": "developer",
    "name": "Developer",
    "title": "Free Developer Tools — JSON Formatter, Validator, Minifier",
    "description": "Free developer tools to format and validate JSON, find syntax errors by line and character, and minify to one line. Runs locally in your browser.",
    "intro": [
      "JSON is how modern software talks to itself. APIs return it, configuration files are written in it, databases export it, and one missing comma in five hundred lines can stop an application cold. These free developer tools exist for that moment. Paste the data in and within a second you can see its structure, learn exactly where it breaks, or squeeze it to a single line, all in your browser with nothing sent to a server.",
      "The [JSON Formatter](/tools/json-formatter) does three jobs that usually need three utilities. Formatting lays a compressed or messy block out with indentation, so nested objects and arrays show their shape. Validation checks the syntax and, when something is wrong, reports the line and character to look at instead of leaving you to hunt through the file. Minifying does the reverse, stripping whitespace to one compact line for pasting into code or a request body. Results can be copied out or downloaded as a .json file.",
      "Reading an API response is the everyday case. What arrives as one breathless line becomes, once formatted, a map: here is the user object, inside it an address, inside that a list of phone numbers. That readability is also how beginners learn the format. Real data indented teaches objects, arrays, strings, numbers, booleans and null faster than any diagram. When the data is a production response or a config file carrying API keys and tokens, local processing is the point. Your secrets never leave your machine because there is no upload step.",
      "Most JSON errors are repeat offenders. A trailing comma after the last item, which JavaScript tolerates but JSON forbids. Single quotes around strings where JSON demands double quotes. Keys written bare, without quotes, as in a JavaScript object. Comments left in a config file, even though JSON has no comment syntax. Each causes a parse failure that looks mysterious in a wall of text and obvious once the validator points at the exact character. Fix, re-paste, confirm the file is clean before it reaches production. That thirty-second loop prevents a familiar class of late-night bugs."
    ],
    "tools": [
      "json-formatter"
    ],
    "relatedPages": [],
    "faqs": [
      {
        "q": "What free developer tools are available here?",
        "a": "The centrepiece is the JSON Formatter, three utilities in one page: a formatter that beautifies JSON with indentation, a validator that checks syntax and reports the position of any error, and a minifier that compresses JSON to a single line. Results can be copied or downloaded as a .json file. Everything runs locally, so no sign-up and no upload."
      },
      {
        "q": "Does the formatter also validate my JSON?",
        "a": "Yes, validation is built into the same step. Paste your data and the tool parses it. Valid JSON comes back neatly formatted. Invalid JSON gets an error message identifying the line and character where the problem sits. That turns debugging from scanning hundreds of lines into fixing the one spot that is broken."
      },
      {
        "q": "Is my JSON uploaded to a server?",
        "a": "No. Formatting, validation and minifying happen in your browser tab, on your device. Nothing you paste is transmitted or stored, which is why the tool is safe for config files with API keys, tokens, passwords and internal endpoints. Close the tab and the data is gone."
      },
      {
        "q": "What is JSON used for?",
        "a": "JSON, JavaScript Object Notation, is the standard format for exchanging structured data between systems. Web and mobile apps receive it from APIs, services store settings in it, and tools export records in it, because it is compact, readable and understood by virtually every programming language. Data is organised as objects of named fields and arrays of values, holding strings, numbers, booleans and null. The formatter exists because machines produce it in one long line and humans need it indented to read."
      },
      {
        "q": "How is JSON different from XML?",
        "a": "Both describe structured data, but they wear it differently. XML wraps every value in opening and closing tags, which makes documents verbose. JSON uses curly brackets for objects and square brackets for arrays, with named fields, so the same data takes less space and reads like the objects programmers work with. That compactness is why most modern APIs chose JSON. This tool handles JSON only, so XML pasted in will correctly be reported as invalid JSON."
      },
      {
        "q": "How do I find where my JSON is broken?",
        "a": "Paste it into the formatter and read the error position, the line and character where parsing failed. Look there first, then check just before it for a missing or extra comma, a bracket closed in the wrong order, single quotes instead of double quotes, an unquoted key, or a trailing comma after the final item. Correct the spot, paste again, and repeat until it formats cleanly."
      },
      {
        "q": "When should I minify JSON instead of formatting it?",
        "a": "Format for humans, minify for machines. Indented JSON is for reading, debugging or documenting data. Minified JSON, the same content with whitespace removed on one line, is for pasting into code, a request body or a storage field, where smaller is better. The tool switches freely, so debug in formatted view and copy out the minified version when done."
      }
    ]
  },
  {
    "slug": "education",
    "name": "Education",
    "title": "Free Education Tools — Negative Marking & Time Tables",
    "description": "Free education tools for students: negative marking calculator for MDCAT, ECAT, NUST, JEE and NEET, plus a printable weekly time table maker. No sign-up.",
    "intro": [
      "Student life in Pakistan and India runs on two documents. The answer sheet, where a wrong guess may cost marks, and the weekly timetable, where every hour is already spoken for. These free education tools look after both. One tells you your real score after penalties. The other turns a chaotic week of classes and revision into a plan you can print and pin above your desk. No account for either, and both work on the phone in your pocket.",
      "The [Negative Marking Calculator](/tools/negative-marks-calculator) starts from three counts, total questions, correct answers and wrong answers, and a penalty you choose: a quarter, a third, a half mark per wrong answer, or a custom value. It returns your actual score, percentage and accuracy, which together say more than the raw number correct. The gap is easy to underestimate. Under a 1/4 penalty, 30 wrong answers quietly erase 7.5 marks, enough to move a merit position. Checking a mock test this way, straight after attempting it, is how guessing habits get corrected before the real paper.",
      "Knowing your exam's scheme matters as much as the arithmetic, because rules differ sharply and they change. MDCAT has carried no negative marking since 2022. The current paper has 180 questions at one mark each, so leaving a question blank can only lose you a chance: attempt everything. ECAT at UET also has no negative marking in its current scheme: 100 questions at four marks each, 400 marks in total, and a wrong answer simply scores zero. NUST NET deducts 0.25 per wrong answer, while JEE and NEET multiple-choice sections deduct a full mark. Dedicated pages apply the two big Pakistani schemes, the [MDCAT Negative Marking Calculator](/tools/mdcat-negative-marking-calculator) and the [ECAT Negative Marking Calculator](/tools/ecat-negative-marking-calculator), but always confirm the official scheme for your exam and year, since boards revise these rules.",
      "The [Time Table Maker](/tools/time-table-maker) handles the other half of preparation. Lay out your week from Monday to Saturday with up to eight periods a day: school or college hours, tuition, self-study, revision. The timetable is saved in your browser, so it is waiting when you return, and formatted for printing when you want it on paper. A timetable earns its keep by being followable, not ambitious. Fixed commitments first, the hardest subject in your sharpest hour, short sessions with breaks, and one flexible period kept free for whatever the day throws at you."
    ],
    "tools": [
      "negative-marks-calculator",
      "time-table-maker"
    ],
    "relatedPages": [
      {
        "slug": "mdcat-negative-marking-calculator",
        "name": "MDCAT Negative Marking Calculator"
      },
      {
        "slug": "ecat-negative-marking-calculator",
        "name": "ECAT Negative Marking Calculator"
      }
    ],
    "faqs": [
      {
        "q": "Which exams actually use negative marking?",
        "a": "It varies by exam, which is why students get caught out. MDCAT has had no negative marking since 2022, so a wrong answer and a blank both score zero there. ECAT also has no negative marking now: a correct answer earns 4 marks and a wrong one scores zero. NUST NET deducts 0.25 per wrong answer, and JEE and NEET deduct 1 mark per wrong answer in their MCQ sections. Choose the matching penalty in the Negative Marking Calculator, 1/4, 1/3, 1/2 or a custom value, and confirm the official scheme for your exam and year."
      },
      {
        "q": "Can I print my timetable and keep it for next week?",
        "a": "Yes to both. The Time Table Maker lays out Monday to Saturday with up to eight periods a day in a print-friendly format, so one click gives a clean copy for your wall or notebook. It is also saved in your browser, so it survives closing the tab and is there when you come back to adjust it. No account needed."
      },
      {
        "q": "Does MDCAT have negative marking?",
        "a": "No. Since 2022 MDCAT has had no negative marking. The current paper carries 180 questions worth one mark each, 180 marks in total, and a wrong answer scores the same zero as a blank. Attempt every question, because a guess can only gain marks. The MDCAT Negative Marking Calculator scores your attempt on that basis."
      },
      {
        "q": "How is ECAT marked?",
        "a": "ECAT, the UET entry test, has 100 questions worth 4 marks each, 400 in total. A correct answer earns 4 marks, and a wrong or unattempted question scores zero, with no negative marking in the current scheme. So attempt every question, even the ones you are unsure about. The ECAT Negative Marking Calculator applies the scheme and shows score, percentage and accuracy together."
      },
      {
        "q": "How do I build a study timetable I will actually follow?",
        "a": "Start from what cannot move: school or college hours, meals, sleep, family time. Place study in the gaps that genuinely exist, not the gaps you wish existed. Put the hardest subject in your freshest hour, keep sessions short enough to finish, and protect one free period a day for revision and overflow. Build the week in the Time Table Maker, print it, and live with it for a full week before changing anything."
      },
      {
        "q": "How do percentages convert to grades and GPA?",
        "a": "Carefully, because there is no single official conversion and every board and university publishes its own scale. A commonly used 4.0 GPA conversion runs: 85% and above is an A (4.0), 80–84% an A− (3.7), 75–79% a B+ (3.3), 70–74% a B (3.0), 65–69% a B− (2.7), 60–64% a C+ (2.3), 55–59% a C (2.0), 50–54% a D (1.0), and below 50% an F (0). Treat that as a rough guide and check the scale your board or university issues. Official boundaries are the ones that count on a transcript."
      },
      {
        "q": "How do ECAT and MDCAT marking compare side by side?",
        "a": "They reward opposite behaviour. MDCAT: 180 questions, one mark each, 180 total, no negative marking since 2022, so attempt everything. ECAT: 100 questions, four marks each, 400 total, also with no negative marking in the current scheme, so a guess can only help you there too. NUST NET deducts 0.25 per wrong answer, while JEE and NEET deduct a full mark per wrong MCQ. Confirm the current official scheme before test day. Rules change, and last year's pattern is not a promise."
      },
      {
        "q": "Why does accuracy matter if my score looks fine?",
        "a": "Because accuracy shows where the marks went. Two students can finish with the same score while one attempted cautiously and the other guessed heavily and got lucky. Only the first result is repeatable. The calculator reports accuracy with score and percentage so you can see the cost of wrong answers: at 1/4 per wrong answer, every four mistakes cancel a correct answer, and 30 wrong answers cost 7.5 marks. Reviewing accuracy after each mock test tells you whether to attempt more, guess less, or fix a weak topic."
      }
    ]
  }
];

export function getCategory(slug) {
  return CATEGORIES_DATA.find((c) => c.slug === slug);
}

// JSON-LD for category hub pages: CollectionPage + BreadcrumbList + FAQPage.
export function categoryJsonLd(cat) {
  const url = `${SITE_URL}/tools/${cat.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        name: cat.title,
        url,
        description: cat.description,
        isPartOf: { "@type": "WebSite", name: "RanaFreeTools", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "All Tools", item: `${SITE_URL}/tools` },
          { "@type": "ListItem", position: 3, name: cat.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: (cat.faqs || []).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}
