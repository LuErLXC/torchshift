[How TorchShift works](../README.md)　·　Game development case study　·　[简体中文](game-development.zh-CN.md)

# A character was missing from the frames used to review a rescue scene

The team pulled dozens of frames from a rescue animation. They could see the rescuer run up and reach out. **To sign off on the scene, they also needed to see whether she caught the other character.**

![Illustration of the review. One character runs and reaches out. A question mark stands in for the missing character.](../assets/rescue.en.png)

*Illustration based on the team’s animation review.*

The review revealed that the team had captured every frame with the second character hidden. The pictures would have looked exactly the same if the two characters’ hands had missed each other.

## The team needed footage of both characters together

The game director used separate Codex chats for art, engineering and testing. The director could talk to each one directly. Another chat, the *coordinator*, checked the records and followed up across the team.

The coordinator split the review into two entries.

| Question | What the next person could do |
|---|---|
| How did the rescuer run? | Keep the existing findings about her movement. |
| Did the two characters make contact? | Leave this open. Capture both characters together and watch the sequence just before and after the rescuer reaches out. |

The artists could see which findings still held up. The testers knew which part of the scene to capture. **Whether the rescue worked was still an open question.**

## The director wanted a new idea documented and the playable build left alone

The director and the coordinator were discussing how to tell whether players wanted to keep playing. A new idea came up. The director wanted it added to the design documents and shared with the people it affected. The playable build was to stay as it was.

The coordinator contacted eight of the project’s ten other AI chats. They covered gameplay, story, level design, art, audio, programming, testing, and marketing. Each described which part of its work the new rule would affect. The coordinator collected the replies and checked them against what the director had authorized.

The coordinator checked the main design document and the relevant sections. The new rule was there, all eight chats had confirmed what it affected, and the playable build was unchanged.

The coordinator took the eight follow-ups off the director’s hands, then returned to the playtest discussion. Suppose someone spent three minutes on the activity. Did they enjoy it, or were they expecting a reward?

## Try the review on your own project

Pick a feature that passed review. Give one chat access to the work and the original review notes, then send this request.

> If the most important step never happened, could our screenshots or test results still look exactly the same? Check the originals. Which finding can we keep, and which still needs evidence? Recommend one check worth doing next. Flag any source you can’t inspect. Don’t change anything.

The reply should tell the next tester which file to open and exactly when to look.

---

[Get started in Codex](../en/00-Getting-Started.md)　·　[Desktop software case study · The “Save for next time” button stood out](desktop-software.en.md)
