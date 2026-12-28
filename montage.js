/* Montage sonore Minuit Paris.
   Enchaîne des extraits des DJ annoncés : extraits officiels Apple Music, ou lecteur officiel SoundCloud.
   Installation : placer ce fichier dans public/ et charger <script src="/montage.js" defer></script>. */
(() => {
  const DATA = {
 "Mon Amour": [
  {
   "title": "London (feat. Tinie Tempah)",
   "artist": "MORTEN & David Guetta",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/ea/c4/0deac4ab-f46c-732e-8bc4-c3cd43b9829c/mzaf_15968433271395283398.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/london-feat-tinie-tempah/6835938867?i=6835938879&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/23/c0/0c/23c00c7a-4af6-9669-100e-7da31f4eb9a8/1200220238361.jpg/100x100bb.jpg"
  },
  {
   "title": "Para você (feat. Curio Capoeira)",
   "artist": "Gregor Salto",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cb/2d/39/cb2d395b-1ec4-f319-2aa1-8ccefc57eb70/mzaf_12200266758757304793.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/para-voc%C3%AA-feat-curio-capoeira/1353438365?i=1353438674&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/ea/8a/53/ea8a537b-26f3-21a0-776a-a0261ac329b8/8712944519044.jpg/100x100bb.jpg"
  },
  {
   "title": "Dreams (feat. Lanie Gardner)",
   "artist": "David Guetta & MORTEN",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/25/57/e7255798-237a-0163-899b-a7f549bfe22b/mzaf_9296974834811644206.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/dreams-feat-lanie-gardner/1542207262?i=1542207263&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/34/dd/8e/34dd8e5c-e7a6-e187-853b-53b895e7e718/190295059590.jpg/100x100bb.jpg"
  },
  {
   "title": "Canoa",
   "artist": "DJ Gregory & Gregor Salto",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/97/e5/8f/97e58fd2-696a-4b15-d914-86211a2604ec/mzaf_8145659920084019653.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/canoa/1783970622?i=1783970623&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/84/e5/0b/84e50bc3-1648-3114-2c91-6d60540ea122/826194182397.png/100x100bb.jpg"
  },
  {
   "title": "Kill Me Slow",
   "artist": "David Guetta & MORTEN",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/8e/2b/3a8e2b70-8d43-6116-9f47-773823285e89/mzaf_17353122004785427098.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/kill-me-slow/1522568456?i=1522568457&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/c9/d3/50/c9d350f1-8be8-1135-1f0a-fbf6c28a52b2/190295179915.jpg/100x100bb.jpg"
  },
  {
   "title": "All Good Things (Come To An End)",
   "artist": "AfroSalto, Mednas, AFROJACK & Gregor Salto",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/5a/17/415a17b0-3920-bbea-9b3e-2d4ab4ad8078/mzaf_1726325405570884893.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/all-good-things-come-to-an-end/1783096126?i=1783096127&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f4/88/dd/f488dd67-be1c-3ea7-694e-7bcf7b3fa020/5021732579133.jpg/100x100bb.jpg"
  }
 ],
 "Modern Disco Club": [
  {
   "title": "All Night",
   "artist": "Baccus",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ef/3e/3f/ef3e3f7c-f959-18c6-6893-ec2f5feb111d/mzaf_4593535912658922604.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/all-night/1893884296?i=1893884537&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bb/d2/4b/bbd24b56-3c1a-8df8-f499-22a6e6c9b9b5/8718521167141.jpg/100x100bb.jpg"
  },
  {
   "title": "The More I Need (ELTE Remix)",
   "artist": "Djomood & ELTE",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/1e/cf/b61ecf84-0878-56c1-7daf-74ebf2cc0373/mzaf_14324738099970317442.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/the-more-i-need-elte-remix/1895033275?i=6762831218&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/16/f8/4d/16f84d45-e729-f004-bf5d-347e4844a5ce/4951.jpg/100x100bb.jpg"
  },
  {
   "title": "Make It",
   "artist": "ELTE & Milton Shadow",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/57/ea/82/57ea82f7-4fef-3180-95f5-85f5ca901c23/mzaf_14726151596016592359.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/make-it/1875286087?i=1875286089&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f9/b0/bc/f9b0bc35-3ad1-f05b-a7b1-b9d4457f5c77/199891631995_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Don't You Know",
   "artist": "Baccus",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fa/e0/32/fae03271-f470-21b9-7d8a-3325f8c89cf6/mzaf_15471848574215215157.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/dont-you-know/1842041382?i=1842041383&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f6/eb/68/f6eb6846-0b27-ef25-85be-70c68834718e/SWEATDS988.jpg/100x100bb.jpg"
  },
  {
   "title": "RSPKT (feat. MC Adrian)",
   "artist": "Norman Doray & ELTE",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/85/de/d8/85ded8ec-2a8e-b880-d763-9aec049ffbb4/mzaf_11961028730103121496.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/rspkt-feat-mc-adrian/6824585197?i=6824585200&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/11/7c/f8/117cf8c6-6664-2e09-e631-50e4152eb264/5173.jpg/100x100bb.jpg"
  },
  {
   "title": "The Hearing Test",
   "artist": "Boogietraxx & Milton Shadow",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/de/ff/5cdeff31-a279-4e0e-fa41-c9a90162f7b9/mzaf_17734349878000363617.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/the-hearing-test/1867577687?i=1867577688&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/20/43/d1/2043d1a3-e737-81d9-44fc-960e4d4eb77b/cover.jpg/100x100bb.jpg"
  }
 ],
 "One More": [
  {
   "title": "The Joy",
   "artist": "Paul Cut",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/59/bf/5f/59bf5f3e-e2da-129f-0324-bea1c190cf6e/mzaf_9270478814415813100.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/the-joy/1009768184?i=1009768189&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music1/v4/06/c2/44/06c2443a-c45c-b1ed-2f05-33f52065085b/4050486938188_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Caparadise",
   "artist": "Paul Cut",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/9d/a4/9c/9da49c56-df20-6444-b8f0-35852b9b8899/mzaf_11639499184698520083.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/caparadise/1501354227?i=1501354554&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/a3/72/61/a3726122-c12c-dfc6-f6f6-e92f49a61d76/195081105406.jpg/100x100bb.jpg"
  },
  {
   "title": "The Fence",
   "artist": "Paul Cut",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/dd/bb/35/ddbb3546-da60-e9c0-4ac8-9ab144413518/mzaf_1658474527988405788.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/the-fence/1551107719?i=1551107722&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a6/1f/65/a61f65fe-dc4d-be49-4a7e-1bf6a98fa84c/3701421587961.png/100x100bb.jpg"
  },
  {
   "title": "Should Bruxelles",
   "artist": "Paul Cut",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/78/7b/6d/787b6d4f-e4a8-b13b-4729-11133bffca20/mzaf_6095665833531650802.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/should-bruxelles/1551107719?i=1551107720&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a6/1f/65/a61f65fe-dc4d-be49-4a7e-1bf6a98fa84c/3701421587961.png/100x100bb.jpg"
  },
  {
   "title": "Memorize Your Face (Aline Umber Rework)",
   "artist": "Paul Cut & Aline Umber",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/32/a8/e5/32a8e572-5df4-b61c-c92e-65fc5a0a19ad/mzaf_10679128021161027735.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/memorize-your-face-aline-umber-rework/1771497772?i=1771498360&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9b/51/da/9b51da83-2a65-2ea2-248c-6252fd4207bc/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Moving",
   "artist": "Paul Cut",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/40/9b/60/409b603b-ce82-ba4d-413e-f4967df5f4c7/mzaf_1248582073821816981.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/moving/1156810817?i=1156811326&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/5b/e7/c1/5be7c1b1-1209-75e6-2917-07a859b35a19/3596973420695_cover.jpg/100x100bb.jpg"
  }
 ],
 "La Blëdvilloise": [
  {
   "title": "lose my cool (Guedra Guedra remix)",
   "artist": "Ela Minus, Nick León & Guedra Guedra",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/29/3e/85293ea8-4b87-93fa-3710-7cde66c34367/mzaf_13938664427274123587.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/lose-my-cool-guedra-guedra-remix/6799942423?i=6799942429&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/25/31/2c/25312ccd-0599-e79d-1a49-0ae9c40a5857/192152051297.png/100x100bb.jpg"
  },
  {
   "title": "Pyjama Bazaar",
   "artist": "Kabylie Minogue",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/86/57/82/865782e0-a41c-2c15-2f88-7efc09a7fd83/mzaf_17404359501718123812.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/pyjama-bazaar/1891236444?i=1891236449&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c1/0b/bb/c10bbb3d-a5bc-2bda-8ae9-724b5c22a5be/195497012176_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Fly Mode",
   "artist": "Ozadya, Pekodjinn & DJ Lycox",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/cb/e3/77/cbe37762-42d1-9507-f603-8fd57f50d690/mzaf_10319022128475953619.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/fly-mode/1574476503?i=1574477113&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1f/af/8b/1faf8b73-57f3-893c-f231-76e990bf8fdf/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Uggug",
   "artist": "Guedra Guedra",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/42/ae/b5/42aeb5c7-345a-c6d4-18bc-174d18c1d87c/mzaf_11876543103083588458.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/uggug/1499839933?i=1499839939&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a3/db/2c/a3db2c7a-4ced-78c1-906e-de36ebfb923b/4062548008647_3000.jpg/100x100bb.jpg"
  },
  {
   "title": "La Gazouze blanche",
   "artist": "Kabylie Minogue & Nadsat",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/9f/28/bf/9f28bf64-918d-7fd9-02f8-e5f0481aa66e/mzaf_14868022049014856230.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/la-gazouze-blanche/1552919115?i=1552919517&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/38/29/65/3829652b-41f9-c508-1429-15d4f6496d43/5060766766713_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Mansit",
   "artist": "Pekodjinn & Sabry Mosbah",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/13/81/8713819f-291b-b883-4852-5389149479b8/mzaf_375251515033184570.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/mansit/1749133401?i=1749133407&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7b/20/c4/7b20c4a1-0502-5734-988c-ccf68db973e5/3663729319494_cover.jpg/100x100bb.jpg"
  }
 ],
 "Djoon Family": [
  {
   "title": "Sure Thing (feat. Miranda Nicole) [Main Mix]",
   "artist": "Greg Gauthier & Alex Finkin",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/Music1/v4/78/b2/d6/78b2d68d-0830-f187-a15e-95dcc187f041/mzaf_3400864733579266453.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/sure-thing-feat-miranda-nicole-main-mix/979189416?i=979189422&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music5/v4/5b/2c/ac/5b2cac0f-53c8-b5d9-67e2-d6a7d2e10de4/5050580635098.jpg/100x100bb.jpg"
  },
  {
   "title": "Free (Disco Tribute Mix)",
   "artist": "Young Pulse, Natalie Nova & Funky French League",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/2c/ae/542cae45-2a94-a967-a949-9bfc7a486f33/mzaf_8669583677978278589.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/free-disco-tribute-mix/1827149950?i=1827149951&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2f/fa/85/2ffa8588-27d1-6b23-1453-a07640eadabf/3616845609611_Cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Do It",
   "artist": "Greg Gauthier",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/b6/8e/f6/b68ef642-5f19-ce9b-22af-5bb7167b905c/mzaf_8902355772014371621.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/do-it/1553802943?i=1553802955&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/cb/8f/dd/cb8fdd11-3316-b042-888c-87cab1c33bdd/196006146641.jpg/100x100bb.jpg"
  },
  {
   "title": "Keep the Fire Burning (FFL remix) [feat. Natasha Watts]",
   "artist": "Young Pulse & Funky French League",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b8/eb/00/b8eb0084-6f73-dc92-646e-6f655b002a4c/mzaf_822038315810851200.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/keep-the-fire-burning-ffl-remix-feat-natasha-watts/1841400853?i=1841400978&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e5/d4/bb/e5d4bbea-6e5f-1cad-6ee8-10266fe59ed0/3616553870662_Cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Another Door (To My Heart)",
   "artist": "Greg Gauthier & Tony L.",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b4/43/81/b44381b1-39a8-c0c6-5828-7d51e3c06e6a/mzaf_15506477450361729590.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/another-door-to-my-heart/1895343627?i=6763499136&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8d/4b/c9/8d4bc94b-e8ad-1213-445b-98b6e4135d6c/820233131599.jpg/100x100bb.jpg"
  },
  {
   "title": "Smooth Sweet Talker",
   "artist": "Young Pulse & Fleur De Mur",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/80/80/fc/8080fce0-ea02-952f-0a61-089ea0f44f33/mzaf_564287545063244948.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/smooth-sweet-talker/1784006496?i=1784006497&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d2/7e/5b/d27e5b0a-aa3b-9043-db12-00fa7dbd9cb5/826194648398.png/100x100bb.jpg"
  }
 ],
 "House O’Drome × Soleil Plein × Tilt": [
  {
   "title": "Stereojazz",
   "artist": "Ten Fingerz",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2c/b0/10/2cb01093-c533-2cb0-cce2-b803c883d242/mzaf_6461904703485806767.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/stereojazz/1888533854?i=1888533859&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/88/35/de/8835de01-3856-9cff-18fb-9d54f8025b58/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Bliss",
   "artist": "Crâne De Poule",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview114/v4/ed/d0/fc/edd0fc8a-7680-a659-38d2-ddbeba500560/mzaf_16063733328068020706.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/bliss/1536462309?i=1536462311&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a9/67/2b/a9672b25-c1ff-52e7-facd-791f341139dd/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "CPU Monologue",
   "artist": "Ten Fingerz",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/14/1b/1e/141b1e23-bbbf-4380-e00c-54eee7ed1bad/mzaf_17988566160395725492.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/cpu-monologue/1843882527?i=1843882528&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c3/1f/9e/c31f9e88-2e7a-0da4-6cd0-26de2a1b62be/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Zoum (Original Jam)",
   "artist": "Crâne De Poule",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bb/a3/0e/bba30e5d-af07-b88b-e926-d2196ffbfbe7/mzaf_4924320402137010657.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/zoum-original-jam/1857948713?i=1857948717&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c4/87/ff/c487ff4d-8799-b0c7-754e-7a4f7247d050/3701565848157_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Rue du Fonk",
   "artist": "Ten Fingerz",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5a/00/03/5a0003d8-3c47-4920-c761-85f29aaaaff5/mzaf_18102969454396684236.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/rue-du-fonk/1888535781?i=1888535785&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e3/9b/ad/e39bad3f-f197-cbf0-b462-c6000ec0a101/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "The Forest",
   "artist": "Crâne De Poule",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/d3/4f/4e/d34f4e2a-c058-1222-c95f-388775feac9d/mzaf_13110563101191897939.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/the-forest/1630614657?i=1630614659&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f4/8d/21/f48d21a2-2995-4d06-d92c-b2ecd240acb2/cover.jpg/100x100bb.jpg"
  }
 ],
 "¡10 Years of Sauvage!": [
  {
   "title": "Event Horizon",
   "artist": "Modgeist",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/c2/45/8f/c2458f10-07c8-9913-ccab-052282859fd3/mzaf_13717961791226336543.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/event-horizon/1607174836?i=1607175187&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1d/e1/78/1de1788c-1f92-df04-3f96-0b40cd231a5b/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Techno Disco (feat. Kay Elizabeth)",
   "artist": "Hilit Kolet",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a5/be/70/a5be70f9-406b-12d7-f6c1-604e6614b7b8/mzaf_16013378757812242092.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/techno-disco-feat-kay-elizabeth/1783984526?i=1783984527&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c4/e0/04/c4e0041a-279c-c2cb-4ac7-7cc69eb1aca8/826194558796.png/100x100bb.jpg"
  },
  {
   "title": "Underdog",
   "artist": "Modgeist",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/b9/92/4b/b9924bfc-a4c8-d370-e03c-1abc740596a3/mzaf_14921475817035825392.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/underdog/1607174836?i=1607174854&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1d/e1/78/1de1788c-1f92-df04-3f96-0b40cd231a5b/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Twerq It (feat. NEZ)",
   "artist": "Riva Starr & Hilit Kolet",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b5/54/7e/b5547e12-c35b-c4b6-7151-deda2a311d6f/mzaf_10648217454819471765.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/twerq-it-feat-nez/1784009254?i=1784009255&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e8/95/1b/e8951bef-dbfa-912c-6e5e-6bcc0215a46b/826194678890.png/100x100bb.jpg"
  },
  {
   "title": "I Am a Universe",
   "artist": "Modgeist",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/c8/c3/67/c8c367d3-2fd9-273a-a81a-dbab44d165e9/mzaf_15416247818585049246.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/i-am-a-universe/1607174836?i=1607174848&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1d/e1/78/1de1788c-1f92-df04-3f96-0b40cd231a5b/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Hot Mess",
   "artist": "Hilit Kolet",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/7a/b5/41/7ab54161-3318-3924-3698-b3eb43088bc5/mzaf_957685166076236554.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/hot-mess/1724296547?i=1724296549&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f3/b9/68/f3b968f5-39d9-3bbc-6c05-e8b3e1878b5f/dj.roiifgvq.jpg/100x100bb.jpg"
  }
 ],
 "Ultra Suave": [
  {
   "title": "BOITA RITM",
   "artist": "GLITTER55",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b4/61/39/b46139e7-b6c9-2f22-1201-3f52baa2c258/mzaf_14965450289859182652.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/boita-ritm/1744550817?i=1744550830&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3f/5a/bf/3f5abfae-d028-b9ba-7a1e-ea19cccd7a69/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "La Teknoz",
   "artist": "De Grandi",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/50/4b/19/504b1928-1e23-65a9-a008-a256d62ad72d/mzaf_15847532703836197214.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/la-teknoz/1616574734?i=1616574741&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/4c/56/27/4c5627c2-200d-144e-156d-5a2e58ea3817/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Chubby (feat. Maxye & Matteo)",
   "artist": "Louise Pétrouchka, Kermittta & Lorkestra",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/65/e9/87/65e987ad-b66c-933c-a760-47520046cd7e/mzaf_8619924382660213407.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/chubby-feat-maxye-matteo/1892363514?i=1892363523&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/ea/90/45ea90e9-840b-4ff6-5cb5-8b242c8bcfc2/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Rock Roll",
   "artist": "De Grandi",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/43/de/66/43de661c-e6db-8415-de61-018d9cc5a169/mzaf_11536164327577175906.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/rock-roll/1838716204?i=1838716206&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ca/22/b2/ca22b2fd-4ae6-bc99-7190-a940825d5530/4062548126204.png/100x100bb.jpg"
  },
  {
   "title": "Tok & tantor",
   "artist": "Louise Pétrouchka",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e6/b2/cb/e6b2cbc9-1c99-289a-14c5-5e877c328ced/mzaf_12886036428693413229.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/tok-tantor/6773662990?i=6773663431&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/49/be/91/49be91de-e44c-d6a4-2370-9b187dab749e/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Testa Dura",
   "artist": "De Grandi",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/47/7b/5c477b5e-bf31-71d5-526c-8e4869824f17/mzaf_10013152146441021776.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/testa-dura/1838777951?i=1838777952&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/27/06/6f/27066fb9-823c-0469-6eef-90808b933a4f/4062548126211.png/100x100bb.jpg"
  }
 ],
 "NYE <3": [
  {
   "title": "Midi Minuit (feat. Lala &ce & MC ZKW)",
   "artist": "Bamao Yendé & Boukan Records",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9e/43/69/9e43694b-65e3-faa9-9515-c8f5253c2059/mzaf_544788911476136740.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/midi-minuit-feat-lala-ce-mc-zkw/6775445469?i=6775445595&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/64/c0/80/64c08033-8b06-398b-6900-c99c004e30c0/17613.jpg/100x100bb.jpg"
  },
  {
   "title": "I8U!!",
   "artist": "u.r.trax",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1a/2f/6f/1a2f6fb3-7d9c-f764-eba2-bab74553c411/mzaf_13695619603366478191.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/i8u/6825045590?i=6825045874&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/24/3c/45243c87-fd3a-8629-59cf-1d520474ca9b/5056556188377_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "High & Choking (Jacques Greene Remix)",
   "artist": "Ouri",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/34/53/88/34538892-468b-e4d2-6173-bd955a82d94b/mzaf_3237991484905034879.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/high-choking-jacques-greene-remix/1679971052?i=1679971430&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/50/b6/16/50b6164b-8770-8ff3-0a76-63abd778b33d/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Darlin' That's Right !",
   "artist": "Sottoh & Boukan Records",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/97/78/ac/9778ac34-6693-7da4-b93e-16119950a996/mzaf_621572474233883158.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/darlin-thats-right/6788442039?i=6788442050&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8e/80/fe/8e80fef3-ddac-b26f-714e-f3287a989910/18012.jpg/100x100bb.jpg"
  },
  {
   "title": "Raindrops On My Tears",
   "artist": "LUX18, Emma DJ & Yves Ciroc",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d9/76/21/d976212c-de81-3ed0-8c80-5e60cc50d4bb/mzaf_14827793940830275086.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/raindrops-on-my-tears/6810264569?i=6810264575&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e0/74/b5/e074b596-3613-4d8d-8f6e-77945e80c941/5063817015174_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Tuba",
   "artist": "Boukan Records, Bamao Yendé & Lala &ce",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8c/55/29/8c552970-c444-92cf-97e2-dcd29bc4790c/mzaf_6419988637400711646.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/tuba/1893059140?i=1893059148&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/94/c1/10/94c1108e-5af1-7137-bc7a-beb2f5c7c08c/16997.jpg/100x100bb.jpg"
  }
 ],
 "Rêves 2027": [
  {
   "title": "lost",
   "artist": "esone, neophron & Rosaliedu38",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/03/18/f2/0318f2e1-aa1e-1418-a223-eb3932015e00/mzaf_196860752265821744.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/lost/1797694260?i=1797694266&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ea/35/fb/ea35fbbf-61fe-77fd-7317-d093ef20eeb1/artwork.jpg/100x100bb.jpg"
  },
  {
   "title": "Beso",
   "artist": "Majeur Mineur & sean",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d4/78/80/d47880a9-d416-79f8-6be9-5d41f4fa874b/mzaf_17196898230799134573.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/beso/1859046063?i=1859046067&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5e/47/6f/5e476f16-bad0-e3d9-4f1a-1ae5a9101dd4/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "angel candles",
   "artist": "Clara Kimera & notinbed",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4d/bc/e1/4dbce1f6-1ce2-c584-0825-56f9cf25dc18/mzaf_15467925471491453750.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/angel-candles/1816036500?i=1816036502&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0f/ce/14/0fce143f-2ba5-71ad-8c5f-36ac0db49ad7/3520.jpg/100x100bb.jpg"
  },
  {
   "title": "iMovie",
   "artist": "leoewski",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/62/67/d76267f9-7ed2-0995-3da8-450bd3d6a355/mzaf_5693005117312173988.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/imovie/1868959586?i=1868959593&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8e/aa/05/8eaa052a-a7fe-8d40-ed30-0f5bcc04f787/artwork.jpg/100x100bb.jpg"
  },
  {
   "title": "Your Face",
   "artist": "esone",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/87/94/df/8794df4b-6756-eac1-d7d3-9f57d090fa48/mzaf_17727356205231553458.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/your-face/1744043193?i=1744043197&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f6/3c/ee/f63cee4b-0f33-f23b-554d-c64602d738aa/artwork.jpg/100x100bb.jpg"
  },
  {
   "title": "Danse",
   "artist": "2TH & Majeur Mineur",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/c6/6a/c3c66a4d-cf4e-0332-7bca-083e11d5a773/mzaf_2916746935748004614.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/danse/1785218055?i=1785218124&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/56/76/d3/5676d3f4-085c-3497-a1be-a64f2585c533/602465130843.jpg/100x100bb.jpg"
  }
 ],
 "NYE – Cocoon": [
  {
   "title": "Dreaming Is Essential (feat. Ruin)",
   "artist": "Byron Yeates",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/16/37/3c/16373ceb-e2b5-d4f7-2b7d-8dce1dc49bab/mzaf_18245244527760828698.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/dreaming-is-essential-feat-ruin/1684805026?i=1684805029&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/bc/ab/90/bcab900f-b504-3856-f87e-07fae0929328/0603051916469_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "An Ode to Our Night",
   "artist": "Julie Desire",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/d1/1e/86/d11e8644-1126-ce40-f9ae-3cd793f52365/mzaf_12869343667962996188.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/an-ode-to-our-night/1647145939?i=1647145956&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/87/68/bb/8768bb73-da03-19a2-fdeb-52d8306aa083/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "seasick (Azo Remix)",
   "artist": "Lüma-G & piaconcept",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/28/b9/b3/28b9b3c1-b7bf-cd76-6f81-4b829aa5637f/mzaf_10888064689459692587.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/seasick-azo-remix/1731830822?i=1731831387&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f6/e8/10/f6e810c8-1473-07f2-b0f3-693b32ddccf1/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Cauldron of Chaos",
   "artist": "Byron Yeates",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/5a/4d/7e/5a4d7e6b-08ec-ad00-d4c4-d58097a65dc4/mzaf_17146518000639317202.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/cauldron-of-chaos/1683022713?i=1683022717&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d1/e9/21/d1e9210c-8214-c7df-0b13-11eb9d6c7a0c/0603051916315_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Homo Erotic",
   "artist": "CHERIII & Julie Desire",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ab/5b/e5/ab5be569-49e8-2f1e-5d26-9d4c9e337490/mzaf_16513397907760550859.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/homo-erotic/1828223164?i=1828223166&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ec/d5/e7/ecd5e787-91e8-2a42-2da7-b760fcac18f0/4251804174381_3000.jpg/100x100bb.jpg"
  },
  {
   "title": "Deep Sea Scrolling",
   "artist": "Lüma-G",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d9/e1/bc/d9e1bc52-d533-5080-9f43-024f019ee64e/mzaf_8127927813118647869.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/deep-sea-scrolling/6771501985?i=6771501992&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/70/f5/b870f547-a589-6014-02fd-40e8792f1468/823375190578_Cover.jpg/100x100bb.jpg"
  }
 ],
 "GRÜV NYE": [
  {
   "title": "IJWD (Groovecore Edit)",
   "artist": "RUIZ OSC1",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/ec/38/41ec3829-e20a-7797-0207-2eb109356445/mzaf_7453945901589550365.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/ijwd-groovecore-edit/1769250120?i=1769250751&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e8/2d/7e/e82d7e8c-8280-40bf-b309-89c71287bf83/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Without You (Chris Liebing Remix)",
   "artist": "Elli Acula",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5f/5c/7d/5f5c7d4d-83c7-ac82-7279-b0176148829b/mzaf_13790953561940745907.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/without-you-chris-liebing-remix/6839156302?i=6839156305&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9a/aa/72/9aaa7265-811a-8eb1-ab1b-66833fc793b1/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Bloodsucker",
   "artist": "Kaltblume",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/fd/cb/b2fdcb08-7647-5a37-8159-42e61882aeaf/mzaf_8210805242220670032.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/bloodsucker/1782141734?i=1782141846&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/72/b0/9772b021-3efd-fc03-bf85-23591e0a130a/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Satu Lagi",
   "artist": "Antigone",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/53/23/e6/5323e682-930f-a67f-0a6f-e5695fdece88/mzaf_7750296350688323710.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/satu-lagi/6831712637?i=6831712646&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/52/73/fe/5273fee6-2865-a5a0-e30f-3002d6e4f4a9/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Higher",
   "artist": "Alex Nantaya",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d3/71/97/d3719773-7896-b4f7-cc3e-ce4ed80fefeb/mzaf_9343822910679024824.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/higher/6775551444?i=6775552075&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8f/4c/0c/8f4c0c4e-6016-09f7-f71d-2aa49ea5683c/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Old Michigan",
   "artist": "RUIZ OSC1",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4e/05/b0/4e05b02d-0231-aaa8-6f49-2ead96296e18/mzaf_11293724960628503960.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/old-michigan/6828845083?i=6828845087&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1d/b5/97/1db59723-3c76-f458-8f85-f184f5729286/885288867053.jpg/100x100bb.jpg"
  }
 ],
 "Fluid NYE": [
  {
   "title": "je suis libre",
   "artist": "Majes",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/63/e8/61/63e861b2-e266-d6c1-be0e-9ad119384dc8/mzaf_8427020883811397204.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/je-suis-libre/1896153403?i=6765988430&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7c/9c/18/7c9c18a2-6fd5-8502-8445-a946eedb4938/artwork.jpg/100x100bb.jpg"
  },
  {
   "title": "Never Gonna Stop",
   "artist": "ANDATA & 2HOT2PLAY",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3d/e4/77/3de4773e-e478-5ab6-bc5e-a85d61bb8a80/mzaf_3639061608179565966.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/never-gonna-stop/1807971977?i=1807971979&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d0/29/e3/d029e3e9-4546-6920-9c94-5232507e4291/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Nada Vai",
   "artist": "WESTFALL & Betïses",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/ab/a5/d7aba5a5-9c41-1427-a909-d0fc3b989bd2/mzaf_9515513512714318865.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/nada-vai/1837218543?i=1837218608&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/c6/10/2dc610ca-3ae8-0eab-2862-b8c0babe1158/3667007185856_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Deep Beat (Radio Edit)",
   "artist": "AMRK",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/80/c4/6c/80c46cff-9970-7c47-5fcc-4c0f19e33eab/mzaf_4217113795036615432.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/deep-beat-radio-edit/1803574634?i=1803574642&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5a/dc/52/5adc524a-90d3-db7e-b61d-a90d25680190/artwork.jpg/100x100bb.jpg"
  },
  {
   "title": "Violin Sonata No13",
   "artist": "Majes",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cb/b4/ff/cbb4ffd6-5272-96f7-86f1-67be33c600cb/mzaf_14587157104847118992.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/violin-sonata-no13/1732034802?i=1732034803&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f4/cc/e5/f4cce55b-e7ab-025f-7eee-e375ddb4903c/artwork.jpg/100x100bb.jpg"
  },
  {
   "title": "Dreaming",
   "artist": "ANDATA",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2f/c2/55/2fc25524-076b-a753-0fde-828f7b19ab44/mzaf_10177434082659100966.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/dreaming/6787650418?i=6787650419&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/85/48/ae/8548aeb1-b055-783e-8096-dba27caa245c/cover.jpg/100x100bb.jpg"
  }
 ],
 "DI.X.31 Minuit.Midi": [
  {
   "title": "59000",
   "artist": "David Asko",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/cd/6d/2e/cd6d2e88-36aa-3c93-ec14-db4f6143b6be/mzaf_17445690023869532345.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/59000/1212308983?i=1212309348&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/97/3d/19/973d1989-1d6d-9eea-de0a-713102a9e122/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "The Machine",
   "artist": "Samantha Togni & Skin",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/89/a9/f4/89a9f43c-8173-ae0f-e61a-ca62174f8f4e/mzaf_9128568308477178759.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/the-machine/1891377192?i=1891377193&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4a/fa/f2/4afaf2a1-0ce5-e5e3-e951-d0145ab60c69/bou020.jpg/100x100bb.jpg"
  },
  {
   "title": "Behave",
   "artist": "Hugo Prime",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/07/f3/40/07f34024-a6db-49a0-6235-803f4e6f5f14/mzaf_14595569779391199143.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/behave/1749526252?i=1749526264&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cf/2f/14/cf2f14e2-827f-b000-3e92-44b8ce538853/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Station",
   "artist": "Ombrar",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a6/47/05/a6470598-12d5-837d-bca9-6b4cea3682dc/mzaf_3117884749207980239.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/station/6812690251?i=6812690254&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b4/b0/ed/b4b0edf9-8e41-f771-6bc6-5ba7dd789ea6/8721554928993.png/100x100bb.jpg"
  },
  {
   "title": "Conflict Two",
   "artist": "David Asko",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/db/25/5d/db255d0c-31b6-2478-f01a-33c3a305f73a/mzaf_2744267678584885951.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/conflict-two/1644096742?i=1644096744&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/74/da/0d/74da0d95-06a2-7f2f-8dae-a217025c9113/8790001373235.png/100x100bb.jpg"
  },
  {
   "title": "Lie to Me",
   "artist": "Samantha Togni",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/23/a2/38/23a238c6-a324-a3b3-2d5f-a703e980bb25/mzaf_2985137774851712827.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/lie-to-me/1653088044?i=1653088051&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/83/48/e1/8348e174-df19-ada2-0d70-30f688c4a687/8790001379213.png/100x100bb.jpg"
  }
 ],
 "Organïk NYE": [
  {
   "title": "Kick Drum Talk",
   "artist": "Restricted & Anderex",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/66/06/d1/6606d154-c12f-0341-4c77-db328ab44b23/mzaf_9118407451659796964.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/kick-drum-talk/6772126779?i=6772126782&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f1/16/0c/f1160c22-5456-d129-bfff-d6d1ed9b191d/10835.jpg/100x100bb.jpg"
  },
  {
   "title": "On Fire (Mixed)",
   "artist": "So Juice & Fantasm",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fe/65/0d/fe650df0-2171-e2b7-1ae6-87f434e30fab/mzaf_4342833575908487055.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/on-fire-mixed/1815089101?i=1815089390&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fb/e3/06/fbe3060b-d57d-a121-eb69-58fe6c21a783/735.jpg/100x100bb.jpg"
  },
  {
   "title": "Lose You",
   "artist": "CARAVEL & Uphoria",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/eb/12/2eeb122b-b9af-761f-568e-cca2e4ce8a67/mzaf_6722701714332104473.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/lose-you/1894328993?i=1894328994&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9b/c7/76/9bc7768a-31d7-4cf5-f6ff-893441c55026/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Groove & Hard",
   "artist": "Eskha",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/21/35/c5/2135c5a8-1de5-9379-0597-d507963b3e84/mzaf_17060592066226542988.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/groove-hard/1829768346?i=1829768559&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f3/4e/35/f34e352e-9181-3351-6aa9-fafd021d160d/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "See Me Coming",
   "artist": "Nico Moreno & Samuel Moriero",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3e/19/77/3e19771a-8d46-6096-328a-61d072ca7416/mzaf_1564454655861356711.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/see-me-coming/1846169435?i=1846169436&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fb/a8/85/fba88535-5abf-1efe-674e-99500abe6017/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "DIE HARD",
   "artist": "TODIEFOR, Vald, Vladimir Cauchemar, Creeds, Vortek's, RDØ, LESSSS, William Luck, NØNAME & SCHLASS",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/45/b7/f4/45b7f42a-2b0e-3b0e-d1c0-53f1e1acf2e1/mzaf_14942111646525509253.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/die-hard/6783869483?i=6783869505&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a5/a7/8b/a5a78bb4-994a-663a-38df-afd19e0ca82a/196874552605.jpg/100x100bb.jpg"
  }
 ],
 "Illusion NYE XXL Rave": [
  {
   "title": "Push Up (Main Edit)",
   "artist": "Creeds",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/dc/43/23/dc4323cc-8024-0ffd-0238-e25b7c5abc42/mzaf_9651076539927199890.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/push-up-main-edit/1680204390?i=1680204651&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b7/90/1c/b7901c84-5649-9f53-c249-0f53f1eb365c/196871033183.jpg/100x100bb.jpg"
  },
  {
   "title": "Acid Revolution",
   "artist": "Anxhela",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/5a/e2/d5/5ae2d5d3-76cb-c9ec-65d3-79155f3f1462/mzaf_16943137627894851436.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/acid-revolution/1650756256?i=1650756265&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/18/b6/89/18b689a3-5f17-4307-a23c-d7a0f3fd151e/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "POLSKA JUMPSTYLE",
   "artist": "Mr. Polska, Natte Visstick & Vieze Asbak",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/87/96/df8796fb-743b-5482-d6d3-73e36d7efb3e/mzaf_16672717913025103669.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/polska-jumpstyle/6826300762?i=6826300763&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/16/ae/62/16ae6269-2c17-04a4-ffd2-4ed8dc728982/8721191921388.png/100x100bb.jpg"
  },
  {
   "title": "IT vs NL",
   "artist": "The Purge & Dikke Baap",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/d0/4b/3fd04b1c-a7dd-4740-d0f9-a6cd78658511/mzaf_13595590452251460048.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/it-vs-nl/1793946555?i=1793946557&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a5/76/34/a57634be-e7ef-018a-db09-4752e88119cf/artwork.jpg/100x100bb.jpg"
  },
  {
   "title": "COMPORTEMENT A RISQUE",
   "artist": "TODIEFOR, Creeds & THÉA",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7b/66/3f/7b663fa0-ab4b-e40c-fc6d-009c36a01f63/mzaf_15670607925029778666.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/comportement-a-risque/6783869483?i=6783869493&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a5/a7/8b/a5a78bb4-994a-663a-38df-afd19e0ca82a/196874552605.jpg/100x100bb.jpg"
  },
  {
   "title": "Straight into Your Face",
   "artist": "Alignment & Anxhela",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/3b/ae/ae/3baeae5d-b656-f8c9-94af-3b2e12a03d6b/mzaf_12152251807346224588.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/straight-into-your-face/1653088044?i=1653088045&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/83/48/e1/8348e174-df19-ada2-0d70-30f688c4a687/8790001379213.png/100x100bb.jpg"
  }
 ],
 "Khaos NYE II": [
  {
   "title": "Vertical Ice",
   "artist": "Polar Inertia",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/98/ce/8d/98ce8d39-c0d1-1b06-820d-7e5105b95017/mzaf_1055020923647595428.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/vertical-ice/1049735914?i=1049736249&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1e/62/21/1e622181-b6b8-4d48-549a-20ddcc6702c2/8718723058025.jpg/100x100bb.jpg"
  },
  {
   "title": "Savane",
   "artist": "Aphazia",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/75/12/b2/7512b252-f264-6ed4-a86e-9444a2ac1a10/mzaf_14734018024097330422.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/savane/6796338237?i=6796338240&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/dc/46/33/dc4633d8-b97b-d6f9-64a0-34de51f8f646/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "FRAME DRAGGING",
   "artist": "Polar Inertia",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ca/84/0f/ca840f83-d410-dfcb-76eb-0846a67e000d/mzaf_10894566629653162284.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/frame-dragging/1872116645?i=1872116651&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/02/60/4e/02604e31-4165-b716-e6e1-641113648f9b/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Machinerie",
   "artist": "Aphazia",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6c/77/49/6c7749e5-a6d6-d5e6-4693-6dde141bcfa4/mzaf_3156052454695955627.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/machinerie/6796338237?i=6796338238&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/dc/46/33/dc4633d8-b97b-d6f9-64a0-34de51f8f646/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "FLOATING MEMORY",
   "artist": "Polar Inertia",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a9/55/d8/a955d8b3-5e93-207e-15fc-78aef39af1b4/mzaf_16546785970801075193.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/floating-memory/1872116645?i=1872116653&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/02/60/4e/02604e31-4165-b716-e6e1-641113648f9b/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Floating Away Fire",
   "artist": "Polar Inertia",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/27/4b/01/274b010e-00e2-c6a4-4f18-ca2d04195fd0/mzaf_16762670246203198553.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/floating-away-fire/1049735914?i=1049736245&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1e/62/21/1e622181-b6b8-4d48-549a-20ddcc6702c2/8718723058025.jpg/100x100bb.jpg"
  }
 ],
 "Monarch NYE": [
  {
   "title": "Dusk",
   "artist": "DMN DJ",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview114/v4/94/12/2d/94122dcb-f0fc-b8fb-3e62-d965364ea1ef/mzaf_17066374743886150778.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/dusk/1561192898?i=1561193230&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ad/ea/a8/adeaa84f-3471-809f-1ffe-c9a8ff16460b/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Transcend Space (Porteix Remix)",
   "artist": "Cool Tiger",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d8/b7/d7/d8b7d715-4b29-6814-3ce8-a01428328ff7/mzaf_15059490288512083740.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/transcend-space-porteix-remix/1567043122?i=1567043127&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1b/5a/8c/1b5a8ccf-4378-dcb8-99d6-04ea4a4bb177/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Tornado",
   "artist": "DMN DJ",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview114/v4/05/be/29/05be2933-2fad-4ed1-7aed-7e5e49e3a93f/mzaf_13421235023585011230.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/tornado/1561192898?i=1561192921&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ad/ea/a8/adeaa84f-3471-809f-1ffe-c9a8ff16460b/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Red Blast",
   "artist": "Cool Tiger",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/d1/db/e8/d1dbe84f-39ab-b00b-0a24-7ed7a568f04b/mzaf_17006493161477383305.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/red-blast/1473545667?i=1473545671&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/15/5a/e2/155ae2a6-16fb-fbfe-1ff2-6c337f1c2a8d/8790001262713.png/100x100bb.jpg"
  },
  {
   "title": "Dawn",
   "artist": "DMN DJ",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/0b/88/7f/0b887f67-fe29-ec9e-6c5f-4d64e0a17247/mzaf_4684135239645809039.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/dawn/1561192898?i=1561192910&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ad/ea/a8/adeaa84f-3471-809f-1ffe-c9a8ff16460b/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Warehouse for All",
   "artist": "Cool Tiger",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/a5/5a/42/a55a427d-ac7e-1a30-dc2e-f96470e10ba2/mzaf_16391742744310571125.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/warehouse-for-all/1497298131?i=1497298135&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/ba/e8/24/bae824f1-9819-73f1-a57d-6cd0f99e7e80/8790001278530.png/100x100bb.jpg"
  }
 ],
 "Minuit Pile": [
  {
   "title": "I Can Feel",
   "artist": "Etienne Nogues",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/21/d0/b8/21d0b87b-5cc0-fb7d-beca-bc07be25dd3f/mzaf_6205372199242571021.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/i-can-feel/1681049115?i=1681049375&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/62/ff/95/62ff95e7-4191-32d0-7e43-81c524a8fdfd/3701478194549_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Taste Of Your Love",
   "artist": "2VINE & NEØKHIN",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e2/23/af/e223afe6-f185-25a2-3a18-32b3315f0216/mzaf_12800073082352591237.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/taste-of-your-love/1895145601?i=6763064536&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a6/5f/1f/a65f1fa4-990a-a32e-5fb0-8a44d4cd878b/3667007233892_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Ant Head 157 BPM (Zebulon Remix)",
   "artist": "Dee Lali",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/00/14/e7001486-0f64-9778-c4d2-4dea138d5d95/mzaf_596026531783391117.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/ant-head-157-bpm-zebulon-remix/1852766254?i=1852766267&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/47/87/67/47876749-35bc-2b40-ca5d-cb624ba5a58f/cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Not a Doll",
   "artist": "Himeji",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/93/87/48/938748d2-7506-5b34-726e-f27f3f44b843/mzaf_5811332088957532256.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/not-a-doll/1836946600?i=1836946604&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/32/17/1e/32171eec-a4d6-a40e-6443-8fc3982917cf/3663729382610_cover.jpg/100x100bb.jpg"
  },
  {
   "title": "Piano In Trance",
   "artist": "Etienne Nogues",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/46/10/35/46103568-aed0-eae6-8bff-1456b71d2a11/mzaf_14855964265859949173.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/piano-in-trance/1628917724?i=1628917726&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/21/de/f6/21def6ee-0dcf-0b30-9dfb-8a32e2be3bd6/artwork.jpg/100x100bb.jpg"
  },
  {
   "title": "Avenir - Dans le club (2VINE Remix)",
   "artist": "2VINE",
   "p": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/dd/8c/ff/dd8cff2f-4956-a050-46d7-d21b37a455f8/mzaf_5199039519568115857.plus.aac.p.m4a",
   "link": "https://music.apple.com/fr/album/avenir-dans-le-club-2vine-remix/1882751012?i=1882751016&uo=4",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/49/72/f4/4972f4f0-ddf4-bdde-fec0-268f714fbb8d/3667007223619_cover.jpg/100x100bb.jpg"
  }
 ],
 "Club Cadillac × Particles": [
  {
   "title": "Cadillac flambant neuve",
   "artist": "Dinosaurus Garden",
   "sc": "https://soundcloud.com/user-239549013/cadillac-flambant-neuve-1",
   "at": 0.3,
   "link": "https://soundcloud.com/user-239549013/cadillac-flambant-neuve-1"
  },
  {
   "title": "LESKIMO",
   "artist": "Dinosaurus Garden",
   "sc": "https://soundcloud.com/user-239549013/leskimo",
   "at": 0.35,
   "link": "https://soundcloud.com/user-239549013/leskimo"
  },
  {
   "title": "Musique de chambre",
   "artist": "Dinosaurus Garden",
   "sc": "https://soundcloud.com/user-239549013/musique-de-chambre-1",
   "at": 0.35,
   "link": "https://soundcloud.com/user-239549013/musique-de-chambre-1"
  },
  {
   "title": "Cadillac flambant neuve",
   "artist": "Dinosaurus Garden",
   "sc": "https://soundcloud.com/user-239549013/cadillac-flambant-neuve-1",
   "at": 0.65,
   "link": "https://soundcloud.com/user-239549013/cadillac-flambant-neuve-1"
  }
 ],
 "Endurance Sonore": [
  {
   "title": "Live à La Maison Sonore, oct. 2026",
   "artist": "MONØLO",
   "sc": "https://soundcloud.com/monolo_live/la-maison-sonore",
   "at": 0.15,
   "link": "https://soundcloud.com/monolo_live/la-maison-sonore"
  },
  {
   "title": "Live à La Maison Sonore, oct. 2026",
   "artist": "MONØLO",
   "sc": "https://soundcloud.com/monolo_live/la-maison-sonore",
   "at": 0.35,
   "link": "https://soundcloud.com/monolo_live/la-maison-sonore"
  },
  {
   "title": "Live à La Maison Sonore, oct. 2026",
   "artist": "MONØLO",
   "sc": "https://soundcloud.com/monolo_live/la-maison-sonore",
   "at": 0.55,
   "link": "https://soundcloud.com/monolo_live/la-maison-sonore"
  },
  {
   "title": "Live à La Maison Sonore, oct. 2026",
   "artist": "MONØLO",
   "sc": "https://soundcloud.com/monolo_live/la-maison-sonore",
   "at": 0.8,
   "link": "https://soundcloud.com/monolo_live/la-maison-sonore"
  }
 ],
 "La Scarlette": [
  {
   "title": "DJ set à La Clairière",
   "artist": "CH4i",
   "sc": "https://soundcloud.com/user-996341349-810357234/la-clairiere-final-set",
   "at": 0.4,
   "link": "https://soundcloud.com/user-996341349-810357234/la-clairiere-final-set"
  },
  {
   "title": "Into You 1998 (mashup)",
   "artist": "Aesthetic Bitch",
   "sc": "https://soundcloud.com/aesthetic_bitch/binary-finary-x-ariana-1",
   "at": 0.4,
   "link": "https://soundcloud.com/aesthetic_bitch/binary-finary-x-ariana-1"
  },
  {
   "title": "DJ set à La Machine du Moulin Rouge",
   "artist": "CH4i",
   "sc": "https://soundcloud.com/user-996341349-810357234/after-show-miss-bashful",
   "at": 0.3,
   "link": "https://soundcloud.com/user-996341349-810357234/after-show-miss-bashful"
  },
  {
   "title": "DJ set à La Machine du Moulin Rouge",
   "artist": "CH4i",
   "sc": "https://soundcloud.com/user-996341349-810357234/after-show-miss-bashful",
   "at": 0.6,
   "link": "https://soundcloud.com/user-996341349-810357234/after-show-miss-bashful"
  },
  {
   "title": "Live à Madame Loyal, Paris",
   "artist": "Aesthetic Bitch",
   "sc": "https://soundcloud.com/aesthetic_bitch/live-madame-loyal-paris-07-04",
   "at": 0.3,
   "link": "https://soundcloud.com/aesthetic_bitch/live-madame-loyal-paris-07-04"
  },
  {
   "title": "Live à Madame Loyal, Paris",
   "artist": "Aesthetic Bitch",
   "sc": "https://soundcloud.com/aesthetic_bitch/live-madame-loyal-paris-07-04",
   "at": 0.65,
   "link": "https://soundcloud.com/aesthetic_bitch/live-madame-loyal-paris-07-04"
  }
 ],
 "Spectrum Waves NYE": [
  {
   "title": "Enregistré à Spectrum Waves, mai 2026",
   "artist": "Elsa Bernini",
   "sc": "https://soundcloud.com/spectrumwavesparis/elsa-bernini-spectrum-waves-09",
   "at": 0.2,
   "link": "https://soundcloud.com/spectrumwavesparis/elsa-bernini-spectrum-waves-09"
  },
  {
   "title": "Enregistré à Spectrum Waves, mai 2026",
   "artist": "Elsa Bernini",
   "sc": "https://soundcloud.com/spectrumwavesparis/elsa-bernini-spectrum-waves-09",
   "at": 0.5,
   "link": "https://soundcloud.com/spectrumwavesparis/elsa-bernini-spectrum-waves-09"
  },
  {
   "title": "Enregistré à Spectrum Waves, mai 2026",
   "artist": "Elsa Bernini",
   "sc": "https://soundcloud.com/spectrumwavesparis/elsa-bernini-spectrum-waves-09",
   "at": 0.8,
   "link": "https://soundcloud.com/spectrumwavesparis/elsa-bernini-spectrum-waves-09"
  },
  {
   "title": "Enregistré à Spectrum Waves, juin 2025",
   "artist": "Equus Belli",
   "sc": "https://soundcloud.com/spectrumwavesparis/equus-belli-spectrum-waves-08-06-2025",
   "at": 0.3,
   "link": "https://soundcloud.com/spectrumwavesparis/equus-belli-spectrum-waves-08-06-2025"
  },
  {
   "title": "Enregistré à Spectrum Waves, juin 2025",
   "artist": "Equus Belli",
   "sc": "https://soundcloud.com/spectrumwavesparis/equus-belli-spectrum-waves-08-06-2025",
   "at": 0.65,
   "link": "https://soundcloud.com/spectrumwavesparis/equus-belli-spectrum-waves-08-06-2025"
  }
 ],
 "Midnight Chaos": [
  {
   "title": "Acid Lines (extrait live)",
   "artist": "ThunderSamurai",
   "sc": "https://soundcloud.com/thundersamurai/acid-lines",
   "at": 0.35,
   "link": "https://soundcloud.com/thundersamurai/acid-lines"
  },
  {
   "title": "DJ set au KM25",
   "artist": "Killoverjoy",
   "sc": "https://soundcloud.com/takehit/killoverjoy-dj-set-km25-25-06",
   "at": 0.3,
   "link": "https://soundcloud.com/takehit/killoverjoy-dj-set-km25-25-06"
  },
  {
   "title": "DJ set au KM25",
   "artist": "Killoverjoy",
   "sc": "https://soundcloud.com/takehit/killoverjoy-dj-set-km25-25-06",
   "at": 0.65,
   "link": "https://soundcloud.com/takehit/killoverjoy-dj-set-km25-25-06"
  },
  {
   "title": "Underdog × One More Time (mashup)",
   "artist": "DJ Épicurien",
   "sc": "https://soundcloud.com/alexis-hawkridger-curien/01-underdog-aj-the-juiceman-x-one-more-time-gewoonraves-mashup-hardtechno-dj-epi",
   "at": 0.35,
   "link": "https://soundcloud.com/alexis-hawkridger-curien/01-underdog-aj-the-juiceman-x-one-more-time-gewoonraves-mashup-hardtechno-dj-epi"
  },
  {
   "title": "Amalte",
   "artist": "ThunderSamurai",
   "sc": "https://soundcloud.com/thundersamurai/amalte-free-dl",
   "at": 0.4,
   "link": "https://soundcloud.com/thundersamurai/amalte-free-dl"
  }
 ],
 "Ma Sœur": [
  {
   "title": "Discoquette Family Mix #2",
   "artist": "Ok Pal!",
   "sc": "https://soundcloud.com/discoquette/discoquette-family-mix-ok-pal",
   "at": 0.35,
   "link": "https://soundcloud.com/discoquette/discoquette-family-mix-ok-pal"
  },
  {
   "title": "Closing au Virage",
   "artist": "Want One ? b2b Passif",
   "sc": "https://soundcloud.com/griffes-danges/closing-virage-want-one-b2b-passif",
   "at": 0.4,
   "link": "https://soundcloud.com/griffes-danges/closing-virage-want-one-b2b-passif"
  },
  {
   "title": "Discoquette Family Mix #1",
   "artist": "Ixpé",
   "sc": "https://soundcloud.com/discoquette/discoquette-family-mix-1-ixpe",
   "at": 0.4,
   "link": "https://soundcloud.com/discoquette/discoquette-family-mix-1-ixpe"
  },
  {
   "title": "Golosa × Discoquette, juillet 2024",
   "artist": "A-440 b2b Ixpé",
   "sc": "https://soundcloud.com/golosaberlin/a440-b2b-ixpe",
   "at": 0.5,
   "link": "https://soundcloud.com/golosaberlin/a440-b2b-ixpe"
  },
  {
   "title": "Cloudy Rave",
   "artist": "PAULINA",
   "sc": "https://soundcloud.com/paulinadj/cloudy-rave",
   "at": 0.4,
   "link": "https://soundcloud.com/paulinadj/cloudy-rave"
  },
  {
   "title": "Kinky Friday Nights",
   "artist": "PAULINA",
   "sc": "https://soundcloud.com/paulinadj/kinky-friday-night",
   "at": 0.5,
   "link": "https://soundcloud.com/paulinadj/kinky-friday-night"
  }
 ]
};
  const CLIP = 13, SCLIP = 16, FADE = 1.6;
  const $ = s => document.querySelector(s);

  const css = document.createElement('style');
  css.textContent = `
  .media .audioControl{display:none!important}
  #mtg{position:fixed;z-index:5;left:4.2vw;top:calc(3dvh + 126px);width:min(350px,64vw);
    padding:8px 12px 8px 8px;border-radius:16px;background:#121216b8;border:1px solid #ffffff38;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#fff;font:14px/1.25 Arial,sans-serif}
  #mtg .mrow{display:flex;align-items:center;gap:11px}
  #mtg .sc{display:none;margin-top:7px;border-radius:8px;overflow:hidden}
  #mtg.scm .sc{display:block}
  #mtg iframe{display:block;width:100%;height:20px;border:0}
  #mtg.blk iframe{height:120px}
  #mtg.scm .t{padding-left:6px}
  #mtg[hidden]{display:none}
  #mtg img{width:46px;height:46px;border-radius:9px;flex:none;background:#222}
  #mtg .strip{flex:1;min-width:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;touch-action:pan-x}
  #mtg .strip::-webkit-scrollbar{display:none}
  #mtg .sl{flex:0 0 100%;min-width:0;scroll-snap-align:start;scroll-snap-stop:always;display:flex;align-items:center;gap:11px}
  #mtg .t{min-width:0;flex:1}
  #mtg .t b,#mtg .t span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #mtg .t a{display:inline-block;white-space:nowrap;color:#deff40;font-size:13px;font-weight:700;text-decoration:underline}
  #mtg .snd{flex:none;width:44px;height:44px;border-radius:50%;background:#deff40;color:#090909}
  #mtg .nav{display:none;flex:none;width:26px;height:44px;color:#fff;font-size:22px}
  @media (hover:hover) and (pointer:fine){#mtg .nav{display:flex}#mtg .mrow{gap:5px}}
  #mtg .seg{display:flex;gap:3px;margin-top:2px}
  #mtg .seg button{flex:1;height:16px;min-width:0}
  #mtg .seg i{display:block;width:100%;height:3px;border-radius:3px;background:#ffffff45;overflow:hidden}
  #mtg .seg i::after{content:"";display:block;height:100%;width:var(--p,0%);background:#deff40}
  #mtg.none{padding:10px 14px;color:#ddd;font-size:13px}
  @media (max-width:850px) and (orientation:portrait){#mtg{left:5vw;top:126px;width:min(330px,74vw)}}
  @media (max-height:700px){#mtg .seg button{height:10px}#mtg img{width:36px;height:36px}#mtg{padding-block:5px}}
  @media (max-height:520px){#mtg{top:92px}}`;
  document.head.append(css);

  const box = document.createElement('div');
  box.id = 'mtg'; box.hidden = true;
  const row = document.createElement('div'), seg = document.createElement('div'), sc = document.createElement('div');
  row.className = 'mrow'; seg.className = 'seg'; sc.className = 'sc';
  box.append(row, seg, sc);
  document.body.append(box);
  // React gère <main> : le lecteur reste en dehors et bloque ses propres gestes.
  for (const e of ['touchstart', 'touchend', 'wheel']) box.addEventListener(e, x => x.stopPropagation(), { passive: true });

  box.addEventListener('keydown', e => {
    if (!clips.length || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault(); e.stopPropagation(); pick((i + (e.key === 'ArrowRight' ? 1 : -1) + clips.length) % clips.length);
  });
  addEventListener('resize', () => { if (strip) strip.scrollTo({ left: i * strip.clientWidth, behavior: 'instant' }); });

  const mk = () => { const a = new Audio(); a.preload = 'auto'; return a; };
  const A = [mk(), mk()];
  // iOS ignore volume : dans ce cas, on coupe net au lieu de superposer deux morceaux.
  A[0].volume = .5; const canFade = A[0].volume === .5; A[0].volume = 1;
  const fade = canFade ? FADE : 0;

  let on = true, unlocked = false, party = '', clips = [], i = 0, cur = 0, ends = CLIP, failed = 0, busy = false, locked = false, first = 0;
  const paused = () => !!$('.resume') || !!$('dialog[open]') || document.hidden;
  const icon = () => on && unlocked
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M11 5 6 9H3v6h3l5 4zM16 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M11 5 6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/></svg>';

  let strip = null, shown = '', settle = 0;
  const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text) x.textContent = text; return x; };

  // Une carte par morceau : on les fait défiler de côté, et celle qui s'arrête au centre joue.
  function build() {
    row.replaceChildren(); seg.replaceChildren(); strip = null;
    if (!clips.length) { row.textContent = 'Pas d’extrait trouvé pour les DJ de cette soirée'; return; }
    strip = el('div', 'strip'); strip.tabIndex = 0; strip.setAttribute('aria-label', 'Morceaux de la soirée');
    clips.forEach((c, k) => {
      const s = el('div', 'sl'), t = el('div', 't'), l = el('a');
      if (c.art) { const g = new Image(); g.src = c.art; g.alt = ''; s.append(g); }
      l.target = '_blank'; l.rel = 'noreferrer'; l.href = c.link;
      t.append(el('b', '', c.title), el('span', '', c.artist), l); s.append(t); strip.append(s);
      const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Morceau ' + (k + 1) + ' : ' + c.title);
      b.append(el('i')); b.onclick = () => pick(k); seg.append(b);
    });
    strip.addEventListener('scroll', () => {
      clearTimeout(settle);
      settle = setTimeout(() => { const k = Math.round(strip.scrollLeft / strip.clientWidth); if (k !== i && clips[k]) pick(k); }, 140);
    }, { passive: true });
    const nav = (d, txt, name) => { const b = el('button', 'nav', txt); b.type = 'button'; b.setAttribute('aria-label', name); b.onclick = () => pick((i + d + clips.length) % clips.length); return b; };
    const m = el('button', 'snd'); m.type = 'button'; m.onclick = toggle;
    row.append(nav(-1, '‹', 'Morceau précédent'), strip, nav(1, '›', 'Morceau suivant'), m);
  }
  function pick(k) { failed = 0; start(k); }

  function draw() {
    box.className = !clips.length ? 'none' : isSC() ? (blocked ? 'scm blk' : 'scm') : '';
    box.hidden = !party;
    const id = party + clips.length;
    if (id !== shown) { shown = id; build(); }
    if (!strip) return;
    const live = on && unlocked, m = row.querySelector('.snd');
    m.innerHTML = icon(); m.setAttribute('aria-label', live ? 'Couper le son' : 'Activer le son');
    strip.querySelectorAll('a').forEach(l => { l.textContent = isSC() ? (blocked ? 'Touche ▶ ci-dessous' : 'SoundCloud ↗') : 'Apple Music ↗'; });
    seg.querySelectorAll('i').forEach((x, k) => x.style.setProperty('--p', k < i ? '100%' : '0%'));
    const left = i * strip.clientWidth;
    if (Math.abs(strip.scrollLeft - left) > 2) strip.scrollTo({ left, behavior: i && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' });
  }

  // --- SoundCloud : un seul lecteur, visible, qui saute d'un passage à l'autre ---
  let W = null, frame = null, scUrl = '', pos = 0, seek = false, playing = false, blocked = false, watch = 0, gen = 0, ready = false, cueing = false;
  const isSC = () => !!clips[0]?.sc;
  const api = () => window.SC?.Widget ? Promise.resolve() : (api.p ||= new Promise((ok, ko) => {
    const s = document.createElement('script'); s.src = 'https://w.soundcloud.com/player/api.js'; s.onload = ok; s.onerror = ko; document.head.append(s);
  }));
  const OPT = { auto_play: false, buying: false, sharing: false, download: false, show_comments: false, show_reposts: false, show_teaser: false, visual: false, color: '#deff40' };
  function scStart(k) {
    const g = ++gen, c = clips[k];
    i = k; playing = false; cueing = true; draw();
    if (W && !ready) return; // le lecteur se charge encore : READY relancera
    const cue = () => { if (g !== gen) return; scUrl = c.sc; W.getDuration(d => { if (g !== gen) return; pos = d * (c.at || 0); seek = true; cueing = false; scPlay(); }); };
    if (W && scUrl === c.sc) return cue();
    api().then(() => {
      if (g !== gen) return;
      if (W) { W.pause(); scUrl = ''; W.load(c.sc, { ...OPT, callback: cue }); return; }
      frame = document.createElement('iframe'); frame.allow = 'autoplay'; frame.title = 'Lecteur SoundCloud';
      frame.src = 'https://w.soundcloud.com/player/?' + new URLSearchParams({ url: c.sc, ...OPT });
      sc.replaceChildren(frame);
      W = SC.Widget(frame);
      const E = SC.Widget.Events;
      W.bind(E.READY, () => { if (!ready) { ready = true; if (isSC()) scStart(i); } });
      W.bind(E.PLAY_PROGRESS, scTick);
      scUrl = c.sc;
    }).catch(() => { if (g === gen) { clips = []; draw(); } });
  }
  function scPlay() {
    if (!W || !scUrl || !isSC() || cueing) return;
    if (!on || paused()) { W.pause(); playing = false; clearTimeout(watch); return; }
    if (playing) return;
    W.play();
    clearTimeout(watch);
    // Safari sur iPhone exige un toucher dans le lecteur lui-même : on l'agrandit.
    watch = setTimeout(() => { if (!playing && isSC() && on && !paused()) { blocked = true; draw(); } }, 5000);
  }
  function scTick(e) {
    if (cueing) return; // dernier écho du passage précédent
    if (!isSC() || !on || paused()) { W.pause(); playing = false; return; }
    const p = e.currentPosition;
    if (seek && Math.abs(p - pos) > 2500) { W.setVolume(0); W.seekTo(pos); return; }
    seek = false;
    if (!playing) { playing = true; clearTimeout(watch); if (blocked || !unlocked) { blocked = false; unlocked = true; draw(); } }
    const s = Math.max(0, (p - pos) / 1000);
    seg.querySelectorAll('i')[i]?.style.setProperty('--p', Math.min(100, s / SCLIP * 100) + '%');
    W.setVolume(Math.round(100 * Math.max(.05, Math.min(1, s / FADE, (SCLIP - s) / FADE))));
    if (s >= SCLIP) scStart((i + 1) % clips.length);
  }

  function load(a, k) { const u = clips[k]?.p; if (u && a.dataset.u !== u) { a.dataset.u = u; a.src = u; } }
  function start(k) {
    if (isSC()) { A.forEach(a => a.pause()); scStart(k); return; }
    i = k; ends = CLIP; busy = false;
    const a = A[cur], b = A[1 - cur];
    load(a, i); if (a.currentTime) a.currentTime = 0;
    a.volume = 1;
    if (clips.length > 1) setTimeout(() => { if (A[cur] === a && !busy) { b.pause(); load(b, (i + 1) % clips.length); } }, 2500);
    draw(); sync();
  }
  function sync() {
    const a = A[cur];
    if (isSC()) { scPlay(); return; }
    if (!clips.length || !on || paused()) { A.forEach(x => x.pause()); return; }
    if (!a.paused || locked) return; // refusé par le navigateur : on attend un geste
    const u = a.dataset.u;
    a.play().then(() => { failed = 0; if (!unlocked) { unlocked = true; draw(); } })
      .catch(e => { if (e.name === 'NotAllowedError') { locked = true; if (unlocked) { unlocked = false; draw(); } } else if (e.name !== 'AbortError' && a.dataset.u === u) skip(); });
  }
  function skip() { if (++failed >= clips.length) { clips = []; A.forEach(x => x.pause()); draw(); } else start((i + 1) % clips.length); }
  function next() {
    const n = (i + 1) % clips.length;
    if (clips.length === 1) { A[cur].currentTime = 0; return; }
    if (!fade) A[cur].pause();
    cur = 1 - cur; start(n);
  }
  function toggle(e) { e?.stopPropagation(); if (isSC() && !playing) { on = true; unlocked = true; draw(); sync(); } else if (!unlocked) { on = true; locked = false; prime(); sync(); } else { on = !on; draw(); sync(); } }

  // Un geste autorise le son : on débloque les deux lecteurs d'un coup.
  function prime() {
    const b = A[1 - cur];
    if (isSC()) return;
    if (clips.length && !b.dataset.u) load(b, (i + 1) % clips.length);
    if (b.dataset.u && b.paused) { b.muted = true; b.play().then(() => { if (A[cur] !== b) b.pause(); b.currentTime = 0; b.muted = false; }).catch(() => { b.muted = false; }); }
  }
  for (const ev of ['touchend', 'click', 'keydown']) addEventListener(ev, e => {
    // Le premier toucher lance le son sans mettre la vidéo en pause.
    if (ev === 'click' && e.target.closest?.('.film') && (!unlocked || Date.now() - first < 700)) e.stopPropagation();
    if (unlocked || !on || box.contains(e.target)) return;
    first = Date.now(); locked = false; prime(); sync(); setTimeout(look, 0);
  }, true);

  setInterval(() => {
    const a = A[cur], b = A[1 - cur];
    if (!clips.length || isSC() || a.paused) return;
    const t = a.currentTime, end = Math.min(ends, (a.duration || 30) - .2);
    seg.querySelectorAll('i')[i]?.style.setProperty('--p', Math.min(100, t / end * 100) + '%');
    if (fade) {
      a.volume = Math.min(1, Math.max(.05, t / fade));
      if (!b.paused && !b.muted) { const v = b.volume - .1 / fade; if (v <= 0) { b.pause(); load(b, (i + 1) % clips.length); } else b.volume = v; }
    }
    if (t >= end - fade) next();
  }, 100);
  A.forEach(a => a.addEventListener('error', () => { if (a === A[cur] && clips.length && !isSC()) skip(); }));

  function look() {
    // Si la page est entièrement redessinée, on remet le lecteur en place.
    if (!css.isConnected) document.head.append(css);
    if (!box.isConnected) { document.body.append(box); if (W) { W = null; scUrl = ''; ready = false; if (isSC()) start(i); } }
    const h = $('main h1')?.textContent.trim() || '';
    if (h !== party) {
      party = h; clips = DATA[h] || []; failed = 0;
      A.forEach(a => a.pause());
      gen++; seek = false; playing = false; blocked = false; clearTimeout(watch); W?.pause();
      if (clips.length) start(0); else draw();
    } else sync();
  }
  new MutationObserver(m => { if (m.some(x => !box.contains(x.target))) look(); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['open'] });
  document.addEventListener('visibilitychange', sync);
  look();
})();
