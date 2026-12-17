// Essay prompts. body: [point, evidence, analysis]. rubric: checklist used for feedback (thesis/body/counter/conclusion stay hidden from the student).
window.ESSAYS = {
tips: [
"Open with a hook that connects to the big idea of your essay, such as a question about human nature or about when it is right to break the law, because a dictionary definition makes a weak first sentence.",
"Build your thesis by naming the book, the author and the evidence you will use, and then stating an arguable claim about the theme, so that a reader could reasonably disagree with you.",
"Give each of your three body paragraphs one clear point, and put those points in the same order you listed them in your thesis.",
"Begin every body paragraph with a topic sentence that makes a claim, since a sentence that only retells the plot leaves the reader guessing about your argument.",
"Set up each quote or example by explaining who says it, when in the story it happens, and what is going on around it before you give the words themselves.",
"After every piece of evidence, write at least two sentences that explain how it proves your point, because your teacher grades the analysis far more heavily than the summary.",
"When you can't remember the exact words, paraphrase the moment and name the chapter or scene, since a specific and accurate detail still counts as strong evidence.",
"Include a counterargument by admitting what someone who disagrees might say, and then answer it, which shows your teacher that you have thought about the question from more than one side.",
"In your conclusion, restate your thesis in fresh words and explain why the idea matters beyond the book, and save all of your evidence for the body paragraphs.",
"For a timed essay in class, spend about five minutes planning your thesis and three points, about thirty minutes writing, and the last five minutes rereading for missing words and for the spelling of names like Polyneices, Tiresias and Merridew."
],
prompts: [
{
id: "e1", book: "Antigone",
prompt: "Who is the true tragic hero of Antigone, Antigone or Creon? Argue for one of them.",
thesis: "Although Sophocles names the play after Antigone, Creon is the true tragic hero, because he has a tragic flaw, suffers a reversal of fortune, and recognizes his mistake when it is too late to fix it.",
body: [
["Creon's tragic flaw is his pride and stubbornness.", "In Scene 2 he says that if Antigone goes unpunished she is the man and he is not, and in Scene 3 he refuses to listen to Haemon and insists that anarchy is the worst evil.", "His pride makes him reject every warning, which is exactly how a tragic flaw, or hamartia, works."],
["Creon suffers a complete reversal of fortune, which Greek drama calls peripeteia.", "At the start he rules as a victorious king, but by the Exodos his son Haemon has killed himself in the tomb and his wife Eurydice has stabbed herself while cursing him.", "He falls from great power to total loss, and that fall stirs the pity and fear that tragedy aims for."],
["Creon reaches a moment of recognition, which Greek drama calls anagnorisis.", "In the Exodos he admits that his own stubborn mistakes killed his son and his wife, and he calls himself rash and useless.", "Antigone never changes her mind, while Creon learns his lesson too late, so his story completes the full tragic arc."]
],
counter: "Some readers argue that Antigone is the hero because she is noble and dies for her principles, but she stays the same from beginning to end, while Creon changes and lives to suffer the results, which sits at the center of Greek tragedy.",
conclusion: "Through Creon, Sophocles shows that pride can blind even the most powerful people and that wisdom often arrives only through suffering.",
rubric: [
"Takes a clear side and names the tragic hero in the thesis",
"Defines or uses tragic hero terms such as hamartia, peripeteia or anagnorisis",
"Mentions Creon's pride, such as his fear that Antigone will be the man if she wins (Scene 2)",
"Mentions Creon refusing Haemon's advice in Scene 3",
"Uses the Exodos deaths of Haemon and Eurydice as evidence",
"Mentions Creon admitting his mistakes at the end, or Antigone refusing to change her mind",
"Answers the opposite side in a counterargument"
]
},
{
id: "e2", book: "Antigone",
prompt: "How does Antigone explore the conflict between divine law and human law?",
thesis: "Sophocles sets Antigone's loyalty to the gods' unwritten laws against Creon's decree, and by punishing Creon in the end, the play argues that divine law must come before human law.",
body: [
["Antigone defends divine law above any ruler's command.", "In Scene 2 she tells Creon that his decree did not come from Zeus or from Justice and that no mortal can override the gods' unwritten, unfailing laws.", "She treats burial as a sacred duty that no king has the power to cancel."],
["Creon defends human law because he believes order keeps the city alive.", "He declares in Scene 1 that anyone who puts a friend above his country is worthless, and he tells Haemon in Scene 3 that anarchy is the worst evil.", "His view makes some sense, since order protects Thebes, but he places his own decree above religion."],
["The gods side with Antigone, which settles the argument.", "In Scene 5 Tiresias reports screaming birds and failed sacrifices because dogs and birds have polluted the altars with Polyneices' flesh, and he predicts that Creon will pay with a corpse for corpses.", "Creon's punishment shows that disaster follows when human law breaks divine law."]
],
counter: "Some readers argue that Creon had to punish a traitor to keep the city safe, yet both the Chorus and Tiresias say he went too far when he denied the dead their burial rites.",
conclusion: "The play suggests that human laws must respect higher moral laws, a question people still ask today whenever they debate civil disobedience.",
rubric: [
"States a clear claim about which law the play favors",
"Mentions Antigone's Scene 2 speech about the gods' unwritten laws and Zeus",
"Explains Creon's side, such as anarchy being the worst evil or putting the country above friends",
"Uses Tiresias' omens of the birds and the failed sacrifice in Scene 5",
"Connects Creon's punishment in the Exodos to breaking divine law",
"Explains why burial mattered to the Greeks"
]
},
{
id: "e3", book: "Antigone",
prompt: "Is Antigone a true hero, or is she simply stubborn? Defend your answer.",
thesis: "Antigone is a hero because she acts on her conscience and accepts death for it, although her stubborn pride also mirrors Creon's and helps make her story a tragedy.",
body: [
["Antigone shows real courage and principle.", "She buries Polyneices twice, returning the second time at noon after the dust storm, and she openly admits the act to Creon in Scene 2.", "She risks death to honor her brother and the gods, which makes her actions heroic."],
["Antigone can also be proud and harsh.", "In the Prologue she tells Ismene she will hate her more for keeping quiet, in Scene 2 she refuses to let Ismene share the blame, and Choragos says she is fierce like her father and will not bend.", "Like Creon, she refuses to compromise, and that refusal leaves her completely alone."],
["The people of Thebes and the gods support her, which strengthens the case for her heroism.", "Haemon reports in Scene 3 that the city says she deserves golden honor, and Tiresias' omens in Scene 5 show that the gods agree with her.", "Her cause is right even when her manner is stubborn."]
],
counter: "Some readers say her suicide in the tomb is rash and leads to Haemon's death, but Creon had already condemned her to die, so her death comes from his decree.",
conclusion: "Antigone is heroic precisely because she will not bend, which shows that the same quality can work as both a strength and a flaw.",
rubric: [
"Takes a clear position on whether Antigone is a hero, stubborn, or both",
"Mentions the burial and her open confession to Creon in Scene 2",
"Uses her treatment of Ismene in the Prologue or Scene 2 as evidence of pride",
"Mentions Choragos comparing her fierceness to her father's",
"Uses Haemon's report that the city says she deserves golden honor (Scene 3)",
"Compares her stubbornness to Creon's",
"Answers the opposite view in a counterargument"
]
},
{
id: "e4", book: "Antigone",
prompt: "What role does the Chorus play in Antigone?",
thesis: "The Chorus of Theban elders speaks for the cautious citizens of the city, giving background, reflecting on the action in its odes, and delivering the play's final lesson.",
body: [
["The Chorus gives background and sets the mood.", "In the Parodos the elders celebrate the victory over Argos, describing the Argive army as a white-shielded eagle and recalling Zeus striking down a boastful attacker with lightning.", "This song sets up the war that led to Creon's decree and creates irony right before the tragedy begins."],
["The Chorus's odes comment on the play's themes.", "The Ode to Man praises human skill but warns against lawbreaking, the second ode describes the curse on the house of Labdacus, and the fourth ode compares Antigone to Danaë, Lycurgus and Cleopatra.", "These odes connect the action to larger ideas about pride, fate and the gods."],
["The Chorus shifts from obeying Creon to guiding him.", "The elders mostly agree with Creon out of fear, but after Tiresias leaves, Choragos tells Creon to free Antigone and bury Polyneices, and the Chorus ends the play by saying that wisdom is the chief part of happiness.", "Their change shows that even cautious citizens eventually recognize the truth."]
],
counter: "Some readers see the Chorus as weak because it never stands up to Creon until it is too late, but that weakness is the point, since it shows how fear of a ruler silences people.",
conclusion: "The Chorus guides the audience's reactions and states the lesson that the tragedy teaches.",
rubric: [
"States a clear claim about what the Chorus does in the play",
"Uses the Parodos, such as the eagle image or the victory over Argos",
"Discusses at least one specific ode, such as the Ode to Man or the curse on the house of Labdacus",
"Mentions the Chorus siding with Creon out of fear",
"Mentions Choragos telling Creon to free Antigone after Tiresias leaves",
"Uses the Chorus's closing lines about wisdom and pride"
]
},
{
id: "e5", book: "Lord of the Flies",
prompt: "What does Lord of the Flies suggest about human nature?",
thesis: "Golding argues that evil lives inside every human being, and once the rules of civilization disappear, that savagery takes over.",
body: [
["The boys lose their civilized behavior step by step.", "In Chapter 2 Jack says they need rules because they are English, but by Chapter 5 he shouts bollocks to the rules and walks out of the assembly.", "Even the boy who once praised rules abandons them as soon as he wants power."],
["The beast lives inside the boys themselves.", "In Chapter 5 Simon suggests that maybe the beast is only them, and in Chapter 8 the Lord of the Flies tells him that the beast cannot be hunted because it is part of him.", "The real monster in the novel is human nature, and nothing in the jungle compares to it."],
["Ordinary boys commit murder.", "In Chapter 9 the boys, Ralph and Piggy among them, join the frenzied dance that kills Simon, and in Chapter 11 Roger rolls the boulder that kills Piggy.", "Golding shows that anyone, even the so-called good characters, can be pulled into violence."]
],
counter: "Some readers argue that the boys turn savage only because they are children with no one to guide them, but the adults are fighting a war, as the dead parachutist and the naval officer show, so evil belongs to adults too.",
conclusion: "Golding warns that civilization is only a thin layer over human nature and that keeping it takes constant effort.",
rubric: [
"States a clear claim about Golding's view of human nature",
"Uses Jack's change from praising English rules (Ch 2) to rejecting them (Ch 5)",
"Mentions Simon's idea that the beast is inside them, or the Lord of the Flies scene (Ch 8)",
"Uses Simon's death in Chapter 9 or Piggy's death in Chapter 11",
"Notes that Ralph and Piggy also joined the dance that killed Simon",
"Brings in the adult war through the parachutist or the naval officer",
"Answers the idea that they are just children in a counterargument"
]
},
{
id: "e6", book: "Lord of the Flies",
prompt: "How do the conch, Piggy's glasses, and the signal fire track the fall of civilization on the island?",
thesis: "Golding uses the conch, the glasses and the fire as symbols of order, reason and hope, and the destruction of each one marks the boys' collapse into savagery.",
body: [
["The conch represents order and democracy.", "Ralph blows it to call the first assembly in Chapter 1, Jack says it doesn't count on the mountain in Chapter 2, and it shatters when Piggy dies in Chapter 11.", "As the boys stop respecting the conch, their democracy fades with it."],
["Piggy's glasses represent reason and science.", "The glasses light the first fire in Chapter 2, lose a lens when Jack hits Piggy in Chapter 4, and disappear in Jack's night raid in Chapter 10.", "Reason gets damaged and then taken by force, which leaves Piggy powerless."],
["The signal fire represents the hope of rescue.", "The hunters let it go out while a ship passes in Chapter 4, and in Chapter 12 Jack sets the whole island on fire to hunt Ralph.", "The boys move from wanting rescue to wanting to kill, although the destructive fire ironically brings the ship."]
],
counter: "Some readers might say these symbols are just tools the boys need to survive, but Golding ties each one to a turning point, so what happens to the object mirrors what happens to the society.",
conclusion: "By the end the conch lies shattered, the glasses have been stolen, and fire has become a weapon, which shows that civilization on the island is completely gone.",
rubric: [
"Explains what each of the three symbols stands for",
"Traces the conch from Chapter 1 to its destruction in Chapter 11",
"Mentions the broken lens (Ch 4) and the stolen glasses (Ch 10)",
"Mentions the fire going out while the ship passes (Ch 4)",
"Explains the irony of Jack's forest fire bringing the rescue in Chapter 12",
"Connects each symbol's fate to the boys' slide into savagery"
]
},
{
id: "e7", book: "Lord of the Flies",
prompt: "What is the beast, and how does fear shape the boys' behavior?",
thesis: "The beast begins as an imagined monster but really stands for the evil inside the boys, and Jack uses their fear of it to gain power.",
body: [
["The boys' fear grows out of almost nothing.", "The boy with the mulberry birthmark mentions a snake-thing in Chapter 2, Percival says the beast comes from the sea in Chapter 5, and Samneric mistake the dead parachutist for the beast in Chapter 6.", "Fear spreads through rumor and imagination until every boy believes in the beast."],
["Jack uses the fear to control the others.", "He promises that his hunters will kill the beast, leaves the pig's head as a gift for it in Chapter 8, and warns his tribe in Chapter 10 that the beast might come disguised.", "Fear makes the boys obey a strong leader instead of thinking for themselves."],
["Simon discovers the truth and dies for it.", "In Chapter 9 he finds that the parachutist is harmless, but when he crawls out of the forest to tell the others, the frenzied boys kill him as the beast.", "Their fear of the beast turns the boys into the beast."]
],
counter: "Some readers argue that fear of a monster is natural for young children alone at night, but in this novel that fear leads straight to murder, which shows how dangerous it becomes.",
conclusion: "Golding suggests that the monster people fear most is themselves.",
rubric: [
"States a clear claim about what the beast really represents",
"Traces the beast from the littlun's snake-thing (Ch 2) through the beast from water and from air",
"Mentions the dead parachutist being mistaken for the beast",
"Explains how Jack uses fear to gain power, such as the offering of the pig's head or the disguise claim",
"Uses Simon's discovery and death in Chapter 9",
"Mentions Simon's idea that the beast is inside them or the Lord of the Flies scene"
]
},
{
id: "e8", book: "Lord of the Flies",
prompt: "Compare Ralph and Jack as leaders.",
thesis: "Ralph leads through democracy and responsibility while Jack leads through fear and the thrill of hunting, and Jack's success shows how easily people choose power and pleasure over order.",
body: [
["Ralph builds a democratic society.", "The boys elect him chief with the conch in Chapter 1, and he sets rules about shelters and the fire and holds assemblies like the one in Chapter 5.", "He keeps his focus on long-term goals like rescue."],
["Jack rules through fear and fun.", "He paints his face in Chapter 4, promises the boys that his tribe will hunt and feast and have fun in Chapter 8, and has Wilfred beaten for no reason in Chapter 10.", "He offers excitement and meat but keeps control through violence."],
["Most of the boys choose Jack in the end.", "Most of the biguns sneak off to his tribe in Chapter 8, and by Chapter 12 even Samneric have been forced to join while Ralph is hunted alone.", "Golding shows that people are drawn to strong, exciting leaders over thoughtful ones."]
],
counter: "Some readers call Ralph a weak leader because he fails to keep the fire going or control the boys, but his failures come from the boys' choices, and his ideas were sound.",
conclusion: "The contrast between the two boys shows how fragile democracy becomes when people prefer instant gratification.",
rubric: [
"Makes a clear claim comparing the two leadership styles",
"Mentions Ralph's election with the conch in Chapter 1",
"Uses Ralph's rules, assemblies, shelters or focus on the fire",
"Uses Jack's face paint, hunting feasts or promise of fun (Ch 4 or Ch 8)",
"Mentions Wilfred's beating (Ch 10) or another example of Jack ruling by fear",
"Explains why most boys leave Ralph for Jack",
"Answers the claim that Ralph is a weak leader"
]
},
{
id: "e9", book: "Both",
prompt: "Compare how rules and law are challenged in Antigone and Lord of the Flies.",
thesis: "Both works ask when rules deserve obedience, since Antigone breaks an unjust law to follow a higher moral law while the boys abandon fair rules for savagery, which shows that a law is only as good as its purpose.",
body: [
["Antigone breaks a law to follow a higher one.", "She buries Polyneices and tells Creon in Scene 2 that his decree cannot override the gods' unwritten laws.", "In her case, breaking the law is the moral choice because the law itself is wrong."],
["The boys break fair rules to follow their instincts.", "Jack shouts bollocks to the rules in Chapter 5 and later says the conch doesn't count, while Piggy asks in Chapter 11 whether it is better to have rules and agree or to hunt and kill.", "Here, abandoning the rules leads to murder instead of justice."],
["Leaders in both works misuse the law.", "Creon insists that anarchy is the worst evil while acting like a tyrant, and Jack becomes chief and has Wilfred punished for no reason.", "Both stories show rules turning into tools of power instead of justice."]
],
counter: "Some readers might say the two works disagree, since one praises lawbreaking and the other condemns it, but both value a deeper moral order over a leader's power.",
conclusion: "Together the two works suggest that people must judge laws by whether they serve what is right.",
rubric: [
"Makes a clear comparison claim that covers both works",
"Uses Antigone's Scene 2 defense of the gods' unwritten laws",
"Uses Jack rejecting the rules or the conch in Lord of the Flies",
"Uses Piggy's question about rules and agreeing versus hunting and killing (Ch 11)",
"Compares Creon and Jack as leaders who misuse law or punishment",
"Explains the difference between breaking an unjust law and abandoning fair rules"
]
},
{
id: "e10", book: "Both",
prompt: "Compare the voices of truth who are ignored, Tiresias in Antigone and Simon or Piggy in Lord of the Flies.",
thesis: "In both works the characters who see the truth most clearly are mocked or ignored by those in power, and ignoring them leads to disaster.",
body: [
["Tiresias warns Creon, and Creon insults him.", "In Scene 5 Tiresias reports the bird and sacrifice omens and tells Creon that stubbornness is stupidity, but Creon accuses him of loving money.", "Creon's refusal to listen leads to the deaths of Haemon and Eurydice."],
["Simon understands the beast, and the boys destroy him.", "Simon suggests in Chapter 5 that the beast might be only them and learns in Chapter 9 that the parachutist is harmless, but the boys first laugh at him and then kill him.", "Like Tiresias, Simon sees what the others can't, and he is destroyed for it."],
["Piggy speaks for reason, and the boys mock and kill him.", "Piggy keeps holding up the conch to speak and asks in Chapter 11 whether it is better to have rules or to hunt and kill, but Roger's boulder kills him.", "Ignoring reason ends in violence."]
],
counter: "One difference is that Creon finally listens to Tiresias while the boys never listen to Simon or Piggy, yet in both stories the listening comes too late.",
conclusion: "Both authors warn that people in power often silence those who tell the truth.",
rubric: [
"Makes a clear comparison claim about truth-tellers being ignored",
"Uses Tiresias' omens or his warning that stubbornness is stupidity (Scene 5)",
"Mentions Creon accusing Tiresias of being bribed or loving money",
"Uses Simon's idea that the beast is only them (Ch 5) or his discovery about the parachutist (Ch 9)",
"Uses Piggy's final speech with the conch or his death (Ch 11)",
"Explains the consequences of ignoring each truth-teller",
"Notes that Creon finally listens while the boys never do"
]
},
{
id: "e11", book: "Both",
prompt: "Compare pride and power in Creon and Jack.",
thesis: "Creon and Jack both let pride and the desire to control others destroy the people around them, which shows that power without humility leads to ruin.",
body: [
["Both leaders refuse to look weak.", "Creon says in Scene 2 that no woman will rule him while he lives, and Jack cries with humiliation in Chapter 8 when nobody votes to remove Ralph and then storms off.", "Their pride makes them treat any disagreement as an attack."],
["Both leaders use punishment to keep control.", "Creon sentences Antigone to be walled up alive in Scene 3, and Jack has Wilfred tied up and beaten in Chapter 10.", "Cruelty becomes their way of showing power."],
["Both leaders' pride leads to deaths.", "Creon's stubbornness leads to the deaths of Antigone, Haemon and Eurydice, and Jack's tribe kills Simon and Piggy.", "Both leave destruction behind them."]
],
counter: "Unlike Creon, Jack never admits that he was wrong, and this difference reveals Sophocles' belief that suffering can teach wisdom, while Golding seems less hopeful.",
conclusion: "Both works show that leaders who cannot accept limits on their power bring disaster to everyone around them.",
rubric: [
"Makes a clear comparison claim about pride and power",
"Uses Creon's line that no woman will rule him or his fear of losing to a woman",
"Uses Jack's humiliation after the failed vote in Chapter 8",
"Compares Antigone's entombment with Wilfred's beating or another punishment",
"Lists the deaths each leader causes",
"Notes that Creon learns from his mistakes while Jack never does"
]
},
{
id: "e12", book: "Both",
prompt: "Compare the endings of the two works, with Creon's late recognition on one side and the naval officer's rescue and Ralph's tears on the other.",
thesis: "Both works end with a recognition that comes too late, as Creon understands his mistakes only after his family dies and Ralph weeps for the loss of innocence when rescue finally arrives.",
body: [
["Creon learns his lesson too late.", "In the Exodos he carries Haemon's body, learns that Eurydice is dead, and calls himself rash and useless, while the Chorus says that proud men learn wisdom only through great blows.", "His recognition comes only after a loss that can never be undone."],
["Ralph finally recognizes the truth about human nature.", "In Chapter 12 Ralph weeps for the end of innocence, the darkness of man's heart and the death of his true, wise friend Piggy.", "He now understands the evil that Simon saw, and he cannot undo what happened."],
["The adult world in Lord of the Flies fails to understand.", "The naval officer calls the scene fun and games, compares it to The Coral Island, and then turns away to look at his warship.", "The Chorus in Antigone states the lesson clearly, while the officer misses it entirely, which makes Golding's ending even darker."]
],
counter: "Some readers might call the ending of Lord of the Flies happy because the boys are rescued, but their rescuer belongs to a larger war, so the savagery simply continues.",
conclusion: "Both endings show that real understanding often comes only through suffering.",
rubric: [
"Makes a clear comparison claim about the two endings",
"Uses Creon's grief and admission of guilt in the Exodos",
"Mentions the Chorus's closing lesson about pride and wisdom",
"Uses Ralph's weeping for the end of innocence and for Piggy (Ch 12)",
"Uses the naval officer's fun and games line or his Coral Island comparison",
"Explains the irony of a rescuer who is fighting his own war"
]
}
]
};
