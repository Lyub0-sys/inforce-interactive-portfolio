# My Interactive Portfolio

**Lyubomir Lyubenov** · INFORCE Internship Program · Programming · Stage 2 · December 2026

[Open the portfolio](https://lyub0-sys.github.io/inforce-interactive-portfolio/) · [Open the inspection form](https://lyub0-sys.github.io/inforce-interactive-portfolio/inspection.html) · [View the source code](https://github.com/Lyub0-sys/inforce-interactive-portfolio) · [Setup](#how-to-run-it-locally) · [Tests](#manual-tests) · [Sources](#sources)

I am an electrical engineer with nearly five years at sea as an electro-technical officer. I am learning Python and SQL with the aim of becoming a back-end developer.

I built this portfolio with HTML, CSS and JavaScript. My learning plan lets me add, complete, filter and delete goals. It saves the list in the browser and calculates my progress.

In November, one of my three goals was to learn Git. A month later, I was using it to review changes on feature branches and merge them into `main`. [[6]](#ref-6)

## What does the discount actually cover?

During my MBA at RWTH Aachen Business School, our **InvisCar** team spoke to a buyer in Bulgaria who noticed a problem with the clutch while test-driving a used BMW. He took the car to a mechanic and negotiated the price down from €9,000 to €7,300. Servicing and repairs cost €1,200, leaving **€500 of the €1,700 discount**. [[9]](#ref-9)

Our goal with InvisCar was to help buyers identify potential faults in a used car. For INFORCE, I focused on what happens after the inspection. I built the **Used-Car Purchase Decision Support Tool** around a question I’d ask while waiting for a repair quote.

**After paying for the inspection, how much of the discount would I have left for repairs?**

That’s why I made the repair quote optional. While you wait, the app can suggest a question to ask the mechanic based on the inspection notes. When the quote comes in, you can return to the same inspection and see how much you have left or how much extra you’d need to pay.

### Try it with a Toyota Corolla

The interface is in Bulgarian. For this example, let’s say the seller has offered you €500 off the asking price.

1. Select **Провери отстъпката** (Check the discount). Enter `Тойота` for the make and `Тойота Корола` for the model. The optional **Провери регистрациите** button checks registrations.
2. Enter `Трудно запалва` (The car is hard to start) as the mechanic’s note.
3. Enter a **€500 discount** and a **€30 inspection fee**. Leave the repair quote blank and select **Виж сметката** (View the estimate). You have **€470 available for repairs**.
4. Select **Обратно към огледа** (Back to the inspection). Repeat the calculation with a **€1,700 repair quote** including parts and labour. Expenses total €1,730. The result is **Необходимо доплащане** (Extra amount to pay) of **€1,230**.

## What I changed in the second stage

I added an inspection form and an estimate, adjusted the layout for smaller screens and extended dark mode to all three pages. I moved the shared theme code into `theme.js` and used CSS classes to style similar controls together. [[3]](#ref-3)

| Files | Purpose |
| --- | --- |
| `index.html` and `script.js` | Add, complete, filter and delete learning goals. Save the list and update progress. |
| `inspection.html` and `inspection.js` | Check registrations, validate the amounts and save the latest inspection. |
| `estimate.html` and `estimate.js` | Read the inspection, calculate the balance and display the optional AI response. |
| `style.css` and `theme.js` | Keep the layout consistent and remember the choice of light or dark mode. |

### Vehicle registrations and the REST API

The optional lookup shows **first registrations of new and used passenger cars in Bulgaria** during the reporting period. The data comes from the Bulgarian Ministry of Interior (МВР). [[10]](#ref-10)

The browser sends `GET /registrations` to a Cloudflare Worker. The Worker calls `POST /api/getResourceData` on Bulgaria’s Open Data Portal. [[7]](#ref-7) [[11]](#ref-11)

Finding the right columns took some work. I checked the JSON file for the headings `M1-нови` and `M1-употр.`. The code checks both headings before adding up the matching rows. It displays the counts and percentages and reuses the data for further searches.

### A question for the mechanic

**Получи AI препоръки** (Get AI suggestions) sends only the mechanic’s note (1–400 characters) to a second Cloudflare Worker. It uses Meta’s Llama 3.3 through Cloudflare Workers AI to suggest one question in Bulgarian. [[8]](#ref-8)

For “The car is hard to start”, one suggestion was “Is there a problem with the air filter or the fuel filter?” Please leave personal details out of the note. JavaScript calculates the estimate locally, even when either service is unavailable.

## How to run it locally

With Git and Python 3 installed, run the following commands in a terminal.

```sh
git clone https://github.com/Lyub0-sys/inforce-interactive-portfolio.git
cd inforce-interactive-portfolio
python -m http.server 8000
```

On Windows, `py` also works if you have the Python launcher. On Linux or macOS, use `python3` if needed.

Open [http://localhost:8000/](http://localhost:8000/). The Workers accept requests from this address and GitHub Pages. The lookup and AI features require internet access. You do not need to enter any API keys.

## What I found difficult

The hardest part for me was following the JavaScript when a single feature was spread across several functions and files. Integrating the REST API was another challenge. I had to work out how to read the JSON response, add up the figures for the selected model and display the totals on the page. Debugging in different browsers, including Chrome and Microsoft Edge, took more time than I had planned.

I started keeping the HTML on one side of my screen and the JavaScript on the other. That way I could find the **Виж сметката** button in the form and follow the functions that ran when I clicked it. [[1]](#ref-1) [[2]](#ref-2)

For a while, I could type “Трудно запалва” into the inspection form and see it on the estimate page, but I couldn’t explain how those two words got there. I used the browser console to follow the note from the form into `localStorage` and back onto the screen. [[4]](#ref-4) [[5]](#ref-5)

If I leave the repair cost blank, I’m still waiting for a quote. If I type `0`, I’m saying the repair will cost me nothing. In JavaScript, `Number("")` gives `0`, so I check for an empty field first and store `null` in that case.

Working on the project on two laptops at the same time helped me understand Git and GitHub in practice. I made commits on separate branches and merged my changes into `main`. After a `git push` from one laptop, I used `git pull` on the other to bring in those changes. [[6]](#ref-6)

I also learned to look for working code I could reuse before writing something similar, and to test each feature one step at a time.

## Manual tests

I tested the pages in Microsoft Edge and Google Chrome and used their developer tools to inspect the console and network requests.

### Learning plan

| What I tested | Expected result | Actual result |
| --- | --- | --- |
| First visit | Show the three initial goals | Three goals, 0% completed |
| Add a goal | Add one item | The new goal appeared |
| Submit an empty field or spaces | Reject the input | A warning appeared and the list stayed unchanged |
| Enter the same goal twice | Keep one copy | The duplicate was rejected |
| Complete all three initial goals | Show 100% | The page showed 3 out of 3, 100% |
| Switch between All, Active and Completed | Show the relevant goals | All three filters worked, including the empty result message |
| Delete one goal | Ask for confirmation | The goal disappeared after confirmation |
| Reload the page | Keep the goals and their status | The goals and check marks were still there |
| Delete every goal and reload | Keep an empty list | The page showed 0 out of 0, 0% |
| Enter `<b>Моя цел</b>` | Display the input as plain text | The tags appeared literally |

### Inspection and estimate

| What I tested | Expected result | Actual result |
| --- | --- | --- |
| Toyota Corolla at a width of 400 px on 11 December | Match the two M1 columns in the data file | 2,184 new (77%) and 649 used (23%), 2,833 in total |
| €30 inspection, no quote, discounts of €500, €30 and €20 | Deduct only the inspection fee | €470 left, €0 left and €10 short, respectively |
| €500 discount, €30 inspection, €1,700 quote | €1,730 in expenses, €1,230 extra | Both amounts and the mechanic’s note appeared on the estimate page |
| Block the AI request in Developer Tools, then unblock it | Keep the estimate and allow another attempt | An error appeared first. The next request returned a question |
| Switch to dark mode and navigate between pages | Keep the selected theme | The form and estimate both opened in dark mode |
| Return from `estimate.html` to `inspection.html` on 12 December | Restore the make, model, mechanic’s notes and financial details from `localStorage` | After the fix, the form filled in automatically both locally and on GitHub Pages. The repair cost field stayed blank when I had no quote |
| Check registrations again after returning to the form on 12 December | Send another REST API request and display the registration data | The request succeeded and the page showed the registration figures |

**Additional browser testing**

The registration data loaded successfully when I tested the site in Google Chrome. In a separate GitHub Pages test on 12 December using ChatGPT’s browser, the registration request failed twice. The page reported “Грешка при зареждане на данните.” (Error loading data). The cause of those two failures is still unknown. The estimate and the AI question both worked. [[12]](#ref-12)

## Sources

### Books

The page numbers refer to the Bulgarian editions I used.

- <a id="ref-1"></a>**[1] Andrew Yueh (Андрю Юе).** (2023). *Програмирай с JavaScript. Стани програмист, създавай игри и уебсайтове*. Translated by Влади Владев. Асеневци. ISBN 978-619-266-014-7. I used chapter 4 on conditions to check whether the repair quote was blank, chapter 5 on loops to go through the registration rows, and chapter 6 on functions (p. 76) to understand what `collectFormData()` returns. I came back most often to chapter 9, “JavaScript и уеб”. Its examples helped me find the inspection form by ID (p. 130) and run my code when the user submits it (event listeners, p. 144).
- <a id="ref-2"></a>**[2] Paul McFedries (Пол Макфедрис).** (2025). *JavaScript Основи For Dummies*. Алекс-Софт. ISBN 978-954-656-498-6. I used the table on p. 46 to check the order of operations and the example in chapter 5 (p. 73) to see how a button click calls a function. Chapter 6 on the DOM helped me most. On p. 91 the book uses `document.location` to explain how to read an object’s property. Page 96 shows how to find an HTML element by ID. In `inspection.js`, I use that method to find the field for the mechanic’s note. The section on toggling a CSS class (p. 117) helped me understand how dark mode works.
- <a id="ref-3"></a>**[3] Paul McFedries (Пол Макфедрис).** (2024). *HTML & CSS Основи For Dummies*. Алекс-Софт. ISBN 978-954-656-494-8. I used chapter 6, pp. 117–119, for class and ID selectors in `style.css`.

### Tutorials and technical documentation

- <a id="ref-4"></a>**[4] [W3Schools](https://www.w3schools.com/).** I used the examples in [HTML Forms](https://www.w3schools.com/html/html_forms.asp) and [JavaScript HTML DOM EventListener](https://www.w3schools.com/js/js_htmldom_eventlistener.asp) when connecting form controls to JavaScript. The [Textarea value reference](https://www.w3schools.com/jsref/prop_textarea_value.asp) documents how to read the text entered in a `<textarea>`.
- <a id="ref-5"></a>**[5] Ilya Kantor.** [*The Modern JavaScript Tutorial*](https://javascript.info/). I referred to [LocalStorage, sessionStorage](https://javascript.info/localstorage) for saving data between pages and [Fetch](https://javascript.info/fetch) for the API requests.
- <a id="ref-6"></a>**[6] Git.** I used the [Git reference manual](https://git-scm.com/docs) to check commands such as `git status`, `git diff` and `git merge` while working on feature branches.

### Cloudflare documentation

- <a id="ref-7"></a>**[7] Cloudflare Workers.** I reviewed the [Workers documentation](https://developers.cloudflare.com/workers/) and the [CORS header proxy example](https://developers.cloudflare.com/workers/examples/cors-header-proxy/). These helped me handle requests from localhost and GitHub Pages.
- <a id="ref-8"></a>**[8] Cloudflare Workers AI.** I reviewed the [Workers AI documentation](https://developers.cloudflare.com/workers-ai/) and the [guide to Workers AI bindings](https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/) to see how a Worker calls the model.

### Research and public data

- <a id="ref-9"></a>**[9] Raharja, E. G., Lyubenov, L., Chu, X., & Wang, X.** (2024). *How to transform today’s used-car market with cutting-edge technology*. Strategy Lab II, InvisCar team report, RWTH Aachen Business School, pp. 8–9, Fig. 7. Figure 7 compares the discount with the cost of servicing and repairs in the BMW case.
- <a id="ref-10"></a>**[10] Bulgarian Ministry of Interior (МВР).** [*First registrations of vehicles by make, model and category, split into new and used vehicles*](https://data.egov.bg/data/resourceView/fd585125-2e88-45b7-8311-e1a697fcb5c1). Bulgarian Open Data Portal. I used the M1 columns for the registration figures.
- <a id="ref-11"></a>**[11] Bulgarian Open Data Portal.** *Документация на API* [API technical specification], version 3.7, section 2.10.10, p. 104. Table 127 lists `resource_uri` as a required parameter for `POST /getResourceData`. My Cloudflare Worker sends the unique identifier for the Ministry of Interior’s table of first vehicle registrations in Bulgaria.

  For a Toyota Corolla, `inspection.js` filters the returned rows by make and model and shows how many new and used cars were first registered during the reporting period. If I then look up an Opel Astra on the same page, the code filters the data already loaded. The `resource_uri` stays the same because it identifies the whole table.

### Development tools and AI assistance

I worked in Visual Studio Code, tracked changes with Git and published the site on GitHub Pages.

<a id="ref-12"></a>**[12] OpenAI.** [ChatGPT](https://chatgpt.com/), November–December 2026.

I used GPT-6.0 and GPT-6.2 for help reading the JSON response from the registrations API and working with the array of rows in `data`. Both models also suggested combinations of inputs to test. I planned and ran most of the tests myself.

- I used the chat version of **GPT-6.2** to develop the idea behind the inspection and estimate pages and to organise the project.
- I turned to **GPT-6.0** for debugging guidance, especially when working on the Cloudflare Workers.
- I consulted **GPT-5.6** only for advice and a second opinion.
