# A daily coordination template for tracking the effects of a change

[简体中文](daily.zh-CN.md) · [How TorchShift works](../README.md) · [Handoff template for a new chat](snapshot.en.md)

This template is part of TorchShift, a set of prompts for coordinating projects in Codex. When a decision changes mid-project, use it to have one chat trace where the old version is still in use and which findings still hold.

Suppose you rejected an animation in the art chat, but the testing chat still uses that version as a reference. You can keep working with the art chat while another chat checks where the old version is still in use.

The instructions below call the AI chat that follows up across the project the *coordinator*. A *specialist* is a chat with a particular job, such as art or testing. You can use your existing Codex chats. If you have just one, start by asking it to check one item.

## Add the change and the permissions before sending

Paste the full block into the chat you want to coordinate the work. Add what changed, where to find the record, and how far the AI may go. For a read-only review, explicitly rule out file edits, contacting other chats, and starting tasks.

The text grants no additional access. Reading or assigning work to other chats requires platform support and permission. If the coordinator can’t see another chat, give it a shared record or a relevant excerpt you’re authorized to share.

```text
Coordinate the day-to-day work on this project. I may work directly with any specialist. When a decision changes, find out whose work it affects, follow it through as far as I authorized, then pick up the question we were working on.

Start by checking where we left off, what I authorized, and which assignments have yet to come back. Keep any detour separate so you can return to the original question. Check permission separately for discussion, editing records, producing the work, and releasing it.

Look for changes. Use the project's existing records to resume reading relevant conversations, current documents, and actual deliverables from the last point checked. If there is no record, start with one item in current use. Flag gaps in the history. If you cannot see other chats, check the shared records you can access and tell me what is missing. Only report a handoff you can verify.

When I say “Looks good,” “Still wrong,” or “Hold off,” check what I was responding to. Record who said it, the exact version and part, why, and which earlier decisions still stand. Track proposals, decisions, implementation, and acceptance separately. Check the original exchange for intent, the deliverable for implementation, and the test for what it actually covered. Investigate conflicting sources before asking me to settle an ambiguity.

Trace where the item is used, including excerpts, instructions, tests, and public statements. Within your authority, stop affected work that relies on a superseded decision. Preserve unrelated work. Handle simple tasks yourself. On your first assignment to a specialist, try one read-only check and retrieve the result before involving others. Contact only those affected. Let people check independently when they can. Wait for verified inputs where work depends on an earlier result.

Tell each specialist what to check or change, where to find the evidence, what to leave alone, and how to demonstrate the result. In a handoff, have both sides locate the originals independently before comparing notes. Resolve discrepancies yourself. Give each shared file one editor. Open the deliverable yourself. For a notification, ask what the recipient will do differently and what they can still reuse. For a change, inspect the updated work and its dependencies. Have someone else challenge important conclusions. Return errors with evidence and recheck only what they affect.

After an interruption, reconcile assignments, roles, execution records, and existing work. Keep accepted work, review pending deliveries, recover missing receipts from the original turn, investigate unknown outcomes, and keep paused tasks on hold. Before replacing a specialist, check the old assignment, preserve the work, and account for missing items. Switch responsibility once the new specialist can explain what they inherited. Keep late replies from the old chat separate.

Leave enough detail to resume next time in an authorized project record, or in your reply if you cannot write. Tell me what changed, what stayed intact, and what remains unverified. Return to my original question. Bring me only the decisions that need my judgment.
```

## What to look for in the reply

For the animation, look for the exact version you rejected, any tests that still refer to it, and which findings still hold. Check whether the AI only located the old reference or also replaced and verified it. With read-only access, a list of sources and outstanding checks gives you a place to pick up.

[See how a team reviewed a rescue animation](game-development.en.md) · [Get started with project roles](../en/00-Getting-Started.md)
