# TorchShift

[简体中文 · AI传火协议](README.zh-CN.md)

**TorchShift is a set of prompts for Codex that puts one chat in charge of project coordination, review and handoff.**

TorchShift is for independent developers and small teams working on projects that span many sessions. Give one chat the project goal and access to the relevant files. It reviews progress and proposes a division of work. With the right tools and your permission, it can coordinate other AI agents directly and check their deliverables. When the session ends, a handoff note tells the next chat what’s done and where to resume.

**No installation required.** The kit contains five Markdown prompts and a guide. Paste the [startup prompt](en/01-Coordinator-Startup-Protocol.md) into Codex to begin. You can review files and prepare a handoff in a single chat.

[Getting started](en/00-Getting-Started.md) · [Game development](examples/game-development.en.md) · [Desktop software](examples/desktop-software.en.md)

[English prompts (.zip)](https://github.com/LuErLXC/torchshift/releases/download/v1.0.0/TorchShift-Protocol-en-v1.0.0.zip) · [Full bilingual kit (.zip)](https://github.com/LuErLXC/torchshift/releases/download/v1.0.0/TorchShift-v1.0.0.zip) · [Offline page (.html)](https://github.com/LuErLXC/torchshift/releases/download/v1.0.0/TorchShift-Offline.html)

## What the coordinator does

When each chat handles a different part of a project, you can end up relaying decisions and chasing replies yourself. TorchShift gives one chat that job. We call it the coordinator. You can keep working with it or go directly to any specialist.

On one game project, the creator added a gameplay rule. The team had permission to update the design and had to leave the playable build alone.

| After the creator gave that direction once | What the coordinator did |
|---|---|
| Find affected work | Identified eight of ten specialist chats, including art, engineering and testing. Each explained which work the rule would affect. |
| Check the result | Verified that the rule appeared in the main design document and the relevant sections. The playable build stayed unchanged. |
| Resume the interrupted discussion | Returned to the question of how to evaluate the playtest. |

The creator didn’t have to repeat the change eight times and collect each reply. That team had tools for cross-chat coordination. If your setup only supports file access, put the relevant records in a shared folder the chat may read. Ask it to flag files that still follow an old decision.

## Getting started

1. Open your project in Codex and choose a chat to coordinate it.
2. Send the [full startup prompt](en/01-Coordinator-Startup-Protocol.md) and the read-only request below together. You can also attach that one file and ask the chat to read it in full. Add a sentence about the deliverable and who will use it.
3. Look for specific files, verified progress and one useful next step. Review the proposed division of work before deciding whether to authorize delegation or edits.

```text
Start with a read-only review of the project materials I have allowed you to see.
Separate completed work, claims that still need evidence and work that is on hold.
Cite your sources. Suggest how to divide the next steps for my deliverable.
Keep work in this chat when one chat can handle it.
Do not edit files, contact other chats, create tasks or set up automation on this pass.
```

The guide also covers [starting with an idea](en/00-Getting-Started.md#idea), [joining a project in progress](en/00-Getting-Started.md#progress) and [coordinating existing chats](en/00-Getting-Started.md#team).

## Two projects in practice

### [Game development · Reviewing a rescue animation](examples/game-development.en.md)

Dozens of stills showed only the rescuer. The team could keep its review of the run. The tester needed a new sequence showing both characters at the moment of contact.

[![Illustration of the rescue review](assets/rescue.en.png)](examples/game-development.en.md)

### [Desktop software · Preventing an accidental default](examples/desktop-software.en.md)

The chat taking over interface design found a screen where the most prominent button would save a one-time correction for future use. The team added a second design to the test plan. Its effect on accidental saves is still unknown.

[![Illustration of two choices](assets/choice.en.png)](examples/desktop-software.en.md)

These are anonymized accounts of real projects, with redrawn illustrations. The teams’ own tools are outside this kit.

## File guide

Choose the file you need. **Read authorization prompts carefully. Never paste the entire folder.**

| Task | File |
|---|---|
| Put one chat in charge | [Guide](en/00-Getting-Started.md) · [Startup prompt](en/01-Coordinator-Startup-Protocol.md) |
| Set up a team and run a trial after reviewing a plan | [One-time permission](en/02-One-Time-Setup-Authorization.md) |
| Allow scheduled follow-ups | [Ongoing permission](en/03-Ongoing-Operations-Authorization.md) |
| Reconcile conflicting records | [Project review](en/04-Project-Alignment-and-Information-Cleanup.md) |
| Move to a fresh chat | Send the [startup](en/01-Coordinator-Startup-Protocol.md) and [handoff](en/05-Coordinator-Handoff-and-Project-Recovery.md) prompts together. Add a [handoff note](examples/snapshot.en.md) if the new chat cannot see earlier records |
| Check changes during ongoing work | [Day-to-day coordination](examples/daily.en.md) |

Reviews and handoffs may use existing permissions. Specify read-only access if you only want advice.

## Optional exercises

You can use TorchShift without taking any of these exercises. They use fictional materials, so you can try them without sharing private files.

- [Single review](examples/first-check.en.md) · Check an invitation, a reminder and a calendar after a schedule change.
- [The AI handoff challenge](examples/challenge.en.md) · Hand over a podcast project in 90 words and check what the next chat missed. Includes an [email retry exercise](examples/challenge.en.md#email).
- [Say it once, pick it up tomorrow](examples/day-two.en.md) · Change one decision in a project record. Ask a fresh chat to pick up the work the next day and inspect the files it edits.

**Offline kit** · [Download the HTML file](https://github.com/LuErLXC/torchshift/releases/download/v1.0.0/TorchShift-Offline.html) and open it in your browser. In the full ZIP, open `docs/index.html`. Use the language switch at the top to choose English. You can copy prompts, read examples and save practice files. The page runs locally and never calls a model.

## A note from the author

I made TorchShift because I needed it myself.

I’m sharing it because I suspect there are plenty of uses I haven’t thought of.

If you try it and make something interesting, I’d love to hear about it. That includes the little fix for something that’s been bothering you for years.

And if you ever build a bigger project around it, or even start a company, feel free to invite me along.

Maybe we could make something fun together.

— LuErLXC

[Share a story or suggest a change](CONTRIBUTING.md) · [Release notes](CHANGELOG.md)

## License

Prompts, guides, illustrations and exercises are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You can adapt them and sell your work. Credit LuErLXC, link to the source and license, and indicate changes. The code uses the [MIT License](LICENSES/MIT.txt). Keep its copyright and license notices. An invitation to collaborate is always optional.

[License details and attribution example](LICENSE) · Protocol v1.0 · The prompts retain the title *Universal AI Collaboration System*.
