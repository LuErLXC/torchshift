# A project handoff template for switching chats

[简体中文](snapshot.zh-CN.md) · [How TorchShift works](../README.md)

When you move a project to a new chat, this template helps the old chat write a handoff note. It comes from TorchShift, a set of prompts for coordinating project work in Codex.

A new chat may have no access to the conversation you’re leaving. While the old chat is still available, ask it to record which version to use, what remains uncertain, and how far the next chat may go. The two chats are all you need.

## Step 1. Send this to the old chat

```text
Write a concise handoff note only. Take no action. Cite verifiable versions and evidence. Mark missing facts as unknown. Keep suggestions separate from my decisions.

Goal and acceptance criteria
Current decisions, who approved them, and where they apply
Superseded plans and paused items
Completed work, versions, and evidence
Actions started with outcomes still unconfirmed
Owners, dependencies, and pending handoffs
Permitted actions, prohibited actions, and who must approve the next step
Next safe step, what to verify first, and when to stop
```

## Step 2. Check the note and pass it on

Compare the note with the original records. If the only evidence says “Submitted,” the outcome still belongs under unconfirmed actions. For a proposed change, look for who approved it or whether it’s still under discussion.

Send the verified note to the new chat along with what you want it to do next. If it can’t see the project, attach only the necessary redacted evidence you have permission to share. Keep it read-only unless you’ve authorized action. Before sharing publicly, replace names, accounts, paths, client details, and unpublished material with fictional information.

## Optional handoff of the coordinator’s role

TorchShift calls that chat the *coordinator*. To hand over that responsibility too, send the full [Coordinator Startup Protocol (01)](../en/01-Coordinator-Startup-Protocol.md) and [Coordinator Handoff and Project Recovery (05)](../en/05-Coordinator-Handoff-and-Project-Recovery.md) with the verified note in one message. Spell out this round’s permissions. For a review only, require read-only access and rule out contacting other chats or starting or resuming tasks.

[Follow up on changes while the same chat is still active](daily.en.md)
