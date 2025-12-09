const belts = {
  white: {
    color: "#f8fafc",
    techniques: [
      {
        name: "Closed Guard Armbar",
        desc: `Die Closed-Guard-Armbar ist eine der grundlegenden Submissions im Brazilian Jiu-Jitsu und ein Kernstück des White-Belt-Repertoires. 
        John Danaher betont dabei die Idee, dass jede Submission aus struktureller Kontrolle entsteht: du kontrollierst Haltung, Position und Bewegungsrichtung des Gegners. 
        Im Armbar aus der Guard beginnt dies mit der Isolation eines Arms, während du die Hüfte mobil einsetzt. 
        Marcelo Garcia hebt hervor, wie wichtig es ist, eng zu bleiben und die Bewegung kompakt auszuführen, ohne dem Gegner Raum zu lassen. 
        Joseph Chen würde ergänzen, dass man den Armbar nicht als eine isolierte Technik sehen sollte, sondern als Teil einer Kette – von Cross Collar Choke, zu Kimura, zu Triangle. 
        Für Anfänger bedeutet das: den Gegner brechen, Kontrolle über die Schulterlinie gewinnen und erst dann das Bein über den Kopf bringen. 
        Der Armbar lehrt außerdem die fundamentale Verbindung von Hüftbewegung und Griffkontrolle – Prinzipien, die sich in fast jeder anderen Technik wiederfinden.`,
        followUps: ["Triangle Choke", "Omoplata", "Back Take"]
      },
      {
        name: "Hip Escape (Shrimp)",
        desc: `Der Hip Escape, oft auch Shrimping genannt, ist wahrscheinlich die wichtigste Bewegungsform im gesamten BJJ. 
        John Danaher beschreibt ihn als „erste Sprache“ des Grapplings, weil er die Beziehung zwischen Hüftbewegung und Abstandskontrolle lehrt. 
        Marcelo Garcia hat ihn immer wieder in seinen Trainings betont, da er ohne Hip Escape keine effektiven Escapes oder Guard Recoveries gibt. 
        Joseph Chen analysiert den Shrimp als Werkzeug zur strukturellen Repositionierung: du verschiebst deine Hüfte, um Winkel zu ändern und neue Guards zu etablieren. 
        Für den White Belt ist der Hip Escape das Fundament: ob aus der Side Control, Mount oder Half Guard – ohne diese Bewegung bleibt man statisch. 
        Wichtig ist, die Hüfte aktiv weit vom Gegner wegzubewegen, während der Oberkörper Schutz bietet. 
        Jeder White Belt sollte den Shrimp hunderte Male wiederholt haben, um ihn reflexartig zu beherrschen.`,
        followUps: ["Reguard", "Elbow Escape", "Half Guard Recovery"]
      },
      {
        name: "Omoplata",
        desc: `Der erste Schritt ist das Set-Up: Ein Arm des Gegners wird am Handgelenk kontrolliert, während der andere Arm durch Öffnen der Guard und Hineingleiten des Beins über dessen Schulter positioniert wird. Danaher betont das Prinzip der Kontrolle durch Körperdrehung und Hüftbewegung: Die Hüfte muss unter dem Gegner leicht nach außen gedreht werden, damit das Bein korrekt um die Schulter liegt. Ein zu flaches oder zu enges Bein vermindert den Hebel und macht die Submission ineffektiv.
        Der zweite Schritt ist das Locking der Omoplata: Das Bein hinter dem Rücken des Gegners fixieren, Hüfte hochdrücken und das Becken leicht nach außen kippen. Dadurch wird die Schulter effektiv isoliert. Die Kontrolle des gegnerischen Arms und des Oberkörpers ist entscheidend, um ein Entkommen zu verhindern. Danaher beschreibt hier die Line-of-Force-Prinzipien: Der Druck muss entlang der Schulterachse wirken, während der Arm und das Bein als Hebel dienen, um die Isolierung zu maximieren.
        Der finale Schritt ist das Finish: Druck durch Heben der Hüfte und gleichzeitige Rotation der Schulterachse erzeugen die Submission. Gleichzeitig kann der Gegner in eine defensive Bewegung gezwungen werden, die Übergänge zu Triangle, Armbar oder Sweep erlaubt. Danaher empfiehlt, die Omoplata nicht isoliert, sondern im Kontext einer Submissionskette zu trainieren, wobei Kontrolle, Timing und Kettenfähigkeit den Erfolg bestimmen.`,
        followUps: ["Reguard", "Elbow Escape", "Half Guard Recovery"]
      },
      {
        name: "Darce",
        desc: `Die Omoplata ist eine Schulterisolation aus der Guard, die nach Danaher nicht isoliert, sondern als Teil eines Guard-Angriffs-Systems betrachtet wird. Ausgangspunkt ist meist die Closed Guard oder Half Guard, wobei Kontrolle über einen Arm des Gegners zentral ist. Ziel ist es, die gegnerische Schulter zu fixieren, den Arm zu isolieren und gleichzeitig Hüfte und Bein als Hebel für den Submission-Effekt zu nutzen.
Der erste Schritt ist das Set-Up: Ein Arm des Gegners wird am Handgelenk kontrolliert, während der andere Arm durch Öffnen der Guard und Hineingleiten des Beins über dessen Schulter positioniert wird. Danaher betont das Prinzip der Kontrolle durch Körperdrehung und Hüftbewegung: Die Hüfte muss unter dem Gegner leicht nach außen gedreht werden, damit das Bein korrekt um die Schulter liegt. Ein zu flaches oder zu enges Bein vermindert den Hebel und macht die Submission ineffektiv.
Der zweite Schritt ist das Locking der Omoplata: Das Bein hinter dem Rücken des Gegners fixieren, Hüfte hochdrücken und das Becken leicht nach außen kippen. Dadurch wird die Schulter effektiv isoliert. Die Kontrolle des gegnerischen Arms und des Oberkörpers ist entscheidend, um ein Entkommen zu verhindern. Danaher beschreibt hier die Line-of-Force-Prinzipien: Der Druck muss entlang der Schulterachse wirken, während der Arm und das Bein als Hebel dienen, um die Isolierung zu maximieren.
Der finale Schritt ist das Finish: Druck durch Heben der Hüfte und gleichzeitige Rotation der Schulterachse erzeugen die Submission. Gleichzeitig kann der Gegner in eine defensive Bewegung gezwungen werden, die Übergänge zu Triangle, Armbar oder Sweep erlaubt. Danaher empfiehlt, die Omoplata nicht isoliert, sondern im Kontext einer Submissionskette zu trainieren, wobei Kontrolle, Timing und Kettenfähigkeit den Erfolg bestimmen.
Die Omoplata nach Danaher ist also nicht nur ein einzelner Schulterangriff, sondern ein strategisches Werkzeug, das Guard-Management, biomechanische Prinzipien und Übergänge in ein flüssiges System integriert.`,
        followUps: ["Reguard", "Elbow Escape", "Half Guard Recovery"]
      },
      {
        name: "Bridge (Umpa Escape)",
        desc: `Die Brücke (Umpa Escape) ist ein weiterer Grundpfeiler der BJJ-Bewegungen. 
        John Danaher erklärt, dass das Bridging den White Belts die Kraftübertragung von Hüfte zu Oberkörper näherbringt. 
        Die Technik funktioniert, indem du die Hüfte explosiv anhebst, den Oberkörper drehst und den Gegner über deine Schulterlinie hebelst. 
        Marcelo Garcia betont dabei die Effizienz: weniger rohe Kraft, mehr Timing. 
        Joseph Chen würde analysieren, dass der Umpa Escape eine biomechanische Hebelwirkung nutzt, die nur funktioniert, wenn man die Arme des Gegners kontrolliert. 
        Für den White Belt ist die Brücke eine Befreiungstechnik aus dem Mount, aber gleichzeitig ein Bewegungskonzept, das überall Anwendung findet: 
        von Takedown Defense bis hin zum Sweep. 
        Ziel ist es, den Gegner zu destabilisieren, Raum zu schaffen und wieder in eine neutrale Position zu kommen.`,
        followUps: ["Mount Escape", "Technical Stand Up", "Guard Recovery"]
      },
      {
        name: "Scissor Sweep",
        desc: `Der Scissor Sweep ist einer der ersten Sweeps, die White Belts lernen, weil er Timing, Balance und den Übergang von Submission zu Sweep vermittelt. 
        John Danaher sieht in ihm ein Beispiel für „Körper als Schere“ – du blockierst eine Seite und öffnest Raum, indem du deine Beine als Hebel nutzt. 
        Marcelo Garcia war bekannt dafür, selbst grundlegende Sweeps so perfekt einzusetzen, dass sie auch auf höchstem Niveau funktionierten. 
        Joseph Chen analysiert die Mechanik so: du kombinierst einen Pull (Collar und Ärmel) mit einem Push (dein Bein gegen den Bauch), während dein anderes Bein als Barriere den Gegner kippt. 
        White Belts lernen hier, wie man Balancepunkte stört und direkt in die Mount-Position kommt. 
        Der Scissor Sweep ist auch eine Lehrtechnik, die in zahlreiche andere Sweeps überleitet (Pendulum, Flower Sweep).`,
        followUps: ["Armbar from Mount", "Cross Collar Choke", "Triangle Choke"]
      },
      {
        name: "Kimura from Guard",
        desc: `Die Kimura ist eine Submission, aber aus der Guard lehrt sie vor allem Kontrolle und Winkelarbeit. 
        John Danaher bezeichnet sie als „eines der universellen Werkzeuge“ im Grappling, weil sie sowohl als Submission, Sweep oder Control-Mechanik funktioniert. 
        Marcelo Garcia liebte es, die Kimura als Übergang zu nutzen – selbst wenn der Finish nicht klappt, öffnet er neue Guards oder Sweeps. 
        Joseph Chen betont die Mechanik: die Schulterlinie muss isoliert werden, während dein Körper ein starkes Winkelspiel erzeugt. 
        Für White Belts ist die Kimura eine Offenbarung: plötzlich versteht man, dass Angriffe nicht isoliert stehen, sondern ganze Systeme öffnen. 
        Sie verbindet sich direkt mit Hip Bump Sweep, Guillotine oder Triangle. 
        Es ist wichtig, dass Anfänger lernen, mit ihrem Oberkörper Druck zu erzeugen, anstatt nur mit den Armen zu ziehen.`,
        followUps: ["Hip Bump Sweep", "Guillotine", "Triangle"]
      },
      {
        name: "Triangle Choke",
        desc: `Der Triangle Choke ist eine fundamentale Submission, die den White Belts das Prinzip der Beinkontrolle vermittelt. 
        John Danaher beschreibt den Triangle als „Front Headlock mit den Beinen“ – du nutzt die stärkste Muskelgruppe des Körpers, um Blutzufuhr abzuschneiden. 
        Marcelo Garcia liebte es, Triangles mit Geschwindigkeit und Überraschung einzusetzen. 
        Joseph Chen würde hervorheben, dass der Triangle nicht einfach eine Beinklammer ist, sondern ein Konzept: Kontrolle über die Schulterlinie, Schließen des Winkels, Blockieren der Fluchtwege. 
        Für White Belts ist er oft schwer, weil Flexibilität und Timing gefragt sind, aber das Verständnis dieser Prinzipien verbessert jede Guard-Arbeit. 
        Wichtig: erst den Arm isolieren, dann den Winkel schließen und dann den Lock. 
        Er ist Teil einer Attackenkette mit Armbar und Omoplata.`,
        followUps: ["Armbar", "Omoplata", "Back Take"]
      },
      {
        name: "Guillotine Choke",
        desc: `Die Guillotine ist eine der am meisten eingesetzten Submissions im Grappling und MMA. 
        John Danaher erklärt, dass die Guillotine ein Paradebeispiel für „Front Headlock Systeme“ ist. 
        Marcelo Garcia hat sie zu seiner Signaturtechnik gemacht – er gewann unzählige Kämpfe damit, oft aus den unerwartetsten Winkeln. 
        Joseph Chen würde betonen, dass die Guillotine nicht nur ein Choke ist, sondern auch eine Kontrolltechnik: sie zwingt den Gegner, den Kopf zu schützen, und öffnet damit Sweeps und Guard Recoveries. 
        Für White Belts ist sie ein wertvoller Einstieg ins Konzept „Position before Submission“. 
        Statt die Submission blind zu erzwingen, nutzen gute Grappler die Guillotine, um in Mount, Back Control oder Top Position zu gelangen.`,
        followUps: ["Mount Transition", "Darce Choke", "Back Take"]
      },
      {
        name: "Hip Bump Sweep",
        desc: `Der Hip Bump Sweep ist eine kraftvolle, aber simple Technik aus der Closed Guard. 
        John Danaher sieht darin einen „Hebel über die Hüftachse“. 
        Marcelo Garcia setzte den Hip Bump oft als Übergang zu Kimura oder Guillotine ein. 
        Joseph Chen würde die Bewegung so beschreiben: du nutzt die Hüfte wie einen Katapultarm, während du mit deinem Oberkörper den Gegner blockierst. 
        Für White Belts ist es eine leicht zu erlernende Technik, die gleichzeitig Timing und Explosivität trainiert. 
        Besonders wichtig ist der Wechsel zwischen Sweep- und Submission-Bedrohungen: wenn der Sweep nicht klappt, öffnet er sofort den Weg zur Kimura.`,
        followUps: ["Kimura", "Guillotine", "Mount"]
      },
      {
        name: "Cross Collar Choke",
        desc: `Der Cross Collar Choke aus der Guard ist einer der ersten Gi-spezifischen Chokes. 
        John Danaher erklärt, dass er den White Belts die Bedeutung von Griffposition und Armwinkel vermittelt. 
        Marcelo Garcia nutzte ihn selten, aber wenn, dann als Setup für andere Attacken. 
        Joseph Chen würde sagen, dass der Cross Collar Choke biomechanisch funktioniert, weil du beide Karotiden gleichzeitig blockierst – aber nur, wenn dein Winkel präzise ist. 
        Für Anfänger ist er oft schwer, weil sie zu locker greifen. 
        Er ist auch eine gute Übung, um den Gegner zum Reagieren zu zwingen und dann zu Armbar oder Sweep überzugehen.`,
        followUps: ["Armbar", "Scissor Sweep", "Flower Sweep"]
      },
      {
        name: "Flower Sweep (Pendulum Sweep)",
        desc: `Der Flower Sweep oder Pendulum Sweep ist ein klassischer BJJ-Sweep, der White Belts Timing und Hüftbewegung lehrt. 
        John Danaher beschreibt ihn als „Drehpendel der Hüfte“. 
        Marcelo Garcia setzte ihn oft gegen größere Gegner ein, um sie aus der Balance zu bringen. 
        Joseph Chen würde ihn biomechanisch erklären: du schaffst Momentum, indem du ein Bein pendelst und gleichzeitig die Schulterlinie kontrollierst. 
        Für White Belts ist der Sweep ein Einstieg ins Konzept „Momentum als Kraftmultiplikator“.`,
        followUps: ["Armbar", "Omoplata", "Mount"]
      },
      {
        name: "Double Leg Takedown",
        desc: `Der Double Leg Takedown ist einer der wichtigsten Takedowns im Grappling. 
        John Danaher erklärt, dass er die White Belts das Prinzip der Level Changes lehrt. 
        Marcelo Garcia nutzte ihn weniger, aber als Überraschung im Gi. 
        Joseph Chen beschreibt ihn als Kombination aus Timing, Winkel und Drive. 
        Für Anfänger ist er wichtig, weil er die Verbindung zwischen Stand und Boden darstellt. 
        Kontrolle über Hüfte und Beine führt direkt in dominante Positionen.`,
        followUps: ["Guard Pass", "Side Control", "Mount"]
      },
      {
        name: "Standing Guard Break",
        desc: `Das Standing Guard Break ist eine grundlegende Guard-Pass-Vorbereitung. 
        John Danaher erklärt, dass man die Guard niemals mit Kraft allein öffnet, sondern mit Struktur. 
        Marcelo Garcia bevorzugte Beweglichkeit statt rohe Kraft in diesem Bereich. 
        Joseph Chen betont: das Timing beim Aufstehen entscheidet, ob man sweep- oder submissed wird. 
        Für White Belts bedeutet das: Stabilität aufbauen, Balance halten und kontrolliert öffnen.`,
        followUps: ["Knee Slice", "Torreando Pass", "Over-Under Pass"]
      },
      {
        name: "Side Control Escape",
        desc: `Der Escape aus der Side Control ist eine der ersten Überlebenstechniken. 
        John Danaher sagt: „Wenn du keine Escapes kannst, lernst du nie Jiu-Jitsu.“ 
        Marcelo Garcia demonstrierte oft, wie kleine Bewegungen riesigen Unterschied machen. 
        Joseph Chen würde analysieren, dass Escapes Winkelarbeit, Hip Escapes und Frames kombinieren. 
        Für White Belts ist der Side Control Escape ein Grundstein, um nicht passiv am Boden zu bleiben.`,
        followUps: ["Reguard", "Turtle", "Half Guard"]
      },
      {
        name: "Back Take",
        desc: `Der Back Take ist nach Danaher der strategische Höhepunkt des Positionsspiels: Wer den Rücken kontrolliert, besitzt maximale Offensivkraft bei minimalem Risiko. Ziel ist es, die gegnerischen Hüften und Schultern so zu kontrollieren, dass er weder rotieren noch entkommen kann, während du konstant Zugang zum Hals hast.
Set-Up: Back Takes entstehen aus Turtle-Kontrolle, Guard-Passing-Sequenzen, Scrambles oder Leg-Entanglements. Grundprinzip: zuerst die Hüftachse blockieren, dann die Schultern isolieren. Danaher betont: “Control before submission.”
Mechanik: Der Übergang erfolgt meist durch Hip-Kontrolle und Hook-Einsatz. Sobald ein Haken gesetzt ist, wird der zweite mit Rotationsdruck eingebracht. Wichtig ist der Diagonalwinkel: dein Brustkorb klebt an der Schulterlinie des Gegners, dein Kopf tief hinter seinem. Hände sichern den Oberkörper über Seatbelt Control (eine Arm über Schulter, einer unter der Achsel).
Finish: Von hier aus ist das Ziel der strukturelle Lockdown: Gegner mit Body Triangle oder Doppelhooks fixieren, seine Hüfte am Boden, seine Wirbelsäule unter deiner Kontrolle. Erst dann beginnt die Submissionsarbeit (RNC, Bow & Arrow). Wird die Submission verteidigt, bleibt die Back Control als Dominanzposition erhalten – ein Prinzip, das Danaher als „progressive but non-regressive“ beschreibt: jede Attacke darf nicht das Risiko erhöhen, die Position zu verlieren.
So wird der Back Take nicht als isolierte Technik, sondern als systematische Positionsstrategie verstanden: ein stabiler Kontrollpunkt, von dem aus alle Angriffe verkettet werden.`,
        followUps: ["RNC"]
      },
      {
        name: "RNC",
        desc: `Die Rear Naked Choke (Hadaka Jime) gilt nach Danaher als die zuverlässigste Submission im BJJ, da sie direkt die Blutzufuhr zum Gehirn unterbricht und nicht auf den Gi angewiesen ist. Sie ist das logische Endziel jeder Back-Control-Strategie.
Set-Up: Ausgangspunkt ist die Back Control mit Seatbelt oder Body Triangle. Das Prinzip lautet: erst Kontrolle, dann Submissionsarbeit. Entscheidend ist die Isolation des gegnerischen Oberkörpers – Hüften fixieren, Schultern kontrollieren, Kopf tief hinter seinem.
Mechanik: Der choking arm gleitet tief um den Hals des Gegners, Ellbogen zentriert unter dem Kinn. Der zweite Arm verstärkt die Struktur, indem er den eigenen Bizeps greift und die Hand hinter dem Kopf platziert. Danaher betont das Strukturprinzip: nicht Armkraft, sondern die isometrische Kraft einer geschlossenen Figur („short wedge, long wedge“) erzeugt die Choke.
Finish: Durch Zusammenziehen der Ellbogen, Brustdruck nach hinten und minimale Hüftstreckung wird der Hals von beiden Seiten komprimiert. Die Wirksamkeit entsteht durch präzisen Winkel und Körpereinsatz, nicht durch Quetschen. Sollte der Gegner die Choke verteidigen, integriert Danaher Übergänge in Short Choke, Bow & Arrow oder Arm-Traps, sodass die Angriffskette nie unterbrochen wird.
Die RNC ist damit nicht nur eine Submission, sondern das finale Ziel eines Back-Take-Systems: maximale Effizienz, minimale Exposition.`,
        followUps: ["RNC"]
      },
      {
        name: "Mount Escape (Elbow Escape)",
        desc: `Der Elbow Escape ist die „Feinmechanik“ im Gegensatz zur Brücke. 
        John Danaher sieht darin eine Methode, wie kleine Hebel große Kontrolle brechen. 
        Marcelo Garcia zeigte, wie man systematisch Hüfte und Arme einsetzt. 
        Joseph Chen betont: es geht weniger um Kraft, mehr um Strukturen verschieben. 
        Für White Belts ist der Elbow Escape eine essentielle Technik, um von Mount zurück in die Guard zu kommen.`,
        followUps: ["Half Guard", "Closed Guard", "Bridge"]
      },
      {
        name: "Back Control Basics (Seatbelt Grip)",
        desc: `Back Control gilt als stärkste Position im BJJ. 
        John Danaher hat ganze Systeme darüber gebaut („Back Attack System“). 
        Marcelo Garcia war weltberühmt für seine Back Takes und Chokes. 
        Joseph Chen beschreibt Back Control als Spiel aus Kontrolle (Hooks, Seatbelt Grip) und Angriff (Chokes). 
        Für White Belts ist es wichtig, zu verstehen, dass die Back nicht nur eine Position, sondern ein ganzes Angriffssystem ist.`,
        followUps: ["Rear Naked Choke", "Bow and Arrow Choke", "Body Triangle"]
      }
    ]
  },
  blue: {
    color: "#bfdbfe",
    techniques: [
            {
        name: "Closed splezier Armbar",
        desc: `Die Closed-Guard-Armbar ist eine der grundlegenden Submissions im Brazilian Jiu-Jitsu und ein Kernstück des White-Belt-Repertoires. 
        John Danaher betont dabei die Idee, dass jede Submission aus struktureller Kontrolle entsteht: du kontrollierst Haltung, Position und Bewegungsrichtung des Gegners. 
        Im Armbar aus der Guard beginnt dies mit der Isolation eines Arms, während du die Hüfte mobil einsetzt. 
        Marcelo Garcia hebt hervor, wie wichtig es ist, eng zu bleiben und die Bewegung kompakt auszuführen, ohne dem Gegner Raum zu lassen. 
        Joseph Chen würde ergänzen, dass man den Armbar nicht als eine isolierte Technik sehen sollte, sondern als Teil einer Kette – von Cross Collar Choke, zu Kimura, zu Triangle. 
        Für Anfänger bedeutet das: den Gegner brechen, Kontrolle über die Schulterlinie gewinnen und erst dann das Bein über den Kopf bringen. 
        Der Armbar lehrt außerdem die fundamentale Verbindung von Hüftbewegung und Griffkontrolle – Prinzipien, die sich in fast jeder anderen Technik wiederfinden.`,
        followUps: ["Triangle Choke", "Omoplata", "Back Take"]
      },
      {
        name: "De La Riva Guard Basics",
        desc: `Die De La Riva Guard ist oft der erste Schritt für Blue Belts, um ihre Guard-Arbeit zu erweitern. 
        John Danaher erklärt, dass diese Guard die Kontrolle über die Außenlinie des Gegners ermöglicht, 
        indem man das Bein umwickelt und so eine biomechanische Barriere schafft. 
        Marcelo Garcia nutzte De La Riva vor allem dynamisch, um Sweep-Ketten und Back Takes vorzubereiten. 
        Joseph Chen analysiert die Position als System: man zwingt den Gegner, in einem unnatürlichen Winkel zu stehen, 
        was Balance und Basis destabilisiert. Für Blue Belts bedeutet De La Riva das Erlernen von Griffkombinationen, 
        Off-Balancing (Kuzushi) und die Vorbereitung für moderne Guards wie Berimbolo oder X-Guard. 
        Wichtig ist, die Guard nicht statisch zu halten, sondern den Gegner ständig zu kippen und Reaktionen zu erzwingen.`,
        followUps: ["Berimbolo", "Tripod Sweep", "X-Guard Entry","Closed splezier Armbar"]
      },
            {
        name: "X-Guard Entry",
        desc: `Die X-Guard, bekannt geworden durch Marcelo Garcia, ist eine offene Guard, die den Gegner extrem destabilisiert. 
        John Danaher beschreibt sie als „kontrollierte Hebelmechanik gegen die Beine“. 
        Der Blue Belt lernt hier, wie wichtig es ist, den Schwerpunkt des Gegners zu manipulieren. 
        Joseph Chen betont, dass die X-Guard eine Plattform für sweeps und Leg Entries ist. 
        Für den Blue Belt ist es entscheidend, das Prinzip „Unter den Schwerpunkt gehen“ zu verstehen, 
        anstatt den Gegner frontal zu schieben. 
        Die X-Guard lehrt Hebel, Balance-Brechen und Übergänge in Ashi Garami.`,
        followUps: ["Single Leg X", "Technical Stand Up Sweep", "Leg Drag"]
      },
      {
        name: "Berimbolo Basics",
        desc: `Der Berimbolo gilt oft als moderne Technik, wird aber auf Blue Belt Level als Einführung gelehrt. 
        John Danaher erklärt, dass es nicht nur um den spektakulären Spin geht, sondern um das Konzept, 
        die Hüfte des Gegners zu entblößen und Kontrolle von hinten aufzubauen. 
        Marcelo Garcia nutzte den Berimbolo nie im Wettkampf, respektierte ihn aber als funktionale Guard-Option. 
        Joseph Chen würde betonen, dass der Berimbolo eine Folge aus De La Riva Off-Balancing ist. 
        Für Blue Belts geht es nicht um Perfektion, sondern um Verständnis: Wie drehe ich unter den Gegner, 
        ohne Raum zu verlieren?`,
        followUps: ["Back Take", "Leg Drag", "Crab Ride"]
      },
      {
        name: "Crab Ride",
        desc: `Der Crab Ride ist keine einzelne Technik, sondern ein Kontrollsystem für den Rückenzugang. Nach Danaher gehört er in die Gruppe der Rear-Entry Positions, bei denen man die Hüfte des Gegners mit den eigenen Beinen kontrolliert, während man aktiv nach Back-Control sucht.
Set-Up: Der Crab Ride entsteht oft aus Takedown-Scrambles, Leg-Drags, Berimbolo-Sequenzen oder Guard-Pass Countern. Die Kernidee: Du positionierst deine Beine hinter den Knien oder an der Hüfte des Gegners, während du seine Hüften blockierst und seine Bewegungsrichtung kontrollierst. Hände und Unterarme fixieren typischerweise Hüfte oder Knöchel.
Mechanik: Entscheidend ist die doppelte Kontrolle – Beine und Oberkörper. Mit den Beinen hältst du den Gegner „eingehakt“ (ähnlich einem Sitzgurt für die Hüfte), während du mit Griffen an Hüfte oder Hosenbein die Rotationsfreiheit einschränkst. Das Prinzip lautet: erst Kontrolle, dann Rotation. Du nutzt den Crab Ride, um die Hüften des Gegners zu kippen und deine Hooks oder Body Triangle anzulegen.
Finish / Übergänge: Hauptziel ist der Back Take. Gelingt es dir, beide Hooks einzusetzen, hast du sofort Rückenkontrolle. Scheitert der Gegner an der Verteidigung, öffnen sich Optionen für Leg Entanglements (z. B. Inside Ashi, Saddle).
Im Danaher-System ist der Crab Ride somit ein strategisches Bindeglied zwischen Guard und Back Control – keine Endposition, sondern ein Knotenpunkt, von dem aus du Backtakes, Sweeps und Leg Attacks verkettest.`,
        followUps: ["Back Take", "Leg Drag", "RNC"]
      },
      {
        name: "Back Take",
        desc: `Der Back Take ist nach Danaher der strategische Höhepunkt des Positionsspiels: Wer den Rücken kontrolliert, besitzt maximale Offensivkraft bei minimalem Risiko. Ziel ist es, die gegnerischen Hüften und Schultern so zu kontrollieren, dass er weder rotieren noch entkommen kann, während du konstant Zugang zum Hals hast.
Set-Up: Back Takes entstehen aus Turtle-Kontrolle, Guard-Passing-Sequenzen, Scrambles oder Leg-Entanglements. Grundprinzip: zuerst die Hüftachse blockieren, dann die Schultern isolieren. Danaher betont: “Control before submission.”
Mechanik: Der Übergang erfolgt meist durch Hip-Kontrolle und Hook-Einsatz. Sobald ein Haken gesetzt ist, wird der zweite mit Rotationsdruck eingebracht. Wichtig ist der Diagonalwinkel: dein Brustkorb klebt an der Schulterlinie des Gegners, dein Kopf tief hinter seinem. Hände sichern den Oberkörper über Seatbelt Control (eine Arm über Schulter, einer unter der Achsel).
Finish: Von hier aus ist das Ziel der strukturelle Lockdown: Gegner mit Body Triangle oder Doppelhooks fixieren, seine Hüfte am Boden, seine Wirbelsäule unter deiner Kontrolle. Erst dann beginnt die Submissionsarbeit (RNC, Bow & Arrow). Wird die Submission verteidigt, bleibt die Back Control als Dominanzposition erhalten – ein Prinzip, das Danaher als „progressive but non-regressive“ beschreibt: jede Attacke darf nicht das Risiko erhöhen, die Position zu verlieren.
So wird der Back Take nicht als isolierte Technik, sondern als systematische Positionsstrategie verstanden: ein stabiler Kontrollpunkt, von dem aus alle Angriffe verkettet werden.`,
        followUps: ["RNC"]
      },
      {
        name: "Knee Slice Pass",
        desc: `Der Knee Slice Pass ist einer der ersten fortgeschrittenen Guard Pässe. 
        John Danaher beschreibt ihn als Verbindung aus Hüftdruck, Griffarbeit und Strukturkontrolle. 
        Marcelo Garcia setzte ihn dynamisch ein, um Guards zu neutralisieren. 
        Joseph Chen erklärt, dass der Schlüssel in der diagonalen Bewegung liegt: 
        du durchschneidest die Guard wie ein Messer und nutzt Frames, um den Oberkörper zu blockieren. 
        Für Blue Belts ist er ein Übergang von einfachen Standing Guard Breaks zu dominanten Passing-Systemen.`,
        followUps: ["Side Control", "Mount", "Back Take"]
      },
      {
        name: "Torreando Pass",
        desc: `Der Torreando Pass (Bullfighter Pass) lehrt Mobilität und Winkelarbeit. 
        John Danaher erklärt ihn als Prinzip, die Beine des Gegners seitlich zu kontrollieren, 
        während man selbst die Hüfte vom Kontakt fernhält. 
        Marcelo Garcia setzte ihn als Übergang zu seinen blitzschnellen Passes ein. 
        Joseph Chen betont: Der Pass funktioniert nur, wenn man die Beine wie Hebel kontrolliert und das eigene Gewicht korrekt verteilt. 
        Für Blue Belts ist er ein Schlüssel, um dynamische Guards wie De La Riva zu neutralisieren.`,
        followUps: ["Knee on Belly", "Side Control", "North-South"]
      },
      {
        name: "Single Leg X-Guard",
        desc: `Die Single Leg X-Guard ist eine Erweiterung der X-Guard, die direkten Zugang zu Sweeps und Leg Locks gibt. 
        John Danaher erklärt sie als „kontrollierte Ashi Garami Light“. 
        Marcelo Garcia nutzte sie ständig, um einfache Sweeps zu erzwingen. 
        Joseph Chen sieht sie als Verbindungspunkt zwischen klassischem BJJ und modernen Leg Lock Systemen. 
        Für Blue Belts geht es darum, zu lernen, wie man den Schwerpunkt des Gegners hebt und ihn zwingt, Fehler zu machen.`,
        followUps: ["Technical Stand Up", "Tripod Sweep", "Leg Drag"]
      },
      {
        name: "Over-Under Pass",
        desc: `Der Over-Under Pass ist ein Druckpass, der von vielen Weltmeistern genutzt wurde. 
        John Danaher erklärt, dass es um strukturellen Druck geht, nicht um rohe Kraft. 
        Marcelo Garcia zeigte, wie Timing und Hüftbewegung entscheidend sind. 
        Joseph Chen betont: Man blockiert eine Hüfte und kontrolliert die andere, 
        wodurch der Gegner keinen Raum für Guards hat. 
        Für Blue Belts ist es die erste Einführung in echtes Pressure Passing.`,
        followUps: ["Side Control", "Mount", "North-South"]
      },
      {
        name: "Arm Drag to Back Take",
        desc: `Der Arm Drag ist eine zentrale Bewegung im BJJ. 
        John Danaher nennt ihn „eines der universellsten Werkzeuge“. 
        Marcelo Garcia machte den Arm Drag zu seiner Spezialität – oft führte er direkt zum Back Take. 
        Joseph Chen erklärt, dass der Arm Drag ein struktureller Bruch ist: du verschiebst den Gegner aus seiner Linie. 
        Für Blue Belts ist er eine Brücke vom Stand ins Boden-BJJ und eine essentielle Transition.`,
        followUps: ["Back Take", "Sweep", "Triangle"]
      },
      {
        name: "Butterfly Guard Sweep",
        desc: `Die Butterfly Guard lehrt Hebelarbeit mit den Beinen. 
        John Danaher erklärt, dass sie perfekt ist, um Balance zu stören. 
        Marcelo Garcia gilt als Meister der Butterfly Guard. 
        Joseph Chen analysiert sie als dynamische Guard, die ständige Kippbewegungen erzeugt. 
        Für Blue Belts ist der klassische Butterfly Sweep eine Basis für komplexere Guards.`,
        followUps: ["X-Guard", "Arm Drag", "Guillotine"]
      },
      {
        name: "Half Guard Underhook Sweep",
        desc: `Die Half Guard wird auf Blue Belt Level systematisch eingeführt. 
        John Danaher erklärt, dass der Underhook die entscheidende Waffe ist. 
        Marcelo Garcia nutzte Half Guard dynamisch, um immer wieder auf den Rücken zu kommen. 
        Joseph Chen sieht die Half Guard als Übergangssystem. 
        Für Blue Belts bedeutet es, mit Unterhaken und Hüfte Sweeps zu erzeugen.`,
        followUps: ["Back Take", "Deep Half Guard", "Knee Tap Sweep"]
      },
      {
        name: "Deep Half Guard Entry",
        desc: `Die Deep Half Guard ist eine Guard, die den Gegner auf eine unnatürliche Weise destabilisiert. 
        John Danaher beschreibt sie als „Untertauchen in den Schwerpunkt“. 
        Marcelo Garcia nutzte sie meisterhaft für Sweeps. 
        Joseph Chen erklärt, dass die Deep Half biomechanisch funktioniert, 
        weil du den Schwerpunkt des Gegners auf deine Hüfte verlagerst. 
        Für Blue Belts ist es ein Training in Timing, Geduld und Balance.`,
        followUps: ["Back Take", "Sweep", "X-Guard Entry"]
      },
      {
        name: "North-South Choke",
        desc: `Der North-South Choke ist oft die erste Submission aus North-South, die Blue Belts lernen. 
        John Danaher erklärt ihn als eine Variante des Guillotine Prinzips. 
        Marcelo Garcia machte den North-South Choke zu einer seiner Signaturtechniken. 
        Joseph Chen betont: Der Erfolg liegt im Hüftdruck und im Winkel. 
        Für Blue Belts ist es ein Einstieg, Submissions mit Kontrolle zu kombinieren.`,
        followUps: ["Mount", "Side Control", "Kimura"]
      },
      {
        name: "Leg Drag Pass",
        desc: `Der Leg Drag ist eine moderne Guard-Pass-Technik. 
        John Danaher erklärt, dass er biomechanisch funktioniert, weil man die Hüfte blockiert. 
        Marcelo Garcia nutzte den Leg Drag oft, um schnell zur Back Control zu kommen. 
        Joseph Chen betont, dass der Leg Drag sowohl Gi als auch No-Gi funktioniert. 
        Für Blue Belts ist er die erste Einführung in moderne Passing Chains.`,
        followUps: ["Back Take", "Side Control", "Mount"]
      },
      {
        name: "Standing Guard Pass (Toreando Variation)",
        desc: `Der stehende Guard Pass in der Toreando-Variation lehrt Bewegung, Timing und Griffarbeit. 
        John Danaher erklärt, dass das Prinzip ist: Beine kontrollieren, Hüfte umgehen. 
        Marcelo Garcia setzte den Pass extrem dynamisch ein. 
        Joseph Chen sieht ihn als essentielle Basis für modernes Passing. 
        Für Blue Belts bedeutet er, Guards nicht nur zu öffnen, sondern aktiv zu zerschneiden.`,
        followUps: ["Side Control", "Knee on Belly", "North-South"]
      },
      {
        name: "Kimura Trap System (Basics)",
        desc: `Die Kimura Trap ist ein System, das auf Blue Belt Level eingeführt wird. 
        John Danaher erklärt, dass die Kimura nicht nur Submission ist, sondern ein ganzes Kontrollsystem. 
        Marcelo Garcia nutzte sie oft, um Transitionen einzuleiten. 
        Joseph Chen sieht in der Kimura Trap ein strukturelles Werkzeug, das Sweeps, Submissions und Back Takes vorbereitet. 
        Für Blue Belts ist es der erste Schritt, Systeme zu verstehen, anstatt isolierte Techniken.`,
        followUps: ["Back Take", "Armbar", "Guillotine"]
      }
      
    ]
  },
  purple: {
    color: "#e9d5ff",
    techniques: [
      {
        name: "Lapel Guard Fundamentals",
        desc: `Die Lapel Guard ist ein systematischer Einsatz des Gi-Kragens, um den Gegner zu kontrollieren. 
        John Danaher beschreibt sie als „Erweiterung der Guard in den Gi“, weil man zusätzliche Hebel einbaut. 
        Marcelo Garcia selbst nutzte sie kaum, respektierte aber den taktischen Wert. 
        Joseph Chen würde sie analysieren als „Erweiterung der biomechanischen Optionen“, 
        weil der Kragen als künstlicher Arm oder Bein wirkt. 
        Für Purple Belts geht es darum, den Kragen nicht passiv zu halten, sondern aktiv als drittes Bein oder dritten Arm einzusetzen. 
        Ziel ist es, den Gegner zu binden und Übergänge in Sweeps oder Submissions vorzubereiten.`,
        followUps: ["Worm Guard", "Berimbolo", "Sweep"]
      },
      {
        name: "Worm Guard Entry",
        desc: `Die Worm Guard, populär geworden durch Keenan Cornelius, ist eine Fortsetzung der Lapel Guard. 
        John Danaher erklärt sie als „Kontrollsystem, das die Mobilität des Gegners fast komplett lahmlegt“. 
        Marcelo Garcia setzte sie nie aktiv ein, 
        aber er betonte, wie wichtig Kontrolle über Hüfte und Schulter des Gegners ist – und genau das macht Worm Guard. 
        Joseph Chen würde es als extremes Beispiel für „Position vor Submission“ einordnen. 
        Für Purple Belts ist es entscheidend zu lernen, wie man den Gürtel oder Kragen um das Bein schlingt, 
        um dominante Off-Balance-Situationen zu erzwingen.`,
        followUps: ["Berimbolo", "Back Take", "Sweep"]
      },
      {
        name: "Reverse De La Riva",
        desc: `Die Reverse De La Riva ist eine moderne Guard-Variante, die den Gegner zwingt, nach außen zu reagieren. 
        John Danaher beschreibt sie als Spiegelung der klassischen De La Riva – biomechanisch jedoch komplexer. 
        Marcelo Garcia bevorzugte direktere Guards, 
        doch Reverse De La Riva erlaubt clevere Übergänge in Leg Drags oder Berimbolo. 
        Joseph Chen analysiert die Guard als „Off-Balance-System mit variabler Achse“. 
        Für Purple Belts bedeutet es, Guards nicht isoliert zu spielen, sondern Guard-Ketten zu entwickeln.`,
        followUps: ["Berimbolo", "Leg Drag", "X-Guard"]
      },
      {
        name: "Spider Guard to Triangle",
        desc: `Spider Guard ist die erste Guard, die systematisch Griffe, Arme und Balance gleichzeitig kontrolliert. 
        John Danaher erklärt, dass Spider Guard biomechanisch funktioniert, 
        weil die Beine die Arme blockieren und den Gegner zwingen, Energie nach vorne oder hinten zu investieren. 
        Marcelo Garcia bevorzugte dynamischere Guards, nutzte aber Spider Guard als Setup für Armbars und Triangles. 
        Joseph Chen sieht sie als klassisches Beispiel für die Idee: „Jedes Bein als Hebelarm“. 
        Für Purple Belts geht es darum, Spider Guard nicht als Endposition zu spielen, sondern als Übergang zu Angriffsketten.`,
        followUps: ["Triangle", "Omoplata", "Armbar"]
      },
      {
        name: "Lasso Guard Retention",
        desc: `Die Lasso Guard ist eine defensive und offensive Guard zugleich. 
        John Danaher beschreibt sie als biomechanische Falle: das Bein um den Arm gewickelt ist wie eine zweite Schulterkontrolle. 
        Marcelo Garcia selbst spielte selten Lasso, 
        doch seine Philosophie „Keep it simple“ wird hier herausgefordert, weil Lasso technisch sehr detailreich ist. 
        Joseph Chen betont, dass der Wert der Lasso Guard in der Guard-Retention liegt – du kannst Pässe neutralisieren und sofort sweepen. 
        Für Purple Belts bedeutet es, Guards nicht nur aktiv aufzubauen, sondern auch strategisch zur Verteidigung einzusetzen.`,
        followUps: ["Omoplata", "Sweep", "Back Take"]
      },
      {
        name: "Leg Lock Basics (Straight Ankle, Kneebar)",
        desc: `Auf Purple Belt Level beginnt das systematische Training von Leg Locks (abhängig vom Regelwerk). 
        John Danaher beschreibt die Beine als „zwei zusätzliche Arme“, die unbedingt systematisch trainiert werden müssen. 
        Marcelo Garcia war lange zurückhaltend mit Leg Locks, doch er erkannte später ihren taktischen Wert. 
        Joseph Chen erklärt, dass Straight Ankle Locks und Kneebars biomechanisch einfache Hebel sind, 
        die in moderne Ashi-Garami-Systeme übergehen. 
        Für Purple Belts bedeutet es, das Konzept „Körper ist eine Kette“ besser zu verstehen – Angriff auf Beine destabilisiert auch Oberkörper-Defensive.`,
        followUps: ["Ashi Garami", "Heel Hook (No-Gi)", "Sweep"]
      },
      {
        name: "Back Control – Seatbelt Variations",
        desc: `Back Control gilt als ultimative Position im BJJ. 
        John Danaher erklärt, dass der Seatbelt-Griff die Grundlage für Kontrolle und Submission ist. 
        Marcelo Garcia perfektionierte den Seatbelt und baute seine gesamte Back-Attack-Philosophie darauf auf. 
        Joseph Chen betont, dass Variationen (einarmig, mit Kragen, ohne Gi) jeweils biomechanisch andere Hebel schaffen. 
        Für Purple Belts geht es darum, den Seatbelt nicht statisch zu halten, 
        sondern aktiv in Submissions wie Rear Naked Choke oder Bow and Arrow zu überleiten.`,
        followUps: ["Rear Naked Choke", "Bow and Arrow", "Armbar"]
      },
      {
        name: "Bow and Arrow Choke",
        desc: `Der Bow and Arrow Choke ist einer der dominantesten Gi-Chokes vom Rücken. 
        John Danaher erklärt, dass es biomechanisch ein Hebel gegen die Halswirbelsäule ist, kombiniert mit Kragenzug. 
        Marcelo Garcia nutzte diesen Choke weniger, weil er No-Gi fokussiert war, 
        aber er erkannte die Effizienz. 
        Joseph Chen sieht ihn als Paradebeispiel für die Verbindung von Kontrolle und Submissions. 
        Für Purple Belts ist er die erste Einführung in Submissions, die gleichzeitig den Körper immobilisieren.`,
        followUps: ["Back Retention", "Mount", "Transition to Armbar"]
      },
      {
        name: "50/50 Guard Basics",
        desc: `Die 50/50 Guard ist eine Position, die Kontrolle über beide Beine ermöglicht. 
        John Danaher beschreibt sie als „beidseitig blockierende Guard, die Sweeps und Submissions öffnet“. 
        Marcelo Garcia war vorsichtig mit 50/50, weil sie passiv genutzt werden kann, 
        doch er erkannte ihre taktische Tiefe. 
        Joseph Chen sieht sie als biomechanische Sackgasse – wenn man nicht aktiv nach vorne arbeitet. 
        Für Purple Belts bedeutet sie, dass man lernt, den Gleichstand zu brechen und aktiv zu attackieren.`,
        followUps: ["Leg Drag", "Heel Hook (No-Gi)", "Sweep"]
      },
      {
        name: "Overhead Sweep (Tomoe Nage / Balloon Sweep)",
        desc: `Der Overhead Sweep verbindet Judo und BJJ. 
        John Danaher erklärt, dass er biomechanisch ein klassischer Kuzushi-Wurf ist, 
        aber am Boden sicherer anzuwenden. 
        Marcelo Garcia setzte ihn spielerisch ein, besonders aus Butterfly Guard. 
        Joseph Chen betont die Verbindung: Gegner nach vorne ziehen, Schwerpunkt über die eigene Hüfte, Beine strecken. 
        Für Purple Belts ist es ein Training in Timing, Explosivität und Guard-to-Sweep Übergängen.`,
        followUps: ["Mount", "Back Take", "Armbar"]
      },
      {
        name: "Leg Lasso to Omoplata",
        desc: `Aus der Lasso Guard ist der Omoplata ein natürlicher Angriff. 
        John Danaher beschreibt ihn als „Schulterhebel und Kontrollmechanismus zugleich“. 
        Marcelo Garcia nutzte den Omoplata oft nicht als Submission, sondern als Sweep. 
        Joseph Chen erklärt, dass der Omoplata biomechanisch ein Hebel gegen Schulterrotation ist. 
        Für Purple Belts bedeutet es, Submissions nicht nur als Ende, sondern als Übergang zu sehen.`,
        followUps: ["Sweep", "Back Take", "Armbar"]
      },
      {
        name: "Darce Choke",
        desc: `Der Darce Choke ist ein No-Gi Klassiker, funktioniert aber auch im Gi. 
        John Danaher erklärt, dass es ein Würgeprinzip mit Armfalle ist. 
        Marcelo Garcia nutzte ihn regelmäßig im Grappling. 
        Joseph Chen betont, dass der Erfolg im Winkel und im Schulterdruck liegt. 
        Für Purple Belts ist es eine Einführung in Submissions, die aus Transitionen entstehen.`,
        followUps: ["Anaconda Choke", "Guillotine", "Mount"]
      },
      {
        name: "Guillotine Variations",
        desc: `Die Guillotine ist mehr als ein Würgegriff – sie ist ein komplettes Kontrollsystem. 
        John Danaher erklärt, dass die Guillotine biomechanisch eine „Kopffalle“ ist. 
        Marcelo Garcia machte die Guillotine zu seiner Signaturtechnik. 
        Joseph Chen sieht sie als Bindeglied zwischen Standkampf und Boden. 
        Für Purple Belts bedeutet es, nicht nur den High-Elbow-Guillotine zu lernen, 
        sondern auch Übergänge in Mount, Sweep oder Back Take.`,
        followUps: ["Arm-In Guillotine", "High Elbow", "Sweep"]
      },
      {
        name: "Leg Weave Pass",
        desc: `Der Leg Weave Pass ist ein Guard-Pass, der die Beine stapelt. 
        John Danaher erklärt ihn als biomechanisch einfachen Weg, die Hüfte zu blockieren. 
        Marcelo Garcia nutzte ihn gelegentlich, wenn er gegen flexible Guards kämpfte. 
        Joseph Chen sieht ihn als „strukturelles Brechen der Guard“. 
        Für Purple Belts ist es eine Einführung in Pässe, die direkt in Side Control enden.`,
        followUps: ["Side Control", "Mount", "North-South"]
      }
    ]
  },
  brown: {
    color: "#d2b48c",
    techniques: [
      {
        name: "Single Leg X to X-Guard Transitions",
        desc: `Auf Brown Belt Level wird die Verbindung von Single Leg X und X-Guard zu einem fließenden System. 
        John Danaher betont, dass Single Leg X die Kontrolle über ein Bein gibt, während X-Guard beidseitige Hebel schafft. 
        Marcelo Garcia machte die X-Guard zu seinem Markenzeichen, und der Übergang war für ihn ein Werkzeug, 
        um Balance zu brechen und Submissions einzuleiten. 
        Joseph Chen analysiert diesen Übergang als „kontinuierliches Balancing von Offense und Defense“. 
        Für Brown Belts bedeutet das, Ketten zu verstehen und beide Guards als ein Gesamtsystem zu spielen.`,
        followUps: ["Sweep", "Back Take", "Leg Lock"]
      },
      {
        name: "Crucifix Control",
        desc: `Der Crucifix ist eine der dominantesten Kontrollpositionen im BJJ. 
        John Danaher beschreibt ihn als „Back Control ohne Hooks“, biomechanisch eine Falle für Arm und Hals. 
        Marcelo Garcia nutzte den Crucifix meisterhaft, besonders im No-Gi. 
        Joseph Chen betont, dass die Kraft im Kreuzprinzip liegt: Arme und Kopf sind voneinander isoliert. 
        Für Brown Belts bedeutet der Crucifix die Erweiterung der Back-Attack-Philosophie.`,
        followUps: ["Rear Naked Choke", "Armbar", "Kimura"]
      },
      {
        name: "Kimura Trap System",
        desc: `Die Kimura ist mehr als nur eine Submission – sie ist ein komplettes Kontrollsystem. 
        John Danaher erklärt sie als „universellen Hebelgriff, der in Pässe, Sweeps und Submissions übergeht“. 
        Marcelo Garcia setzte die Kimura häufig als Übergang ein. 
        Joseph Chen sieht sie als Paradebeispiel für „Control before Submission“. 
        Für Brown Belts geht es darum, die Kimura Trap als Plattform zu nutzen, 
        um Angriffe gegen Rücken, Schulter und Arm zu kombinieren.`,
        followUps: ["Back Take", "Armbar", "Americana"]
      },
      {
        name: "North-South Choke",
        desc: `Der North-South Choke ist ein unterschätzter Würgegriff. 
        John Danaher erklärt, dass er biomechanisch funktioniert, weil der Hals gegen Brustkorb und Schulter gedrückt wird. 
        Marcelo Garcia perfektionierte den North-South Choke und nutzte ihn häufig. 
        Joseph Chen betont, dass der Winkel und die Schulterplatzierung entscheidend sind. 
        Für Brown Belts ist er ein Beispiel für Submissions aus dominanten Pass-Positionen.`,
        followUps: ["Side Control", "Mount", "Armbar"]
      },
      {
        name: "Mounted Triangle",
        desc: `Der Mounted Triangle verbindet die Vorteile der Mount-Position mit der Kontrolle der Beine. 
        John Danaher beschreibt ihn als „Doppelkontrolle von Hals und Armen“. 
        Marcelo Garcia nutzte ihn kreativ, besonders aus Übergängen. 
        Joseph Chen erklärt, dass er biomechanisch fast auswegslos ist, wenn er einmal geschlossen ist. 
        Für Brown Belts ist er ein Lehrstück in Kontrolle und Isolation.`,
        followUps: ["Armbar", "Mounted Arm Triangle", "Back Take"]
      },
      {
        name: "Leg Drag to Back Take",
        desc: `Der Leg Drag ist ein fundamentaler Guard Pass, der direkt in Back Takes übergeht. 
        John Danaher sieht ihn als Paradebeispiel für „Guard Passing mit Richtungskontrolle“. 
        Marcelo Garcia nutzte den Leg Drag oft, um sofort den Rücken zu attackieren. 
        Joseph Chen erklärt, dass der Drag die Hüften blockiert und den Gegner zwingt, Rücken preiszugeben. 
        Für Brown Belts ist er ein strategisches Werkzeug, um Pässe direkt in Dominanz zu verwandeln.`,
        followUps: ["Back Control", "Bow and Arrow Choke", "Seatbelt Control"]
      },
      {
        name: "Knee Cut Pass Variations",
        desc: `Der Knee Cut Pass wird auf Brown Belt Level zur Plattform für Variationen. 
        John Danaher beschreibt ihn als biomechanisch effizient: Hüfte drückt durch, Beine werden neutralisiert. 
        Marcelo Garcia nutzte ihn oft, um Transitionen zu eröffnen. 
        Joseph Chen betont, dass der Pass verschiedene Winkel erlaubt – Inside Knee Cut, Over-Under-Kombinationen. 
        Für Brown Belts geht es darum, den Knee Cut dynamisch und variabel einzusetzen.`,
        followUps: ["Side Control", "Mount", "North-South"]
      },
      {
        name: "Turtle Attacks – Clock Choke",
        desc: `Die Turtle ist eine defensive Position, doch auf Brown Belt Level beginnt man, systematisch Angriffe gegen sie zu studieren. 
        John Danaher erklärt den Clock Choke als biomechanischen Hebel, der durch Rotation wirkt. 
        Marcelo Garcia griff häufig die Turtle an und entwickelte flüssige Übergänge. 
        Joseph Chen sieht die Turtle als „Halböffnung für Angriffe“. 
        Für Brown Belts geht es darum, die Defensive des Gegners in eine Plattform für Submissions umzuwandeln.`,
        followUps: ["Back Take", "Bow and Arrow", "Kimura Trap"]
      },
      {
        name: "Leg Entanglements – 80/20 Position",
        desc: `Die 80/20 Position ist eine Variation der Ashi-Garami-Systeme. 
        John Danaher erklärt sie als „kontrollierte Asymmetrie im Leg Lock Game“. 
        Marcelo Garcia war anfangs zurückhaltend, doch er erkannte ihren Wert. 
        Joseph Chen analysiert 80/20 als Position, die den Gegner zwingt, zwischen Verteidigung und Bewegung zu wählen. 
        Für Brown Belts ist sie der Übergang in das fortgeschrittene Leg Lock Game.`,
        followUps: ["Heel Hook", "Kneebar", "Sweep"]
      },
      {
        name: "RNC",
        desc: `Die Rear Naked Choke (Hadaka Jime) gilt nach Danaher als die zuverlässigste Submission im BJJ, da sie direkt die Blutzufuhr zum Gehirn unterbricht und nicht auf den Gi angewiesen ist. Sie ist das logische Endziel jeder Back-Control-Strategie.
Set-Up: Ausgangspunkt ist die Back Control mit Seatbelt oder Body Triangle. Das Prinzip lautet: erst Kontrolle, dann Submissionsarbeit. Entscheidend ist die Isolation des gegnerischen Oberkörpers – Hüften fixieren, Schultern kontrollieren, Kopf tief hinter seinem.
Mechanik: Der choking arm gleitet tief um den Hals des Gegners, Ellbogen zentriert unter dem Kinn. Der zweite Arm verstärkt die Struktur, indem er den eigenen Bizeps greift und die Hand hinter dem Kopf platziert. Danaher betont das Strukturprinzip: nicht Armkraft, sondern die isometrische Kraft einer geschlossenen Figur („short wedge, long wedge“) erzeugt die Choke.
Finish: Durch Zusammenziehen der Ellbogen, Brustdruck nach hinten und minimale Hüftstreckung wird der Hals von beiden Seiten komprimiert. Die Wirksamkeit entsteht durch präzisen Winkel und Körpereinsatz, nicht durch Quetschen. Sollte der Gegner die Choke verteidigen, integriert Danaher Übergänge in Short Choke, Bow & Arrow oder Arm-Traps, sodass die Angriffskette nie unterbrochen wird.
Die RNC ist damit nicht nur eine Submission, sondern das finale Ziel eines Back-Take-Systems: maximale Effizienz, minimale Exposition.`,
        followUps: ["RNC", "Back Take"]
      },
      {
        name: "Arm Triangle Variations",
        desc: `Der Arm Triangle (Kata Gatame) wird auf Brown Belt Level in verschiedenen Winkeln gespielt. 
        John Danaher beschreibt ihn als „Drosselung mit Schulter und Arm“. 
        Marcelo Garcia nutzte ihn oft aus der Mount oder Side Control. 
        Joseph Chen betont, dass er biomechanisch funktioniert, weil der eigene Arm wie eine Wand wirkt. 
        Für Brown Belts bedeutet das, Angriffe aus Top Control effizient zu variieren.`,
        followUps: ["Mounted Triangle", "Back Take", "North-South Choke"]
      },
      {
        name: "Over-Under Pass",
        desc: `Der Over-Under Pass ist ein klassischer Guard Pass. 
        John Danaher erklärt ihn als „Kombination aus Druck, Geduld und Struktur“. 
        Marcelo Garcia setzte ihn selten, aber effizient ein. 
        Joseph Chen sieht ihn als Paradebeispiel für Guard-Passing, das Kraft und Technik verbindet. 
        Für Brown Belts ist er ein Test für Ausdauer und Geduld.`,
        followUps: ["Side Control", "Mount", "North-South"]
      },
      {
        name: "Back Step Pass",
        desc: `Der Back Step Pass ist ein Guard Pass, der überraschend den Winkel ändert. 
        John Danaher beschreibt ihn als „geometrische Lösung für komplizierte Guards“. 
        Marcelo Garcia nutzte ihn als Überraschungsangriff. 
        Joseph Chen betont, dass der Schritt biomechanisch den Schwerpunkt verschiebt. 
        Für Brown Belts ist er ein Beispiel für Kreativität im Passing.`,
        followUps: ["Side Control", "North-South", "Back Take"]
      },
      {
        name: "Z-Guard to Knee Shield Attacks",
        desc: `Die Z-Guard (Knee Shield) ist eine halb offene Guard. 
        John Danaher erklärt, dass sie biomechanisch den Oberkörper blockiert. 
        Marcelo Garcia nutzte Knee Shield, um dynamische Angriffe zu starten. 
        Joseph Chen sieht sie als „Zwischenposition für Sweeps und Submissions“. 
        Für Brown Belts bedeutet das, Guards nicht statisch zu sehen, sondern als Plattform für Attack Chains.`,
        followUps: ["Omoplata", "Triangle", "Back Take"]
      },
      {
        name: "Mounted Armbar Variations",
        desc: `Der Armbar aus der Mount wird auf Brown Belt Level mit feinen Details gespielt. 
        John Danaher erklärt, dass der Schlüssel im Gewicht und in der Hüftkontrolle liegt. 
        Marcelo Garcia nutzte den Armbar oft als Transition. 
        Joseph Chen betont, dass der Armbar biomechanisch „Schulter gegen Ellenbogen“ ist. 
        Für Brown Belts geht es darum, den Armbar in Angriffsserien einzubetten.`,
        followUps: ["Triangle", "Omoplata", "Back Take"]
      }
    ]
  },
  black: {
    color: "#e5e7eb",
    techniques: [
      {
        name: "Cross Collar Choke Mastery",
        desc: `Der Cross Collar Choke, scheinbar eine einfache Weißgurt-Technik, wird auf Black Belt Level zu einem Meisterwerk an Detail und Präzision. 
        John Danaher betont, dass der Choke biomechanisch die perfekte Hebelwirkung zwischen Unterarmen, Schultern und Körperrotation ausnutzt. 
        Marcelo Garcia zeigte immer wieder, dass grundlegende Techniken auf höchstem Niveau durch Perfektion tödlich werden. 
        Joseph Chen würde analysieren, dass der Schlüssel in der Mikro-Anpassung von Handposition und Körperwinkel liegt. 
        Für Black Belts bedeutet der Cross Collar Choke nicht nur ein Submission-Move, sondern eine Lektion in Kontrolle, Timing und Finishing.`,
        followUps: ["Armbar", "Mounted Triangle", "Bow and Arrow"]
      },
      {
        name: "Leg Lock Integration – Inside Heel Hook",
        desc: `Auf Black Belt Level wird das Leg Lock Game voll integriert. 
        John Danaher machte die Inside Heel Hook zur zentralen Submission seines Systems. 
        Marcelo Garcia, der lange Leg Locks vermied, akzeptierte schließlich ihre strategische Bedeutung. 
        Joseph Chen erklärt den Heel Hook als biomechanisch „Knie- und Hüftzerstörer“, der maximale Kontrolle über den Unterkörper schafft. 
        Für Black Belts geht es darum, Leg Locks nicht isoliert, sondern als Teil von Guard-Ketten, Sweeps und Transitions einzusetzen.`,
        followUps: ["Ashi Garami", "Outside Heel Hook", "Back Take"]
      },
      {
        name: "Berimbolo Mastery",
        desc: `Der Berimbolo, auf niedrigeren Gürteln oft spielerisch geübt, wird auf Black Belt Level zu einem kompletten System. 
        John Danaher erklärt, dass er biomechanisch funktioniert, weil der Gegner gezwungen wird, seine Basis aufzugeben. 
        Marcelo Garcia selbst war skeptisch gegenüber dem Berimbolo, 
        doch er betonte, dass jeder Black Belt die Mechanik verstehen muss. 
        Joseph Chen sieht den Berimbolo als Paradebeispiel für „Position und Bewegung als Waffe“. 
        Auf höchstem Niveau dient er nicht nur dem Back Take, sondern auch als Sweep- und Transition-Plattform.`,
        followUps: ["Back Take", "Leg Drag", "Crab Ride"]
      },
      {
        name: "Deep Half Guard Transitions",
        desc: `Deep Half Guard ist eine Guard, die scheinbar defensive Natur hat, 
        doch auf Black Belt Level wird sie ein Offensivsystem. 
        John Danaher beschreibt Deep Half als „Biomechanik der Hebel gegen das ganze Gewicht des Gegners“. 
        Marcelo Garcia spielte Deep Half meisterhaft und zeigte, wie Sweeps und Back Takes daraus entstehen. 
        Joseph Chen betont, dass der Schlüssel im Timing des Untertauchens liegt. 
        Für Black Belts ist Deep Half eine Waffe, die den Gegner zwingt, Fehler in der Balance zu machen.`,
        followUps: ["Sweep", "Back Take", "X-Guard"]
      },
      {
        name: "Worm Guard Mastery",
        desc: `Die Worm Guard, oft auf Purple eingeführt, erreicht auf Black Belt Level ihre volle Komplexität. 
        John Danaher erklärt, dass der Kragen hier als „Biomechanisches Fesselwerkzeug“ dient. 
        Marcelo Garcia spielte sie kaum, respektierte aber ihren Wert. 
        Joseph Chen analysiert Worm Guard als ein System, das Gegner in eine statische Defensive zwingt. 
        Für Black Belts bedeutet es, den Gegner über mehrere Züge hinweg taktisch zu kontrollieren.`,
        followUps: ["Berimbolo", "Back Take", "Sweep"]
      },
      {
        name: "Smash Pass Mastery",
        desc: `Der Smash Pass ist ein Guard Pass, der Gegner erdrückt und immobilisiert. 
        John Danaher erklärt, dass der Schlüssel im Druck und im Blockieren der Hüfte liegt. 
        Marcelo Garcia nutzte Smash Passes gegen flexible Guards. 
        Joseph Chen betont, dass es ein Pass ist, der psychologische und physische Dominanz erzeugt. 
        Für Black Belts bedeutet er, dass Guard Passing nicht nur technisch, sondern auch mental eine Waffe ist.`,
        followUps: ["Side Control", "North-South", "Mount"]
      },
      {
        name: "Lapel Lasso Mastery",
        desc: `Die Kombination aus Lapel Control und Lasso Guard wird auf Black Belt Level zu einer nahezu unüberwindbaren Guard. 
        John Danaher erklärt sie als „Biomechanische Blockade gegen Bewegung“. 
        Marcelo Garcia sah sie als komplex, aber effektiv. 
        Joseph Chen betont die Vielseitigkeit: Sweeps, Submissions, Back Takes. 
        Für Black Belts bedeutet sie, den Gi selbst als Waffe vollständig auszuschöpfen.`,
        followUps: ["Omoplata", "Sweep", "Back Take"]
      },
      {
        name: "Back Attack Chains",
        desc: `Die Kunst des Rückenangriffs erreicht auf Black Belt Level ihre höchste Form. 
        John Danaher lehrt, dass Angriffe von hinten systematisch über Ketten erfolgen müssen: Chokes, Armlocks, Transitions. 
        Marcelo Garcia baute seine Karriere auf Back Attacks auf und zeigte, dass man unaufhaltsam werden kann, wenn man diese Phase meistert. 
        Joseph Chen erklärt, dass Back Attacks biomechanisch die asymmetrischste Form der Kontrolle sind. 
        Für Black Belts ist es Pflicht, Attack Chains vom Rücken nahtlos und ohne Pause auszuführen.`,
        followUps: ["Rear Naked Choke", "Bow and Arrow", "Armbar"]
      },
      {
        name: "Triangle Chains",
        desc: `Das Triangle wird auf Black Belt Level nicht als einzelne Submission gespielt, 
        sondern als Kette: Triangle → Omoplata → Armbar → Back Take. 
        John Danaher erklärt, dass das Triangle ein biomechanischer Käfig ist. 
        Marcelo Garcia nutzte es meisterhaft, oft als Übergang. 
        Joseph Chen betont die Bedeutung des „Angriffskreislaufs“. 
        Für Black Belts bedeutet es, Submissions nicht als Endpunkte, sondern als offene Systeme zu spielen.`,
        followUps: ["Omoplata", "Armbar", "Back Take"]
      },
      {
        name: "Double Under Pass Mastery",
        desc: `Der Double Under Pass ist einer der fundamentalsten Guard Passes, 
        doch auf Black Belt Level wird er durch Feindetails perfektioniert. 
        John Danaher erklärt ihn als „Biomechanik der Hebel über Beine und Hüfte“. 
        Marcelo Garcia nutzte ihn als Drill für Kontrolle. 
        Joseph Chen betont, dass das Ziel im maximalen Druck auf den Gegner liegt. 
        Für Black Belts ist der Pass eine Lektion in Präzision.`,
        followUps: ["Side Control", "Mount", "North-South"]
      },
      {
        name: "Leg Lock Chains – Saddle Position",
        desc: `Die Saddle Position (Inside Sankaku) ist die dominierende Leg Lock Position auf Black Belt Level. 
        John Danaher beschreibt sie als „ultimative Bein-Kontrolle“. 
        Marcelo Garcia akzeptierte ihre Stärke. 
        Joseph Chen erklärt, dass Saddle die Beine komplett blockiert und Submissions unvermeidbar macht. 
        Für Black Belts bedeutet es, Leg Locks in systematische Ketten einzubauen.`,
        followUps: ["Inside Heel Hook", "Outside Heel Hook", "Back Take"]
      },
      {
        name: "Wrist Locks",
        desc: `Wrist Locks, oft unterschätzt, werden auf Black Belt Level eine ernsthafte Bedrohung. 
        John Danaher erklärt, dass sie biomechanisch extrem schnell wirken. 
        Marcelo Garcia nutzte sie selten, aber mit Effekt. 
        Joseph Chen betont, dass sie als Überraschungssubmission wirken. 
        Für Black Belts geht es darum, Wrist Locks subtil und intelligent in Ketten einzubauen.`,
        followUps: ["Armbar", "Kimura", "Omoplata"]
      },
      {
        name: "Pressure Passing Chains",
        desc: `Pressure Passing wird auf Black Belt Level zu einem kompletten System. 
        John Danaher erklärt, dass Druck biomechanisch die effektivste Form von Kontrolle ist. 
        Marcelo Garcia kombinierte Druck mit Mobilität. 
        Joseph Chen betont die Wichtigkeit der Atemkontrolle – Druck zwingt Gegner zur Panik. 
        Für Black Belts ist es die Kunst, Pässe nicht einzeln, sondern in Ketten von Druck und Übergängen zu spielen.`,
        followUps: ["Side Control", "Mount", "North-South"]
      },
      {
        name: "Transition Mastery – Guard to Submission",
        desc: `Auf Black Belt Level verschwimmt die Grenze zwischen Position und Submission. 
        John Danaher erklärt, dass jeder Positionswechsel ein potentieller Submission-Einstieg ist. 
        Marcelo Garcia lebte dieses Prinzip in seinen Kämpfen. 
        Joseph Chen nennt es „kontinuierliche Offensive“. 
        Für Black Belts ist das Ziel, dass jede Bewegung Bedrohung ausstrahlt.`,
        followUps: ["Armbar", "Triangle", "Back Take"]
      },
      {
        name: "Systems Thinking in BJJ",
        desc: `Das ultimative Black Belt Level ist nicht eine einzelne Technik, sondern das Denken in Systemen. 
        John Danaher erklärt, dass Jiu-Jitsu in Subsysteme zerfällt: Guard, Passing, Submissions, Escapes. 
        Marcelo Garcia zeigt, dass jedes System mit Einfachheit dominiert werden kann. 
        Joseph Chen analysiert, dass Systeme durch Prinzipien verbunden sind. 
        Für Black Belts bedeutet es, nicht mehr Technik für Technik zu trainieren, 
        sondern Systeme als Gesamtarchitektur zu begreifen.`,
        followUps: ["Alle Guards", "Alle Submissions", "Transitions"]
      }
    ]
  }
};
