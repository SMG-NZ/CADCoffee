# Using generative AI in Health NZ: summary for clinicians building AI tools

_Unofficial EDme summary, not a Health NZ document. Source accessed 9 December 2026._

## About this sheet

This is an unofficial EDme summary, not a Health NZ document. It condenses the Health NZ | Te Whatu Ora page [Using generative AI and large language models](https://www.healthnz.govt.nz/health-professionals/guidance-standards/topic/digital-technologies/using-generative-ai-and-large-language-models), accessed 9 December 2026. Check the original before relying on it, as the guidance may change.

## Key points at a glance

Health NZ's National Artificial Intelligence and Algorithm Expert Advisory Group (NAIAEAG) currently recommends **caution** with generative AI and large language models (LLMs) in Health NZ, because there is not yet enough NZ data on risks and benefits.

- Health NZ has **no private (closed-network) LLMs** available at present.
- Public tools (for example ChatGPT, Copilot) may keep what you type and use it for training.
- These tools are good at summarising and plain-language explanation, but can be confidently wrong.

## What you must do

If you use generative AI or LLMs in any permitted context, Health NZ says you must:

- **Take full responsibility** for checking everything the tool generates.
- **Acknowledge** that you used generative AI when creating the content.
- **Email NAIAEAG@TeWhatuOra.govt.nz** for advice on what process to follow if you have ideas or plans for using generative AI or LLMs.

## What you must not do

Health NZ employees and contractors must not:

- Enter any **personal, confidential or sensitive patient or organisational information** into unapproved LLMs or generative AI tools.
- Use LLMs or generative AI for **clinical decisions** or **personalised advice to patients**.

## Privacy and other risks

Putting identifiable health information into a prompt is likely a privacy breach if the person has not authorised it, or the use is not directly related to why it was collected. Health NZ also flags these risks:

| Risk | What it means for you |
| --- | --- |
| Privacy | The provider may keep and train on your data; this may conflict with the Privacy Act and Health Information Privacy Code (access, correction, storage, security). See the [Privacy Commissioner's guidance](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/). |
| Inaccuracy | Tools can sound credible yet be wrong, invent facts and references, and give different answers to the same prompt. |
| Bias and inequity | Training data may under-represent or misrepresent Māori, women, older people, disabled people and gender-diverse people. |
| Lack of transparency | How outputs are produced is hidden, so validity is hard to judge. |
| Māori data sovereignty | Public tools are unlikely to respect it; entered data is usually kept by the provider. |
| Language | Te reo Māori and other minority languages are poorly supported, risking miscommunication. |
| Intellectual property | Outputs may infringe copyright or trademarks. |

## In practice: approved tools

The page above is general and more restrictive than day-to-day practice. Tools that NAIAEAG has endorsed can be used within their approved process:

- NAIAEAG has [endorsed two ambient AI scribes](https://www.healthcareitnews.com/news/anz/te-whatu-ora-endorses-two-ambient-ai-scribes), Heidi and iMedX, after privacy and security review.
- Health NZ began [rolling out Heidi across emergency departments](https://www.rnz.co.nz/news/national/579400/ai-scribe-tool-rolled-out-to-emergency-departments-promises-to-slash-clinicians-admin) in November 2025. Patients must consent and can decline, and clinicians must check every note.
- Health NZ is [rolling out the secure enterprise version of Microsoft 365 Copilot](https://news.microsoft.com/source/asia/features/health-new-zealand-te-whatu-ora-turns-copilot-into-bropilot/), used through your Health NZ sign-in. It is not the free public Copilot. There are two tiers ([Microsoft comparison](https://support.microsoft.com/en-au/topic/what-s-the-difference-between-using-copilot-chat-with-or-without-a-microsoft-365-copilot-license-5810b659-fbe0-48ee-9fe6-d731fe86cdeb)):
    - **Basic (Microsoft 365 Copilot Chat):** a chat window that uses the web and files you upload, with limited in-app features.
    - **Premium (Microsoft 365 Copilot licence):** works inside Word, Excel, PowerPoint, Outlook and Teams, can draw on your meetings, emails, chats and files, and includes the Researcher and Analyst agents.
- Check Health NZ's internal Copilot guidance for what information you can put into either tier.

The "must not" rules apply to unapproved tools. With approved tools, follow that tool's consent, checking and disclosure steps.

### Your AI toolkit at a glance

| Tool | What it's for |
| --- | --- |
| Copilot (Health NZ sign-in) | Workplace productivity: find policies, summarise authorised documents, draft communications and teaching materials. Check the output and follow data-handling rules. |
| Heidi | Approved clinical scribing in endorsed settings, using the approved enterprise set-up and the required consent, review and documentation steps. |
| Claude Team | Hackathon prototyping and creative building with made-up data. A Team seat is not approval to process patient information or deploy a clinical app. |

Being able to do something with a tool is not the same as being authorised to use it clinically. What's approved depends on the tool, its set-up, the information involved and the clinical setting.

## Approvals and getting help

There is no published approved-tools list on the page; the route is to ask NAIAEAG first. Email **NAIAEAG@TeWhatuOra.govt.nz** before you use, pilot or deploy a generative AI tool in Health NZ work, and describe what it does and what data it touches.

## Pathway to clinical use

_To be confirmed: the governance contacts and approval steps below are still being checked with Health NZ._

Built something you'd like to use with patients? A working prototype is not approval for patient use. Start with five questions:

1. **Problem:** What clinical problem does it solve, who benefits, and what outcome would show value?
2. **Safety:** What could go wrong, how serious would it be, and who is accountable for checking outputs?
3. **Data:** What data does it need? Is it identifiable? Where is it processed, stored and shared?
4. **Validation:** How will you test accuracy, bias, equity, usability and failure cases?
5. **Approval:** Who owns it clinically, and which governance, privacy, security and other approvals are needed?

The usual route runs in four stages. A pilot is not automatically authorised, and approval is not guaranteed.

| Stage | What happens |
| --- | --- |
| 1. Prototype | Build and demo with made-up data. Define the intended use and measurable benefit. |
| 2. Governance | Find a clinical sponsor and owner, engage Health NZ AI governance, complete the National AI Development Checklist, and work out which privacy, security, clinical safety and equity reviews apply. |
| 3. Authorised validation | Get explicit permission before testing with real clinical information or patients. Evaluate performance, workflow fit, accountability and monitoring. |
| 4. Deployment | Secure organisational approvals, train users, put safeguards in place, and monitor errors, performance and adverse events. |

## Find the Health NZ AI resources

Health NZ's detailed AI guidance is on its intranet, so it is not linked here. Look for these by name:

- Artificial Intelligence Policy
- AI Guidelines: using AI safely
- AI Hub
- Copilot guidance
- Heidi guidance
- AI Scribes guidance
- AI Governance hub
- National AI Development Checklist
- AI & Emerging Technology Governance

If you have the Premium Copilot licence, it can search the intranet for you. Signed in with your Health NZ account, paste this prompt:

```text
Find the current Health NZ intranet pages and documents for each of these:
Artificial Intelligence Policy; AI Guidelines: using AI safely; AI Hub;
Copilot guidance; Heidi guidance; AI Scribes guidance; AI Governance hub;
National AI Development Checklist; AI & Emerging Technology Governance.
Make a table with: resource name, link, one-line summary of what it covers,
and last-updated date. If you can't find one, say so rather than guessing.
```

Basic Copilot Chat can't search the intranet, so search SharePoint directly or ask your service's AI lead.

## What this means for the hackathon

- Build and test with made-up examples; never paste real patient or internal Health NZ information into Claude or any other tool.
- Treat your app as a prototype. It should not make clinical decisions or give personalised patient advice.
- Check AI-written code and content yourself, and say in your README that AI helped build it.
- Keep passwords, API keys and internal Health NZ links out of your code and GitHub.
- If you want to take your app into real Health NZ use afterwards, contact NAIAEAG first.
