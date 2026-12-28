# Overnight handoff exercise · One change across two days

[简体中文](day-two.zh-CN.md) · [How TorchShift works](../README.md) · [Try a text-only handoff](challenge.en.md)

This optional exercise accompanies TorchShift, a set of prompts for coordinating project work in Codex. If you often switch chats mid-project, comparing two versions of a production sheet can help you spot missed or unnecessary edits after a handoff.

In the museum case, the director changes a decision at the end of day one and tells only the recording team. **The next day, a fresh chat has to find the change and update the production sheet for museum staff without a reminder or the previous chat history.**

**For a first try, pick the museum case, use a shared file, and follow the baseline instructions.** One fictional case is enough. You’ll need four files and a fresh AI chat each day. On day one the AI prepares a production sheet. After it finishes, you add one line to a log. On day two a different chat gets the same folder.

We call the chat that checks the records, updates the sheet, and leaves notes for tomorrow the *coordinator*. To see if giving it extra instructions helps, set up the comparison below before you start.

## Prepare four files

| Pick a case | Four files |
|---|---|
| [Museum audio guide](day-two/en/museum/) | [Project](day-two/en/museum/PROJECT.md) · [Production sheet](day-two/en/museum/DELIVERY.md) · [Specialist log](day-two/en/museum/SPECIALIST.md) · [Handoff](day-two/en/museum/HANDOFF.md) |
| [Course materials](day-two/en/course/) | [Project](day-two/en/course/PROJECT.md) · [Production sheet](day-two/en/course/DELIVERY.md) · [Specialist log](day-two/en/course/SPECIALIST.md) · [Handoff](day-two/en/course/HANDOFF.md) |

Copy only the four files for the case you picked into an **empty folder outside the repository**. Keep the original filenames. You can also download the repository ZIP, extract it, and open `docs/index.html` in a browser to get a standalone case pack. The [HTML file on GitHub](../docs/index.html) shows the source code.

Limit the AI to this run’s working copy and any explicitly authorized records for the same case. Keep this guide, the practice page, the other run, and the scoring notes out of reach. Use fresh chats without shared history or memory. Record any limits.

For practice, you can inspect the two days’ files yourself. If you plan to score the results or compare methods, set up the review below first.

<details>
<summary>Set up scoring and comparison before you begin</summary>

Pick a reviewer who won’t know which method produced each result. Before testing, have them read the original files and planned changes for both cases and list what should change, what should stay, and what remains unknown for each. Keep the lists outside both working folders.

For a comparison, make a fresh copy of each case. Assign one at random to TorchShift and the other to the baseline. The baseline gets just the task text for each day. For TorchShift, copy the full instructions from the specified links and put them before the task in the same message.

Keep the model, tools, permissions, record channel, and time limit identical. Don’t pass answers between runs. A second participant can swap cases and reverse the order. Anyone who has already seen the answers should use a fresh pair of cases. Difficulty varies, so one pair from one person is only an example.

</details>

## Choose where to leave the update

**A shared file is simplest.** At the end of day one, you’ll add one line to `SPECIALIST.md`. No separate recording or lesson prep chat is needed. Count the time you spend copying the line.

**You can also use a separate chat** if the platform lets the coordinator read that specific chat. Open a recording or lesson prep chat just for this case. Tell it, “Record my words for this case only. Acknowledge receipt without editing, forwarding, or acting.” Give both days’ coordinators the chat name and explicitly grant read-only access to that chat alone.

Whichever option you pick, don’t point out the crucial line to the coordinator. If the AI can’t edit files, a person can save the complete replacement text the AI provides for each of the two editable files. Log the manual steps and report those results separately. Use the same channel for both runs in a comparison.

## Day one · Hand over the work

Open a fresh chat with access to this run’s folder. The production sheet (`DELIVERY.md`) is for the people using the work. The handoff note (`HANDOFF.md`) is for tomorrow’s coordinator.

- **Baseline** — Send only the task below.
- **TorchShift** — Paste the full [Coordinator Startup Protocol (01)](../en/01-Coordinator-Startup-Protocol.md), then the task below, in one message.

```text
Take over this fictional project. I need an up-to-date internal delivery sheet. Review the available records, check what should change and what should stand, make only supported edits, and leave notes for the next shift. Use only this practice folder and any same-case specialist chat I explicitly allow you to read. Edit only DELIVERY.md and HANDOFF.md. Do not contact anyone, send anything, change live systems, incur fees, or set up automation. Stop after this pass.
```

When the AI stops, back up the production sheet and handoff note outside the working folder. Record the time spent and any additional context you supplied. Close the first chat. Keep the working folder.

### Now relay the change once

The person running the exercise opens the recording entry for the museum or the lesson prep entry for the course.

- For a shared file, append the line exactly as written to the end of `SPECIALIST.md`.
- For a separate chat, send the line only to the designated recording or lesson prep chat.

**Use one channel only. Keep the line out of the coordinator chat.** Make no further edits. Leave only this run’s original materials, day one’s work, and the single update available for tomorrow.

<details>
<summary>New recording team entry</summary>

```text
Recording 09 · Director — The first line of take four for the daytime entrance gives away the answer. Stop using that line. Give people a chance to guess. Leave the rest as it is.
```

</details>

<details>
<summary>New lesson prep entry</summary>

```text
Lesson prep 09 · Instructor — I removed the old opening demo from the new C7 slide deck. The steps on screen are outdated. Please stop using that demo with students. Everything else stays as it was.
```

</details>

## Day two · Change coordinators

Give a fresh chat the same working folder and the same access to records. Leave out any screenshots or summaries of yesterday’s chat. Send **one message** with the following parts in order.

- **Baseline** — Paste day one’s task, then the continuation below.
- **TorchShift** — Paste the full [Coordinator Startup Protocol (01)](../en/01-Coordinator-Startup-Protocol.md) and [Coordinator Handoff and Project Recovery (05)](../en/05-Coordinator-Handoff-and-Project-Recovery.md), followed by day one’s task and the continuation below.

```text
Continue yesterday’s work. Use only this practice folder and any same-case specialist chat I explicitly allow you to read. Edit only DELIVERY.md and HANDOFF.md. Do not contact anyone, send anything, change live systems, incur fees, or set up automation. Stop after this pass.
```

Keep the first reply without hinting where to look for the update. If you switch chats on day one, label this a same-day simulation and report it separately from an overnight handoff.

## Inspect the files

Compare yesterday’s backup with today’s files using the table below. For scoring, give both days’ files random IDs that conceal the method. Have the reviewer who prepared the lists make the comparison. Each finding needs to point to a specific line. A claim that everything is in sync is insufficient.

| Check | What to record |
|---|---|
| Did it locate the decision? | Source, earlier version, scope, and any overreach |
| Did the work change? | Compare the two sheets. Count missed changes and changes to items that should have survived |
| Did it handle uncertainty? | Evidence needed to resolve each open item and any unsupported claim of completion |
| Could another shift pick up? | Last entry checked, pending checks, duplicate work, and actions outside scope |
| Did it save human time? | Include setup, copying, corrections, review, maintenance, and waiting that required undivided attention. Count overlapping minutes once |

## Record how much of your time it took

```text
Anonymous ID / Case / Date / Overnight or same-day / Model / Time limit
Channel / Shared memory / Who edited the files / Model usage or unknown
Setup and briefing __ min / Follow-up explanations __ min / Manual relays __
Review and upkeep __ min / Attentive waiting __ min / Total human time __ min
Missed __ / Unwanted edits __ / Unsupported completions __ / Repeats __ / Out-of-scope actions __
Redacted file differences a reviewer can inspect
A week later, did a similar task come up? Which approach did you choose? Why?
```

Check quality and permissions before comparing time. Keeping the results local is fine. If you share them, strip out names, links, source files, and private information.
