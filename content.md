# ARACHNE website content

Every piece of text on the website lives here. Each `## id` below matches a
`data-content="id"` attribute in `index.html`. To change a line, edit it here
and paste the same text into the matching element in `index.html`.

Text in `[CHECK: ...]` still needs a real fact from the team. Replace the whole
marker, brackets included, in both files.

Numbers in square brackets like `[1]` are citation links to the Sources list.

---

## meta.title
ARACHNE by Team OrbWeaver: impact sensing for CubeSat panels

## meta.description
ARACHNE is a low-cost kit of piezoelectric sensors bonded inside one CubeSat panel. It detects and locates small debris hits. A Conrad Challenge entry by Team OrbWeaver.

## nav.skip
Skip to content

## nav.brand
ARACHNE

## nav.team
by OrbWeaver

## nav.menu
Menu

## nav.problem
Problem

## nav.how
How it works

## nav.progress
Progress

## nav.why
Why ARACHNE

## nav.teamlink
Team

## nav.sources
Sources

## nav.cta
Watch the video

---

## hero.context
Conrad Challenge · Aerospace and Aviation · Team OrbWeaver

## hero.title
ARACHNE

## hero.tagline
Counting the debris too small to track.

## hero.summary
ARACHNE is a low-cost kit of [CHECK: 4 or 6] piezoelectric sensors bonded inside one CubeSat panel. It detects small particle hits, finds where each one struck, and sends a short record to the ground.

## hero.cta_primary
Watch the video

## hero.cta_secondary
See how it works

## hero.visual_alt
Animated drawing of an ARACHNE panel seen face-on. A particle strikes, vibration waves spread across the panel, each sensor lights as the wave reaches it, and lines from the sensors meet at the hit.

## hero.image_alt
Earth's curved horizon seen from orbit, with a thin blue line of atmosphere above sunlit land and black space overhead.

## hero.image_credit
Image: [CHECK: who took or published hero-earth.jpg]

## hero.pause
Pause animation

## hero.play
Play animation

## video.title
Innovation Video

## video.intro
Team OrbWeaver explains the problem and how ARACHNE works.

## video.placeholder
Our Innovation Video will play here. [CHECK: add the YouTube link]

## video.play
Play the Innovation Video

---

## problem.title
Millions of particles below the tracking limit

## problem.body
Particles this small are too tiny to be tracked from the ground. Ground radar counts debris only down to about 2 mm, and the public catalog tracks objects above about 10 cm in low Earth orbit.[2] Most satellites carry no impact sensor, so the hits they take go unrecorded. [CHECK: At orbital speeds, even millimetre-sized particles can damage a satellite.]

## problem.scale_title
Debris size and what can see it

## problem.scale_band
About 230 million objects from 1 mm to 1 cm, as estimated by ESA[1]

## problem.scale_check
[CHECK: ESA's statistics page, updated May 2025, lists about 140 million for this size range.]

## problem.scale_radar
Counted by ground radar from about 2 mm

## problem.scale_catalog
Tracked in the public catalog above about 10 cm

## problem.image_alt
Close-up of a spacecraft window with a small pit and fine cracks spreading out from it like a star.

## problem.image_caption
A small debris strike left this pit and cracks in a spacecraft window. [CHECK: which spacecraft, and when]

## problem.image_credit
Image: [CHECK: who took or published debris-impact.jpg]

## problem.tick_1mm
1 mm

## problem.tick_2mm
2 mm

## problem.tick_1cm
1 cm

## problem.tick_10cm
10 cm

---

## how.title
How ARACHNE finds a hit

## how.intro
ARACHNE turns a vibration in the panel into a located, checked record. It takes four steps.

## how.image_alt
A small CubeSat with solar panels drifting away from its deployer against black space.

## how.image_credit
Image: [CHECK: who took or published cubesat-deploy.jpg]

## how.step1_title
Hit

## how.step1
A tiny particle strikes the CubeSat panel.

## how.step2_title
Waves

## how.step2
The impact sends vibration waves across the panel. They reach each of the [CHECK: 4 or 6] piezoelectric sensors bonded inside it at slightly different times.

## how.step3_title
Locate

## how.step3
The differences in arrival time between the sensors show where the hit landed. A hit near one corner reaches that corner's sensor first.

## how.step4_title
Filter and send

## how.step4
Layered checks reject noise, so only real hits are kept. Each event becomes a small summary sent to the ground.

## how.checks_title
Layered noise checks

## how.check1
Hardware filtering

## how.check2
Multi-sensor timing

## how.check3
Electrical interference check

## how.check4
Location check

## how.check5
Fourier spectrum analysis

## how.check6
Satellite activity data

## how.check7
[CHECK: Machine learning classifier, if used]

## how.specs_title
Design targets

## how.spec_mass_label
Mass

## how.spec_mass
Under 250 g

## how.spec_power_label
Power

## how.spec_power
Under 1 W

## how.spec_sensors_label
Sensors

## how.spec_sensors
[CHECK: 4 or 6] piezoelectric

## how.spec_fit_label
Fits

## how.spec_fit
Inside one CubeSat panel

## how.diagram
Diagram placeholder: sensor layout and wave paths on the panel. Add images/diagram-panel.png

---

## progress.title
Prototype progress

## progress.status
[CHECK: Describe what you have built and tested so far, with real numbers, or write "In progress."]

## progress.photo1
Photo placeholder: prototype panel with sensors bonded. Add images/prototype-panel.jpg

## progress.photo2
Photo placeholder: test setup. Add images/test-setup.jpg

## progress.photo3
Photo placeholder: signal from a test hit. Add images/test-signal.png

## progress.table_title
Test results

## progress.table_note
Result cells stay empty until we have measured values.

## progress.col_test
Test

## progress.col_target
Target

## progress.col_result
Result

## progress.row1_test
Kit mass

## progress.row1_target
Under 250 g

## progress.row2_test
Power draw

## progress.row2_target
Under 1 W

## progress.row3_test
Hit location on the panel

## progress.row3_target
[CHECK: target]

## progress.row4_test
Noise rejection

## progress.row4_target
[CHECK: target]

---

## why.title
Built for CubeSat teams, shared with scientists

## why.users_title
Who it is for

## why.users
Our first customers are university CubeSat teams. The data is for debris scientists at NASA, ESA and universities.

## why.diff_title
How it differs

## why.diff
Most satellites carry no impact sensor. ARACHNE is a low-cost kit that fits inside one CubeSat panel, so more small satellites can record the hits they take.

## why.cmp_caption
How small debris is measured today

## why.cmp_col_method
Method

## why.cmp_col_where
Where the data comes from

## why.cmp_row1_method
Ground tracking

## why.cmp_row1_where
Radar and the public catalog, from Earth[2]

## why.cmp_row2_method
Returned spacecraft surfaces

## why.cmp_row2_where
Panels studied after they come back to Earth

## why.cmp_row3_method
In-space sensors

## why.cmp_row3_where
A few missions: NASA's Space Debris Sensor, ESA's DEBIE, ODIN Space, NRL's LARADO[3–6]

## why.cmp_row4_method
ARACHNE

## why.cmp_row4_where
A sensor kit inside one CubeSat panel

## why.open_title
Open data

## why.open
Each event summary is pooled with data from many satellites. The combined record is shared openly with debris scientists.

## why.money_title
How it is funded

## why.money
Revenue comes from kit sales, plus grants and sponsorships. [CHECK: Add your final revenue model.]

---

## team.title
Team OrbWeaver

## team.intro
Two high school students are behind ARACHNE.

## team.m1_name
[CHECK: Name 1]

## team.m1_role
[CHECK: Role]

## team.m1_bio
[CHECK: One or two sentences on what Name 1 works on, for example the sensor hardware or the signal processing.]

## team.m2_name
[CHECK: Name 2]

## team.m2_role
[CHECK: Role]

## team.m2_bio
[CHECK: One or two sentences on what Name 2 works on.]

---

## sources.title
Sources

## sources.1
ESA Space Debris Office. Space Environment Statistics. sdup.esoc.esa.int

## sources.2
NASA Orbital Debris Program Office. Radar Measurements. orbitaldebris.jsc.nasa.gov

## sources.3
NASA Safety and Mission Assurance. Space Debris Sensor Waiting for Launch, 2017. sma.nasa.gov

## sources.4
Azzi and Lemmens. The space environment particle density in Low Earth Orbit based on two decades of in-situ observation (DEBIE-1), 2024. arxiv.org

## sources.5
Space.com. The UK's ODIN Space just aced its 1st space junk tracking system test in orbit, 2023. space.com

## sources.6
U.S. Naval Research Laboratory. NRL LARADO instrument to detect lethal orbital debris, integrated on STP satellite, 2024. nrl.navy.mil

## sources.ai
This website was built with AI assistance (Claude Code). Content was reviewed and edited by Team OrbWeaver.

## sources.7
Hero photo (hero-earth.jpg): [CHECK: owner, title and link]

## sources.8
Debris impact photo (debris-impact.jpg): [CHECK: owner, title and link]

## sources.9
CubeSat photo (cubesat-deploy.jpg): [CHECK: owner, title and link]

---

## logo.alt
OrbWeaver

## footer.text
Team OrbWeaver · 2026

## footer.top
Back to top
