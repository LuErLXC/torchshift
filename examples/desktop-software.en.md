[How TorchShift works](../README.md)　·　Desktop software case study　·　[简体中文](desktop-software.zh-CN.md)

# “Save for next time” stood out more than “Just this once”

An employee is reviewing a batch of records in a desktop app. One item needs an exception. **The employee wants to correct the suggestion once and move on.**

![Illustration of a pale button labeled “Just this once” and a more prominent green button labeled “Save for next time.”](../assets/choice.en.png)

*Illustration based on the project’s interface. The cursor position is hypothetical.*

An AI chat reviewing the desktop app found “Just this once” on a small, pale button. The button that stood out read “Save for next time.” The team wanted to check whether someone trying to finish one item might accidentally turn an exception into a lasting preference. The screen alone couldn’t tell them what the app actually saved.

## One coordinator and five specialist chats

The project lead wanted someone to take responsibility for interaction design. Four AI chats in Codex already handled product decisions, the rules behind the app’s recommendations, engineering, and independent review. Another AI chat coordinated their work.

That coordinator asked each of the four to confirm which responsibilities it would keep and which it would hand over. A new chat took on interaction design and front-end implementation. It found the two buttons while reviewing older screens. The coordinator handled the individual briefings and collected the confirmations for the project lead.

Each chat had a different question about the same two buttons.

| Chat | Question to investigate |
|---|---|
| Product | The employee wants to finish this item. When would another question be worth the interruption? |
| Decision rules | What may the app save? What stays private, and what may be shared? |
| Engineering | What does the app actually write after a click? Where can we check? |
| Interaction design | What do the labels, positions, and colors lead the employee to expect? |
| Independent review | How could a fresh task reveal accidental saves, unintended sharing, or repeated prompts after a refusal? |

## The team added a test to the development plan

The reviewed plan calls for keeping the original screen for comparison and trying a second version. In that version the employee finishes the current item first. Only then does the app ask whether to remember the correction for similar work.

The plan pairs each version with a fresh task of comparable difficulty. Employees will explain what they think they chose. The team will check that against what the app recorded.

- Did a one-time correction become a lasting preference?
- Did anyone else see something the employee meant to keep private?
- Did the app find another way to ask after the employee declined?

**The team confirmed responsibilities, reviewed the old screen, and documented the test.** The screen shows which button stood out. Whether people made mistakes and which version works better remain open questions.

## Try a review of your own app

Pick an action with lasting effects, such as setting a default. Give one AI chat the screens and records you’re allowed to share, then send this request.

> Work read-only. Find a place where someone might intend a one-time action and the software might remember it. Tell me what the interface promises, what the software does, and what we haven’t verified. Suggest one small test for a mistaken choice. Flag missing runtime evidence.

If all you have is a screenshot, check whether the reply flags the missing evidence. You still need to see what the app saved after the click.

---

[Get started in Codex](../en/00-Getting-Started.md)　·　[Can dozens of animation frames show whether a rescue worked?](game-development.en.md)
