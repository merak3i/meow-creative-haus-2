// Generated from the OPC Issue 02 build essay markdown. Edit the markdown, then regenerate.
export type Span = { t: string; b?: boolean };
export type Block =
  | { k: "p" | "h2" | "h3"; x: Span[] }
  | { k: "ul" | "ol"; i: Span[][] }
  | { k: "fig"; a: string; aa: string; c: string }
  | { k: "fig2"; a: string; aa: string; b: string; ba: string; c: string };
export const essayTitle = "Inside the machine: how OPC Issue 02 got built";
export const essayDek = "A 173-second studio release, six versions, fourteen meme beats, and every rule we wrote down on the way";
export const essayBlocks: Block[] = [
 {
  "k": "p",
  "x": [
   {
    "t": "OPC Issue 02 is a vertical film. It runs two minutes and fifty-three seconds. It opens on a cat who does not want to be there, walks through five client windows, pulls back to a server with six bots on it, admits that the founder does not sleep, and closes on a glitch."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "That is the version you watch. This is the version you don't: the scripts that got cut, the memes that sat on top of real work and had to be dragged off, the agent that politely stacked twelve images on a finished frame because nobody told it where the source lived, and the small pile of rules we now follow because each one cost us a render."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "I said this would be ten thousand words. It is a little over nine thousand, which for a studio is basically on time. If you only have a minute, read the next section and the ledger at the end. If you build things, read the middle. The middle is where the mistakes are."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The short version"
   }
  ]
 },
 {
  "k": "ul",
  "i": [
   [
    {
     "b": true,
     "t": "The release is told inside a desktop."
    },
    {
     "t": " We call the style Haus OS. The whole film plays on a dark operating system that belongs to the studio. Client work opens in windows. The mascot and the bot crew carry the story. It is now the house norm for every OPC issue."
    }
   ],
   [
    {
     "b": true,
     "t": "No editing app was used."
    },
    {
     "t": " The film is code. Sixteen scenes are Python functions of time. Every frame is drawn with Pillow, every clip is read and written through ffmpeg, and every sound effect is synthesised with NumPy. A render is a command, a change is a diff, and an agent can make one."
    }
   ],
   [
    {
     "b": true,
     "t": "Real frames only."
    },
    {
     "t": " Every client window shows the actual delivered work: show files, live site captures, the real loop, the real building. No mock UI for client work, ever."
    }
   ],
   [
    {
     "b": true,
     "t": "Six versions to final."
    },
    {
     "t": " V01 to V03 found the structure. V04 locked it. V05 broke it in an instructive way. V06 fixed it and became the release."
    }
   ],
   [
    {
     "b": true,
     "t": "Memes are a layer, not a garnish."
    },
    {
     "t": " We built an index of the 5,000 most used meme templates, picked 13 beats, and learned the hard way that a meme needs empty space or a black screen of its own. Never someone else's frame."
    }
   ],
   [
    {
     "b": true,
     "t": "Storyboard first."
    },
    {
     "t": " No render, and no paid generation, happens before a visual board is approved. This rule now lives in the playbook, in the content bot's instructions and in the studio's memory."
    }
   ]
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "Why a studio release at all"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Most studios post work one piece at a time. A carousel here, a reel there, a case study six months later when everyone has forgotten the brief. That is fine. It is also why most studio feeds read like a pile of receipts."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "OPC issues are our answer to the pile. Every so often, the studio ships one film that holds everything delivered since the last one, in one narrative, with one voice. Issue 02 was the first time we decided the format itself should be a product, with a fixed structure, a fixed look, a cast and a rulebook, so Issue 03 could be built faster and Issue 10 could be built by someone who has never met me."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "That last part matters more than it sounds. Meow Creative Haus is small. The work goes out through a founder, a set of AI agents, and whatever tools are cheapest that month. If the release format lives in my head, it dies the week I am busy. If it lives in a playbook, a renderer and a set of named rules, it survives me being tired. Issue 02 was built with that in mind from the first board."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The brief I gave myself"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Four lines, written before anything else:"
   }
  ]
 },
 {
  "k": "ol",
  "i": [
   [
    {
     "b": true,
     "t": "Vertical first."
    },
    {
     "t": " 9:16 at 1080 by 1920, because that is where the audience is. Wider recuts come later from the same scenes."
    }
   ],
   [
    {
     "b": true,
     "t": "Every line true on the day it ships."
    },
    {
     "t": " If the bots are not deployed, the voiceover says so. If a site is in beta, it says beta."
    }
   ],
   [
    {
     "b": true,
     "t": "Real work only."
    },
    {
     "t": " The film is a proof of delivery. Redrawn screens prove nothing."
    }
   ],
   [
    {
     "b": true,
     "t": "Under three minutes, and it should be funny."
    },
    {
     "t": " Not loud funny. Dry. The kind of joke that works on the second watch."
    }
   ]
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The fourth line is the hard one. Studio films are allergic to humour because humour can read as unserious, and clients pay for serious. My view is the opposite. A dry line is a signal that the people behind the work are paying attention. You cannot write a good deadpan joke about a project you did not understand."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "Choosing the frame: why a desktop"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The first boards tried three framings. A straight sizzle reel, client by client. A documentary cut with the founder on camera. And an operating system: the studio as a machine you could watch run."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The sizzle reel lost first. It is the default, and the default is invisible. The documentary lost second, because it put me at the centre of a film that was supposed to be about delivered work. The operating system won because it solved three problems at once."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "It gives every client the same stage."
   },
   {
    "t": " A DJ duo's five hours of stage visuals, a B2B website, a real estate site in three languages and a twenty-five-year-old Bengaluru firm do not belong in the same visual world. Inside a desktop they don't have to. Each one gets a window. The window's frame is ours; everything inside it is theirs. Client colour lives only inside its own window, and the studio's colour, teal and lavender, lives in the packet trails that run between them."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "It turns transitions into meaning."
   },
   {
    "t": " In a desktop, a cut is not a cut. A window closes, another opens, a file is dragged, a terminal prints a line. Every move between clients can carry information. In Issue 02 a gold thread from the Sri Shilpa Realty window becomes the gold line on the Hegde Bros site, which becomes a flight path, which becomes a wingbeat. You barely notice it. That is the point."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "It makes the back office visible."
   },
   {
    "t": " The second half of the film is about the studio's own machinery: a server, a private network, six bots on shift. A desktop can pull back and become that server without changing the visual language. A sizzle reel would have needed a second film."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "We called the style Haus OS. The look settled fast: a void desktop in near-black, raised windows in a slightly lifted charcoal, thin hairlines, six-pixel corners, window titles and terminal lines in Geist Mono caps, and the few big lines in Manrope Light. Numbers ride as small mono labels in the corners, never as big stat cards. Stat cards are what you use when you do not trust the numbers to be interesting."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The cast"
   }
  ]
 },
 {
  "k": "fig2",
  "a": "01-tinker-cold-open",
  "aa": "Tinker, the studio's black cat mascot, standing in a stadium under floodlights, with the name card INTRODUCING Tinker",
  "b": "07-bot-crew",
  "ba": "The Haus OS server view: a VPS box on a private network linking a phone, two Macs and a drive, with six cat-eared bots in a row",
  "c": "tinker opens the issue / the crew closes it"
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Tinker"
   },
   {
    "t": " opens every issue. Tinker is the studio's official mascot, an upright black cat in an emo goth outfit, and Tinker's job is to be unimpressed. The first line of the film is \"Meet Tinker. Official mascot of Meow Creative Haus. Already unimpressed.\" A paw taps the power key and the machine boots. We tried an energetic mascot open in an early board. It felt like a children's channel. The unimpressed cat felt like a studio."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "CoS de Meow and the crew"
   },
   {
    "t": " carry the second half. CoS de Meow is the chief of staff bot, and five specialists sit under it: support, security, marketing and sales, engineering, and content. They are cat-eared robots, designed in-house. Their motion grammar, hop, bob, squash, tilt, blink, is borrowed from an earlier film we made for a client's own bot, but the characters themselves are ours. That distinction is written into the playbook because it is the kind of line that blurs when you are tired and borrowing."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "The founder"
   },
   {
    "t": " appears as clones. That is a joke and also a fact. Over the past months I have been training AI likenesses of myself for R&D, in armour, in a night scene with tiger eyes, dancing badly in a beer ad. The film owns this. \"Meanwhile, the founder kept cloning himself. Purely for R and D. And a bit of vanity.\" It is the most honest line in the film."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "Script first, then everything else"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Nothing in Issue 02 was animated before the voiceover was written and approved. This sounds obvious. It is not how most motion work gets made. Most motion work starts with a look, then finds words to justify it."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "We wrote eleven lines. Every visual beat in the film hangs off one of them. A few things shaped the writing."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "One job per line."
   },
   {
    "t": " Each client gets one sentence and one fact. Lychy Jelly gets the screens and the hours. BergLabs gets the sixteen versions and the single goal of every page. Sri Shilpa Realty gets the walk and the three languages. Hegde Bros gets the twenty-five years and the word offline. If a line needed a second fact, the fact went into the window as a small label instead."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "The joke lands at the end of the line."
   },
   {
    "t": " \"Sixteen versions later, every page does one job: book the pilot.\" \"A mostly offline establishment, now online.\" \"Deployed next week. Probably.\" The setup is plain, the payoff is three words or fewer, and the visual punctuates the payoff, not the setup. This rule turned out to matter far more for the meme layer than for the writing, and we will get there."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Say the uncomfortable true thing."
   },
   {
    "t": " The bots were not live when the film shipped. The line says so. The two web apps in the outro, Patherle and One Click Website India, are in beta and launch in 2027. The line says so. The founder is burnt out. The line says \"Burnt out is an understatement. That's the issue.\" A studio film that says its own product is not finished yet is, in my experience, more trusted than one that pretends otherwise. It also ages better. The film will still be true in six months, which is more than most launch videos can say."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Voiceover in one take."
   },
   {
    "t": " The voice is a licensed Motion Array voice, Hidden Wonders, and we generated one take. We would have regenerated only for a clear pronunciation error. There wasn't one. This is a standing rule for every AI generation in the studio, voice or video: one take, regenerate only for a real blunder. Credits are money, and the second take is almost never better, only different."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The renderer: why there is no editing app"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "This is the part people ask about, so let me be precise."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Issue 02 was not edited in Premiere, Final Cut, Resolve, CapCut or After Effects. The studio does not run any of them. The film is a Python program. Each scene is a function that takes a time and returns a picture. A timeline is a list of those functions with durations. Rendering is a loop: for every frame, ask the right function for its picture, draw the overlays on top, and pipe the raw pixels into ffmpeg."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The final timeline has sixteen scenes and 5,205 frames at 30 frames per second, which comes to 173.5 seconds. The audio is the voiceover, a playful synth bed, and a few dozen synthesised sound effects mixed in NumPy and mastered to about minus 16 LUFS with a peak near minus 2.2 dBFS."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Why do it this way"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "A change is a diff."
   },
   {
    "t": " When a client sends a new logo, I do not open a project file and hunt for the layer. I change one line and render one scene. When I want to know what changed between V04 and V06, I read the diff."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "An agent can do it."
   },
   {
    "t": " This is the real reason. Every piece of the film can be described in text and changed in text. That means an AI agent can read it, reason about it and edit it, and I can review the edit the way I review code. A timeline inside a binary project file is a black box to an agent. A Python function is not."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Scenes render in parallel and independently."
   },
   {
    "t": " Each scene writes its own file, all with the same size, frame rate and encoder settings. The final film is those files joined end to end with ffmpeg's concat demuxer, copying the streams without re-encoding, and the audio is added in a final mux. When V06 needed one meme changed in scene 13 and a logo removed in scene 4, we re-rendered two scenes, not sixteen. A full render took under ten minutes on three cores. A one-scene fix took a minute or two."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Crossfades live inside a scene."
   },
   {
    "t": " If you crossfade between two finished files, you encode everything twice. So every transition is drawn inside the scene that owns it. It is a small decision that keeps the whole pipeline honest."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "What it costs"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "You give up the timeline. There is no scrubbing, no dragging a clip three frames left. To see a moment, you render a frame. To feel a moment, you render a preview. For a film where timing is everything, that is a real cost, and it is the reason the storyboard rule exists. If you cannot scrub, you must plan."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "You also give up some craft that a good editor brings by instinct: the tiny hold before a cut, the decision to let a shot breathe. In code, those become numbers you have to choose on purpose. I think this is mostly good. A number you chose on purpose can be written down and reused. An instinct can't."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "The pieces"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "A few pieces of the renderer did most of the work."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "A clip reader."
   },
   {
    "t": " Client footage is read frame by frame through ffmpeg as raw video. The reader takes a start time and a speed, so a show file can be played at twice its speed inside a window without being re-exported first. Lychy Jelly's show-master clips run at 2x. The Filmy AF door walk runs at 1.5x, the logo loop at 1.2x. The founder's armoured clone runs at 1.45x from five and a half seconds in."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "A window function."
   },
   {
    "t": " Every client window is drawn the same way: a raised rectangle, a hairline border, a title bar with the file name, and content clipped inside it. Windows pop open, scaling from 92 percent to full size in about 180 milliseconds, and close the same way in reverse. Wide formats are allowed to overflow the desktop edge, because a 3840-pixel bar screen should look too wide for a phone."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "A caption engine."
   },
   {
    "t": " Captions are generated from the voiceover script, split at sentence ends and every six or seven words, and timed in proportion to their length inside each line's audio window. It is crude and it works. It was also the source of one of V06's last fixes, which I will come back to."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "A meme slot system."
   },
   {
    "t": " More on this below. It is the part that changed most between versions."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The client windows"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The middle of the film, from about eleven seconds to about seventy-three, is the client run. Five clients, one window each, one voiceover line each, except one who gets no line at all. A few rules shaped every window."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Logo glimpse first."
   },
   {
    "t": " Every window opens on the client's logo for a third of a second, then cuts to the work. It is fast enough not to feel like a slide and slow enough to register. If we designed the client's logo, the logo gets its own beat and a small tag saying so."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Latest release only."
   },
   {
    "t": " Each window shows the newest version of the delivered work: the latest show file, the latest loop, the current live site. We checked version numbers on the drive before cutting. This sounds trivial until you have three folders named final, final-v2 and final-actually, which we did."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Real frames, played fast."
   },
   {
    "t": " Nothing is redrawn. Footage plays at 1.2x to 2x so a window can show minutes of work in seconds without feeling like a slideshow."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Lychy Jelly: five hours on four screens"
   }
  ]
 },
 {
  "k": "fig",
  "a": "02-lychy-jelly-window",
  "aa": "The Lychy Jelly window in Haus OS: show-master cuts of the duo's mascot characters playing across a wide screen that overflows the desktop",
  "c": "the bar screen, wider than this desktop"
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Lychy Jelly is a DJ duo in the San Francisco Bay Area. For their community event's anniversary we built the stage visuals: two DJ sets across four screens, one of them a wide bar screen running the length of the actual bar. Over five hours of visuals in total, built loop by loop from licensed footage, with the duo's own mascot characters bridging every crossfade."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "That project had its own long story. The short version is that the first rounds of generated visuals did not land, the client's formula was \"keep it very simple, recreate nothing,\" and the final system was licensed background footage with character and logo bridges over every crossfade, stretched into ten-minute files and stitched into three files of an hour and forty-five minutes each. We learned more about restraint on that job than on any other this year."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "In the film, the window plays seven cuts from the actual show masters at twice speed, across all four screens at once, with the wide screen overflowing the desktop. The voiceover line is the longest client line in the film, because it is the biggest delivery: \"First stop, the Bay. Two DJ sets on four screens, one as wide as the actual bar serving drinks and chai.\""
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The phrase \"as wide as the actual bar\" got a meme beat: a ruler labelled \"1 bar, for scale.\" It is a dumb joke. It stayed through every version."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Filmy AF: no voice, just the door"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Filmy AF is Lychy Jelly's new monthly night: Bollywood on beats, not mashups. It gets a window and no voiceover line. That was deliberate. The visuals were still being picked when the film shipped, so the honest thing was to show it and say nothing."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The window plays two pieces. First, a live-action clip of a figure walking down a wet neon street towards a door, generated for the night's opening bridge and played at 1.5x. Then the logo burst from the latest loop test, played at 1.2x. The door opens on the third meme beat of the film: MISSION PASSED."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "One late fix lives here. In V06, the bottom-right corner of this window had two copies of the Filmy AF badge: one we had added as an overlay, and a small one baked into the loop footage itself. The client's logo was already in the centre of the frame. Three logos on one screen is not branding. It is a hostage situation. We removed our overlay and painted the footage's corner badge out with the background colour, feathered so the edge does not show. The centre logo, which is part of the work, stayed."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "BergLabs: sixteen versions, one job"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "BergLabs is a B2B growth client. We rebuilt their website from the ground up this year, and the honest count is sixteen versions. The film shows the count as a grid of sixteen file names, ending in the kind of names every studio has produced at least once: V15-FINAL, then V16-FINAL-FINAL-ACTUALLY."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The voiceover line is \"Sixteen versions later, every page does one job: book the pilot.\" That one sentence is the whole strategy of the site. Every page, whatever it explains, ends at the same action. Two meme beats live on this line, and they became the clearest lesson of the whole build about how memes should behave. More later."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Sri Shilpa Realty: a site you walk through"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Sri Shilpa Realty is a real estate client. The site we built is not a scroll so much as a walk: the layout rises road by road, villa by villa, and the whole thing runs in English, Kannada and Telugu."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The window shows that build in three movements. The site assembles itself floor by floor in four quick steps. It splits into three floors. Then a fast day cycle runs across the same view, from morning light to a quarter past six in the evening, because the line ends with \"come see it in this light\" in the window title and the light is the selling point. A smaller second window scrolls the home page underneath."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The meme on this line is \"Is This a Pigeon?\", on the words \"walk through.\" In V06 it peeks up from below the window and ducks back down, in the one empty band of that frame. It is the first of two memes in the film that sit in negative space rather than taking over the screen."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Hegde Bros: twenty-five years, now online"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Hegde Bros is a Bengaluru real estate firm with twenty-five years of history and almost no internet presence. The line is \"And for Hegde Bros, twenty-five years of Bengaluru. A mostly offline establishment, now online.\""
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The window does a fast scroll of the new home page, and then a building rises out of it, storey by storey, which is both a literal real estate image and a joke about a firm finally showing up. The meme on \"now online\" is a grandmother at a computer, which in V06 glitches onto a black screen with a burst of static and a fragment of dial-up modem noise, and then shrinks away. The modem noise lasts six-tenths of a second. People who are old enough laugh. People who are not ask what the sound is, which is also fine."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The founder section, and a Venn diagram about vanity"
   }
  ]
 },
 {
  "k": "fig",
  "a": "06-venn-rnd-vanity",
  "aa": "A Venn diagram on black with two circles, R&D and VANITY, overlapping almost completely",
  "c": "why the clones exist"
 },
 {
  "k": "p",
  "x": [
   {
    "t": "After the clients, the film turns inward. The founder section is short, about fourteen seconds, and it opens with its own intro."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Every visual made of me opens with the merak3i sauce: a two-second sting with a sound we call the ZUPPPP, built from one of our own 50 Shades of Meow tracks. In most edits it opens the whole film. In Haus OS it opens only the founder section. The rule is written down because the instinct is to put it first, and Tinker owns first."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The sauce opens a folder called clones, and the clones play. An armoured version of me faces the camera, sighs, and draws a sword, played from five and a half seconds into the source at 1.45x, because the first five seconds were me standing still looking noble, which is nobody's favourite five seconds. A second window plays short clips of me on a motorcycle, dancing, and in a robot blanket gag that runs about five seconds at 1.4x. They play muted. The audio on several of those generations is weak, and a muted reaction shot is better than a bad line."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The voiceover is \"Meanwhile, the founder kept cloning himself. Purely for R and D. And a bit of vanity.\""
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Then the screen goes black and a Venn diagram draws in: two circles, R&D and VANITY, with the overlap shaded in. It lands on the word vanity, with a whoosh into it and a low boom as the overlap fills. It is on screen for about a second."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "That Venn diagram was in V04. It disappeared in V05, when the meme layer was rebuilt in another session that did not know it existed. Getting it back was one of the explicit asks for V06. I mention this because it is a perfect small example of how work gets lost between tools: nobody deleted it on purpose. It was simply not in the list the second session was given."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "Behind the haus: six bots and a Black Friday server"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The second half of the film is about the studio's own machinery, and it is the part of Issue 02 I am most and least sure about."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Most sure, because it is the real story of the studio this quarter. Least sure, because it was not finished when the film shipped, and the film says so."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The context: for client analytics work, like BergLabs, we run a hosted bot setup called Grok Bot. It works well. Then David Ondrej released Superbot, an open-source take on the same idea, and I did what founders do when they see a scaffold: I asked how hard it could be to build my own."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The voiceover tells this straight. \"Now, I could have just stayed on Grok Bot. BergLabs runs on it, and honestly, it's great. But then David Ondrej built Superbot, an open-source take on it, and I thought: how hard can it be? So I took its scaffolding, built my own MeowBots, and parked them on a VPS I grabbed in a Black Friday deal. Two years, paid. Let's gooo.\""
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "\"How hard can it be?\" gets the Narrator meme: a black frame, a glitch, and the line that answers the question. It was."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "What actually exists"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Here is the honest state of the machine, as of the release."
   }
  ]
 },
 {
  "k": "ul",
  "i": [
   [
    {
     "b": true,
     "t": "One server."
    },
    {
     "t": " A virtual private server bought on a Black Friday deal, paid for two years, set aside for the bot stack."
    }
   ],
   [
    {
     "b": true,
     "t": "One private network."
    },
    {
     "t": " The server, my phone and two Macs sit on a single private mesh network, so nothing about the bots is exposed to the open internet, and I can reach any of them from anywhere."
    }
   ],
   [
    {
     "b": true,
     "t": "Six bots."
    },
    {
     "t": " CoS de Meow, the chief of staff, and five specialists: support, security, marketing and sales, engineering, and content. \"No names yet. They're coming.\""
    }
   ],
   [
    {
     "b": true,
     "t": "One control app."
    },
    {
     "t": " The crew is wired through T3 Code, Theo's agent control app, which is where I start, watch and gate each bot."
    }
   ],
   [
    {
     "b": true,
     "t": "Nightly backups, built and tested."
    },
    {
     "t": " Every night, the server's data goes to a separate drive with its own file structure. Built and tested, because a backup nobody has checked is a rumour."
    }
   ],
   [
    {
     "b": true,
     "t": "Deployed next week. Probably."
    },
    {
     "t": " That was the truth on release day, so that is the line."
    }
   ],
   [
    {
     "b": true,
     "t": "Training in-house through the holidays,"
    },
    {
     "t": " then clocking in for clients in January 2027."
    }
   ]
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The film shows this as a pull back from the desktop to the server: the desktop shrinks into a box, the box sits in a rack, packets with trails run between the box and the devices on the network, and the six bots hop into a row. Each bot has a name tag that reads three question marks. The tenth meme beat lands on \"No names yet\": a name tag that says TBD."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "The 24/7 beat"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The next line is the studio's real positioning for 2027: \"Clocking in for clients, January 2027. Meow Creative Haus, open twenty-four seven. No nine to five.\""
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The screen becomes a clock reading 03:00, labelled \"IST, bots on shift,\" with the six bots in a row under it and a stamp across them that says NO 9 TO 5. \"Open 24/7. From January 2027.\" sits in Manrope Light below."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The idea is simple and, I think, the actual future of small studios. The bots work overnight. They read, draft, check and prepare. A human approves in the morning. Nothing the bots do goes to a client without that approval. The studio is open all the time and the founder is not, at least in theory."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Which brings us to the joke."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Nobody sleeps. Except the founder. Barely."
   }
  ]
 },
 {
  "k": "fig2",
  "a": "08-nobody-sleeps-0300",
  "aa": "A clock reading 03:00 IST, bots on shift, six bots under a NO 9 TO 5 stamp, Open 24/7 from January 2027",
  "b": "09-except-the-founder-barely",
  "ba": "A polaroid captioned Meow at 3 AM beside Hide the Pain Harold and a yellow STATUS: BARELY tag",
  "c": "nobody sleeps / except the founder. barely."
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The line is \"Nobody sleeps. Except the founder. Barely.\" It is three sentences, and the visual has three jobs."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "On \"Nobody sleeps,\" you see the 03:00 clock with the bots on shift. The frame does the work. On \"Except the founder,\" the screen cuts to black and a polaroid slams in: a photo of me at three in the morning, chin on my arm, eyes wide open in the dark, captioned \"Meow at 3 AM.\" On \"Barely,\" Hide the Pain Harold drops in beside it with a small squash, and a yellow tag lands under the polaroid: STATUS: BARELY."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "That beat was the very last change before the film was final, and it is a good example of why a founder should watch every version."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "In V04, this beat was the polaroid alone. In V05 and the first V06, the new meme layer replaced it with Harold on a black screen, which was funny, and wrong. Harold is a stranger. The polaroid is me. The whole point of \"Except the founder\" is the founder. And because the Harold takeover started at the beginning of the line, it also covered the 03:00 clock during \"Nobody sleeps,\" so the setup lost its picture."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The fix had three parts. Move the beat so it starts on \"Except the founder,\" at 142.6 seconds, which leaves the clock clear for \"Nobody sleeps.\" Bring the polaroid back as the first thing on the black screen. And keep Harold, but make him the punchline on \"Barely,\" at 144.2 seconds, with the status tag. The sound follows the same shape: a pop when the polaroid lands, a short downward whoosh as Harold falls, and a soft boom when he lands."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "While fixing it we found something worse. The meme beat had been timed to end at 143.95 seconds. The caption engine, which spreads each line across its audio window by length, put \"Barely\" at about 144.2. The original beat ended a quarter of a second before the word it was supposed to punctuate. Nobody had noticed because, on a phone, at speed, a meme that leaves early feels like an edit choice. It isn't. It is a timing bug. We now read caption timings off rendered frames before placing any beat, rather than trusting the script's line start."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "Sleep mode and the outro"
   }
  ]
 },
 {
  "k": "fig",
  "a": "10-skeleton-see-you-in-03",
  "aa": "The waiting skeleton above the final system window reading Issue 02 shipped. See you in 03, with an open-source credits window below",
  "c": "see you in zero three"
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The last part of the film dims. The desktop goes amber, the way a screen does when it is trying to protect your eyes at night, and a window opens for Meow Nidra, our guided rest project for burnt-out builders and vibe coders, coming to YouTube."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "\"Which reminds us. If you're the one who never logs off, Meow Nidra is guided rest for burnt-out builders and vibe coders. Like me.\""
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "\"Like me\" gets the twelfth meme: two buttons, both labelled yes. It pops in, the buttons get pressed twice with a little bob, and it flies off to the left."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Then the two beta apps get a line each, the issue gets its sign-off, \"Burnt out is an understatement. That's the issue,\" and the last meme, a skeleton waiting on a bench, spins into the empty space above the final window on \"See you in zero three.\" It is the Issue 03 callback. We are, of course, already late for it."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The film closes with a shutdown dialog, a one-second credits window for the open-source tools named in the film, and the Glitch Freeze Outro: the last frame tears into horizontal bands, freezes, and cuts to black."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "We retired one thing here. Earlier studio edits ended on a THANK YOU that dissolved like ash. It is a good effect, and it was starting to look like a template. It is gone from OPC cuts."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The meme layer"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "This is the longest section, because it is where most of the work went and most of the lessons came from."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Why memes at all"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The reference for the meme layer is the fast tech-explainer style popularised by Fireship: a calm, fast voiceover, real footage or code on screen, and a meme template slammed on for half a second exactly on the word that makes it funny. When it works, the meme is not decoration. It is punctuation. It tells you which word was the joke."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Issue 02's voiceover is dry. Dry writing on a phone, at speed, with music under it, can read as flat. The meme layer is how we tell the viewer, without changing the voice, that the line was a joke."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Building the kit"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The first attempt used memes we redrew ourselves in the studio's style. We made fourteen of them, and they were fine, and they did not work. A redrawn meme loses the thing that makes a meme work, which is recognition. The viewer has to know the template in a tenth of a second. A redraw makes them read it instead."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "So we built a real kit. We indexed the 5,000 most used meme templates from a public meme generator's rankings, by rank, name and use, into a single sheet. Each row has a status column, and 54 templates are marked do-not-use: slurs, tragedies, sexual content. Those never go in an edit, whatever the beat. The kit's folders hold the originals and transparent cut-outs, named by rank so the number in the file name matches the row in the index. A cut-out is the default for every slot. The full original, with its caption space, is used only when a beat needs the whole frame. Our own redraws are the fallback, so a render never shows an empty gap."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "A practical note on the cut-outs: we did not scrape or cut them automatically. The studio sourced and cut the eight templates used in the final film by hand, and the renderer only composites the files it is given. That division of labour was deliberate, and I would keep it. The renderer should be dumb about where images come from and strict about how they land."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Version A and Version B"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "V04 was boarded in two meme densities. Version A, the Fireship maximum, had 23 memes. Version B, the clean Haus OS version, had 13."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Version A was funnier for about thirty seconds and then exhausting. Twenty-three memes in under three minutes is one every seven seconds, and at that density the memes stop punctuating jokes and start competing with the work. The client windows, which are the whole point of the film, became the background to a meme reel."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "We picked Version B. Thirteen beats, numbered B01 to B13, each with a fixed in time, out time, voiceover word, position and tilt. Then V06 added one more, the Venn diagram, for fourteen."
   }
  ]
 },
 {
  "k": "ul",
  "i": [
   [
    {
     "t": "B01, \"Already unimpressed\": a factory label on Tinker."
    }
   ],
   [
    {
     "t": "B02, \"as wide as the actual bar\": the ruler, one bar for scale."
    }
   ],
   [
    {
     "t": "B03, the Filmy AF door: MISSION PASSED."
    }
   ],
   [
    {
     "t": "B04, \"Sixteen versions later\": Expanding Brain."
    }
   ],
   [
    {
     "t": "B05, \"book the pilot\": Drake."
    }
   ],
   [
    {
     "t": "B06, \"walk through\": Is This a Pigeon?"
    }
   ],
   [
    {
     "t": "B07, \"now online\": grandma at the computer."
    }
   ],
   [
    {
     "t": "B08, \"kept cloning himself\": Spider-Man pointing at Spider-Man."
    }
   ],
   [
    {
     "t": "The Venn, \"a bit of vanity\": R&D and VANITY."
    }
   ],
   [
    {
     "t": "B09, \"how hard can it be?\": the Narrator."
    }
   ],
   [
    {
     "t": "B10, \"No names yet\": a name tag that says TBD."
    }
   ],
   [
    {
     "t": "B11, \"Except the founder. Barely.\": the 3 AM polaroid, then Harold."
    }
   ],
   [
    {
     "t": "B12, \"Like me\": two yes buttons."
    }
   ],
   [
    {
     "t": "B13, \"See you in zero three\": the waiting skeleton."
    }
   ]
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "Labels make multi-panel memes work"
   }
  ]
 },
 {
  "k": "fig2",
  "a": "03-expanding-brain-takeover",
  "aa": "Expanding Brain on a black takeover, labelled v1 a website, v6 13 buttons per page, v11 dark mode plus confetti, v16 ONE button book the pilot",
  "b": "04-drake-takeover",
  "ba": "Drake on a black takeover: 13 buttons per page rejected, 1 button BOOK THE PILOT approved",
  "c": "sixteen versions later / book the pilot"
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Two of the beats, Expanding Brain and Drake, are multi-panel templates. Without labels they are just faces."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "For Expanding Brain on \"Sixteen versions later,\" the panels stack on a black screen every 0.28 seconds, and each one carries a label in the empty column beside it: v1, a website. v6, 13 buttons per page. v11, dark mode plus confetti. v16, ONE button: book the pilot. The last panel glows and its label is yellow. Four panels, four pops, one shimmer. It is the whole sixteen-version story of the BergLabs site in a second and a half, and it is more accurate than I would like."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "For Drake on \"book the pilot,\" the top half slides in with \"13 buttons per page,\" the bottom half slams in at half a second with a little screen shake and \"1 button: BOOK THE PILOT\" in yellow, and then the whole thing gets thrown off to the right. Whoosh, boom, whoosh."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The rule we wrote: multi-panel templates carry short white labels in their free column, with the payoff line in yellow. If a meme needs a label to be understood, give it one. If it needs a paragraph, it is the wrong meme."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "V05: how twelve memes ended up on top of the work"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Here is the most useful failure of the whole build."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "V04 was accepted with placeholder memes in all thirteen beats, and a clear plan: the studio would cut out the real templates, drop them into a folder, and the renderer would swap each placeholder for its cut-out. Nothing else would move. We wrote that procedure into the playbook as version 1.2, with a table of every beat's time, word, position and tilt."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The swap was then run in a different agent session, in a different tool, on the Mac where the cut-outs lived. That session had the finished V04 video, the cut-outs and the slot table. It did not have the renderer. The renderer lived in the cloud workspace where the film had been built."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "So it did the only thing it could with what it had. It took the finished V04 frames, which already had the placeholder memes drawn into them, and pasted the new cut-outs on top, at the slot positions. The result was V05: every new meme sitting on the old meme, and on the client work underneath, in the middle of the frame. Drake over a website. Harold over the bots. The pigeon over a villa."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Nothing in the procedure was wrong. The procedure assumed the swap would happen where the source was. The handoff did not say where the source was. The agent filled the gap with the most reasonable thing available, which was the wrong thing."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Three lessons came out of it, and all three are now rules."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Replace, never stack."
   },
   {
    "t": " A new meme replaces the meme on its beat, at the source. It is never composited onto a finished frame. If the tool you have can only reach finished frames, stop and get the source."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "A handoff names where the source lives."
   },
   {
    "t": " Every handoff between tools now says which machine holds the renderer and which files are source versus output. It sounds bureaucratic. It is one sentence, and it would have saved a render."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "The original layout was wrong too."
   },
   {
    "t": " This is the uncomfortable one. Even in V04, the slots were placed \"in the centre band of the frame, clear of captions.\" That rule protected the captions and nothing else. It let memes sit on client work. V05 only made it visible by doubling it."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "V06: negative space, or a black screen of its own"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "V06 was built back in the workspace with the renderer, with a new placement rule and a new motion rule."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "The placement rule"
   }
  ]
 },
 {
  "k": "fig",
  "a": "05-pigeon-negative-space",
  "aa": "The Sri Shilpa Realty window with the Is This a Pigeon meme in the empty band below it, above the caption walk through",
  "c": "negative space: the pigeon gets the one empty band in the frame"
 },
 {
  "k": "ol",
  "i": [
   [
    {
     "b": true,
     "t": "Replace, never stack."
    },
    {
     "t": " As above."
    }
   ],
   [
    {
     "b": true,
     "t": "Negative space first."
    },
    {
     "t": " If the frame has an empty area that is clear of windows, faces, logos and the caption band, the meme fits inside it, up to 1,000 pixels wide."
    }
   ],
   [
    {
     "b": true,
     "t": "Otherwise, a solid black takeover."
    },
    {
     "t": " The full frame goes pure black for the length of the beat. The meme sits centred, up to 900 pixels on its long side, and the caption is drawn on top of the meme layer so it always reads."
    }
   ],
   [
    {
     "b": true,
     "t": "Labels when the joke needs them."
    },
    {
     "t": " As above."
    }
   ]
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "We measured the free space in every beat's frame. Only two beats had real negative space: the pigeon, which fits in the band under the Sri Shilpa Realty window and above the caption, and the waiting skeleton, which fits above the final window. Every other beat became a black takeover."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "I expected the takeovers to feel heavy. They don't. A half-second of black with one meme on it reads like a punchline card, a beat of silence in a sentence. And because the client windows never have anything on top of them, the work looks cleaner than it did in any earlier version. The memes got louder and the work got clearer at the same time. That is the trade I wanted from the start and did not know how to ask for."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "The motion rule"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "V04's memes all entered the same way: a three-frame slam and a hard cut out. It is the Fireship default and it is fine. Over thirteen beats it is also monotonous."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "V06 gave every meme an entrance and an exit that match its meaning, timed so the key move lands on its voiceover word, with a sound effect on the same frame."
   }
  ]
 },
 {
  "k": "ul",
  "i": [
   [
    {
     "b": true,
     "t": "Expanding Brain"
    },
    {
     "t": " stacks panel by panel, one pop per panel, and the last one glows."
    }
   ],
   [
    {
     "b": true,
     "t": "Drake"
    },
    {
     "t": " slides in, then slams the second panel with a shake, then gets thrown off screen."
    }
   ],
   [
    {
     "b": true,
     "t": "The pigeon"
    },
    {
     "t": " peeks up from below and ducks back down, like it was caught looking."
    }
   ],
   [
    {
     "b": true,
     "t": "Grandma"
    },
    {
     "t": " glitches in with static and a fragment of modem, then shrinks away."
    }
   ],
   [
    {
     "b": true,
     "t": "Spider-Man"
    },
    {
     "t": " comes in as two halves from opposite sides of the screen and meets in the middle, pointing at itself, on \"kept cloning himself.\""
    }
   ],
   [
    {
     "b": true,
     "t": "The Venn diagram"
    },
    {
     "t": " draws in with a whoosh and fills its overlap on a low boom."
    }
   ],
   [
    {
     "b": true,
     "t": "The polaroid"
    },
    {
     "t": " slams in, and "
    },
    {
     "b": true,
     "t": "Harold"
    },
    {
     "t": " drops in beside it with a squash."
    }
   ],
   [
    {
     "b": true,
     "t": "Both Buttons"
    },
    {
     "t": " pops in, gets pressed twice with a little bob, and gets thrown off to the left."
    }
   ],
   [
    {
     "b": true,
     "t": "The skeleton"
    },
    {
     "t": " spins into its corner and wobbles while it waits."
    }
   ],
   [
    {
     "t": "The rest, the factory label, the ruler, MISSION PASSED, the Narrator and the name tag, keep simpler pop, stamp or glitch entries."
    }
   ]
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Every move is between a tenth and half a second, with a small overshoot or ease-back so it feels physical rather than linear. A hard cut out is still allowed for a beat that needs one."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "We wrote these moves down as a small library: pop, stamp, glitch in, slide and slam with shake, panel stack, peek and duck, opposite-side meet, drop with squash, double-press bob, spin in and wobble, yeet out, shrink out, fade out. The next issue starts from this list instead of from zero."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "The preview that should have been the first render"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Before the full V06 render, I was asked for a link to see the video. The full render had not been approved yet, so we did something we should have done from the beginning: a 35-second preview that plays only the fourteen meme beats, each with half a second of padding either side, at half resolution, with the real voiceover under it."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "It took a few minutes to make and it was the most useful file of the whole build. You cannot judge motion from stills, and you cannot judge timing against a voiceover from a storyboard. A beats-only preview with real audio lets you check every meme against its word in thirty-five seconds instead of three minutes. It is now part of the process for any edit with a meme layer: board, then beats preview, then full render."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "Sound"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "There are no library sound effects in Issue 02. Every pop, whoosh, boom, shimmer, burst of static and fragment of modem is generated in NumPy: sine sweeps with envelopes, filtered noise, a short low thump with a fast decay. Writing the generator functions once means every sound is exactly as long as the motion it belongs to."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The mix is three layers. The voiceover on top. The synth bed underneath, which cuts to hard silence for the teaser beat in the middle of the film, a locked folder with no name and no words. And the effects, placed by time in a single list, one line per sound, with a comment saying what it belongs to. When a meme moves, its sounds move with it in the same commit."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The final mix goes through a gentle limiter and lands at about minus 16 LUFS integrated, with peaks about minus 2.2 dBFS. That is loud enough for a phone and quiet enough that the next video in the feed does not make you flinch."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The storyboard rule"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "If one rule came out of Issue 02 that matters for everything else the studio makes, it is this one."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Every video or motion piece gets a storyboard before any render or any paid generation."
   },
   {
    "t": " One rendered frame per beat, at the output size, labelled with the timecode, the voiceover line it lands on, the asset it uses, and any meme on top. When there are two meme densities, board both. No render until the board is approved."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "It sounds like process for its own sake. In practice it is the cheapest quality control there is. A storyboard frame costs a fraction of a second to render. A full render costs minutes, and a paid video generation costs real money. Almost every mistake in this build would have been caught on a board if the board had existed at that stage: memes over client work, a beat ending before its word, the Venn diagram missing."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The rule now lives in three places, because one place is how rules get forgotten. It is in the motion playbook. It is in the instructions of the studio's content bot, which will be the one making most of these boards next year. And it is in the studio's working memory, so any session that makes video for us starts from it."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "One file for every playbook"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Another small decision that will matter more over time: every video editing playbook the studio has lives in one document, as tabs. Haus OS Cut is one tab. The others cover the Fireship-style edit, two particle styles, a memory-film style, the Lychy Jelly stage loop formula, the Filmy AF loop, a preschool's day-to-day cut, the Meow Nidra rest videos, the merak3i sauce intro, the cast sheet and the Glitch Freeze Outro."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "One file means one link to give any person or agent. It means a rule written in one tab can be referenced from another without hunting. And it means the content bot reads one thing before it plans any edit."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Issue 02 moved the Haus OS tab from version 1 to 1.3 in two days:"
   }
  ]
 },
 {
  "k": "ul",
  "i": [
   [
    {
     "b": true,
     "t": "v1."
    },
    {
     "t": " The first lock, from the approved board: structure, look, motion vocabulary, cast, sound and rules."
    }
   ],
   [
    {
     "b": true,
     "t": "v1.1."
    },
    {
     "t": " Logo glimpses, latest-release-only footage, the 24/7 beat, the open-source credits window, and the THANK YOU dissolve retired."
    }
   ],
   [
    {
     "b": true,
     "t": "v1.2."
    },
    {
     "t": " The storyboard-first rule, the meme kit and where it lives, the 13 numbered beats, and the swap procedure."
    }
   ],
   [
    {
     "b": true,
     "t": "v1.3."
    },
    {
     "t": " The placement rule, labelled multi-panel memes, the motion library with each move and its sound landing on its word, and the Venn restored."
    }
   ]
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Every version has a row in the tab's history table with a date and a one-line change. When Issue 03 starts, it starts from v1.3, and if it changes something, it adds a row."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The tools, and who did what"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Issue 02 was built by one person and several AI agents, each used for what it was good at. Being specific is more useful than being vague."
   }
  ]
 },
 {
  "k": "ul",
  "i": [
   [
    {
     "b": true,
     "t": "Claude, in a cloud workspace,"
    },
    {
     "t": " wrote and ran the renderer, the scenes, the meme slot system, the sound, the storyboards and every render except V05, and kept the playbook. It also drove my Mac's folders through a file bridge, to cut footage from the show masters and deliver the finished files."
    }
   ],
   [
    {
     "b": true,
     "t": "A second agent session in Cursor"
    },
    {
     "t": " ran the V05 cut-out swap on the Mac. It did exactly what it could with what it had, which is the whole point of the V05 section."
    }
   ],
   [
    {
     "b": true,
     "t": "Higgsfield"
    },
    {
     "t": " generated the founder clones and the Filmy AF door walk. Each one was one take."
    }
   ],
   [
    {
     "b": true,
     "t": "Motion Array"
    },
    {
     "t": " supplied the voice and the licensed stage footage for the Lychy Jelly visuals. The synth bed came from a licensed asset library."
    }
   ],
   [
    {
     "b": true,
     "t": "ChatGPT"
    },
    {
     "t": " made face and costume reference sheets for the clone generations."
    }
   ],
   [
    {
     "b": true,
     "t": "T3 Code"
    },
    {
     "t": " is where the bot crew is wired and gated."
    }
   ]
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "And the boring tools that did most of the actual work: ffmpeg for every read and write of video, Pillow for every frame, NumPy for every sound."
   }
  ]
 },
 {
  "k": "h3",
  "x": [
   {
    "t": "A delivery bug worth knowing about"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "One technical note, because it cost an hour and somebody else will hit it."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The finished film is about 72 megabytes. The bridge that moves files from the cloud workspace to my Mac takes files up to 25 megabytes each. So the film was split into four 20-megabyte parts, sent, and joined back together on the Mac."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The joined file did not match. Its checksum was wrong and it was 5,875 bytes larger than the original. After testing each part, the problem was only ever the first part, and only because the first part began with the bytes that mark the start of an MP4 file. Something in the delivery path appears to recognise a file that starts like a video and rewrite its header. The other three parts, which were just data, arrived untouched."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The fix was to put 32 bytes of padding in front of the first part, so it no longer looked like a video, send it, and strip the padding off on the Mac. The joined file then matched the original exactly. We check the checksum on every delivery now, because without it we would have shipped a file that played fine and was not the file we rendered."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "Delete the old versions"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "A final process note. The studio keeps only the latest version of any piece of media once the final is accepted. When V06 was accepted, V04, V05 and the beats preview were deleted. V01 to V03 had gone earlier."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "This is partly about disk space and mostly about not shipping the wrong file. Three versions of the same film in a folder is three chances to attach the wrong one to a client email at eleven at night. One file is one chance, and it is the right one."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "What I would do differently"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Most of this is already in the rules above, but it is worth saying plainly, because \"lessons learned\" sections usually list the things that went right with a humble tone."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Board the meme layer at the same time as the scenes."
   },
   {
    "t": " We boarded scenes first and memes later, as a layer on top. That is how the memes ended up placed against captions instead of against the work. A meme is part of the composition of its frame. It should be boarded in that frame from the first board."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Make the beats preview before the first full render, not the sixth."
   },
   {
    "t": " It is the cheapest way to check timing against the voice, and timing is the whole game."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Never hand off without the source."
   },
   {
    "t": " If the next step happens in another tool, either move the source there or keep the step where the source is. V05 was a full render's worth of work spent proving this."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Read the word times off the rendered captions."
   },
   {
    "t": " Scripted line starts are approximate. The caption a viewer reads is the truth. Every meme beat is now placed against the rendered caption, not the script."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Ask the founder about the founder beats."
   },
   {
    "t": " The polaroid was the right image for \"Except the founder\" in V04. The meme kit replaced it with a stock template because it was a meme slot and the kit had a meme for it. Not every slot wants a template. Some slots want the one photo only this studio has."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Keep the client's logo count to one per screen."
   },
   {
    "t": " If the work already carries the logo, do not add another. If the footage has a corner badge, paint it out. Three logos in one frame says you do not trust the viewer to remember the first."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "What is next"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Recuts."
   },
   {
    "t": " The 9:16 master is the release. 16:9 and 1:1 recuts come from the same scenes, not from cropping the master. Because the film is code, a recut is a change to the canvas size and the window positions, and the scene logic stays."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Issue 03."
   },
   {
    "t": " It starts from Haus OS v1.3 and a storyboard. The bots should be live by then, which means the \"Probably\" in \"Deployed next week. Probably.\" gets a callback. We have been warned by our own skeleton."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "The bots take over some of the making."
   },
   {
    "t": " The content bot already reads the playbook and follows the storyboard rule. The plan for 2027 is for it to make the first board of each issue overnight, from the month's delivered work, so the morning starts with a board to approve instead of a blank folder. Human approval stays on every step that touches a client."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "b": true,
    "t": "Meow Nidra, Patherle and One Click Website India."
   },
   {
    "t": " Meow Nidra is guided rest for the people this studio is built by and for. Patherle is AI-powered regional customer support for Indian small businesses. One Click Website India is a website builder for local businesses. The two apps are in beta and launch in 2027. They will each get a window in a future issue, when there is real work to show and every line about them is true."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "The ledger"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "For people who skipped to the end."
   }
  ]
 },
 {
  "k": "ul",
  "i": [
   [
    {
     "b": true,
     "t": "Length:"
    },
    {
     "t": " 2 minutes 53 seconds. 5,205 frames at 30 frames per second."
    }
   ],
   [
    {
     "b": true,
     "t": "Format:"
    },
    {
     "t": " 9:16, 1080 by 1920, H.264, AAC audio at 256 kbps."
    }
   ],
   [
    {
     "b": true,
     "t": "Loudness:"
    },
    {
     "t": " about minus 16 LUFS integrated, peak about minus 2.2 dBFS."
    }
   ],
   [
    {
     "b": true,
     "t": "Scenes:"
    },
    {
     "t": " 16, each a Python function of time, each rendered to its own file and joined without re-encoding."
    }
   ],
   [
    {
     "b": true,
     "t": "Clients shown:"
    },
    {
     "t": " 5. Lychy Jelly, Filmy AF, BergLabs, Sri Shilpa Realty, Hegde Bros."
    }
   ],
   [
    {
     "b": true,
     "t": "Voiceover:"
    },
    {
     "t": " 11 lines, one take, licensed voice."
    }
   ],
   [
    {
     "b": true,
     "t": "Meme index:"
    },
    {
     "t": " 5,000 templates, 54 marked do-not-use."
    }
   ],
   [
    {
     "b": true,
     "t": "Meme beats in the film:"
    },
    {
     "t": " 14. 2 in negative space, the rest on black takeovers or as simple entries on the opening beats."
    }
   ],
   [
    {
     "b": true,
     "t": "Versions:"
    },
    {
     "t": " 6. V06 shipped."
    }
   ],
   [
    {
     "b": true,
     "t": "Re-renders for the final two fixes:"
    },
    {
     "t": " 2 scenes out of 16."
    }
   ],
   [
    {
     "b": true,
     "t": "Bots:"
    },
    {
     "t": " 6, on 1 server, on 1 private network. Deployed next week. Probably."
    }
   ],
   [
    {
     "b": true,
     "t": "Playbook:"
    },
    {
     "t": " Haus OS Cut v1.3, one tab in one file."
    }
   ],
   [
    {
     "b": true,
     "t": "Editing apps used:"
    },
    {
     "t": " 0."
    }
   ]
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "Credits"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The film credits every open-source tool named in it or used to make it, and so does this essay."
   }
  ]
 },
 {
  "k": "ul",
  "i": [
   [
    {
     "b": true,
     "t": "Superbot"
    },
    {
     "t": " by David Ondrej, github.com/davidondrej/superbot, the open-source scaffolding the MeowBots started from."
    }
   ],
   [
    {
     "b": true,
     "t": "T3 Code"
    },
    {
     "t": " by Theo, github.com/pingdotgg/t3code, the agent control app the crew is wired through."
    }
   ],
   [
    {
     "b": true,
     "t": "HyperFrames"
    },
    {
     "t": ", github.com/heygen-com/hyperframes, the composition framework the Haus OS playbook names for masters and recuts."
    }
   ],
   [
    {
     "b": true,
     "t": "restic"
    },
    {
     "t": ", github.com/restic/restic, and "
    },
    {
     "b": true,
     "t": "rclone"
    },
    {
     "t": ", github.com/rclone/rclone, behind the nightly backups."
    }
   ],
   [
    {
     "b": true,
     "t": "FFmpeg"
    },
    {
     "t": ", github.com/FFmpeg/FFmpeg, for every frame read and written."
    }
   ],
   [
    {
     "b": true,
     "t": "Pillow"
    },
    {
     "t": ", github.com/python-pillow/Pillow, for every frame drawn."
    }
   ],
   [
    {
     "b": true,
     "t": "NumPy"
    },
    {
     "t": ", github.com/numpy/numpy, for every sound."
    }
   ]
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "Meme templates belong to their original creators and are used here as commentary. The template index was built from public usage rankings. Every client window shows the client's real, delivered work."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The voice is a licensed Motion Array voice. The stage footage in the Lychy Jelly window is licensed Motion Array footage, edited by us. The founder clones are generated from my own likeness."
   }
  ]
 },
 {
  "k": "h2",
  "x": [
   {
    "t": "One last thing"
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The film is two minutes and fifty-three seconds. Making it took six versions, a meme kit, a playbook revision a day, and one long night arguing with a pigeon about where it should stand."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "The part I am proudest of is not in the film. It is that the next issue will take a fraction of the time, because almost every decision in this one is now written down somewhere a person or an agent can read it."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "That is the actual product. The film is the receipt."
   }
  ]
 },
 {
  "k": "p",
  "x": [
   {
    "t": "See you in zero three."
   }
  ]
 }
];
