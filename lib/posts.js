// Blog posts — single source of truth for the /blog listing and post pages.
// Original, helpful guides written for RanaFreeTools (November 2026).
// Each post links to its related free tool. No search volumes are claimed.
export const POSTS = [
  {
    "slug": "how-to-count-words-and-characters-correctly",
    "title": "How to Count Words and Characters Correctly",
    "description": "Count words and characters before you submit: what counts as a word, spaces or no spaces, and how essays, forms and posts fit inside a set limit.",
    "date": "2026-11-03",
    "dateLabel": "3 November 2026",
    "toolSlug": "word-counter",
    "toolName": "Word Counter",
    "howTo": {
      "name": "Counting a draft before you send it",
      "steps": [
        "Drop the finished draft into the Word Counter, or type in the box and watch the totals change while you edit.",
        "Use the total your limit asks for: words for essays, characters with spaces for most forms and posts, characters without spaces only if the form says so.",
        "Too long? Cut padding first, words like very, really and just, and shorten heavy sentences before you remove a whole point.",
        "Leave a few words spare under the maximum. Another program may count hyphens or numbers slightly differently."
      ]
    },
    "sections": [
      {
        "h": "Limits hide in almost every form",
        "p": [
          "Almost nothing you write is open-ended. An essay stops at 500 words. A scholarship statement might allow 650. A cover letter is expected to stay near 300, and an online form can cut your answer off mid-sentence if you pass its character cap. Even a caption has a limit. The bad moment is finding this out after you press submit, when fixing it means starting the form again.",
          "Counting a short paragraph by hand is fine. Counting 800 words by hand is slow, and missing one line throws the whole total out. A [free word counter](/tools/word-counter) does it the moment you paste. Ours shows words, characters, sentences and paragraphs together, plus a reading time estimate, so one look tells you if the draft fits and if it drags.",
          "Say your essay limit is 500 words and you have written 540. Forty words have to go. Cutting without a live count is guesswork, and you may lose your best sentence. With the count on screen, each deletion shows its effect at once. Trimming turns into ordinary editing."
        ]
      },
      {
        "h": "What exactly counts as one word?",
        "p": [
          "The basic rule is simple. A word is a run of characters separated by whitespace: a space, a tab or a line break. So 'My school is near the river' is six words. 'In 2026' is two, because a number counts as a word too. Dates, prices and roll numbers all add one each, same as ordinary words.",
          "The arguments start where words join up. Is 'well-known' one word or two? Different programs give different answers. 'And/or' causes the same split, and so does a dash typed with no spaces around it. Nobody is cheating here. Each program just draws the line in a slightly different place. That is why landing exactly on a strict limit is risky. Stay a little under it.",
          "Characters come in two versions, and mixing them up causes real trouble. One total includes every space. The other counts only letters, numbers and punctuation. Most forms and platforms count the full text, spaces included, so that is usually the figure to watch. If the instructions say characters without spaces, use the other one. Sentences are counted by full stops, question marks and exclamation marks. A blank line starts a new paragraph. Reading time is a rough guide based on about 200 to 250 words a minute, which is a normal adult pace."
        ]
      },
      {
        "h": "How to count words and characters in practice",
        "p": [
          "Count the finished version, not an early draft. Late edits change length more than people think. Paste it in, then read the number that matches your limit: words for essays and statements, characters with spaces for short fields and social posts. If you are over, look for filler before you look for ideas to delete. Very, really, just and actually can usually go. 'In order to' can become 'to'. One long, padded sentence often hides ten spare words.",
          "Web writers check the same numbers for other jobs. A page title of about 50 to 60 characters shows in full in search results. A search description sits well at 150 to 160 characters. Blog posts often run 800 to 2,000 words. A one-page essay is near 500, and admission essays commonly fall between 250 and 650. Knowing the target before you write saves a rewrite later. Need one line repeated many times for a caption or practice sheet? Our [Text Repeater](/tools/text-repeater) makes the copies for you."
        ]
      },
      {
        "h": "Why Word, Docs and online counters disagree",
        "p": [
          "Paste the same text into Microsoft Word, Google Docs and an online counter. The totals may differ by a few words. This looks like an error, but it is mostly rules. Each program treats hyphenated words, slashes, numbers and symbols in its own way. Plain prose gives close totals. Text full of hyphenated adjectives drifts further apart.",
          "Characters cause a quieter panic. A form allows 280 characters. Your counter says 300. Before you start deleting, check which total you are reading. One may include spaces and the other may not. Read the form wording carefully and compare the same kind of count. If the wording is unclear, assume spaces count. Text that fits with spaces fits either way."
        ]
      },
      {
        "h": "Final checks before the submit button",
        "p": [
          "Read it once for sense. Then check the numbers. Words should sit below the maximum with a few to spare. Characters, spaces included, should fit the box they are going into. Look at paragraphs too. One huge block is hard to read on a phone, and splitting it costs you nothing.",
          "Some drafts are private: a statement of purpose, a resignation letter, personal notes. The RanaFreeTools counter works inside your browser, so your text stays on your device and is not uploaded anywhere. For other writing jobs, browse [all our free text tools](/tools/text) and pick what fits."
        ]
      }
    ],
    "faqs": [
      {
        "a": "A space, tab or line break separates one word from the next, and numbers count as words too. Characters come in two totals, with spaces and without, because different limits use different measures.",
        "q": "How do tools count words and characters?"
      },
      {
        "a": "In most cases, yes. Forms and social platforms usually count every space in the text, so go by the with-spaces total unless the instructions clearly tell you not to.",
        "q": "Do spaces count towards a character limit?"
      },
      {
        "a": "Word treats hyphens, slashes, numbers and symbols its own way, and other counters differ. Usually the gap is only a few words. Finish a few words under a strict maximum and it will not matter.",
        "q": "Why is my total different in Microsoft Word?"
      },
      {
        "a": "No. Counting happens in your own browser, and your text is never uploaded or stored.",
        "q": "Is my text sent to a server?"
      }
    ]
  },
  {
    "slug": "bmi-calculator-what-your-bmi-means",
    "title": "BMI Calculator: What Your BMI Really Means",
    "description": "Use a BMI calculator properly: the simple formula, the four adult weight bands, a healthy weight range for your height, and what one number misses.",
    "date": "2026-11-05",
    "dateLabel": "5 November 2026",
    "toolSlug": "bmi-calculator",
    "toolName": "BMI Calculator",
    "howTo": {
      "name": "Getting a reading you can trust",
      "steps": [
        "Measure your height barefoot, and weigh yourself in the morning if you can.",
        "Enter both numbers in the BMI calculator, choosing metric or US units to match your measurements.",
        "Read the three results together: your BMI, its category, and the healthy weight range for your height."
      ]
    },
    "sections": [
      {
        "h": "One number that puts weight in context",
        "p": [
          "Weight on its own tells you very little. Seventy kilograms on someone 1.55 metres tall is one thing. The same 70 kg on someone 1.85 metres tall is quite another. A BMI calculator puts weight against height, which is the fairer comparison. Body Mass Index gives health workers a quick first check. It starts a conversation. It does not finish one.",
          "The sum is short. Divide weight in kilograms by height in metres squared. At 70 kg and 1.75 m, that is 70 divided by 3.0625, which comes to about 22.9. If you measured in pounds, feet and inches, a [free BMI calculator](/tools/bmi-calculator) does the conversion for you. It only asks for height and weight. There is no age or sex box to fill in."
        ]
      },
      {
        "h": "The four adult bands, and your healthy range",
        "p": [
          "Adults are read against four bands. Under 18.5 is underweight. From 18.5 to 24.9 is the healthy weight range. From 25 to 29.9 is overweight, and 30 or more is obese. These lines came from large studies that linked BMI ranges to health risk across thousands of people. They describe groups well. They cannot see the one person standing on the scale, and that matters.",
          "The calculator also gives a healthy weight range for your height: the lightest and heaviest weights that keep BMI between 18.5 and 24.9. For someone 1.75 m tall, that is roughly 56.7 kg to 76.3 kg. A range like that is far more useful than chasing one exact target weight."
        ]
      },
      {
        "h": "Using the BMI calculator well",
        "p": [
          "How you measure decides whether the result means anything. Stand barefoot against a wall for height. Shoes add a centimetre or two and flatter the answer. Weigh yourself before breakfast, on the same scale each time. You are comparing yourself with yourself over weeks, so being consistent matters more than being perfect.",
          "Your weight moves during the day. Food, water and a hard workout can shift it by a kilogram or more between morning and evening. None of that is fat gained or lost. So do not judge yourself on one reading. Check again after a few weeks and watch which way it is heading. The trend is the honest part."
        ]
      },
      {
        "h": "What this number cannot see",
        "p": [
          "BMI cannot tell muscle from fat. A wrestler or a regular gym-goer may land in the overweight band while carrying very little fat, because muscle is dense and heavy. It also cannot see where weight sits. Fat around the waist carries more risk than fat on the hips or thighs, yet the formula treats both the same. Two people with the same BMI can have very different health.",
          "Age changes the picture too. Older adults lose muscle over time, so the same figure can mean something different. Children and teenagers must not be judged by adult bands at all; they need age-based growth charts. Pregnancy, some illnesses and some medicines change the meaning as well. That is why a doctor looks at waist size, blood pressure, blood sugar, activity and family history before advising. A healthy-band result does not promise good health. A result outside it does not prove illness."
        ]
      },
      {
        "h": "Turning a result into a sensible next step",
        "p": [
          "In the healthy range? Your job is mostly to stay there: move regularly, eat sensibly, sleep enough. Above or below it, talk to a doctor or a registered dietitian instead of starting a crash diet. Small changes you can keep, a daily walk, fewer sugary drinks, regular meal times, are the ones that actually move weight. For the food side, you can [estimate your daily calorie needs](/tools/calorie-calculator) from age, height, weight and activity.",
          "Check again every few weeks, at the same time of day, and note the trend rather than reacting to each reading. Used like that, BMI is a useful early warning. It is guidance drawn from population patterns, not a diagnosis, and it never replaces professional advice. Both tools sit among [all our free health tools](/tools/health)."
        ]
      }
    ],
    "faqs": [
      {
        "a": "It divides your weight in kilograms by your height in metres multiplied by itself, so 70 kg at 1.75 m gives about 22.9. Pounds, feet and inches are converted for you.",
        "q": "How does a BMI calculator work out my result?"
      },
      {
        "a": "For most adults it is 18.5 to 24.9. Under 18.5 is classed as underweight, 25 to 29.9 as overweight, and 30 or more as obese.",
        "q": "Which BMI range is considered healthy?"
      },
      {
        "a": "Yes. Muscle is heavy for its size, so a very muscular person can score high while carrying little fat. The formula sees total weight, not what it is made of.",
        "q": "Can a muscular person get a misleading BMI?"
      },
      {
        "a": "No. Children and teenagers need charts that take their age into account. This calculator uses the adult bands and only asks for height and weight.",
        "q": "Is this calculator suitable for children?"
      }
    ]
  },
  {
    "slug": "compound-interest-explained",
    "title": "Compound Interest Explained: How Money Grows",
    "description": "Compound interest explained in rupees: simple against compound growth, the formula in plain words, monthly saving, inflation, and starting early.",
    "date": "2026-11-06",
    "dateLabel": "6 November 2026",
    "toolSlug": "compound-interest-calculator",
    "toolName": "Compound Interest Calculator",
    "howTo": {
      "name": "Running your own savings scenario",
      "steps": [
        "Enter what you can start with today, even if it feels too small to mention.",
        "Add the yearly return you expect, as a percentage.",
        "Set the years, and add a monthly contribution if you will save from each salary.",
        "Compare the final value, the total you put in, and the interest earned. The gap between the first two is the point."
      ]
    },
    "sections": [
      {
        "h": "Interest that earns its own interest",
        "p": [
          "Here is the whole idea. With compound interest, you earn interest on your original money and on the interest already added. Simple interest only ever pays on the starting amount, so it grows in a straight line. Compound growth bends upward. Slowly at first. Then faster, because the amount earning interest keeps getting bigger.",
          "Try Rs. 10,000 at 10% a year. Simple interest pays Rs. 1,000 a year, so after ten years you have Rs. 20,000. Compound interest also pays Rs. 1,000 in year one, but year two pays 10% of Rs. 11,000, which is Rs. 1,100. After ten years the balance is about Rs. 25,937. Same deposit, same rate, nearly Rs. 6,000 more. And the gap keeps widening, because each year's interest joins in and earns its own."
        ]
      },
      {
        "h": "The compound interest formula, without the fear",
        "p": [
          "The formula is A = P(1 + r)^n. It looks worse than it is. A is the final amount. P is the principal, your starting money. r is the yearly rate as a decimal, so 10% becomes 0.10. n is the number of years. The power part just means repeated growth: the balance grows by the rate, then the new balance grows again, once for every year you leave it alone. Monthly deposits fit the same pattern. Each one starts compounding from the month it goes in.",
          "You do not need to work powers out by hand. Our [compound interest calculator](/tools/compound-interest-calculator) asks for the starting amount, yearly rate, years and any monthly contribution. It then shows the future value, your total contributions and the interest earned. Read those three together. The distance between what you put in and what you end with is patience, paid in rupees."
        ]
      },
      {
        "h": "Trying scenarios until the lesson sticks",
        "p": [
          "Start with honest numbers. A small starting amount is fine; the habit counts for more. A savings account might pay around 5 to 10% a year. Investments promise nothing certain, so try a cautious rate and a hopeful one and look at the spread. Pick a monthly amount you can really keep up. Rs. 5,000 a month for ten years is Rs. 600,000 paid in before any interest. Regular deposits build the base, and compounding multiplies it. One note on the tool: it compounds once a year, so read the result as a yearly-compounding estimate.",
          "Then change one thing at a time. Stretch ten years to twenty and watch the interest jump. Raise the monthly amount a little and see the ending balance move. Ten minutes of this teaches the lesson better than any lecture. Time and steady deposits move the result far more than hunting for a slightly higher rate."
        ]
      },
      {
        "h": "Why starting early beats saving more",
        "p": [
          "Three things control the outcome: amount, rate and time. Time is the one people underrate. Leave that Rs. 10,000 at 10% for twenty years instead of ten and it reaches about Rs. 67,275, because the second decade compounds on a much bigger balance. Starting ten years earlier often beats doubling your deposits later. Early money gets extra years that later effort cannot buy back. The best day to start was years ago. Today, with a realistic amount, is second best. Borrowing is the same maths running against you, so before a loan, [work out the monthly payment](/tools/loan-calculator) and see the true cost.",
          "Be careful chasing high rates. Higher returns usually mean higher risk, and market returns are never guaranteed. A modest rate held for decades often beats a flashy one that collapses after a year. Inflation takes a quiet cut too. If prices rise 8% a year and your money grows 10%, your buying power grows by only about 2%. The calculator shows growth before inflation, so keep that in mind when the final figure looks lovely."
        ]
      },
      {
        "h": "Mistakes that quietly shrink the result",
        "p": [
          "The common mistake is quitting early. The first years look dull. Interest barely moves, so people withdraw, switch plans or stop paying in just before the curve steepens. The heavy growth sits in the later years, when the balance is large. Fees and taxes are the second leak. Real accounts charge them, the calculator leaves them out, and over decades they take a noticeable slice.",
          "And a projection is not a promise. The result comes entirely from the rate you typed in. Real returns rise and fall, and some years go backwards. Use the numbers to build a plan you can keep: a monthly amount that survives a bad month, a rate you can defend, a review once a year. Then let time do the heavy work. More money calculators sit among [all our free finance tools](/tools/finance)."
        ]
      }
    ],
    "faqs": [
      {
        "a": "A = P(1 + r)^n: the final amount is the principal times one plus the yearly rate, repeated for each year. Monthly deposits earn interest from the month they go in.",
        "q": "What is the compound interest formula?"
      },
      {
        "a": "Simple interest pays only on your original deposit. Compound interest pays on the interest too, so Rs. 10,000 at 10% reaches about Rs. 25,937 in ten years, not Rs. 20,000.",
        "q": "How does compound interest differ from simple interest?"
      },
      {
        "a": "Use it as a guide, not a promise. The result depends on the rate you type in, interest is added once a year, and fees, taxes and inflation are not included.",
        "q": "Can I rely on the calculator's final figure?"
      },
      {
        "a": "Those early years give your money longer to build on itself. At the same rate, a second decade can roughly double the growth, which later saving struggles to match.",
        "q": "Why does starting ten years earlier help so much?"
      }
    ]
  },
  {
    "slug": "how-to-download-youtube-thumbnail",
    "title": "How to Download a YouTube Thumbnail in High Quality",
    "seoTitle": "Download YouTube Thumbnail in HD Quality",
    "description": "Download a YouTube thumbnail at full 1280×720 size: copy the video link, choose a size, and save the JPG in seconds. No account or upload is needed.",
    "date": "2026-11-07",
    "dateLabel": "7 November 2026",
    "toolSlug": "youtube-thumbnail-downloader",
    "toolName": "YouTube Thumbnail Downloader",
    "howTo": {
      "name": "Saving a cover image from a video link",
      "steps": [
        "Copy the video link from the address bar, or tap Share then Copy link in the phone app.",
        "Paste the link into the YouTube thumbnail downloader on RanaFreeTools.",
        "Press Get Thumbnails. Every size YouTube holds for that video will be listed.",
        "Press Download under the size you want. It saves as a normal JPG."
      ]
    },
    "sections": [
      {
        "h": "The cover image does the persuading",
        "p": [
          "Nobody hears a video first. They see its YouTube thumbnail, the still cover image in search results, on the home feed and beside the watch page, and they decide in a second whether to click. Creators spend real time on these pictures for that reason. So people often need the image itself: a student putting a video into class slides, a blogger linking to a tutorial, a designer studying covers that work, a creator saving the cover of their own upload.",
          "Nothing hidden is being pulled out. The cover images for a public video sit on YouTube's image servers at public addresses, filed under the video ID, that short code in its web address. A downloader reads the ID from your link and shows the images YouTube already serves to everyone. The video itself is never touched."
        ]
      },
      {
        "h": "Four sizes, and which one to take",
        "p": [
          "YouTube usually makes four versions. The biggest, max quality, is 1280 by 720 pixels. Then high quality at 480 by 360, medium at 320 by 180, and a small default at 120 by 90. Not every video has all four. Very old uploads and some very short ones may miss the largest, though high and medium are nearly always there.",
          "Pick by where the picture will go. Slides, a blog post, a printed handout or design reference want the 1280 by 720 file whenever it exists. Smaller versions go blurry as soon as they are stretched. The 480 by 360 size is a fair fallback. The two smallest suit only tiny spots. If no ready size fits your layout, [resize the downloaded image](/tools/image-resizer) to the exact width and height you need."
        ]
      },
      {
        "h": "Download a YouTube thumbnail in under a minute",
        "p": [
          "It takes four moves. Copy the link: address bar on a computer, Share then Copy link on a phone. Paste it into our [free YouTube thumbnail downloader](/tools/youtube-thumbnail-downloader). Watch links, short youtu.be links and Shorts links all work, so do not tidy the address first. Press Get Thumbnails and previews of each size appear. Choose one, press Download, and a JPG lands on your device.",
          "No account. No sign-up form. No waiting. The tool asks YouTube's servers for the public cover image and hands it to your browser. Your video is not uploaded, converted or downloaded at any stage. Copy to saved file usually takes a few seconds, even on a weak mobile connection."
        ]
      },
      {
        "h": "Fair use: study it, credit it, don't claim it",
        "p": [
          "A cover image is someone's work, and downloading it does not make it yours. Studying the design is fine. Using it in a school project, or beside a review with credit to the creator, is reasonable. Re-uploading another channel's cover as your own is not. Neither is using it to mislead viewers about a video, or selling the artwork as your design. If you are unsure, ask the creator. Many say yes to honest use.",
          "Your own uploads are different. Use those covers anywhere, as often as you like. Keeping a backup is smart: the saved JPG can front a blog post, a community post or a talk about the video. Keep the original design file from your editor too. Then changing a word or a face later does not mean rebuilding the cover from nothing. More creator helpers are under [all our free YouTube tools](/tools/youtube)."
        ]
      },
      {
        "h": "When no image appears",
        "p": [
          "An empty result usually has a plain cause. Private videos keep their covers private. Deleted videos have nothing left to show. Age-restricted videos may not show thumbnails to a tool that is not signed in. A link copied from an embedded player on another site can also arrive without the video ID, so there is nothing to look up. Open the video on YouTube itself and copy a fresh link from there.",
          "Missing the largest size is not a fault. It means YouTube never made that version for this video, so take the next size down. If the download seems to vanish, check your browser download settings, then the Downloads folder on a computer or Downloads and Gallery on a phone. The JPG is almost certainly there, quietly saved."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Normal watch links, short youtu.be links and Shorts links are all fine. Paste the address just as you copied it. There is no need to tidy it up first.",
        "q": "Which links work with the YouTube thumbnail downloader?"
      },
      {
        "a": "There are up to four: max quality at 1280×720, high at 480×360, medium at 320×180 and default at 120×90. You can take whichever of those YouTube has made for that video.",
        "q": "What sizes can I download?"
      },
      {
        "a": "No. You only get the cover picture, saved as a JPG. The video itself is not downloaded, and nothing is uploaded either.",
        "q": "Does downloading a thumbnail also download the video?"
      },
      {
        "a": "Private, deleted and age-restricted videos often keep their covers out of reach. Copy a fresh link from the video page on YouTube and try again.",
        "q": "Why did a private video show nothing?"
      }
    ]
  },
  {
    "slug": "how-to-calculate-percentage",
    "title": "How to Calculate Percentage — Marks Examples",
    "description": "How to calculate percentage for marks out of 1100, shop discounts and salary rises, with three simple formulas and examples you can check by hand.",
    "date": "2026-11-13",
    "dateLabel": "13 November 2026",
    "toolSlug": "percentage-calculator",
    "toolName": "Percentage Calculator",
    "howTo": {
      "name": "Turning obtained marks into a percentage",
      "steps": [
        "Add up the marks you got in every subject.",
        "Divide that total by the maximum marks for all subjects together.",
        "Multiply by 100. For 450 out of 600: 450 ÷ 600 × 100 = 75%."
      ]
    },
    "sections": [
      {
        "h": "Per cent simply means per hundred",
        "p": [
          "Start with the words. Per cent means per hundred. So 75% is 75 out of every 100. And 50% is half of anything: half of 600 marks, half of a salary, half of a price in the bazaar. Keep that picture in mind and the formulas stop feeling like rules to memorise. They are just a fraction written out of 100.",
          "That is why percentages turn up everywhere at once. Boards give results in percent. Shops advertise discounts in percent. Employers announce salary rises in percent, and banks quote interest the same way. The setting changes, the shape does not: a part measured against a whole. Learn the three calculations below and all of those situations open with the same key."
        ]
      },
      {
        "h": "How to calculate percentage: three formulas",
        "p": [
          "One: what percentage is this number of that number? Divide the part by the whole, then multiply by 100. With 450 marks from 600, that is 450 ÷ 600 = 0.75, and 0.75 × 100 = 75%. Two: what is a percentage of a number? Multiply the number by the percentage and divide by 100. So 20% of 1,500 is 1,500 × 20 ÷ 100 = 300. Three: by what percentage did something change? Take the difference, divide by the original value, multiply by 100. A price going from 400 to 500 rose by 100 ÷ 400 = 25%.",
          "Each formula is short. Exam pressure and a busy shop counter still manage to slip a digit. Our [free percentage calculator](/tools/percentage-calculator) has a mode for each one: percent of a number, X is what percent of Y, and percentage increase or decrease. Type two numbers, read the answer, and do the hand version beside it until it feels automatic. A few shortcuts help as well. Fifty percent is a half, 25% is a quarter, and 10% is the decimal point moved one place left."
        ]
      },
      {
        "h": "Marks out of 1100, 850 or 500",
        "p": [
          "For students this is the one that matters, and the steps never change: obtained marks divided by total marks, multiplied by 100. A score of 935 out of 1,100 gives 935 ÷ 1,100 × 100 = 85%. A score of 680 out of 850 gives exactly 80%. With 380 out of 500 you get 76%, and 960 out of 1,200, a common intermediate total, gives 80% too. Put in your own board total. The method holds.",
          "Two traps catch students every result season. First, working out each subject separately and averaging the percentages. Do not. Add all the obtained marks first, then divide once by the combined total. Second, rounding too early. Carry the full decimal through and round only the final answer, to one or two places. Writing 69.27% tells the truth. A quick 69% can land on the wrong side of a grade boundary."
        ]
      },
      {
        "h": "Discounts, salaries and daily scores",
        "p": [
          "Shops use the second formula. A kurta at Rs. 2,500 with 20% off saves 20% of 2,500, which is Rs. 500, so you pay Rs. 2,000. Salaries use the third. A rise from Rs. 60,000 to Rs. 66,000 a month is Rs. 6,000 more, and 6,000 ÷ 60,000 = 10%. Tests go back to the first: 32 right answers from 40 questions is 32 ÷ 40 = 80%, in a classroom or a job screening alike.",
          "Change over time speaks the same language. Typing speed up from 25 to 30 words a minute is a gain of 5 on a base of 25, so 20% better. A price down from Rs. 1,000 to Rs. 800 has fallen 20%. When someone quotes a percentage change at you, ask: from what, and to what? Those two answers are all the formula needs. For a quick answer use the [percentage calculator](/tools/percentage-calculator). Before borrowing, [work out a loan EMI](/tools/loan-calculator). For sale prices, check the final amount with our [discount calculator](/tools/discount-calculator).",
          "Estimate first and you will catch most slips. A jacket at Rs. 3,500 with 30% off: 10% of 3,500 is 350, so 30% is three times that, Rs. 1,050 saved and Rs. 2,450 to pay. If a calculator said the saving was Rs. 105 or Rs. 10,500, your estimate exposes the misplaced decimal at once. Marks work the same way. Seventy-five percent of 600 should give back 450, because 75% is three-quarters and three-quarters of 600 is 450. Estimate, calculate, compare. That habit protects you in exams, in shops and on salary slips."
        ]
      },
      {
        "h": "Percentage points, wrong bases and over 100%",
        "p": [
          "Watch out for percentage points. A result improving from 40% to 50% has gained 10 percentage points. As a relative change it grew by 25%, because 10 ÷ 40 = 25%. News reports blur this all the time, and exam setters know it. Read the question twice and decide which one is being asked.",
          "Mind the base number too. A 20% rise followed by a 20% fall does not bring you back to the start. One hundred grows to 120, then 20% of 120 is 24, leaving 96. Each percentage acts on the value in front of it, and that value changed after the first step. And percentages over 100 are legal. Hitting 150% of a target means one and a half times the target, normal in growth and sales figures. This calculator and its neighbours live among [all our free math tools](/tools/math)."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Add up the marks you got in every subject, divide that total by the maximum marks, then multiply by 100. For example, 450 out of 600 is 450 ÷ 600 × 100, which gives 75%.",
        "q": "How to calculate percentage for my exam marks?"
      },
      {
        "a": "Percentage = (part ÷ whole) × 100. To find a percentage of a number instead, work out (percentage ÷ 100) × number.",
        "q": "What is the basic percentage formula?"
      },
      {
        "a": "Multiply the amount by 20 and divide the answer by 100. With 1,500, that is 1,500 × 20 ÷ 100 = 300.",
        "q": "How do I work out 20% of an amount?"
      },
      {
        "a": "Going from 40% to 50% is a rise of 10 percentage points, but a 25% increase against the starting value. Points measure the gap; percent measures relative change.",
        "q": "What separates percent from percentage points?"
      }
    ]
  },
  {
    "slug": "how-to-compress-an-image-to-20kb",
    "title": "How to Compress an Image to 20KB",
    "description": "Compress an image to 20KB for a government or university form: resize to about 800 pixels first, then lower the JPG quality. Worked example inside.",
    "date": "2026-11-20",
    "dateLabel": "20 November 2026",
    "toolSlug": "compress-image-to-20kb",
    "toolName": "Compress Image to 20KB",
    "howTo": {
      "name": "Shrinking a photo under the 20 KB cap",
      "steps": [
        "Open the compress image to 20KB page and upload your photo. The 20 KB target is already set.",
        "Bring the width down to about 800 pixels, with aspect ratio on so the height follows.",
        "Press Compress to 20 KB. The tool tests quality levels and keeps the best one that fits.",
        "Download it and check it at thumbnail size, the size the form will show."
      ]
    },
    "sections": [
      {
        "h": "Nobody picks 20 KB — the form picks it",
        "p": [
          "Nobody chooses to compress an image to 20KB for fun. A form orders it. Several government and university portals in Pakistan refuse any photo over 20 KB, and scholarship and job systems often set the same cap. Your phone takes pictures of 2 to 4 MB. The form does not explain the gap. It just rejects the file, sometimes after you have filled in every other field. That is why such a small job causes so much last-minute stress.",
          "The same small size suits profile pictures and avatars. A WhatsApp display photo, a student portal picture or a forum avatar shows only a few hundred pixels wide, so a 20 KB version looks the same on screen as the multi-megabyte original and uploads in a second on a weak signal. What 20 KB cannot do is print, or fill a screen. Accept that and the job is a calm two minutes: shrink the dimensions, squeeze the quality, check the result at the size it will be shown.",
          "A little preparation helps before you open any tool. Pick a photo with a plain background and good light on the face. Busy detail, crowds, trees, patterned walls, eats kilobytes your face needs. Crop empty space off the edges. A clean, tight starting picture is the difference between a recognisable thumbnail and a blurry smudge."
        ]
      },
      {
        "h": "Dimensions first, quality second",
        "p": [
          "Two levers make a photo smaller, and mixing them up causes most failures. Resizing changes dimensions, the width and height in pixels. A phone picture is often 3,000 to 4,000 pixels across. Compression changes file size, the kilobytes, by throwing away fine detail your eyes barely miss at small sizes. Dragging the quality slider alone on a 4,000-pixel photo leaves a huge amount of data. The file stays heavy, or turns to mush.",
          "Use the right order. Resize to about 800 pixels wide first, which removes most of the data in one go. Then lower JPG quality to roughly 60 to 70% and the file slips under 20 KB. Our [free compress image to 20KB tool](/tools/compress-image-to-20kb) handles the second lever for you: it tries quality from 92% down to 8% and keeps the highest setting that fits under 20 KB, so you get the best-looking version the limit allows. Format matters too. This works with JPG and WebP. PNG is lossless and keeps every pixel exactly, so a quality slider does nothing to it. Convert PNG to JPG or WebP first, or 20 KB stays out of reach."
        ]
      },
      {
        "h": "How to compress an image to 20KB without the headache",
        "p": [
          "Open the [compress image to 20KB page](/tools/compress-image-to-20kb) and upload the photo. The target is preset to 20 KB, so there is nothing to type. Set the width near 800 pixels with aspect ratio on, so the height follows and faces do not stretch. Press Compress to 20 KB. The tool renders the picture at lower and lower quality and keeps the finest version that fits. Download it, then look at it small, as a thumbnail, not pinched open full-screen. Thumbnail size is how the form or avatar slot will show it.",
          "It all runs inside your browser. The photo is never sent to a server, which matters when it is your own ID photo. No account, and no watermark across your face. Images go one at a time, so three forms mean three quick rounds. If a result fits but looks soft, do not raise quality and hope. Crop tighter instead, so the kilobytes describe you rather than the background. A plain backdrop costs almost nothing. A crowded one spends your budget for you."
        ]
      },
      {
        "h": "A 2.4 MB phone photo, reduced to about 18 KB",
        "p": [
          "Numbers make this believable. Take a typical phone photo: 2.4 MB, 4,032 by 3,024 pixels. Resize it to 800 by 600 and compress at around 65% quality, and it lands near 18 KB. Inside the cap, and still clear at thumbnail size. Dimensions did the heavy lifting. Quality just finished the job.",
          "Skip the resize and the story turns sad. At full size, that photo needs quality below 10% to reach 20 KB, and it looks badly damaged: blocky edges, smeared skin, text dissolved into grey. The lesson is general. If a form allows more room, take it. [Compress image to 50KB](/tools/compress-image-to-50kb) or [compress image to 100KB](/tools/compress-image-to-100kb) instead of forcing 20 KB. A bigger allowance buys a sharper picture. Squeezing harder than needed only harms your own application photo.",
          "Before uploading, confirm the saved file really is under the cap. Downloading and re-saving through some apps can quietly change the size. On a computer, right-click the file and open Properties. On a phone, check image details in the gallery or file manager. Name it clearly too, something like your-name-photo.jpg, so you pick the compressed copy and not the 3 MB original from a long list of camera images. That one habit prevents the most common repeat rejection: a perfect 18 KB photo sitting in Downloads while the untouched original gets uploaded by mistake. Keep the original safe as well. The next form may ask for a different size, and starting from the full-quality picture always beats re-compressing a squeezed copy."
        ]
      },
      {
        "h": "Knowing when 20 KB is simply too small",
        "p": [
          "At 20 KB a photo is roughly 800 pixels wide at 60 to 70% quality. For a form thumbnail or avatar, that is plenty. Detail is where it breaks. Group photos, busy street scenes and documents full of small print all soften, because fine lines cost data. Anything for print, or for viewing bigger than a thumbnail, deserves a larger file: 50 KB where the form allows, 100 KB for a picture people will really look at, more still when there is no cap.",
          "Two expectations keep you out of trouble. First, the output lands under 20 KB, not exactly on it. Quality moves in steps, the tool keeps the best step that fits, and results usually fall between 15 and 20 KB. Anything under the cap passes, so chasing exactly 20.0 KB wastes time. Second, shape and size are separate jobs. Need it square for an avatar? Run it through our [free image resizer](/tools/image-resizer) first. For an ID-style picture, the [passport size photo maker](/tools/passport-size-photo-maker) sets the proportions, and compression to 20 KB comes last.",
          "Read the form once more before choosing a target, because caps vary more than people expect. One portal demands 20 KB. The next accepts 50 KB, 100 KB or even 200 KB, and the largest size allowed always gives the clearest picture. The reverse mistake hurts too: a 20 KB thumbnail where 200 KB was allowed looks needlessly soft beside everyone else's. Match the file to the stated limit, keep the untouched original for the next application, and this dreaded step becomes a minute of preparation before a submitted form."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Some, and there is no way around it at a size this small. At the thumbnail size a form or avatar uses, you will struggle to notice. For printing or viewing full-screen, choose 100 KB or 200 KB instead.",
        "q": "How much quality will I lose at 20KB?"
      },
      {
        "a": "PNG keeps every pixel exactly as it is, so moving a quality slider does nothing to the file size. Turn the picture into a JPG or WebP first, then compress it. That one change usually saves more than anything else.",
        "q": "Why does my PNG refuse to go under 20KB?"
      },
      {
        "a": "It aims to come in under the limit rather than land exactly on it. The tool keeps the best quality that fits, so most files end up between 15 and 20 KB, and anything below 20 KB passes the form.",
        "q": "Can the result be exactly 20.0 KB?"
      },
      {
        "a": "Upload your photo on the compress image to 20KB page, bring the width down to about 800 pixels, and press Compress to 20 KB. Qualities from 92% down to 8% are tested and the best one that fits is kept. Download it, then look at it at thumbnail size before you submit the form.",
        "q": "How do I compress an image to 20KB for an application form?"
      }
    ]
  },
  {
    "slug": "how-to-calculate-your-loan-emi",
    "title": "How to Calculate Your Loan EMI (Monthly Payment Explained)",
    "description": "How loan EMI is calculated, in plain words: the formula, a Rs. 500,000 worked example, and how rate and term change the payment and total interest.",
    "date": "2026-12-25",
    "dateLabel": "25 December 2026",
    "toolSlug": "loan-calculator",
    "toolName": "Loan Calculator",
    "howTo": {
      "name": "How to calculate your loan EMI, step by step",
      "steps": [
        "Open the free Loan Calculator and enter the loan amount, the full sum you plan to borrow.",
        "Enter the annual interest rate as a percentage, exactly as the bank quotes it.",
        "Enter the loan term in years.",
        "Read the monthly payment, your EMI, then check total interest and total repayment beside it before judging the loan."
      ]
    },
    "sections": [
      {
        "h": "What is an EMI?",
        "p": [
          "EMI means Equated Monthly Instalment. It is one fixed amount, paid every month until the loan ends. Equated is the key word: the payment stays the same from the first month to the last, even though what sits inside it keeps changing. Each payment is part interest and part principal, the money you actually borrowed. Early on, most of it is interest, because the balance owed is still large. As the balance falls, the interest part falls too, and more of the same payment clears principal. By the final payment, almost all of it is principal.",
          "So two loans with the same monthly payment can cost very different amounts overall. A longer loan feels cheaper each month, but you pay interest for more months, so total interest is higher. A shorter loan pinches more each month and costs less in total. The EMI alone never tells the full story. You need total interest and total repayment next to it. That is what our [free loan calculator](/tools/loan-calculator) shows: monthly payment, total interest, total repayment and number of payments."
        ]
      },
      {
        "h": "The EMI formula, in plain words",
        "p": [
          "The formula is EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). Each part means something simple. P is the loan amount, the principal. r is the monthly interest rate: the annual rate divided by 12 and by 100, so 15% a year means 0.0125 a month. n is the number of monthly payments. Three years means 36, five years means 60. The (1 + r)^n part is compound growth, the same idea as compound interest, now working against you: what you owe grows by the rate each month, and your payment has to keep up.",
          "You do not need to grind this out by hand. That is the calculator's job. Still, seeing the formula shows why the three inputs matter. The amount sets the size of the loan. The rate sets how fast interest piles up. The term sets how many months you pay it for. Change any one and the EMI moves. Total interest moves even more."
        ]
      },
      {
        "h": "Worked example — Rs. 500,000 at 15% for 3 years",
        "p": [
          "Take a real case. You borrow Rs. 500,000 at 15% a year for 3 years. The monthly rate is 15 divided by 12 divided by 100, which is 0.0125. Payments: 36. Through the formula, the EMI comes to Rs. 17,332.66 a month. Over 36 months that is 36 × 17,332.66 = Rs. 623,975.91 paid in total. Take away the Rs. 500,000 borrowed and interest alone is Rs. 123,975.91, about a quarter of the loan again.",
          "Now change only the rate. At 12% instead of 15%, the same Rs. 500,000 over the same 3 years costs Rs. 16,607.15 a month, and total interest falls to Rs. 97,857.58. A 3 percentage point difference saves Rs. 26,118.33. Change only the term instead: 15% over 2 years pushes the EMI up to Rs. 24,243.32 a month, but total interest drops to Rs. 81,839.78, saving about Rs. 42,136 against the 3-year loan. A lower rate and a shorter term both save real money. The question is whether your monthly budget can carry the higher payment."
        ]
      },
      {
        "h": "How to use the loan calculator, step by step",
        "p": [
          "Step 1: open the [free loan calculator](/tools/loan-calculator) and enter the loan amount, the full sum you plan to borrow. Step 2: enter the annual interest rate as a percentage, exactly as the bank quotes it. Step 3: enter the loan term in years. You get the monthly payment (your EMI), total interest, total repayment and number of monthly payments all at once, so you can judge the loan by total cost, not just the monthly figure.",
          "Want only the monthly figure? The dedicated [EMI calculator page](/tools/emi-calculator) gives the same result with the EMI front and centre. Either way, try the numbers before you sign. Enter the bank's rate, then a lower rate to see what a better offer saves, then a shorter term to see the monthly cost. Five minutes of checking before borrowing beats a surprise later."
        ]
      },
      {
        "h": "Three mistakes to avoid before you borrow",
        "p": [
          "First mistake: looking only at the EMI. A small monthly payment over a long term can cost far more in total interest than a bigger payment over a short term. The example above shows about Rs. 42,136 difference from one extra year. Always read total interest and total repayment beside the EMI.",
          "Second mistake: mixing up a flat rate with a reducing-balance rate. Most banks quote reducing balance, where interest is charged on what you still owe, and that falls every month. A flat rate charges interest on the full original amount for the whole term, so the same quoted percentage costs much more. If a lender quotes flat, the calculator result will not match. Ask for the reducing-balance rate, or walk away.",
          "Third mistake: borrowing the maximum the bank allows. The bank's limit is about what it can recover, not what you can comfortably pay. Leave room for the unexpected. A smaller loan you can always pay beats a bigger one that breaks you in a bad month. If the EMI is over about a third of your monthly income, think twice. And the calculator leaves out processing fees, taxes and insurance, so the lender's true total is always a little higher."
        ]
      }
    ],
    "faqs": [
      {
        "a": "EMI is an Equated Monthly Instalment: one fixed payment each month until the loan ends. Each payment covers interest and principal, with interest taking the bigger share at first, then less as the balance falls.",
        "q": "What is EMI?"
      },
      {
        "a": "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). Here P is the amount borrowed, r is the monthly interest rate (the annual rate ÷ 12 ÷ 100), and n is how many monthly payments you will make.",
        "q": "How is EMI calculated?"
      },
      {
        "a": "No, it does not break the loan into a month-by-month table. You get the monthly payment, the total interest, the total repayment and the number of payments.",
        "q": "Does the calculator show a payment-by-payment schedule?"
      },
      {
        "a": "Yes. It works for any loan with a fixed annual rate and a fixed term. Just remember that processing fees, taxes and insurance are left out, so the lender's total will come to a bit more.",
        "q": "Can I use it for a car loan or a home loan?"
      }
    ]
  },
  {
    "slug": "what-is-a-json-file-and-how-to-format-one",
    "title": "What Is a JSON File (and How to Format One)",
    "description": "JSON is the plain-text format apps use to pass data around. Learn what the brackets and quotes mean, and how to format messy JSON so you can read it.",
    "date": "2027-01-01",
    "dateLabel": "1 January 2027",
    "toolSlug": "json-formatter",
    "toolName": "JSON Formatter",
    "howTo": {
      "name": "How to format JSON, step by step",
      "steps": [
        "Open the free JSON Formatter and paste your JSON into the box.",
        "Click Format to spread it out with indentation, or Minify to squeeze it into one line.",
        "Read the message: Valid JSON means the structure is right; Invalid JSON shows the error to fix.",
        "Click Copy result and paste the cleaned JSON where you need it."
      ]
    },
    "sections": [
      {
        "h": "What is JSON, in plain words?",
        "p": [
          "JSON stands for JavaScript Object Notation. You do not need JavaScript to read it. It is a way of writing data as plain text so one app can send information to another and both sides understand it. When a weather app shows today's temperature, or a shop page loads a price, that information very often travelled as JSON behind the scenes.",
          "A small piece looks like this: {\"name\": \"RanaFreeTools\", \"free\": true}. The curly brackets hold an object, a set of labelled values. Each label, called a key, sits in double quotes, then a colon, then its value. Text values use double quotes too. Numbers do not. True and false are written bare, with no quotes. That is nearly the whole format.",
          "A JSON file is that text saved with a .json ending. Website settings, app configuration, exported data and answers from web services (APIs) commonly arrive this way. Being plain text, it opens in any text editor. No special software is needed just to look inside."
        ]
      },
      {
        "h": "The building blocks you will see",
        "p": [
          "Objects use curly brackets { } and hold key and value pairs separated by commas. Arrays use square brackets [ ] and hold an ordered list, like a list of tool names. A value can be text, a number, true or false, null meaning empty, or another object or array nested inside. Nesting is how JSON describes bigger things, such as a full order with a customer, items and a total, all in one block of text.",
          "Two rules cause most beginner errors. Keys and text values must use double quotes, not single quotes. And there is no comma after the last item in an object or array. Break either rule and the JSON is invalid. A computer will refuse to read it, even when a human can guess what you meant."
        ]
      },
      {
        "h": "Why formatting matters",
        "p": [
          "The same JSON can be written two ways. Minified JSON squeezes everything into one long line with no spaces. Small and fast for computers, painful for people. Formatted JSON, also called pretty-printed, spreads it over many lines with indentation, so nested objects step inward and the structure shows at a glance. Both mean exactly the same thing. Only the spacing changes.",
          "So formatting is the first move when JSON looks like a wall of brackets. Once it is indented, a missing comma or an unclosed bracket stands out. You find the one wrong line instead of reading the whole block character by character."
        ]
      },
      {
        "h": "How to format JSON with the free tool",
        "p": [
          "Open the [free JSON formatter](/tools/json-formatter) and paste your JSON into the box. Click Format and it is reprinted with two-space indentation. Click Minify when you need the compact one-line version, say for a config field. Clear empties the box so you can start again.",
          "The tool checks the JSON as it works. Correct structure gives a Valid JSON message. Something wrong gives Invalid JSON with the error, which usually points at the problem spot: a stray comma, single quotes, a bracket never closed. Fix that spot and format again. When it is clean, Copy result puts the finished JSON on your clipboard.",
          "All of it happens inside your browser. Pasted JSON is never uploaded to a server, so checking data with names or settings in it is safe. It stays on your own device."
        ]
      },
      {
        "h": "Common mistakes and quick fixes",
        "p": [
          "Single quotes instead of double quotes is the classic, because many programming languages allow them and JSON does not. A trailing comma after the last item comes next. Then unquoted keys, comments written inside the JSON (JSON has no comments), and values like undefined or NaN, which are JavaScript ideas JSON does not accept.",
          "Not sure which rule you broke? Paste the JSON into the formatter and read the error slowly. It normally names the unexpected character, and that character, or the one just before it, is where the fix belongs. Small fixes, one at a time, beat rewriting the whole block."
        ]
      },
      {
        "h": "When you will meet JSON in everyday work",
        "p": [
          "You do not need to be a programmer to meet JSON. Exporting data from a form builder, copying settings between websites, checking what an API returned, reading a backup file from an app: all of these can put JSON in front of you. The job is always the same. Format it so you can read it, fix anything invalid, then copy the clean version where it needs to go.",
          "If you handle text and data often, the other [developer tools](/tools/developer) sit next to the formatter. Counting words in a document instead? The [Word Counter](/tools/word-counter) guide explains what counts as a word. Start with the formatter, though. Readable JSON is JSON you can actually use."
        ]
      }
    ],
    "faqs": [
      {
        "a": "It holds data as plain text so that apps and websites can pass it between themselves. Settings, exported records and API responses are often saved this way, with a .json ending, and any text editor can open the file.",
        "q": "What is a JSON file used for?"
      },
      {
        "a": "It takes JSON that has been squeezed into one long line and spreads it over many lines with indentation, so you can actually read the structure. Nothing in the data changes. Only the spacing does.",
        "q": "What does formatting JSON do?"
      },
      {
        "a": "Usually it is single quotes where double quotes belong, a comma left after the last item, keys without quotes, or a bracket that never got closed. The error message from the formatter points to the character causing the trouble.",
        "q": "Why does my JSON say invalid?"
      },
      {
        "a": "Yes. The formatter runs in your browser, so what you paste stays on your device. It is not uploaded anywhere.",
        "q": "Is it safe to paste my JSON into the formatter?"
      }
    ]
  }
];

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}
