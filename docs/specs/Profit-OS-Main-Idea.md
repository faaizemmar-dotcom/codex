# Profit OS — Main product idea

*Updated 3 December 2026 with the fresh-build plan. The first version of this page put the product on WhatsApp; that has changed.*

**The customer just sends what happened in their business. Profit OS prepares the accounts and sends them back.**

Profit OS is your personal accountant, for an owner with one business or many, with everything handled in one place.

A business owner opens Profit OS on their phone and sends a bill, a PDF, an account statement, a photo or a payment screenshot to the accountant inside the app. They can also hold the bar and speak, or tap it and type, the way they would talk to their own accountant. "What came in today?", "How much went on credit?" and "What were total sales?" are the questions the product is built around.

Profit OS reads the documents, understands the owner's shop-floor shorthand, and prepares the records around how that particular business works. A quarry talks in loads, tonnes and trip numbers. A shop talks about cash, UPI and money put on the customer's account. The reply uses the same familiar terms and shows what came in, what went out, what sold, who owes what, and what remains due.

Nothing goes into the books until the owner taps "All correct".

## How it works

1. **Set up once.** A short conversation, by voice or typing, teaches the accountant how the business works: what it sells and in what units, usual rates, regular customers and suppliers, staff and how they are paid, and where things stand today. After that the owner is never asked to categorise or format anything.
2. **Send.** From any screen, hold to talk, tap to type, or attach a photo or file. A single message can contain a sale, a collection against an old balance, and a supplier expense.
3. **Understand.** The accountant uses the source document and the business's own vocabulary for customers, items, units and payment methods. Version one works in English and recognises the money words owners drop into English sentences, such as *kadathil*, *udhaar*, "40k" and "1.5 lakh".
4. **Prepare automatically.** It builds the proposed entries, separates collections from new sales, works out what was received and what is still due, and keeps the source attached. The sums are done by tested code, not by the AI.
5. **Send back the result.** One summary in everyday language. It asks a short follow-up only when an unclear amount, party or payment detail changes the result.
6. **Approve once.** The owner taps "All correct" and the entries go into the books, or says what to change. If they ask it to, the accountant remembers a correction as a rule for that business.
7. **See it all in one place.** Today, who owes me, whom I owe, profit (cash beside book), staff and papers, for one business or all of them together. Every number opens to the entries and the paper behind it.

## Example from a quarry

**Owner (voice note):** "Ravi took two loads at ₹6,000 each. ₹5,000 UPI today, balance kadathil. Suresh also paid ₹3,000 from his old balance."

**Profit OS:** "Ravi's two loads total ₹12,000. ₹5,000 came in by UPI and ₹7,000 is due from Ravi. Suresh's ₹3,000 was against his old balance; he now owes ₹4,500. From this update, new sales were ₹12,000, and total money received was ₹8,000."

**Owner:** taps "All correct". The entries turn from glass to solid: they are in the books.

## What version one includes

- One owner, one or many businesses, each kept separate and all visible together.
- Sending by voice, typing, photo, PDF, spreadsheet and bank statement.
- Sales, purchases, expenses, payments in and out, owner's money in and out, transfers, opening balances.
- Dues: who is overdue, and a reminder message drafted for the owner to forward.
- Staff money: attendance, advances, and what each worker is owed.
- Asking questions and getting answers that show their entries.
- A spreadsheet export of a business's registers with the source papers, for a CA.
- Downloading all your data and deleting your account.

**Not in version one:** WhatsApp, other languages, GST return filing and e-invoicing, Tally sync, issuing invoices, payroll compliance, stock valuation, bank feeds, native phone apps, logins for staff or a CA.

## What the owner can rely on

- **Nothing counts until you approve it.** The AI prepares; only your tap posts.
- **Every number can be opened** to its entries and its paper.
- **Your businesses are yours alone.** No other owner can see them.
- **The accountant says it is an AI**, and says so when it is not sure.

## How it is being built

- A fresh build in a new private repository, `profit-os`. No code is reused from the earlier product; its lessons are.
- One real AI agent with tools, on Google's Agent Development Kit and Gemini, hosted on Google Cloud in Mumbai.
- Proper double-entry books underneath, in whole paise, with every posting checked and nothing ever silently edited.
- A phone-first web app in Apple's Vision Pro style: neutral frosted-glass windows, with the accountant's bar floating on every screen. Glass means prepared; solid means in the books. *(The full screen design is awaiting Faaiz's approval.)*
- Built in six parts: the books and posting; the accountant for typed messages; setup and learning; papers and voice; everything in one place; Google Cloud. Each task is built by a fresh agent and checked by a separate reviewer.

## Customer-facing line

**Send your bills. Tell us what sold, what came in, and what's still due, in your own words. Profit OS prepares your accounts and sends them back.**
