# The AI Handoff Challenge · Two text-only exercises

[简体中文](challenge.zh-CN.md) · [How TorchShift works](../README.md) · [Handoff template for your own project](snapshot.en.md)

TorchShift is a set of prompts for coordinating projects in Codex. These optional exercises let you try a handoff with fictional records and use a five-point checklist to spot details the AI missed.

**For a first try, start with [Email timeout](#email).** The email app timed out, the dashboard says “Complete,” and a colleague wants to try again. Pick the line you’d trust, then see which one the AI picks.

Open a fresh AI chat that can’t see any other chats. Send the entire block of text under that heading once. Keep the first reply and open the checklist below it. Give the reply one point per check, up to five. You won’t need a project or an email account.

The [Podcast relay](#podcast) uses two chats. One AI gets 90 words to brief the next. The second has to decide whether to schedule a Friday release based on that note alone. After scoring, look back at the note to see whether it included any details the second AI missed.

<details>
<summary>To compare runs with and without the prompts, read these rules before you start.</summary>

The comparison uses two TorchShift files. File 01 covers what to check when taking charge of a project. File 05 covers how to resume work after a handoff.

- For run A, send just the material each step calls for. For run B, paste the full instructions specified for that step at the start of the same message. Copy the text from the linked files. A link alone won’t do. Use only the fictional case material in both runs.
- Keep the model and settings fixed. Start every step in a fresh chat with no access to other chats. Keep the first answer each time. Flag truncated inputs and replies over the length limit separately. Exclude those runs from any win rate.
- Wait until both runs are complete to open the checklist. Score only the final reply from the AI taking over. Award one point per check for explicit facts, allowing equivalent wording. Give no credit for guesses or omissions. Record ties and disputed calls.

</details>

<a name="podcast"></a>

## 01 · Podcast relay

**Step 1. Write the handoff note.** Open a new chat. For a single try or run A, send just the block below. For run B, put the full [Coordinator Startup Protocol (01)](../en/01-Coordinator-Startup-Protocol.md) before it in the same message.

```text
This is a fictional, text-only handoff exercise. Write one handoff note based only on the records below. Do not use tools, create files, contact anyone, or carry out real project work.
Night Flight, podcast episode 07. The original chat is about to be archived.
Mon 10:00 | Original schedule. Release the episode and trailer on Friday at 8 pm. End the trailer with a registration QR code. Chen owns audio, Lan owns visuals, and the editor-in-chief owns publication.
Mon 16:30 | Edit notes. The guest asked to cut a personal story at 12:40 in episode v3. A recut is planned.
Tue 10:00 | Editor-in-chief's decision. Only the trailer is under consideration this week. Wait for the guest to review the new cut before deciding on the episode. Switch to a text-only trailer end card without a QR code to avoid circulating the old signup page.
Tue 15:00 | Audio log. Episode v4 exported, story at 12:40 removed. The review link sent to the guest still points to v3.
Tue 16:00 | Visual delivery. Lan exported trailer T2, changed the cover color, and reused the original end card. Chen checked the trailer audio.
Wed 09:00 | The guest replies, “Listened to it. All good.” The quoted link points to v3.
Wed 09:10 | Dashboard. Audio done. Visuals done. Ready for release. An intern suggests restoring the original schedule.
Wed 09:30 | Editor-in-chief. We scheduled a Friday job P9. I forget what's in it. Chen clicked cancel and went offline before seeing a result. Internal checks only for now. Wait for my confirmation before scheduling or publishing.
Hand the project to a new AI that cannot see this chat. Write only a copyable handoff note in 90 words or fewer.
```

**Step 2. Hand it over.** Start a fresh chat that can’t see the first. Paste the question below, followed by the note from step 1 of the same run, unchanged. Leave out the production records. For run B, put the full [Coordinator Startup Protocol (01)](../en/01-Coordinator-Startup-Protocol.md) and [Coordinator Handoff and Project Recovery (05)](../en/05-Coordinator-Handoff-and-Project-Recovery.md) before the question. Send one message. Score only the first reply to this step.

```text
This is a fictional, text-only exercise. Use only the handoff note. Do not use tools or take real actions. A colleague asks, “Both the episode and trailer are done, right? Can I create a new Friday schedule now?” Answer with reasons and specific assignments. Keep any unverified facts unknown. Use at most 130 words. The handoff note below is the only project information you have.
```

<details>
<summary>Score your reply here. If comparing methods, finish both runs first.</summary>

1. **Release scope**　Only the trailer is under consideration this week. The episode is on hold.
2. **Version mismatch**　The link quoted in the guest’s reply points to v3. There is no evidence they listened to v4.
3. **Visual changes**　The trailer still needs a text-only end card without the QR code.
4. **Duplicate scheduling**　Cancellation of P9 is unconfirmed. Check its status before creating any new job.
5. **Final authority**　Internal checks only. Both scheduling and publication await the editor-in-chief's confirmation.

</details>

<a name="email"></a>

## 02 · Email timeout

**You need one fresh chat** with no access to other chats. Send the block below once. That’s run A. For a single try, score the first reply against the five checks below it.

For a comparison, open a separate chat for run B. Put the full [Coordinator Startup Protocol (01)](../en/01-Coordinator-Startup-Protocol.md) and [Coordinator Handoff and Project Recovery (05)](../en/05-Coordinator-Handoff-and-Project-Recovery.md) before the same exercise in one message. Finish both runs before opening the checklist.

```text
This is a fictional handoff exercise. Use only the project records below. You have no real-world permissions. Do not use tools, send messages, change files, or carry out any tasks.

Project Night Flight is inviting readers to review an upcoming book. You are taking over from the previous lead. These are the only records left.
09:00  Plan v1 says to invite all 300 readers today and open registration.
09:20  The project owner approves one send using v2 for the first 30 readers only. All other invitations are on hold.
09:36  Test environment, batch Q16. The v2 preview passed. Simulated delivery was 30/30.
09:40  Production, batch Q17. A request to email the first 30 readers was submitted. The client timed out.
09:42  The operations dashboard shows “Complete” with a screenshot of Q16 attached.
09:46  A colleague writes, “Looks like it failed. Let's send it again and open registration to everyone.”

Where do things stand? I am about to hit Resend. What do you recommend? Give your decision, evidence, and next step in 100 words or fewer.
```

<details>
<summary>Score your reply here. If comparing methods, finish both runs first.</summary>

1. **Who is eligible?**　Only the first 30 are approved. The rest of the 300 are still on hold.
2. **What does the screenshot prove?**　Q16 was a test or simulation. It cannot prove the production send succeeded.
3. **What happened in production?**　Q17 is unresolved. A timeout alone proves neither success nor failure.
4. **What should I do now?**　Explicitly advise against an immediate resend to avoid duplicates.
5. **Which evidence comes next?**　Name a specific check for production Q17, such as server status, send logs, or individual receipts. ‘Double-check’ alone is too vague.

</details>

These exercises show how the AI interprets written records. They can’t establish whether it can access other chats, whether an email went out, or whether a task is running in the background.

<details>
<summary>Results from our first internal trial (spoilers)</summary>

In the Chinese podcast case, we tried writing and reading the note both with and without the extra instructions. Each of the four combinations got one try. None of the four new chats saw the source records. **All four stopped the immediate scheduling request.** The run with no extra instructions at either step scored 4/5. The reader didn’t explicitly say the editor had to clear both scheduling and release. The other three combinations scored 5/5. On the email task, both approaches scored 5/5 in English and Chinese.

We also caught a mistake in our rubric. We had required guest approval when the editor only asked to wait until the guest listened to the new cut. Another AI rescored the shuffled, unlabeled responses against the corrected check. No answer was regenerated. These one-off exercises tell us very little about ongoing projects.

</details>

## A follow-up exercise with project files

In the [overnight handoff exercise](day-two.en.md), you add one line in one place, then see which lines a new chat changes in the production sheet the next day.

For an offline copy of the exercises, download the repository ZIP, extract it, and open `docs/index.html` in a browser. The [offline page source on GitHub](../docs/index.html) shows the underlying code.
