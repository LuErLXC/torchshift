# TorchShift · Getting started

**TorchShift is a set of project coordination prompts for Codex.** One chat reviews progress, proposes a division of work, checks the results and leaves a note for whoever takes over. We call that chat the coordinator.

Independent developers and small teams can start in one conversation. No plugin is required. Your tools and permissions determine whether a chat can read or contact others. If it only has file access, give it the project files you have permission to share.

## Start in one conversation

This folder contains the guide and five prompts. Choose the file for the job at hand.

1. Pick a chat in your Codex project to coordinate the work.
2. Open the [startup prompt](01-Coordinator-Startup-Protocol.md). Send the full text and one request below together. You can also attach just that file and ask the chat to read it in full before following your limits. The original file uses the title *Universal AI Collaboration System*.
3. Give it your goal, the deliverable and the materials it may review. Keep the first pass read-only. Look for evidence of current progress and a proposed division of work.

For a one-off review you can send a short request on its own. Check permissions before delegating or scheduling work.

<a name="progress"></a>

## You’ve already started

Say who will use the work. Include the latest decision and the current files. For example, “The class gets these materials next week. Check the new slides against the draft follow-up email.”

```text
Read only. Compare our latest decision with the files we're about to hand over. Identify any outdated references and note what should stay as it is. Quote the relevant text and tell me where to find it. Identify missing evidence. Leave one line about what the next person should check first. Do not edit files, send messages or schedule tasks.
```

<a name="idea"></a>

## You have an idea

Say what you want to make and who will try it. For example, “I want five people in my club to try a rehearsal signup page this weekend.”

```text
Discussion only. Walk through what the first user would do. Describe the smallest useful version. Separate the work this chat can handle from anything that could use a second opinion. Give me one step I can try today. Do not edit files, create a team, send messages or schedule tasks.
```

<a name="team"></a>

## Several chats already share the work

Describe what each one does. For example, “One writes invitations, one plans the schedule and one drafts reminders. Here are the three drafts.”

```text
Read only. Look for a changed decision in the records I've allowed you to see. List what has been updated and what still needs to change. Quote your evidence. If you can't see another chat, stick to what I provided. Tell me who could verify the next open question. Do not assign work, edit files, send messages or schedule tasks.
```

## An example of a usable result

On a game project, the review might say “The stills show only the rescuer. Keep the review of the run. The tester needs a sequence with both characters visible just before and after contact.” The next person knows what to keep and what to check.

Record changes somewhere the chat can read. When you return, ask it to pick up from the last review. If it cannot contact another chat, ask for a short note to pass on.

## Guide to the files


| When to use it | What to send | Where to send it |
|---|---|---|
| Setting up collaboration for the first time | [01 Coordinator Startup Protocol](01-Coordinator-Startup-Protocol.md) | The chat you have chosen as coordinator |
| You approve the plan and are ready to build the team and run a trial | [02 One-Time Setup Authorization](02-One-Time-Setup-Authorization.md) | Current coordinator |
| You want ongoing follow-up and regular status reports | [03 Ongoing Operations Authorization](03-Ongoing-Operations-Authorization.md) | Current coordinator |
| Versions have changed, sources conflict, or team members disagree about the current state | [04 Project Alignment and Information Cleanup](04-Project-Alignment-and-Information-Cleanup.md) | Current coordinator |
| The original chat is too long, interrupted, or due for replacement | Send [01 Coordinator Startup Protocol](01-Coordinator-Startup-Protocol.md) and [05 Coordinator Handoff and Project Recovery](05-Coordinator-Handoff-and-Project-Recovery.md) in the same message | New coordinator |

**02 and 03 grant permission to act.** Send them separately, only when needed. Avoid sending the entire package to an AI at once. File 02 covers creating and directing specialist chats and setting up project materials and tools. File 03 includes deploying ongoing automation. Remove any permissions that do not apply before sending either prompt.

04 may update records and coordinate chats under existing permissions. 05 may resume work. For an assessment only, append “Read only. Do not edit files, contact other chats, or start or resume tasks.”

## Moving to a fresh chat

The new conversation might have no access to earlier messages. Ask the first chat for a note answering these questions. Send the completed note along with the two files in the last row above.

> What are we making, and who will use it?
>
> What changed most recently? Which file and version do I start with?
>
> What did you check? What still lacks evidence?
>
> What is on hold? What requires my approval?
>
> What should I look at first?

## Attribution

[TorchShift](https://github.com/LuErLXC/torchshift) © 2026 LuErLXC. This guide and the five prompts are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Commercial use and adaptation are welcome. When sharing, keep the credit and links, indicate changes and retain any previous change notices. Permission to reuse the material does not imply endorsement.
