// Balance numbers.
import { WORDS, B85 } from './words.js';
export const VIEW = { width: 1280, height: 800 };

export const RACK_SIZE = 9;
export const MIN_WORD = 3;
export const MAX_WORD = 9;


export const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};


export const LETTER_FREQ =
  'EEEEEEEEEEEEAAAAAAAAAIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';


export const HEAT_PER_WORD = 20;
export const MOLTEN_SECONDS = 20;
export const MOLTEN_MAX_SECONDS = 30;
export const MOLTEN_BONUS_SECONDS = 5;


export const STREAK_STEP = 0.1;
export const STREAK_CAP = 2.0;



// Mechanic multipliers as one table, not 44 separate exports: every
// multiplier is 1.5 except LOOP 2, DOUBLE 1.25 and MOLTEN 2. engine.js reads
// MULTIPLIERS[k]; the scoring order and the single Math.round are unchanged.
// (Dossier lever: the 44 one-line exports cost ~1.6 KB; the literal is one
// name string now — the 56 ×1.5 entries share one map call; LOOP/DOUBLE/
// MOLTEN are set after. Verified deep-equal to the v57 literal in node.)
// Entries: v59 TWENTYTHREE 57, v60 GAP6 58, v61 TWENTYFOUR 59, v62 GAP7 60,
// v63 TRIPLE 61, v64 TWO-PAIR 62, v65 THREE-PAIR 63, v66 DALE 64, v67 KNOLL 65, v68 ZIGZAG 66, v69 SLALOM 67, v70 SWITCHBACK 68, v71 AURORA 69, v72 ARIA 70, v73 ING 71, v74 ASCENT 72, v75 ER 73, v76 ED 74.
const MULT_NAMES = 'THEME LINK MIRROR ECHO ANAGRAM LADDER NEST FUSE STAIR SLIDE PEAK VALLEY WAVE WEAVE DUET UNISON TWIN DRY QUINTET CLUSTER CHOIR BOOKEND TAIL SANDWICH EDGE GAP BRIDGE TRIO STUMBLE DIP QUAD PENTA GAP6 GAP7 SPAN LEAP VAULT TROUGH CREST RAVINE RANGE STRIDE BOUND REACH STRETCH DECADE ELEVEN DOZEN BAKER FORTNIGHT QUARTER SWEET SEVENTEEN EIGHTEEN NINETEEN TWENTY TWENTYONE TWENTYTWO TWENTYTHREE TWENTYFOUR TRIPLE TWO-PAIR THREE-PAIR DALE KNOLL ZIGZAG SLALOM SWITCHBACK AURORA ARIA ING ASCENT ER ED LY AGE IC EST INE OR AR AL ET US'.split(' ');
export const MULTIPLIERS = Object.fromEntries(MULT_NAMES.map((k) => [k, 1.5]));
MULTIPLIERS.LOOP = 2;
MULTIPLIERS.DOUBLE = 1.25;
MULTIPLIERS.MOLTEN = 2;
export const CHAIN_STEP = 0.1;
export const CHAIN_CAP = 1.5;
export const MASTER_BONUS = 500;


export const LENGTH_BONUS_PER_LETTER = 0.15;


export const REDRAW_COST = 15;
export const REDRAW_TILES = 3;
export const HINT_COST = 10;
export const HINTS_PER_ROUND = 3;


export const ZEN_GOAL = 15;

export const BLITZ_SECONDS = 90;


// Badges as one pipe string, one row per line: id|desc? — the desc is
// omitted when it derives from the id (see badgeDesc below), and the name
// derives from the id too (see badgeName). Mapped to objects below so the
// rest of the game reads badge.id / .name / .desc unchanged. (Dossier
// lever: the 114 array rows cost ~0.8 KB of dossier text; the string form
// is that much smaller and the parser reproduces the mapped objects
// exactly.)
const BADGES_RAW = `first-forge|Forge your first word
chain-5|Forge 5 words in one round
chain-10|Forge 10 words in one round
molten-master|Forge 5 words during one molten
theme-hunter|Forge 3 theme words in one level
master-smith|Forge a Master Word
big-word|Forge a 9-letter word
high-roller|One word worth 120+ points
speedy|Forge 3 words within 20 seconds
comeback|Forge right after 2 misses
perfect|Finish a level with no misses
link-smith|Forge 3 linked words in one round
molten-keeper|Go molten twice in one round
hoarder|Forge 12 words in one round
grand-smith|Forge the WORDSMITH Master Word
legend|Finish level 335, Grand Forge
loop-smith
chain-reaction|Forge 5 LINKs in a row
molten-loop|Forge a LOOP while molten
marathon|Forge 15 words in one round
double-smith
double-trouble|Forge 3 DOUBLE words in one round
mirror-smith|Forge a palindrome word
hall-of-mirrors|Forge 3 palindrome words in one round
echo-smith
echo-chamber|Forge 3 ECHO words in one round
anagram-smith
anagram-alley
ladder-smith
ladder-alley
nest-smith
nest-alley
fuse-smith
fuse-alley
stair-smith
stair-alley
slide-smith
slide-alley
peak-smith
peak-alley
valley-smith
valley-alley
wave-smith
wave-alley
weave-smith
weave-alley
duet-smith
duet-alley
unison-smith
unison-alley
twin-smith
twin-alley
dry-smith
dry-alley
quintet-smith
quintet-alley
cluster-smith
cluster-alley
choir-smith
choir-alley
bookend-smith
bookend-alley
tail-smith
tail-alley
sandwich-smith
sandwich-alley
edge-smith
edge-alley
gap-smith
gap-alley
bridge-smith
bridge-alley
trio-smith
trio-alley
stumble-smith
stumble-alley
dip-smith
dip-alley
quad-smith
quad-alley
span-smith
span-alley
leap-smith
leap-alley
vault-smith
vault-alley
trough-smith
trough-alley
crest-smith
crest-alley
ravine-smith
ravine-alley
range-smith
range-alley
stride-smith
stride-alley
bound-smith
bound-alley
reach-smith
reach-alley
stretch-smith
stretch-alley
decade-smith
decade-alley
eleven-smith
eleven-alley
dozen-smith
dozen-alley
baker-smith
baker-alley
fortnight-smith
fortnight-alley
quarter-smith
quarter-alley
sweet-smith
sweet-alley
seventeen-smith
seventeen-alley
eighteen-smith
eighteen-alley
nineteen-smith
nineteen-alley
penta-smith
penta-alley
gap6-smith
gap6-alley
gap7-smith
gap7-alley
twenty-smith
twenty-alley
twentyone-smith
twentyone-alley
twentytwo-smith
twentytwo-alley
twentythree-smith
twentythree-alley
twentyfour-smith
twentyfour-alley
triple-smith
triple-alley
two-pair-smith
two-pair-alley
three-pair-smith
three-pair-alley
dale-smith
dale-alley
knoll-smith
knoll-alley
zigzag-smith
zigzag-alley
slalom-smith
slalom-alley
switchback-smith
switchback-alley
aurora-smith
aurora-alley
aria-smith
aria-alley
ing-smith
ing-alley
ascent-smith
ascent-alley
er-smith
er-alley
ed-smith
ed-alley
ly-smith
ly-alley
age-smith
age-alley
ic-smith
ic-alley
est-smith
est-alley
ine-smith
ine-alley
or-smith
or-alley
ar-smith
ar-alley
al-smith
al-alley
et-smith
et-alley
us-smith
us-alley
chain-master|Reach a link chain of 8 in one round
collector|Forge 5 theme words in one round`.split('\n').map((r) => r.split('|'));

// The name derives from the id: title-cased segments, 'of' stays lowercase,
// and a numeric segment takes 'of' before it ('chain-5' -> 'Chain of 5',
// 'hall-of-mirrors' -> 'Hall of Mirrors'). The desc derives too for
// -smith/-alley rows; only rows with a custom desc carry one. (Dossier
// lever: the repeated names cost ~1.4 KB of dossier text.)
const badgeName = (id) => id.split('-').map((seg, i) => {
  if (/^\d+$/.test(seg)) return `of ${seg}`;
  if (i > 0 && (seg === 'of' || seg === 'and')) return seg;
  return seg[0].toUpperCase() + seg.slice(1);
}).join(' ');
const badgeDesc = (id) => {
  const m = id.split('-')[0].toUpperCase();
  return id.endsWith('-smith') ? `Forge a${'AEIO'.includes(m[0]) ? 'n' : ''} ${m} word` : `Forge 3 ${m} words in one round`;
};
export const BADGES = BADGES_RAW.map(([id, desc]) => ({ id, name: badgeName(id), desc: desc || badgeDesc(id) }));


// Levels as one pipe string, one row per line: name|theme?|master|goal?|seconds? —
// the theme is omitted when it is the lowercase level name. (Dossier lever:
// the 208 array rows cost ~2 KB of dossier text; the string form is ~1.8 KB
// smaller and the parser below reproduces the mapped objects exactly.)
const LEVELS_STR = `First Light|everyday|@V4|6|150
Kitchen|@S:|7|150
Animals|@HH|7|150
Space|@WQ|7|150
Sports|@D5|8|150
Music|@KY|8|150
Ocean|@Gj|8|150
School|@M7|8|150
Weather|@W3|9|150
Garden|@DL|9|150
Travel|@AU|9|150
Master Forge|mixed|@M4|10|180
Forest|@f+|10|180
Winter|@ow|10|180
Castle|@ox|11|180
Desert|@g1|11|180
Jungle|@dL|11|180
Volcano|@hH|12|210
Summit|sky|@Rp|12|210
Farm|@KZ|12|210
Circus|@h/|12|210
Market|@i&|12|210
Harbor|@Az|12|210
Workshop|@jk|12|210
Bakery|@pj|12|210
Theater|@ef|12|210
Mountain|@gE|12|210
Library|@qo|12|210
River|@pa|12|210
Island|@qp|12|210
Village|@qq|12|210
Meadow|@rG|13|240
Observatory|@rH|13|240
Vineyard|@rI|13|240
Lighthouse|@j8|13|240
Foundry|@rl|13|240
Orchard|@k@|13|240
Museum|@Of|13|240
Aurora|@hk|13|240
Canyon|@g3|13|240
Safari|@hA|13|240
Glacier|@fG|13|240
Comet|@Ej
Beach|@e?
Rainforest|@dV
Arctic|@P>
Spaceport|@d4
Zoo|@Jr
Cavern|@FV
Prairie|@lJ
Lagoon|@e:
Festival|@sJ
Swamp|@dk
Tundra|@dd
Reef|@PJ
Grove|@A(
Bookshop|@Cm
Sweetshop|sweets|@o?
Blossom|@CZ
Willow|@f^
Warren|@Rk
Cabin|@DQ
Outback|@df
Surf|@Yi
Gale|@Y*
Playground|play|@L/
Dunes|@S-
Paper|@P5
Tiger|@W9
Banana|@Zf
Palace|@Pz
Rain|@Ro
Boat|@Cd
Audio|@wt
Dream|@Gz
Moon|@OM
Green|@J;
Seed|@TQ
Coffee|@EX
Balloon|@lb
Success|@Vu
Committee|@xQ
Football|@r.
Rhythm|@Se
Glyph|@x(
Crypt|@x:
Myth|@Oj
Sequoia|@f/
Facetious|@x]
Education|@cd
Eunoia|@x^
Street|@Vc
Spring|@U/
Battle|@B0
Bright|@C&
Beauty|@cL
Curious|@FY
Precious|@cT
Gorgeous|@y8
Classic|@y)
Elevate|@rh
Seamless|@y*
Memory|@SC
Full|@JS
Bell|@B/
Class|@EC
Jazz|@L8
Mom|@o)
Alarm|@Ag
Civic|@o0
Radar|@o1
Degree|@F!
Misspell|spell|@xR
Damage|@Fj
Potato|@Q5
Rocket|@Sq
Listen|@M:
Together|@W.
Cupcake|@aQ
Always|@Av
Canvas|@Dc
Clock|@EM
Concert|@Ew
Global|@Jx
Grocery|@J]
Homework|@K$
Internal|@Ls
Black|@CO
Century|@D1
History|@K3
Destiny|@ca
Plane|@Qc
Garlic|@a0
Shape|@To
Write|@ZO
Adventure|@X>
Vehicle|@X<
Tornado|@fY
Lecture|@Mr
Badge|@Bl
Bridge|@C$
Victory|@YB
Network|@O4
Active|@AL
Hospital|@K-
Planet|@Qd
Vendor|@X=
Warrior|@i^
Mentor|@i%
Saturn|@d-
Boxing|@C0
Basket|@By
Carpet|@Dm
Jacket|@L2
Melody|@N6
Dragon|@gd
Chipmunk|@nG
Surfing|@ey
Orange|@Pa
Tsunami|@e^
Skating|@eu
Sidewalk|@yl
Vintage|@rM
Chapter|@D!
Gravity|@J.
Discover|@GT
Produce|@RB
Thorn|@f>
Lumber|@gD
Kindle|@2C
Toucan|@g,
Nutmeg|@Z*
Rosemary|@Z.
Angelfish|@al
Golden|@ot
Machine|@NR
Uniform|@Xx
Comeback|@e-
Megaphone|@pV
Brick|@C#
Think|@Wq
Pricey|@mB
Bookmark|@2O
Design|@F<
Radish|@Z2
Bengal|@wc
Dandelion|@2S
Price|@Q.
Pride|@Q/
Picture|@QP
Angel|@q<
Broken|@C*
Finger|@Il
Honest|@K%
Monkey|@OJ
Plastic|@Qf
Aspen|@ft
Abdomen|@h7
Rinse|@p*
Forecast|@I<
Shore|@T6
Slope|@UR
Shine|@Tz
Export|@H+
Table|@V@
Twice|@Xm
Enlist|@rE
Bother|@Cu
Direct|@GO
Drift|@G1
Campus|@om
Anger|@A1
Credit|@FF
Tragic|@k!
Cobalt|@sc
Waste|@Yf
While|@Y5
White|@Y7
Supernova|@d7
Aspect|@BE
Apricot|@Zd
Tempura|@aD
Weird|@Yt
Starfish|@e]
Seahorse|@ak
Oregano|@Z+
Lightning|@fR
Enjoy|@HX
Cashew|@Z7
Umbrella|@j+
Estuary|@fE
Donkey|@dC
Complex|@Eu
Discovery|@cb
Vanilla|@Z<
Comedy|@Ei
Chemistry|@b3
Community|@z.
Chimney|@bo
Birthday|@CK
Balcony|@bn
Botany|@b#
Battery|@j3
Starlight|@d6
Moonbeam|@sC
Harmonica|@eA
Professor|@RC
Alley|@Al
Anatomy|@b&
Apology|@A$
Astronomy|@d%
Sometimes|@Uq
Andromeda|@d!
Evaporate|@fo
Encourage|@n.
Cranberry|@Zi
Raspberry|@Zq
Sociology|@b8
Detergent|@mw
Athlete|@BO
Popcorn|@aN
Afternoon|@p=
Kettle|@L]
Opinion|@PX
Prepare|@Q(
Pressure|@Q+
Blueberry|@Zg
Abstract|@h(
Firefly|@r%
Equinox|@d(
Avocado|@Ze
Uphold|@3V
Upend|@3W
Upturn|@3X
Vista|@3Y
Abandon|@3d
Overcome|@3e
Becoming|@3f
Overdue|@3g
Seawater|@3h
Seafarer|@3i
Whenever|@3j
Whatever|@3k
Valentine|@3l
Gardening|@3m
Vegetable|@3n
Aerospace|@3o
Australia|@3p
Attitude|@3q
Aerie|@3r
Aureole|@3s
Aerosol|@3t
Guiding|@3u
Gliding|@3v
Growing|@3w
Studious|@y#
Defender|@e&
Defend|@F8
Redivider|@y:
Reviver|@o!
Repaper|@y/
Deified|@y-
Developed|@3B
Addressed|@xP
Actually|@0=
Woolly|@k/
Loudly|@0>
Average|@Bb
Language|@MX
Engage|@HU
Tectonic|@hW
Clinic|@EL
Critic|@FL
Tempest|@fX
Greatest|@r6
Conquest|@1Y
Examine|@Hz
Magazine|@b?
Medicine|@16
Rotator|@y.
Phosphor|@yf
Rotor|@oz
Racecar|@o9
Streetcar|@yW
Grammar|@b6
Rehearsal|@pM
Celestial|@d#
Seasonal|@0o
Trebuchet|@10
Tenet|@o4
Trumpet|@gw
Calculus|@b2
Caesious|@yE
Aqueous|@y1
Grand Forge|mixed|@q1|12|210`;

// v71 lever: masters are '@' + 2 base-85 chars (the WORDS index), not the
// word itself — the 302 master words cost ~1.1 KB as text. A field is the
// theme when it does not start with '@' (themes are lowercase words); the
// master field starts with '@' and decodes to WORDS[idx].toUpperCase().
export const LEVELS = LEVELS_STR.split('\n').filter(Boolean).map((line) => {
  const f = line.split('|');
  const name = f[0];
  let i = 1;
  let theme = name.toLowerCase();
  if (!f[i].startsWith('@')) { theme = f[i]; i += 1; }
  const tok = f[i]; i += 1;
  if (tok[0] !== '@' || tok.length !== 3) throw new Error('bad master token: ' + line);
  const master = WORDS[B85.indexOf(tok[1]) * 85 + B85.indexOf(tok[2])].toUpperCase();
  const goal = f[i] === undefined ? 14 : +f[i]; i += 1;
  const seconds = f[i] === undefined ? 240 : +f[i];
  return { name, theme, goal, seconds, master };
});

export const MODES = {
  campaign: { name: 'Campaign', desc: '335 themed levels — forge the goal words before time runs out' },
  blitz: { name: 'Blitz', desc: '90 seconds, endless rack — how much can you forge?' },
  zen: { name: 'Zen', desc: 'No timer — forge 15 words at your own pace' },
  daily: { name: 'Daily Forge', desc: "Today's puzzle — one master word, same for everyone" },
};


// Daily Forge master pool as base-85 indices into WORDS (2 chars/word).
// Append-only: Dec 4 stays HEX, Dec 5 stays HOAX (indices 338/339
// unchanged). Dedupe before appending (v54 COBALT was in twice; v57
// DISCOVERY was already in at 260). Suffixes are appended with a replacer
// function (the v56 $ trap: a plain-string replacement would expand $
// sequences in the base-85 suffix). Pool: v54 369 ... v70 483.
// Suffix history (word indices) lives in devtools/apply-daily-vNN.mjs +
// logs and in VERIFICATION.md.
// v73 suffix: GUIDING 4721, GLIDING 4722, GROWING 4723 (the 3 new words, all new level masters).
// v72 suffix: AERIE 4718, AUREOLE 4719, AEROSOL 4720 (the 3 new words, all new level masters).
// v71 suffix: AEROSPACE 4715, AUSTRALIA 4716, ATTITUDE 4717 (the 3 new words, all new level masters).
const DAILY_IDX = 'jEI>jsIvVHFPT<J4P:jSovouFVhajVjWjXAwE$jcjbjUjTjajfrJrKrLrihMrjrkjhjjjiGDjdjejgr/r:jZr;sZsasbscsdsejYhZhLhNhOjGjHiJrmjkU4q5q4q6A(Cmo?CZOMo2O*DtRoWLW9O#Yxj:YiY*L/S-M<SmYhP5ZfPzM3OgW<d+B2RdEPK;C7W+PHAeC!D*I6RJULV/lbEXVuxQr.PEAGSex%x(x*x:OjdPf/x]cdx^b+pPyBVcS]U/WyB0C&YgytcLFYcTy8pCTcy)rhy*SCy+y,y-JSB/ECJGL8J+Vdo)FfQzBjAgo0o1F!xRFjQ5lRd8T=DRD#JBJ!J#QDQiA<CpD0D)D-EIEkOdQ$R&R.SaZrhDCPCXD%D,FAF*GuMZQHQIRuS?TnTqC-ExO/QASJSRX>HePfPsQ^Z$d$oiAVLBLILRLoO?P=NqY/a]bAeWcVcSb,FlH=H^IIJiNjU&XQFcHLJ8RDRHRQU<k0M4OAZ9cKeAeZfnf-D$EpE0RPcbfigFl#eHf>gDkHmEVbg,2CZ*Z.alot2G2H2I2JNRXxe-pV2K2L2M2NC#WqmB2O2P2Q2RF<Z2wc2S2T2U2VQ.Q/QPq<2W2X2Y2ZC*IlK%OJ2a2b2c2dQffth7p*2e2f2g2hI<T6URTz2i2j2k2l2m2n2o2p2q2r2s2tCuGOG1om2u2v2w2xA1FFk!2y2z2021YfY5Y7d722232425BEZdaDYt26272829e]akZ+fR2!2#2$2%HXZ7j+fE2&2(2)2*dCEuZ<2+2,2-2.Eib3z.bo2/2:2;2<CKbnb#j32=2>2?2@d6sChsRC2[2]2^3AAlb&A$d%3B3C3D3EUqd!fon.3F3G3H3IZiZqb8mw3J3K3L3MBOaNp=L]3N3O3P3QPXQ(Q+Zg3R3S3T3Uh(r%d(Ze3V3W3X3Y3Z3a3b3c3d3e3f3g3h3i3j3k3l3m3n3o3p3q3r3s3t3u3v3wy#e&F8y:o!y/xP0=k/0>BbMXHUhWELFLfXr61YHzb?16y.yfozo9yWb6pMd#0o10o4gwb2yEy1';
export const DAILY_MASTERS = DAILY_IDX.match(/../g).map((t) => WORDS[B85.indexOf(t[0]) * 85 + B85.indexOf(t[1])].toUpperCase());
export const DAILY_GOAL = 8;
export const DAILY_SECONDS = 150;


export const COLORS = {
  bg: '#171310',
  bg2: '#211a15',
  panel: '#241d18',
  panelEdge: '#3a2d22',
  ink: '#f5ead9',
  dim: '#b8a58c',
  faint: '#7d6c58',
  ember: '#ff7a2f',
  emberDeep: '#c94f16',
  gold: '#ffc53d',
  goldDeep: '#d99a17',
  green: '#7fd08a',
  red: '#ff5d5d',
  tile: '#f2e3c6',
  tileEdge: '#c9ae7d',
  tileInk: '#2b2118',
  molten: '#ffd76a',
};
