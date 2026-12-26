// Blog posts — single source of truth for the /blog listing and post pages.
// Original, helpful guides written for RanaFreeTools (November 2026).
// Each post links to its related free tool. No search volumes are claimed.
export const POSTS = [
  {
    slug: "how-to-count-words-and-characters-correctly",
    title: "How to Count Words and Characters Correctly",
    description: "Count words and characters the right way: what counts as a word, spaces or no spaces, and how to fit essays, forms and posts inside any limit.",
    date: "2026-11-03",
    dateLabel: "3 November 2026",
    toolSlug: "word-counter",
    toolName: "Word Counter",
    howTo: {
      name: "Counting a draft before you send it",
      steps: [
        "Paste the finished draft into the Word Counter, or type straight into the box and watch every total move as you edit.",
        "Match the limit to the right total: words for an essay, characters with spaces for most form fields and posts, characters without spaces only when the instructions ask for that.",
        "Over the line? Trim padding words — very, really, just, in fact — and tighten long sentences before deleting whole ideas.",
        "Stop a few words short of the maximum. The receiving program may treat hyphens or numbers a little differently from the counter you used.",
      ],
    },
    sections: [
      {
        h: "Limits hide in almost every form",
        p: [
          "Try to count words and characters by eye and you will quickly see the problem: nearly everything you write comes with a ceiling. A school essay might allow 500 words. A scholarship statement could stop at 650. A cover letter is often expected to stay under 300, while an online form may give you a small box and a character cap that silently chops off the end of your answer. Even a caption or an advertisement has a hard edge. Finding out you are over the limit after pressing submit is the worst possible moment.",
          "Counting by hand works for a paragraph. Past a few hundred words it turns slow and error-prone, and one missed line ruins the total. A [free word counter](/tools/word-counter) removes that chore: paste the text and the numbers appear at once. Ours reports words, characters, sentences and paragraphs together, plus an estimated reading time, so a single glance tells you whether a draft fits and whether it reads at a sensible pace.",
          "Picture a student polishing a 500-word essay the night before submission. At 540 words, something has to go — but cutting blindly risks removing the strongest point. With a live count on screen, each deleted sentence shows its effect immediately, and the trimming becomes a calm editing job instead of guesswork.",
        ],
      },
      {
        h: "What exactly counts as one word?",
        p: [
          "Most counters follow a plain rule: a word is a run of characters with whitespace on either side. Spaces, tabs and line breaks all act as separators. Under that rule, “My school is near the river” contains six words, and “in 2026” contains two, because numbers are treated as words in their own right. Dates, prices and roll numbers all add to the total the same way.",
          "Disagreements begin at the joins. Is “well-known” one word or two? Programs answer differently. The same split happens with “and/or” and with dashes used without spaces. None of these choices is dishonest; each program simply draws the boundary in its own place. The practical lesson is to leave a small cushion under any strict maximum rather than landing exactly on it.",
          "Characters need equal care, because two totals exist side by side. One includes every space; the other counts only letters, numbers and punctuation. Most platforms and form fields measure the complete text, spaces and all, so the with-spaces figure is usually the one that decides whether your text fits. When instructions mention characters without spaces, use the second figure instead. Sentences are tallied by their closing marks — a full stop, question mark or exclamation mark — and a blank line starts a fresh paragraph. Reading time is only an estimate, built on a typical adult pace of about 200 to 250 words a minute.",
        ],
      },
      {
        h: "How to count words and characters in practice",
        p: [
          "Start with the finished version, not an early draft, because late edits change the length more than people expect. Paste it in and read the total that matches your limit: words for essays and statements, characters including spaces for short form fields and social posts. If the number is too high, hunt for filler first. Words such as very, really, just and actually rarely carry meaning, and phrases like “in order to” can shrink to “to” without losing anything. Shortening a bloated sentence usually saves more than deleting a short one.",
          "Writers for the web lean on the same check for different targets. A page title reads best at roughly 50 to 60 characters, since longer titles get cut in search results. A search description sits comfortably around 150 to 160 characters. Blog articles commonly run 800 to 2,000 words, a one-page essay lands near 500, and admission essays often fall between 250 and 650 words. Knowing these ranges before you start saves a painful rewrite at the end. And when a caption or a practice sheet needs one line repeated many times, our [Text Repeater](/tools/text-repeater) generates the copies instantly instead of making you paste them by hand.",
        ],
      },
      {
        h: "Why Word, Docs and online counters disagree",
        p: [
          "Paste identical text into Microsoft Word, Google Docs and an online counter and the totals may differ by a handful of words. That gap surprises people, yet it has a boring explanation: each program keeps its own rules for hyphenated words, slashes, numbers, em dashes and symbols. A text full of hyphenated adjectives will drift further from another program's count than plain prose will.",
          "The character total causes a second, quieter confusion. A form allows 280 characters, your counter shows 300, and panic follows — until you notice the counter is including spaces while the form is not, or the reverse. Before deleting anything, read the limit's exact wording and compare like with like. If the wording is unclear, assume spaces count; that is the safer reading, and text that fits with spaces fits either way.",
        ],
      },
      {
        h: "Final checks before the submit button",
        p: [
          "Read the piece once for meaning, then turn to the numbers. Confirm the word total sits below the maximum with a few words to spare. Confirm the character total, spaces included, fits the field it is going into. Glance at the paragraph count too: one giant block of text is tiring on a phone screen, and splitting it costs nothing.",
          "Privacy deserves a mention, because drafts can be personal — a statement of purpose, a resignation letter, notes you would rather keep to yourself. The RanaFreeTools counter does its work inside your browser, so the text stays on your device and is never uploaded anywhere. When you need another writing helper, browse [all our free text tools](/tools/text) and pick the one that matches the job.",
        ],
      },
    ],
    faqs: [
      { q: "How do tools count words and characters?", a: "Words are split at whitespace — spaces, tabs and line breaks — and numbers count as words. Characters are shown both with spaces and without, because different limits use different totals." },
      { q: "Do spaces count towards a character limit?", a: "Usually, yes. Most forms and platforms measure the whole text including spaces, so check the with-spaces total first unless the instructions say otherwise." },
      { q: "Why is my total different in Microsoft Word?", a: "Each program handles hyphens, slashes, numbers and symbols by its own rules, so totals can differ by a few words. Staying a few words under a strict maximum keeps you safe either way." },
      { q: "Is my text sent to a server?", a: "No. Counting happens directly in your browser; your text is not uploaded or stored." },
    ],
  },
  {
    slug: "bmi-calculator-what-your-bmi-means",
    title: "BMI Calculator: What Your BMI Really Means",
    description: "Use a BMI calculator with confidence: the formula, adult weight bands, healthy weight range for your height, and the limits of one simple number.",
    date: "2026-11-05",
    dateLabel: "5 November 2026",
    toolSlug: "bmi-calculator",
    toolName: "BMI Calculator",
    howTo: {
      name: "Getting a reading you can trust",
      steps: [
        "Measure your height without shoes and note your weight, ideally first thing in the morning.",
        "Type both numbers into the BMI calculator and pick metric or US units to match how you measured.",
        "Read all three results together: the BMI figure, the category it falls in, and the healthy weight range for your height.",
      ],
    },
    sections: [
      {
        h: "One number that puts weight in context",
        p: [
          "A BMI calculator answers a question that weight alone cannot: is this weight reasonable for this height? Seventy kilograms means something very different on a person who is 1.55 metres tall than on someone who is 1.85 metres tall. Body Mass Index exists to make that comparison fair. It squeezes height and weight into a single figure that health workers can use as a first screening step — a starting point for a conversation, never a verdict on its own.",
          "The maths behind it is short enough to do on paper. Divide weight in kilograms by height in metres, squared. Someone weighing 70 kg at 1.75 m divides 70 by 3.0625 and gets about 22.9. Working in pounds, feet and inches involves a conversion factor instead, which a [free BMI calculator](/tools/bmi-calculator) handles for you in either unit system. It asks only for height and weight — there is no age or sex input.",
        ],
      },
      {
        h: "The four adult bands, and your healthy range",
        p: [
          "For adults, results are read against four widely used bands. Below 18.5 counts as underweight. From 18.5 to 24.9 is the healthy weight range. From 25 to 29.9 is overweight, and 30 or above is classed as obese. These cut-offs came from studies of large populations, where researchers matched BMI ranges against health risk across thousands of people. That origin matters: the bands describe groups well, but they cannot see the individual standing on the scale.",
          "Alongside the category, the calculator shows a healthy weight range — the lightest and heaviest weights that would keep your BMI inside 18.5 to 24.9 at your height. For the 1.75 m example above, that span runs from roughly 56.7 kg to 76.3 kg — a far more useful guide than one magic target weight.",
        ],
      },
      {
        h: "Using the BMI calculator well",
        p: [
          "Small measuring habits decide whether the result means anything. Stand barefoot against a wall for height; shoes can add a centimetre or two and quietly flatter the result. Weigh yourself in the morning, before eating, and use the same scale each time. Consistency beats precision here — you are comparing yourself with yourself over weeks, not chasing a laboratory measurement.",
          "Expect the scale to wander during a single day. Food, water and a hard workout can shift your weight by a kilogram or more between morning and evening, and none of that is fat gained or lost. So treat one reading as a snapshot, not a judgement. Check again after a few weeks and watch the direction of travel; the trend tells a truer story than any single morning.",
        ],
      },
      {
        h: "What this number cannot see",
        p: [
          "BMI has blind spots, and honest use means knowing them. It cannot separate muscle from fat, so a wrestler or a gym regular carrying dense muscle may score in the overweight band while carrying very little fat. It also says nothing about where weight sits on the body, yet fat gathered around the waist carries more health risk than fat on the hips or thighs. Two people with identical BMI values can have quite different health pictures.",
          "Age bends the reading as well. Older adults naturally lose muscle over time, which changes what a given figure implies, and children and teenagers should never be judged by adult bands at all — they need age-specific growth charts. Pregnancy, certain medical conditions and some medicines alter the meaning further. This is why a doctor treats BMI as an opening question, then looks at waist size, blood pressure, blood sugar, activity and family history before advising anyone. A result inside the healthy band does not guarantee good health, and one outside it does not prove illness.",
        ],
      },
      {
        h: "Turning a result into a sensible next step",
        p: [
          "If your figure sits in the healthy range, the task is maintenance: regular movement, balanced meals and enough sleep will usually hold it there. If it sits above or below, take the result to a doctor or a registered dietitian rather than launching a crash diet or an extreme eating plan. Small, steady changes — a daily walk, fewer sugary drinks, regular meal times — are the ones people actually keep, and kept habits are what move weight in the end. When you want numbers for the eating side, [estimate your daily calorie needs](/tools/calorie-calculator) from your age, height, weight and activity level.",
          "Revisit the calculator every few weeks, at the same time of day, and record the trend instead of reacting to each reading. Used that way, BMI is a helpful early-warning gauge — guidance from population patterns, not a diagnosis, and never a replacement for professional advice. Both calculators live among [all our free health tools](/tools/health).",
        ],
      },
    ],
    faqs: [
      { q: "How does a BMI calculator work out my result?", a: "It divides your weight in kilograms by your height in metres squared — for example, 70 kg at 1.75 m gives about 22.9. Pounds, feet and inches are converted for you." },
      { q: "Which BMI range is considered healthy?", a: "For most adults, 18.5 to 24.9 is the healthy weight range. Below 18.5 is underweight, 25 to 29.9 is overweight, and 30 or above is obese." },
      { q: "Can a muscular person get a misleading BMI?", a: "Yes. Muscle is dense, so very muscular people can score high while carrying little body fat, because the formula sees weight, not what the weight is made of." },
      { q: "Is this calculator suitable for children?", a: "No. Children and teenagers need age-specific BMI charts; this tool uses the adult bands and asks only for height and weight." },
    ],
  },
  {
    slug: "compound-interest-explained",
    title: "Compound Interest Explained: How Money Grows",
    description: "Compound interest explained with rupees: simple vs compound growth, the formula, monthly saving, inflation, and why starting early matters most.",
    date: "2026-11-06",
    dateLabel: "6 November 2026",
    toolSlug: "compound-interest-calculator",
    toolName: "Compound Interest Calculator",
    howTo: {
      name: "Running your own savings scenario",
      steps: [
        "Enter what you can start with today, even if the amount feels embarrassingly small.",
        "Add the yearly return you expect, written as a percentage.",
        "Set the number of years, then include a monthly contribution if you plan to save from every salary.",
        "Compare the three results: final value, total money you put in, and interest earned along the way.",
      ],
    },
    sections: [
      {
        h: "Interest that earns its own interest",
        p: [
          "Compound interest is the quiet engine behind long-term saving, and its idea fits in one sentence: you earn interest not only on your original money, but also on the interest already added. Simple interest never does that second part. It pays on the starting amount alone, year after year, so growth moves in a straight line. Compound growth bends upward, slowly at first and then faster, because the pile earning interest keeps getting bigger.",
          "Put numbers on it. Deposit Rs. 10,000 at 10% a year. Under simple interest you gain Rs. 1,000 annually and hold Rs. 20,000 after ten years. Under compound interest the first year also adds Rs. 1,000, but the second year pays 10% of Rs. 11,000, which is Rs. 1,100. Keep going and the balance reaches roughly Rs. 25,937 by year ten. Same deposit, same rate, nearly Rs. 6,000 extra — and the gap widens every year after that, because each year's interest joins the team.",
        ],
      },
      {
        h: "The compound interest formula, without the fear",
        p: [
          "The formula looks formal but says something friendly: A = P(1 + r)^n. A is the final amount, P is the principal you start with, r is the yearly rate written as a decimal (10% becomes 0.10), and n is the number of years. Raising to the power of n is just repeated multiplication — the balance grows by the rate, then the new balance grows again, once for every year you leave it alone. Monthly contributions fit the same picture: each deposit begins compounding from the month it lands.",
          "Nobody needs to grind through powers by hand. Our [compound interest calculator](/tools/compound-interest-calculator) asks for the starting amount, the yearly rate, the years and any monthly contribution, then reports the future value, your total contributions and the interest earned. Read those three figures together. The distance between what you put in and what you end with is the whole point of the exercise — that distance is patience, paid.",
        ],
      },
      {
        h: "Trying scenarios until the lesson sticks",
        p: [
          "Begin with honest inputs. The starting amount can be small; the habit matters more. For the rate, a savings account might pay somewhere around 5 to 10% a year, while long-term investments promise nothing certain, so test a cautious rate and an optimistic one to see the spread. Add a monthly contribution you could genuinely sustain — Rs. 5,000 a month for ten years means Rs. 600,000 contributed before any interest, a reminder that regular deposits build the base that compounding then multiplies. One caution about the tool itself: it compounds once a year, so treat the result as a yearly-compounding estimate.",
          "Then experiment, changing one input at a time. Stretch ten years into twenty and watch the interest figure leap. Nudge the monthly amount up slightly and see how the ending balance responds. A few minutes of this teaches more than any lecture: time and steady contributions move the result far more than squeezing out a slightly higher rate.",
        ],
      },
      {
        h: "Why starting early beats saving more",
        p: [
          "Three levers control the outcome — amount, rate and time — and time is the one people undervalue. Leave that same Rs. 10,000 at 10% for twenty years instead of ten and it grows to about Rs. 67,275, because the second decade compounds on a much larger balance. Starting ten years earlier often beats doubling your deposits later, since early money gets extra years that no later effort can buy back. The best day to begin was years ago; the second-best day is today, with whatever amount is realistic. Borrowing runs the same maths in reverse, so before taking a loan, [work out the monthly payment](/tools/loan-calculator) and see what the borrowed money truly costs.",
          "Rate-chasing deserves suspicion. Higher returns usually carry higher risk, and no market return is guaranteed. A modest rate held for decades typically beats a flashy rate that collapses after a year or two. Inflation nibbles from the other side: if prices climb 8% a year while your money grows 10%, your real gain in buying power is only about 2%. The calculator shows growth before inflation, so keep that quiet tax in mind when admiring the final figure.",
        ],
      },
      {
        h: "Mistakes that quietly shrink the result",
        p: [
          "Quitting early is the classic error. Compounding looks unimpressive in its first years — the interest column barely moves — so people withdraw, switch plans or stop contributing right before the curve steepens. The heavy growth lives in the later years, when the balance is large. Fees and taxes form the second leak: real accounts charge them, the calculator does not include them, and over decades they claim a noticeable slice.",
          "Finally, never mistake a projection for a promise. The result is illustrative, built entirely from the rate you typed in; real returns rise and fall, and some years go backwards. Use the numbers to set a plan you can keep — a monthly amount that survives a bad month, a rate you can defend, a yearly review — and let time do the heavy lifting. More calculators for the money side of life sit among [all our free finance tools](/tools/finance).",
        ],
      },
    ],
    faqs: [
      { q: "What is the compound interest formula?", a: "A = P(1 + r)^n: final amount equals principal times one plus the yearly rate, raised to the number of years. Monthly deposits compound from when they are added." },
      { q: "How does compound interest differ from simple interest?", a: "Simple interest pays only on the original deposit. Compound interest also pays on interest already earned, so Rs. 10,000 at 10% reaches about Rs. 25,937 in ten years instead of Rs. 20,000." },
      { q: "Can I rely on the calculator's final figure?", a: "Treat it as an illustration, not a guarantee. It uses the rate you enter, compounds yearly, and leaves out fees, taxes and inflation." },
      { q: "Why does starting ten years earlier help so much?", a: "Early money compounds for longer. The same deposit at the same rate roughly doubles its growth over an extra decade, which later saving struggles to match." },
    ],
  },
  {
    slug: "how-to-download-youtube-thumbnail",
    title: "How to Download a YouTube Thumbnail in High Quality",
    seoTitle: "Download YouTube Thumbnail in HD Quality",
    description: "Download a YouTube thumbnail in full 1280×720 quality: copy the video link, pick a size, and save the JPG in seconds — no account or upload needed.",
    date: "2026-11-07",
    dateLabel: "7 November 2026",
    toolSlug: "youtube-thumbnail-downloader",
    toolName: "YouTube Thumbnail Downloader",
    howTo: {
      name: "Saving a cover image from a video link",
      steps: [
        "Copy the video link — from the address bar on a computer, or through Share, then Copy link, inside the phone app.",
        "Paste that link into the YouTube thumbnail downloader on RanaFreeTools.",
        "Press Get Thumbnails and look through the previews; every size YouTube offers for that video is listed.",
        "Hit Download under the size you want and the picture saves as an ordinary JPG file.",
      ],
    },
    sections: [
      {
        h: "The cover image does the persuading",
        p: [
          "Before anyone hears a single word of a video, they judge its YouTube thumbnail — the still cover image shown in search results, on the home feed and down the side of the watch page. Creators labour over these pictures because a clear, bold cover is often the difference between a click and a scroll past. So it is no surprise that people regularly need the image itself: a student citing a video in class slides, a blogger linking to a tutorial, a designer studying what makes covers work, or a creator rescuing the cover of their own upload.",
          "Here is the reassuring part: you are not extracting anything hidden. Every public video's cover images sit on YouTube's image servers at public addresses, filed under the video's ID — that short code inside its web address. A downloader simply reads the ID from the link you paste and shows you the images YouTube already serves to the world. The video itself is never touched.",
        ],
      },
      {
        h: "Four sizes, and which one to take",
        p: [
          "YouTube normally prepares four versions of each cover. The largest, often labelled max quality, measures 1280 by 720 pixels. Below it sit high quality at 480 by 360, medium at 320 by 180, and a small default at 120 by 90. Availability depends on the video: very old uploads and some very short ones may lack the largest version, though high and medium are almost always present.",
          "Choose by where the picture will live. For slides, a blog post, a printed handout or design reference, take the 1280 by 720 file whenever it exists; smaller versions turn blurry the moment they are stretched. The 480 by 360 size is the sensible fallback, while 320 by 180 and 120 by 90 suit only tiny placements. If none of the ready-made dimensions matches your layout, [resize the downloaded image](/tools/image-resizer) to the exact width and height you need, free of charge.",
        ],
      },
      {
        h: "Download a YouTube thumbnail in under a minute",
        p: [
          "The routine is short enough to memorise. Copy the link first: the address bar works on a computer, and on a phone the Share button followed by Copy link does the same job. Next, paste it into our [free YouTube thumbnail downloader](/tools/youtube-thumbnail-downloader). Ordinary watch links, shortened youtu.be links and Shorts links are all accepted, so there is no need to tidy the address before pasting. Press Get Thumbnails, and previews of every available size appear. Pick one, press its Download button, and a JPG lands on your device.",
          "No account, no sign-up form, no waiting room. The tool asks YouTube's servers for the public cover image and hands it to your browser; your video is not uploaded, converted or downloaded at any point. From copy to saved file, the whole job usually takes a few seconds, even on a modest mobile connection.",
        ],
      },
      {
        h: "Fair use: study it, credit it, don't claim it",
        p: [
          "A cover image is somebody's creative work, and downloading it does not transfer ownership. Studying a design, referencing a video in a school project or showing the cover beside a review, with credit to the creator, are all reasonable uses. Re-uploading another channel's cover as your own, using it to make viewers believe a video is something it is not, or selling the artwork as your design crosses the line. When in doubt, ask the creator — many are happy to say yes to honest use.",
          "Your own uploads are the happy exception: use those covers anywhere, as often as you like. Downloading a backup is genuinely wise, because the saved JPG can front a blog post, a community announcement or a presentation about the video. Better still, keep the original design file from your editor too, so changing a word or a face later does not mean rebuilding the cover from zero. More helpers for creators are gathered under [all our free YouTube tools](/tools/youtube).",
        ],
      },
      {
        h: "When no image appears",
        p: [
          "An empty result usually has a simple cause. Private videos keep their covers private, deleted videos have nothing left to show, and age-restricted videos may refuse to display thumbnails to a tool that is not signed in. A link copied from an embedded player on some other website can also arrive without the video ID, leaving nothing to look up. The fix is to open the video on YouTube itself and copy a fresh link from there.",
          "Missing the largest size is not a fault either — it means YouTube never generated that version for this particular video, so take the next size down. And if the download itself seems to vanish, check the browser's download settings, then look in the Downloads folder on a computer or the Downloads and Gallery folders on a phone; the JPG is almost certainly sitting there, quietly saved.",
        ],
      },
    ],
    faqs: [
      { q: "Which links work with the YouTube thumbnail downloader?", a: "Watch links, short youtu.be links and Shorts links all work. Paste the address as copied; there is no need to edit it first." },
      { q: "What sizes can I download?", a: "Max quality at 1280×720, high at 480×360, medium at 320×180 and default at 120×90 — whichever of these YouTube provides for that video." },
      { q: "Does downloading a thumbnail also download the video?", a: "No. Only the public cover image is fetched, as a JPG. The video itself is never downloaded or uploaded." },
      { q: "Why did a private video show nothing?", a: "Private, deleted and age-restricted videos may not expose thumbnails. Try a fresh link copied from the video page on YouTube." },
    ],
  },
  {
    slug: "how-to-calculate-percentage",
    title: "How to Calculate Percentage — Marks Examples",
    description: "How to calculate percentage for marks out of 1100, shop discounts and salary rises — three simple formulas with examples you can check by hand.",
    date: "2026-11-13",
    dateLabel: "13 November 2026",
    toolSlug: "percentage-calculator",
    toolName: "Percentage Calculator",
    howTo: {
      name: "Turning obtained marks into a percentage",
      steps: [
        "Add your obtained marks from every subject into one total.",
        "Divide that total by the maximum marks for all subjects combined.",
        "Multiply by 100 — 450 out of 600 becomes 450 ÷ 600 × 100 = 75%.",
      ],
    },
    sections: [
      {
        h: "Per cent simply means per hundred",
        p: [
          "Learning how to calculate percentage starts with the words themselves: per cent means per hundred. Seventy-five percent is 75 out of every 100. Fifty percent is half of anything — half of 600 marks, half of a monthly salary, half of a price tag in the bazaar. Hold onto that picture and the formulas stop being rules to memorise; they become obvious descriptions of a fraction written out of 100.",
          "That single idea explains why percentages appear everywhere at once. Boards report results as percentages, shops advertise discounts in percent, employers announce salary rises the same way, and banks quote interest as a percentage. The settings differ, but the structure never does: a part held up against a whole. Master the three calculations below and every one of those situations opens with the same key.",
        ],
      },
      {
        h: "How to calculate percentage: three formulas",
        p: [
          "First, what percentage is one number of another? Divide the part by the whole and multiply by 100: 450 marks from 600 gives 450 ÷ 600 = 0.75, and 0.75 × 100 = 75%. Second, what is a percentage of a number? Multiply the number by the percentage, then divide by 100: 20% of 1,500 is 1,500 × 20 ÷ 100 = 300. Third, by what percentage did something change? Take the difference, divide by the original value and multiply by 100: a price moving from 400 to 500 rose by 100 ÷ 400 = 25%.",
          "Each formula is short, yet exam pressure and busy shop counters are famous for slipped digits. Our [free percentage calculator](/tools/percentage-calculator) offers a mode for each of the three — percent of a number, X is what percent of Y, and percentage increase or decrease. Type the two numbers, read the answer, then run the hand formula beside it until the method feels automatic. A few mental shortcuts help too: 50% is a half, 25% is a quarter, and 10% is found by shifting the decimal point one place left.",
        ],
      },
      {
        h: "Marks out of 1100, 850 or 500",
        p: [
          "For students, this is the calculation that matters most, and it never changes its steps: obtained marks divided by total marks, multiplied by 100. Scoring 935 out of 1,100 gives 935 ÷ 1,100 × 100 = 85%. Scoring 680 out of 850 gives exactly 80%. Scoring 380 out of 500 gives 76%, and 960 out of 1,200 — a familiar intermediate total — gives 80% as well. Swap in your own board's total and the method stands.",
          "Two traps catch students every result season. The first is dividing subject by subject and averaging the percentages; the correct route adds every subject's obtained marks first, then divides once by the combined total, whether that total is 1,100 or any other figure. The second trap is rounding too soon. Carry the full decimal through the working and round only the final answer, to one or two places — 69.27% tells the truth, while a hasty 69% can sit on the wrong side of a grade boundary.",
        ],
      },
      {
        h: "Discounts, salaries and daily scores",
        p: [
          "Shops run on the second formula. A kurta marked at Rs. 2,500 with 20% off saves 20% of 2,500, which is Rs. 500, so you pay Rs. 2,000 at the counter. Salaries run on the third: a rise from Rs. 60,000 to Rs. 66,000 a month is an increase of 6,000, and 6,000 ÷ 60,000 = 10%. Tests return to the first: 32 correct answers from 40 questions is 32 ÷ 40 = 80%, whether the test is in a classroom or a job screening.",
          "Change over time speaks the same language. Typing speed climbing from 25 to 30 words per minute is a gain of 5 on a base of 25 — a 20% improvement. A price sliding from Rs. 1,000 to Rs. 800 has fallen 20%. Whenever a percentage change is quoted at you, ask two questions: from what, and to what? Those answers are all the formula needs. For instant answers use the [percentage calculator](/tools/percentage-calculator); for borrowing, [work out a loan EMI](/tools/loan-calculator) before signing anything, and for sale prices, check the final amount with our [discount calculator](/tools/discount-calculator).",
          "A quick estimate before calculating catches most slips. Suppose a jacket priced at Rs. 3,500 carries 30% off. Ten percent of 3,500 is 350, so 30% is three times that — Rs. 1,050 saved and Rs. 2,450 to pay. If a calculator ever told you the saving was Rs. 105 or Rs. 10,500, the estimate exposes the misplaced decimal instantly. The same sanity check works on marks: 75% of 600 should give back 450, because 75% is three-quarters and three-quarters of 600 is 450. Estimate first, calculate second, and compare — that habit is worth more than memorising any single formula, because it protects you in exams, in shops and on salary slips alike.",
        ],
      },
      {
        h: "Percentage points, wrong bases and over 100%",
        p: [
          "The sneakiest confusion is percentage points versus percent. A result improving from 40% to 50% has gained 10 percentage points — but as a relative change it grew by 25%, because 10 ÷ 40 = 25%. News reports blur this constantly, and exam setters know it, so read the question twice and decide which of the two is being asked.",
          "Next, respect the base number. A 20% rise followed by a 20% fall does not return you to the start: 100 grows to 120, then 20% of 120 is 24, leaving 96. Each percentage acts on whatever value it starts from, and that value changed after the first step. Finally, percentages above 100 are perfectly legal — achieving 150% of a target means one and a half times the target, a normal sight in growth figures and sales reports. This calculator and its neighbours live among [all our free math tools](/tools/math).",
        ],
      },
    ],
    faqs: [
      { q: "How to calculate percentage for my exam marks?", a: "Add the obtained marks from all subjects, divide by the total marks and multiply by 100 — with 450 marks from 600, that is 450 ÷ 600 × 100, giving 75%." },
      { q: "What is the basic percentage formula?", a: "Percentage = (part ÷ whole) × 100. For a percentage of a number, use (percentage ÷ 100) × number." },
      { q: "How do I work out 20% of an amount?", a: "Multiply the amount by 20, then divide by 100: for 1,500 that gives 1,500 × 20 ÷ 100 = 300." },
      { q: "What separates percent from percentage points?", a: "Moving from 40% to 50% is a rise of 10 percentage points, yet a 25% increase relative to the starting 40%. Points measure the gap; percent measures relative change." },
    ],
  },
  {
    slug: "how-to-compress-an-image-to-20kb",
    title: "How to Compress an Image to 20KB",
    description: "Compress an image to 20KB for a government or university form: resize to about 800 pixels first, then lower JPG quality — worked example inside.",
    date: "2026-11-20",
    dateLabel: "20 November 2026",
    toolSlug: "compress-image-to-20kb",
    toolName: "Compress Image to 20KB",
    howTo: {
      name: "Shrinking a photo under the 20 KB cap",
      steps: [
        "Open the compress image to 20KB page and upload your photo; the 20 KB target is already set for you.",
        "Bring the width down to roughly 800 pixels, leaving aspect ratio on so the height adjusts itself.",
        "Press Compress to 20 KB and let the tool test quality levels until it finds the best one that fits.",
        "Download the file and judge it at thumbnail size, the size the form will actually display.",
      ],
    },
    sections: [
      {
        h: "Nobody picks 20 KB — the form picks it",
        p: [
          "To compress an image to 20KB is rarely a creative choice; it is an order handed down by an upload form. Several government and university portals in Pakistan refuse any photo heavier than 20 KB, and scholarship and job application systems often set the same cap. Your phone, meanwhile, produces pictures of 2 to 4 MB. The form does not explain the mismatch — it simply rejects the file, sometimes after you have filled in every other field, which is why this small task causes so much last-minute stress.",
          "The same tiny size suits profile pictures and avatars. A WhatsApp display photo, a student portal picture or a forum avatar is displayed only a few hundred pixels wide, so a 20 KB version looks identical on screen to the multi-megabyte original while uploading in a second on a weak mobile signal. What 20 KB cannot do is print work or full-screen viewing. Accept that boundary and the job becomes a calm two-minute routine: shrink the dimensions, then squeeze the quality, then inspect the result at the size it will be shown.",
          "A little preparation pays off before you touch any tool. Choose a photo with a plain background and good light on the face, because busy detail — crowds, trees, patterned walls — eats kilobytes that your face needs. Crop away empty space at the edges. Starting from a clean, tight picture is the difference between a recognisable thumbnail and a blurry smudge.",
        ],
      },
      {
        h: "Dimensions first, quality second",
        p: [
          "Two different levers make a photo smaller, and confusing them is the root of most failures. Resizing changes dimensions, the width and height measured in pixels; a phone picture typically spans 3,000 to 4,000 pixels across. Compression changes file size, the kilobytes, by discarding fine detail that eyes barely miss at small sizes. Dragging only the quality slider on a 4,000-pixel-wide photo still leaves an enormous amount of data, so the file stays stubbornly heavy or turns to mush.",
          "Work in the right order. Resize to about 800 pixels wide first, which removes most of the data in one stroke, then lower JPG quality to roughly 60 to 70% and the file slips under 20 KB. Our [free compress image to 20KB tool](/tools/compress-image-to-20kb) automates the second lever: it tries quality settings from 92% down to 8% and keeps the highest one whose file fits beneath 20 KB, so you receive the best-looking version the limit allows. Format matters as much as settings — the target-size method works with JPG and WebP, while PNG is lossless and preserves every pixel exactly, meaning a quality slider does nothing to it. Convert a PNG to JPG or WebP first, or 20 KB will stay out of reach.",
        ],
      },
      {
        h: "How to compress an image to 20KB without the headache",
        p: [
          "Open the [compress image to 20KB page](/tools/compress-image-to-20kb) and upload the photo; the target is preset to 20 KB, so there is nothing to type. Set the width near 800 pixels with aspect ratio kept on, letting the height follow automatically so faces do not stretch. Press Compress to 20 KB, and the tool renders the picture at descending quality levels, keeping the finest version that fits. Download it, then view it small — as a thumbnail, not pinched open full-screen — because thumbnail size is how the form, the avatar slot or the portal will present it.",
          "Everything runs inside your browser. The photo is never sent to a server, which matters when the picture is your own ID photo, and there is no account to create and no watermark stamped across your face. Images are handled one at a time, so three forms mean three quick rounds. If a result fits the limit yet looks soft, resist raising quality and hoping; crop tighter instead, so the precious kilobytes describe the subject rather than the background. A plain backdrop costs almost nothing, while a crowded one spends your budget for you.",
        ],
      },
      {
        h: "A 2.4 MB phone photo, reduced to about 18 KB",
        p: [
          "Concrete numbers make the method believable. Take a typical phone photo: 2.4 MB, measuring 4,032 by 3,024 pixels. Resize it to 800 by 600 and compress at around 65% quality, and it lands near 18 KB — comfortably inside the cap and still crisp at thumbnail size. Dimensions did the heavy lifting; quality merely finished the job.",
          "Skip the resize and the same photo tells a sadder story. At full size it needs quality below 10% to reach 20 KB, and the result looks badly damaged: blocky edges, smeared skin, text dissolved into grey. The lesson generalises. Whenever a form allows more room, take it — [compress image to 50KB](/tools/compress-image-to-50kb) or [compress image to 100KB](/tools/compress-image-to-100kb) instead of forcing 20 KB. A larger allowance buys a sharper, larger picture, and squeezing harder than required only harms your own application photo.",
          "Before uploading anywhere, confirm the saved file really is under the cap, because downloading and re-saving through some apps can quietly change the size. On a computer, right-click the file and open Properties to see its size in KB; on a phone, open the image details in your gallery or file manager. Give the file a clear name too — something like your-name-photo.jpg — so that when a form asks you to browse for it among dozens of camera images, you pick the compressed copy and not the 3 MB original. That one naming habit prevents the most common repeat rejection: a perfect 18 KB photo sitting in Downloads while the untouched original gets uploaded by mistake. Keep the original untouched in its own place as well, since every future form may ask for a different size, and starting again from the full-quality picture always gives a better result than re-compressing an already squeezed copy.",
        ],
      },
      {
        h: "Knowing when 20 KB is simply too small",
        p: [
          "At this size a photo is roughly 800 pixels wide at 60 to 70% quality, which serves a form thumbnail or avatar perfectly well. Detail is where it breaks. Group photos, busy street scenes and documents covered in small print all soften at 20 KB, because fine lines are expensive in data. Anything destined for print, or for viewing larger than a thumbnail, deserves a bigger file — step up to 50 KB where the form permits, or 100 KB for a picture people will genuinely look at, and further still when no cap applies.",
          "Two final expectations keep people out of trouble. First, the output lands under 20 KB rather than exactly on it: quality changes in steps, the tool keeps the best step that fits, and results usually fall between 15 and 20 KB. Every file beneath the cap passes the form's check, so chasing an exact 20.0 KB is wasted effort. Second, shape and size are separate jobs. If the photo also needs squaring for an avatar, run it through our [free image resizer](/tools/image-resizer) first; for an ID-style picture, the [passport size photo maker](/tools/passport-size-photo-maker) sets the proportions, and compression to 20 KB comes last.",
          "Read the form's instructions once more before choosing a target, because caps vary more than people assume. One portal demands 20 KB, the next happily accepts 50 KB, 100 KB or even 200 KB, and using the largest size allowed always gives the clearest picture. The reverse mistake hurts just as much: uploading a 20 KB thumbnail where 200 KB was permitted leaves your photo looking needlessly soft beside everyone else's. Match the file to the stated limit, keep the untouched original safe for the next application, and this once-dreaded step shrinks to what it should be — a minute of preparation between you and a submitted form.",
        ],
      },
    ],
    faqs: [
      { q: "How much quality will I lose at 20KB?", a: "Some, unavoidably — 20 KB is very small. At avatar or form-thumbnail size the loss is hard to spot, since screens show only a few hundred pixels. For print or full-screen viewing, use 100 KB or 200 KB instead." },
      { q: "Why does my PNG refuse to go under 20KB?", a: "PNG is lossless: it stores every pixel exactly, so quality settings have no effect on it. Convert the picture to JPG or WebP first, then compress — that conversion is usually the biggest saving of all." },
      { q: "Can the result be exactly 20.0 KB?", a: "The tool aims below the cap, not exactly on it. It keeps the highest quality that fits, so files usually land between 15 and 20 KB, and anything under the limit passes the form's check." },
      { q: "How do I compress an image to 20KB for an application form?", a: "Upload the photo on the compress image to 20KB page, resize it to about 800 pixels wide, and press Compress to 20 KB. The tool tests qualities from 92% down to 8% and keeps the best fit; download it and check it at thumbnail size before submitting." },
    ],
  },
  {
    slug: "how-to-calculate-your-loan-emi",
    title: "How to Calculate Your Loan EMI (Monthly Payment Explained)",
    description: "Learn how loan EMI is calculated with the formula, a Rs. 500,000 worked example, and how rate and term change your monthly payment and total interest.",
    date: "2026-12-25",
    dateLabel: "25 December 2026",
    toolSlug: "loan-calculator",
    toolName: "Loan Calculator",
    howTo: {
      name: "How to calculate your loan EMI, step by step",
      steps: [
        "Open the free Loan Calculator and enter the loan amount — the full amount you plan to borrow.",
        "Enter the annual interest rate as a percentage, exactly as the bank quotes it.",
        "Enter the loan term in years.",
        "Read the monthly payment (your EMI), then check the total interest and total repayment next to it before you judge the loan.",
      ],
    },
    sections: [
      {
        h: "What is an EMI?",
        p: [
          "EMI stands for Equated Monthly Instalment — one fixed amount you pay every month until the loan is finished. The word equated is the point: the payment stays the same from the first month to the last, even though what is inside it keeps changing. Every payment is part interest and part principal (the money you actually borrowed). In the early months most of your payment is interest, because the outstanding balance is still large. As the balance shrinks, the interest part shrinks too, and more of the same fixed payment goes toward the principal. By the last payment, almost all of it is principal.",
          "That is why two loans with the same monthly payment can cost very different amounts in total. A longer loan feels cheaper every month, but you pay interest for more months, so the total interest is higher. A shorter loan hurts more every month, but the total interest is lower. The EMI itself never tells you the full story — you need the total interest and the total repayment next to it, and that is exactly what our [free loan calculator](/tools/loan-calculator) shows: the monthly payment, the total interest, the total repayment, and the number of payments.",
        ],
      },
      {
        h: "The EMI formula, in plain words",
        p: [
          "The formula looks hard, but each part means something simple. EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). P is the loan amount — the principal. r is the monthly interest rate, which is the annual rate divided by 12 and by 100: a 15% annual rate means a monthly rate of 0.0125. n is the number of monthly payments: 3 years means 36 payments, 5 years means 60. The (1 + r)^n part is compound growth — the same idea as compound interest, working against you this time: the balance you owe grows by the rate every month, and your payment has to keep up with it.",
          "You do not need to work this out by hand — that is what the calculator is for. But knowing the formula helps you see why the three inputs matter so much. The amount sets the size of the loan, the rate sets how fast interest piles up, and the term sets how many months you pay it for. Change any one of them and the EMI moves — and the total interest moves even more.",
        ],
      },
      {
        h: "Worked example — Rs. 500,000 at 15% for 3 years",
        p: [
          "Take a real example: you borrow Rs. 500,000 at 15% a year for 3 years. The monthly rate is 15 divided by 12 divided by 100, which is 0.0125. The number of payments is 36. Put those into the formula and the EMI comes out at Rs. 17,332.66 a month. Over 36 months you pay 36 times 17,332.66, which is Rs. 623,975.91 in total. Subtract the Rs. 500,000 you borrowed and the interest is Rs. 123,975.91 — about a quarter of the loan amount again, paid as interest alone.",
          "Now change only the rate. At 12% instead of 15%, the same Rs. 500,000 over the same 3 years costs Rs. 16,607.15 a month, and the total interest falls to Rs. 97,857.58. That is a saving of Rs. 26,118.33 — from a 3 percentage point difference in the rate. And change only the term: at 15% over 2 years instead of 3, the EMI jumps to Rs. 24,243.32 a month, but the total interest drops to Rs. 81,839.78, saving about Rs. 42,136 compared with the 3-year loan. A lower rate and a shorter term both save you real money — the question is always whether your monthly budget can carry the higher payment.",
        ],
      },
      {
        h: "How to use the loan calculator, step by step",
        p: [
          "Step 1: open the [free loan calculator](/tools/loan-calculator) and enter the loan amount — the full amount you plan to borrow. Step 2: enter the annual interest rate as a percentage, exactly as the bank quotes it. Step 3: enter the loan term in years. The calculator shows the monthly payment (your EMI), the total interest, the total repayment, and the number of monthly payments — all at once, so you can judge the loan by its total cost, not just its monthly figure.",
          "If you only need the monthly figure, the dedicated [EMI calculator page](/tools/emi-calculator) gives you the same result with the EMI front and centre. Either way, try the numbers before you sign anything: enter the bank's rate, then try a lower rate to see what a better offer would save you, and try a shorter term to see what it costs you every month. A five-minute check before borrowing is worth far more than a surprise later.",
        ],
      },
      {
        h: "Three mistakes to avoid before you borrow",
        p: [
          "The first mistake is looking only at the EMI. A loan with a small monthly payment and a long term can cost far more in total interest than a loan with a bigger payment and a short term — the worked example above shows a Rs. 42,136 difference from one extra year. Always read the total interest and total repayment next to the EMI.",
          "The second mistake is confusing a flat rate with a reducing-balance rate. Most banks quote a reducing-balance rate, where interest is charged on the amount you still owe, which falls every month. A flat rate charges interest on the full original amount for the whole term, so the same quoted percentage costs much more. If a lender quotes a flat rate, the calculator's result will not match — ask for the reducing-balance rate, or walk away.",
          "The third mistake is borrowing up to the maximum the bank allows. The bank's limit is about what it can recover, not about what you can comfortably pay. Leave room in your monthly budget for the unexpected — a smaller loan with a payment you can always make beats a bigger loan that breaks you in a bad month. If the EMI is more than about a third of your monthly income, think twice. And remember the calculator does not include processing fees, taxes or insurance — the lender's total cost is always a little higher than the calculator's total repayment.",
        ],
      },
    ],
    faqs: [
      { q: "What is EMI?", a: "EMI is an Equated Monthly Instalment — one fixed amount you pay every month until the loan is finished. Each payment is part interest and part principal; the interest share is biggest at the start and shrinks as the balance falls." },
      { q: "How is EMI calculated?", a: "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the number of monthly payments." },
      { q: "Does the calculator show a payment-by-payment schedule?", a: "No. It shows the monthly payment, the total interest, the total repayment and the number of monthly payments. It does not break the loan down into a month-by-month table." },
      { q: "Can I use it for a car loan or a home loan?", a: "Yes — any loan with a fixed annual rate and a fixed term. The result does not include processing fees, taxes or insurance, so the lender's total cost will be a little higher." },
    ],
  },
];

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}
