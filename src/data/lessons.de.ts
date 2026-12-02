import type { ContentBlock, Lesson } from "./lessons";

const translations: Record<string, string> = {
  "What is a computer network?": "Was ist ein Computernetzwerk?",
  "Networking essentials": "Grundlagen der Netzwerktechnik",
  "Understand what a network is, why we build one, and how devices exchange information.":
    "Erfahre, was ein Netzwerk ist, warum wir es einrichten und wie Geräte Informationen austauschen.",
  "Network types & topologies": "Netzwerktypen und Topologien",
  "Learn the difference between LAN, WAN and WLAN, and recognise common network layouts.":
    "Lerne die Unterschiede zwischen LAN, WAN und WLAN kennen und erkenne gängige Netzwerkstrukturen.",
  "Network devices": "Netzwerkgeräte",
  "Identify the job of a switch, router, access point, modem, firewall and network adapter.":
    "Lerne die Aufgaben von Switch, Router, Access Point, Modem, Firewall und Netzwerkadapter kennen.",
  "Cables & transmission media": "Kabel und Übertragungsmedien",
  "Explore Ethernet copper, fibre optics, wireless links and the basics of structured cabling.":
    "Entdecke Ethernet über Kupfer, Glasfaser, Funkverbindungen und die Grundlagen strukturierter Verkabelung.",
  "Addressing & local delivery": "Adressierung und lokale Übertragung",
  "Ethernet & MAC addresses": "Ethernet und MAC-Adressen",
  "See how Ethernet frames move across a LAN and what a MAC address represents.":
    "Erfahre, wie Ethernet-Frames durch ein LAN übertragen werden und wofür eine MAC-Adresse steht.",
  "IPv4 addressing": "IPv4-Adressierung",
  "Understand IP addresses, private ranges, public addresses and the default gateway.":
    "Verstehe IP-Adressen, private und öffentliche Adressbereiche sowie das Standardgateway.",
  "Subnet masks & CIDR": "Subnetzmasken und CIDR",
  "Learn how subnet masks divide IP addresses into network and host portions.":
    "Lerne, wie Subnetzmasken IP-Adressen in Netzwerk- und Hostanteile aufteilen.",
  "DHCP & ARP": "DHCP und ARP",
  "See how devices receive IP settings automatically and find local MAC addresses.":
    "Erfahre, wie Geräte automatisch IP-Einstellungen erhalten und lokale MAC-Adressen ermitteln.",
  "Protocols & services": "Protokolle und Dienste",
  "OSI & TCP/IP models": "OSI- und TCP/IP-Modelle",
  "Use networking layers to understand where protocols and troubleshooting fit.":
    "Nutze die Netzwerkschichten, um Protokolle einzuordnen und Fehler systematisch zu suchen.",
  "TCP, UDP & port numbers": "TCP, UDP und Portnummern",
  "Understand transport protocols, connection behaviour and the meaning of ports.":
    "Verstehe Transportprotokolle, Verbindungsverhalten und die Bedeutung von Ports.",
  "DNS: names to IP addresses": "DNS: Von Namen zu IP-Adressen",
  "Follow a DNS lookup and learn why domain names need a distributed naming system.":
    "Verfolge eine DNS-Abfrage und erfahre, warum Domainnamen ein verteiltes Namenssystem benötigen.",
  "What happens when you open a website?":
    "Was passiert, wenn du eine Website öffnest?",
  "Connect the concepts: DNS, routing, TCP, TLS and HTTP in one practical flow.":
    "Verbinde die Konzepte DNS, Routing, TCP, TLS und HTTP zu einem praxisnahen Ablauf.",
  "Practical networking": "Netzwerktechnik in der Praxis",
  "Basic troubleshooting tools": "Grundlegende Werkzeuge zur Fehlersuche",
  "Build a repeatable troubleshooting routine with ipconfig, ping, tracert and nslookup.":
    "Entwickle mit ipconfig, ping, tracert und nslookup einen wiederholbaren Ablauf zur Fehlersuche.",
  "Network security basics": "Grundlagen der Netzwerksicherheit",
  "Get familiar with segmentation, firewalls, secure Wi-Fi and everyday defensive practices.":
    "Lerne Netzsegmentierung, Firewalls, sicheres WLAN und grundlegende Schutzmaßnahmen kennen.",
  "Putting it all together": "Alles zusammenführen",
  "Walk through a small office network and connect the concepts you have learned.":
    "Gehe ein kleines Büronetzwerk durch und verknüpfe die bisher gelernten Konzepte.",
  "6 min read": "6 Min. Lesezeit",
  "7 min read": "7 Min. Lesezeit",
  "8 min read": "8 Min. Lesezeit",
  "9 min read": "9 Min. Lesezeit",
  "10 min read": "10 Min. Lesezeit",

  "A computer network is a group of two or more devices connected so they can exchange data and share resources. Those devices might be laptops, phones, printers, servers, cameras, or even sensors. The connection can use copper cable, fibre-optic cable, radio waves, or a combination of them.":
    "Ein Computernetzwerk besteht aus mindestens zwei verbundenen Geräten, die Daten austauschen und Ressourcen gemeinsam nutzen können. Dazu gehören etwa Laptops, Smartphones, Drucker, Server, Kameras oder Sensoren. Die Verbindung erfolgt über Kupferkabel, Glasfaser, Funkwellen oder eine Kombination dieser Medien.",
  "Network switches and organised Ethernet cabling in a server rack":
    "Netzwerk-Switches und ordentlich verlegte Ethernet-Kabel in einem Serverschrank",
  "A network rack: switches and structured cabling help connect devices across an organisation.":
    "Ein Netzwerkschrank: Switches und strukturierte Verkabelung verbinden die Geräte einer Organisation.",
  "Image: Logtech networking services": "Bild: Netzwerkdienste von Logtech",
  "Why connect devices?": "Warum Geräte verbinden?",
  "Networks make it possible to share files, use a central printer, access applications hosted on a server, communicate with other people, and reach services on the internet. In a business, networking also makes it easier to manage devices, apply security rules, and keep services available.":
    "Netzwerke ermöglichen es, Dateien gemeinsam zu nutzen, einen zentralen Drucker zu verwenden, auf Anwendungen eines Servers zuzugreifen, miteinander zu kommunizieren und Internetdienste aufzurufen. In Unternehmen erleichtern sie außerdem die Verwaltung von Geräten, die Durchsetzung von Sicherheitsregeln und den zuverlässigen Betrieb von Diensten.",
  "Resource sharing — several people can use the same printer, storage system, or application.":
    "Gemeinsame Ressourcen – mehrere Personen können denselben Drucker, Speicher oder dieselbe Anwendung verwenden.",
  "Communication — email, messaging, voice and video calls depend on networks.":
    "Kommunikation – E-Mail, Nachrichten sowie Sprach- und Videoanrufe benötigen Netzwerke.",
  "Central management — administrators can manage users, devices, updates and access in one place.":
    "Zentrale Verwaltung – Administratoren können Benutzer, Geräte, Aktualisierungen und Zugriffsrechte an einem Ort verwalten.",
  "Access to services — clients can request websites, files, databases and other services from servers.":
    "Zugriff auf Dienste – Clients können bei Servern Websites, Dateien, Datenbanken und weitere Dienste anfordern.",
  "The basic idea: send and receive": "Das Grundprinzip: senden und empfangen",
  "Most network communication follows a client–server or peer-to-peer pattern. A client requests something; a server or another device responds. For example, when you open a website, your browser sends a request to a web server and then receives the data needed to display the page.":
    "Die meisten Netzwerkverbindungen folgen dem Client-Server- oder dem Peer-to-Peer-Prinzip. Ein Client stellt eine Anfrage, und ein Server oder ein anderes Gerät antwortet. Öffnest du beispielsweise eine Website, sendet dein Browser eine Anfrage an einen Webserver und erhält anschließend die Daten, die zum Anzeigen der Seite nötig sind.",
  "Think in layers": "Denke in Schichten",
  "When a connection fails, ask which part might be broken: the cable or Wi-Fi link, the local network, IP configuration, name resolution, or the application itself. This layered way of thinking is useful throughout networking.":
    "Wenn eine Verbindung ausfällt, prüfe, welcher Teil betroffen sein könnte: das Kabel oder WLAN, das lokale Netzwerk, die IP-Konfiguration, die Namensauflösung oder die Anwendung selbst. Diese schrittweise Betrachtung hilft bei vielen Problemen in der Netzwerktechnik.",
  "A small office example": "Beispiel: ein kleines Büro",
  "Imagine five workstations, one shared printer and a file server. Each endpoint connects to a switch. The switch provides connectivity inside the local network. A router connects that local network to other networks, such as the internet. A wireless access point can provide Wi-Fi for laptops and phones.":
    "Stell dir fünf Arbeitsplätze, einen gemeinsam genutzten Drucker und einen Dateiserver vor. Jeder Endpunkt ist mit einem Switch verbunden, der die Kommunikation im lokalen Netzwerk ermöglicht. Ein Router verbindet dieses Netzwerk mit anderen Netzen, zum Beispiel dem Internet. Ein WLAN-Access-Point stellt die Verbindung für Laptops und Smartphones bereit.",
  "A network connects devices so they can exchange data and share resources.":
    "Ein Netzwerk verbindet Geräte, damit sie Daten austauschen und Ressourcen gemeinsam nutzen können.",
  "Networks can be wired, wireless, or a mixture of both.":
    "Netzwerke können kabelgebunden, drahtlos oder eine Kombination aus beidem sein.",
  "Clients request services; servers provide them.":
    "Clients fordern Dienste an, Server stellen sie bereit.",
  "Switches connect devices locally, while routers connect different networks.":
    "Switches verbinden Geräte innerhalb eines Netzes, Router verbinden unterschiedliche Netzwerke.",

  "Networks are often described by the area they cover or by the way devices are arranged. These labels help you talk about the scope and design of a network.":
    "Netzwerke werden häufig nach ihrer räumlichen Ausdehnung oder der Anordnung ihrer Geräte beschrieben. Diese Begriffe helfen dabei, Umfang und Aufbau eines Netzwerks einzuordnen.",
  "Common network types": "Gängige Netzwerktypen",
  Type: "Typ",
  Meaning: "Bedeutung",
  "Typical example": "Typisches Beispiel",
  "Local Area Network": "Lokales Netzwerk",
  "A home, office or school network": "Ein Heim-, Büro- oder Schulnetzwerk",
  "Wireless LAN": "Drahtloses LAN",
  "A Wi-Fi network in a building": "Ein WLAN in einem Gebäude",
  "Wide Area Network": "Weitverkehrsnetz",
  "A company connecting offices across cities":
    "Ein Unternehmen verbindet Standorte in verschiedenen Städten",
  "Personal Area Network": "Persönliches Netzwerk",
  "Bluetooth between a phone and earbuds":
    "Bluetooth-Verbindung zwischen Smartphone und Ohrhörern",
  "Metropolitan Area Network": "Stadtnetz",
  "A network spanning a city or campus area":
    "Ein Netzwerk, das eine Stadt oder einen Campus abdeckt",
  "The internet is not one LAN": "Das Internet ist kein einzelnes LAN",
  "The internet is a global network of interconnected networks. A home LAN normally reaches it through a router and an internet service provider (ISP).":
    "Das Internet ist ein weltweiter Verbund miteinander verbundener Netzwerke. Ein Heimnetzwerk erreicht es normalerweise über einen Router und einen Internetanbieter (ISP).",
  "Network topology": "Netzwerktopologie",
  "A topology describes how network devices and links are arranged. The physical topology is the actual cabling or radio layout; the logical topology describes how data flows.":
    "Eine Topologie beschreibt, wie Netzwerkgeräte und Verbindungen angeordnet sind. Die physische Topologie zeigt die tatsächliche Verkabelung oder Funkverbindung; die logische Topologie beschreibt den Datenfluss.",
  "Star — endpoints connect to a central switch or access point. It is common in modern Ethernet LANs and straightforward to troubleshoot.":
    "Stern – Endgeräte sind mit einem zentralen Switch oder Access Point verbunden. Diese Struktur ist in modernen Ethernet-LANs verbreitet und lässt sich leicht untersuchen.",
  "Bus — devices share one main cable. It is mainly of historical interest for classic Ethernet.":
    "Bus – Geräte nutzen eine gemeinsame Hauptleitung. Diese Struktur ist heute vor allem bei älteren Ethernet-Netzen von Bedeutung.",
  "Ring — each device connects to two neighbours, forming a loop. Some technologies use rings for resilience.":
    "Ring – jedes Gerät ist mit zwei Nachbarn verbunden, sodass ein geschlossener Kreis entsteht. Manche Technologien nutzen Ringe für eine höhere Ausfallsicherheit.",
  "Mesh — devices have multiple paths between them. This can improve availability but adds cost and complexity.":
    "Vermascht – zwischen Geräten gibt es mehrere mögliche Wege. Das kann die Verfügbarkeit erhöhen, verursacht aber zusätzliche Kosten und Komplexität.",
  "Why topology matters": "Warum die Topologie wichtig ist",
  "Topology affects performance, cost, expansion and fault isolation. In a star network, one endpoint cable failure normally affects just that endpoint. If the central switch fails, however, many connected devices can lose access. Network designers think about these failure points when planning infrastructure.":
    "Die Topologie beeinflusst Leistung, Kosten, Erweiterbarkeit und Fehlersuche. Fällt in einem Sternnetz ein Kabel zu einem Endgerät aus, ist normalerweise nur dieses Gerät betroffen. Versagt dagegen der zentrale Switch, können viele angeschlossene Geräte den Zugriff verlieren. Bei der Planung berücksichtigen Netzwerkdesigner solche möglichen Ausfälle.",
  "LAN describes a local network; WAN connects networks over larger areas.":
    "LAN bezeichnet ein lokales Netzwerk; ein WAN verbindet Netze über größere Entfernungen.",
  "WLAN is a wireless local area network.":
    "Ein WLAN ist ein drahtloses lokales Netzwerk.",
  "Star is a common physical layout for Ethernet LANs.":
    "Die Sternstruktur ist ein verbreiteter physischer Aufbau für Ethernet-LANs.",
  "A topology influences reliability, scalability and troubleshooting.":
    "Die Topologie beeinflusst Zuverlässigkeit, Erweiterbarkeit und Fehlersuche.",

  "A network is made of endpoints and infrastructure. The devices below perform different jobs, even though consumer routers often combine several functions in one box.":
    "Ein Netzwerk besteht aus Endgeräten und Infrastruktur. Die folgenden Geräte übernehmen unterschiedliche Aufgaben, auch wenn Heimrouter oft mehrere Funktionen in einem Gerät vereinen.",
  "Switch: connect devices in a LAN": "Switch: Geräte in einem LAN verbinden",
  "An Ethernet switch connects devices within the same local network. It learns which MAC addresses are reachable through each port and forwards Ethernet frames toward the correct destination port. This avoids sending every frame to every device, as a traditional hub would.":
    "Ein Ethernet-Switch verbindet Geräte innerhalb desselben lokalen Netzwerks. Er merkt sich, welche MAC-Adressen über welchen Port erreichbar sind, und leitet Ethernet-Frames gezielt an den passenden Anschluss weiter. Anders als ein klassischer Hub sendet er daher nicht jeden Frame an alle Geräte.",
  "Router: connect different networks":
    "Router: unterschiedliche Netzwerke verbinden",
  "A router forwards IP packets between networks. Your home router commonly connects your private home network to your ISP. It may also provide DHCP, NAT, firewalling and Wi-Fi, but those are additional functions rather than the definition of routing.":
    "Ein Router leitet IP-Pakete zwischen Netzwerken weiter. Ein Heimrouter verbindet üblicherweise das private Heimnetz mit dem Internetanbieter. Er kann zusätzlich DHCP, NAT, Firewall-Funktionen und WLAN bereitstellen; diese Funktionen gehören jedoch nicht zur eigentlichen Aufgabe des Routings.",
  "Wireless access point (AP)": "Drahtloser Access Point (AP)",
  "An access point allows Wi-Fi devices to join a network. In a typical setup, the AP bridges wireless clients onto the wired LAN. Multiple access points can provide coverage across a building.":
    "Ein Access Point ermöglicht WLAN-Geräten den Zugang zu einem Netzwerk. In einer typischen Installation bindet er drahtlose Clients in das kabelgebundene LAN ein. Mehrere Access Points können gemeinsam ein ganzes Gebäude abdecken.",
  "Other common equipment": "Weitere verbreitete Geräte",
  Device: "Gerät",
  "Main role": "Hauptaufgabe",
  "Modem / ONT": "Modem / ONT",
  Firewall: "Firewall",
  NIC: "Netzwerkkarte (NIC)",
  Server: "Server",
  "Patch panel": "Patchpanel",
  "Terminates the ISP access technology, such as cable, DSL or fibre.":
    "Stellt den Übergang zur Anschlusstechnik des Internetanbieters her, etwa Kabel, DSL oder Glasfaser.",
  "Allows or blocks traffic according to security rules.":
    "Erlaubt oder blockiert Datenverkehr anhand von Sicherheitsregeln.",
  "Network Interface Card/controller; gives a device a wired or wireless network interface.":
    "Netzwerkkarte oder -controller; stellt einem Gerät eine kabelgebundene oder drahtlose Netzwerkschnittstelle bereit.",
  "Provides a service or resource to other devices, such as files, DNS or websites.":
    "Stellt anderen Geräten einen Dienst oder eine Ressource bereit, zum Beispiel Dateien, DNS oder Websites.",
  "Organises building cabling and makes it easier to connect cable runs to switch ports.":
    "Ordnet die Gebäudeverkabelung und erleichtert den Anschluss der Leitungen an Switch-Ports.",
  "Network switches mounted in a rack and connected with Ethernet patch cables":
    "In einem Schrank montierte Netzwerk-Switches mit Ethernet-Patchkabeln",
  "Switches provide multiple Ethernet ports for wired devices and other network equipment.":
    "Switches bieten mehrere Ethernet-Ports für kabelgebundene Geräte und weitere Netzwerktechnik.",
  "Interview-ready distinction": "Wichtiger Unterschied für Gespräche",
  "A switch connects devices within a network; a router connects different networks. This is one of the most important distinctions to understand as a networking beginner.":
    "Ein Switch verbindet Geräte innerhalb eines Netzwerks, ein Router verbindet unterschiedliche Netzwerke. Diesen Unterschied sollten Einsteiger in der Netzwerktechnik unbedingt kennen.",
  "A switch forwards frames within a LAN using MAC address information.":
    "Ein Switch leitet Frames innerhalb eines LANs anhand von MAC-Adressen weiter.",
  "A router forwards IP packets between networks.":
    "Ein Router leitet IP-Pakete zwischen Netzwerken weiter.",
  "An access point connects Wi-Fi clients to a network.":
    "Ein Access Point verbindet WLAN-Clients mit einem Netzwerk.",
  "Consumer gateway devices often combine several networking functions.":
    "Heimrouter vereinen häufig mehrere Netzwerkfunktionen.",

  "A network needs a medium to carry signals. The medium can be electrical signals over copper, light through optical fibre, or radio waves through the air. The choice affects distance, speed, cost and resistance to interference.":
    "Ein Netzwerk benötigt ein Medium zur Übertragung von Signalen. Das können elektrische Signale in Kupferkabeln, Lichtimpulse in Glasfasern oder Funkwellen sein. Die Wahl beeinflusst Reichweite, Geschwindigkeit, Kosten und Störanfälligkeit.",
  "Twisted-pair Ethernet": "Ethernet über Twisted-Pair-Kabel",
  "Ethernet cable connector beside a cutaway view of fibre optic cable strands":
    "Ethernet-Stecker neben einer Schnittdarstellung der Glasfasern",
  "Copper Ethernet and fibre-optic media carry signals in different ways.":
    "Kupfer-Ethernet und Glasfaser übertragen Signale auf unterschiedliche Weise.",
  "Image: EServer, Ethernet cable or fibre?":
    "Bild: EServer, Ethernet-Kabel oder Glasfaser?",
  "Most office Ethernet connections use twisted-pair copper cable terminated with 8P8C modular connectors, often casually called RJ45. The pairs are twisted to help reduce electromagnetic interference and crosstalk. Common cable categories include Cat5e, Cat6 and Cat6A.":
    "Die meisten Ethernet-Verbindungen im Büro nutzen verdrillte Kupferadern mit 8P8C-Modularsteckern, die oft umgangssprachlich RJ45-Stecker heißen. Die Verdrillung verringert elektromagnetische Störungen und Übersprechen. Verbreitete Kabelkategorien sind Cat5e, Cat6 und Cat6A.",
  "Cat5e commonly supports 1 Gbit/s Ethernet up to 100 metres in a compliant installation.":
    "Cat5e unterstützt bei fachgerechter Installation üblicherweise 1 Gbit/s über bis zu 100 Meter.",
  "Cat6 can support 10 Gbit/s over shorter distances (up to 55 metres under specified conditions).":
    "Cat6 kann über kürzere Strecken 10 Gbit/s unterstützen – unter bestimmten Bedingungen bis zu 55 Meter.",
  "Cat6A is designed to support 10 Gbit/s up to 100 metres.":
    "Cat6A ist für 10 Gbit/s über bis zu 100 Meter ausgelegt.",
  "Good installation practices matter: avoid sharp bends, excessive pulling force and untidy termination.":
    "Eine fachgerechte Installation ist wichtig: Vermeide enge Knicke, zu starken Zug und unsaubere Anschlüsse.",
  "Fibre-optic cable": "Glasfaserkabel",
  "Fibre carries information as pulses of light. It is useful for high bandwidth and longer distances, and it is not affected by electromagnetic interference in the same way as copper. Single-mode fibre is commonly used for longer distances; multimode fibre is often used within buildings and data centres.":
    "Glasfasern übertragen Informationen als Lichtimpulse. Sie eignen sich für hohe Bandbreiten und größere Entfernungen und sind nicht in derselben Weise von elektromagnetischen Störungen betroffen wie Kupfer. Singlemode-Fasern werden häufig über größere Strecken eingesetzt, Multimode-Fasern oft in Gebäuden und Rechenzentren.",
  "Wireless transmission": "Drahtlose Übertragung",
  "Wi-Fi uses radio frequencies to connect devices without a physical cable. It is convenient and supports mobility, but radio performance depends on distance, walls, interference, channel use and the capabilities of both access point and client.":
    "WLAN verbindet Geräte über Funkfrequenzen ohne physisches Kabel. Das ist praktisch und ermöglicht Mobilität. Die Funkqualität hängt jedoch von Entfernung, Wänden, Störungen, Kanalbelegung und den Fähigkeiten des Access Points und des Clients ab.",
  "Link speed is not the same as internet speed":
    "Verbindungsgeschwindigkeit ist nicht gleich Internetgeschwindigkeit",
  "A 1 Gbit/s Ethernet link describes the negotiated speed between two interfaces. Your internet throughput may be lower because of your ISP plan, congestion, server capacity, Wi-Fi conditions or other bottlenecks.":
    "Eine Ethernet-Verbindung mit 1 Gbit/s bezeichnet die ausgehandelte Geschwindigkeit zwischen zwei Schnittstellen. Die tatsächliche Internetdatenrate kann wegen deines Tarifs, Netzüberlastung, Serverkapazität, WLAN-Bedingungen oder anderer Engpässe niedriger sein.",
  "Copper Ethernet is common for endpoint connections.":
    "Kupfer-Ethernet wird häufig für Endgeräteverbindungen verwendet.",
  "Fibre is well suited to high bandwidth and longer distances.":
    "Glasfaser eignet sich besonders für hohe Bandbreiten und größere Entfernungen.",
  "Wi-Fi uses radio and is affected by the environment.":
    "WLAN nutzt Funk und wird durch die Umgebung beeinflusst.",
  "Cable category, distance and installation quality influence performance.":
    "Kabelkategorie, Entfernung und Installationsqualität beeinflussen die Leistung.",

  "Ethernet is a family of technologies used to create wired local area networks. At the data-link layer, Ethernet carries frames between interfaces on the same local link or LAN segment.":
    "Ethernet umfasst Technologien zum Aufbau kabelgebundener lokaler Netzwerke. Auf der Sicherungsschicht überträgt Ethernet Frames zwischen Schnittstellen derselben lokalen Verbindung oder desselben LAN-Segments.",
  "What is a MAC address?": "Was ist eine MAC-Adresse?",
  "A MAC address identifies a network interface at the data-link layer. A common Ethernet MAC address is 48 bits long and is usually written as six hexadecimal pairs, for example 00:1A:2B:3C:4D:5E. The first part is typically associated with the manufacturer assignment, while the remaining part identifies the interface within that assignment.":
    "Eine MAC-Adresse kennzeichnet eine Netzwerkschnittstelle auf der Sicherungsschicht. Eine übliche Ethernet-MAC-Adresse ist 48 Bit lang und wird meist als sechs hexadezimale Zahlenpaare geschrieben, zum Beispiel 00:1A:2B:3C:4D:5E. Der erste Teil ist normalerweise dem Hersteller zugeordnet, der übrige Teil kennzeichnet die Schnittstelle innerhalb dieses Bereichs.",
  "Example MAC address": "Beispiel für eine MAC-Adresse",
  "Six hexadecimal octets (48 bits) separated by colons.":
    "Sechs durch Doppelpunkte getrennte hexadezimale Oktette (48 Bit).",
  "Frames and switching": "Frames und Switching",
  "An Ethernet frame contains source and destination MAC addresses plus a payload and error-detection information. When a frame reaches a switch, the switch can learn the source MAC address on the incoming port. It then uses its MAC address table to decide where to forward frames for known destinations.":
    "Ein Ethernet-Frame enthält Quell- und Ziel-MAC-Adresse sowie Nutzdaten und Informationen zur Fehlererkennung. Erreicht ein Frame einen Switch, lernt dieser die Quell-MAC-Adresse am Eingangsport. Anhand seiner MAC-Adresstabelle entscheidet er anschließend, wohin Frames für bekannte Ziele weitergeleitet werden.",
  "A device sends a frame": "Ein Gerät sendet einen Frame",
  "The Ethernet frame includes the sender’s source MAC and the intended destination MAC.":
    "Der Ethernet-Frame enthält die Quell-MAC-Adresse des Senders und die MAC-Adresse des vorgesehenen Ziels.",
  "The switch learns": "Der Switch lernt die Adresse",
  "The switch records that the source MAC address is reachable through the port where the frame arrived.":
    "Der Switch speichert, dass die Quell-MAC-Adresse über den Port erreichbar ist, an dem der Frame eingetroffen ist.",
  "The switch forwards": "Der Switch leitet weiter",
  "If the destination MAC is known, the switch forwards the frame to the associated port. If unknown, it floods the frame within the VLAN (except the incoming port).":
    "Ist die Ziel-MAC-Adresse bekannt, leitet der Switch den Frame an den zugehörigen Port weiter. Ist sie unbekannt, sendet er den Frame an alle Ports desselben VLANs außer an den Eingangsport.",
  "MAC vs IP": "MAC-Adresse und IP-Adresse",
  "A MAC address is used for local link delivery; an IP address provides logical addressing that can work across multiple networks. They solve different problems and are both important.":
    "Eine MAC-Adresse dient der Übertragung innerhalb einer lokalen Verbindung. Eine IP-Adresse ermöglicht logische Adressierung über mehrere Netzwerke hinweg. Beide lösen unterschiedliche Aufgaben und sind wichtig.",
  "Ethernet sends data in frames.": "Ethernet überträgt Daten in Frames.",
  "A MAC address identifies a network interface on a local link.":
    "Eine MAC-Adresse kennzeichnet eine Netzwerkschnittstelle auf einer lokalen Verbindung.",
  "Switches learn MAC-to-port mappings dynamically.":
    "Switches lernen dynamisch, welche MAC-Adressen über welche Ports erreichbar sind.",
  "MAC addressing and IP addressing are complementary, not competing.":
    "MAC- und IP-Adressierung ergänzen sich; sie konkurrieren nicht miteinander.",

  "An Internet Protocol (IP) address is a logical address assigned to a network interface. Routers use destination IP addresses to forward packets toward other networks. IPv4 addresses are 32 bits long and are usually written as four decimal numbers separated by dots.":
    "Eine Internet-Protocol-Adresse (IP-Adresse) ist eine logische Adresse, die einer Netzwerkschnittstelle zugewiesen wird. Router verwenden die Ziel-IP-Adresse, um Pakete an andere Netzwerke weiterzuleiten. IPv4-Adressen sind 32 Bit lang und werden üblicherweise als vier durch Punkte getrennte Dezimalzahlen geschrieben.",
  "Example IPv4 address": "Beispiel für eine IPv4-Adresse",
  "Four octets; each is in the range 0–255.":
    "Vier Oktette; jedes liegt im Bereich von 0 bis 255.",
  "Network portion and host portion": "Netzwerk- und Hostanteil",
  "An IPv4 address is interpreted together with a subnet mask or prefix length. That tells a device which bits identify the network and which bits identify a host within that network. Two devices in the same subnet can normally communicate directly at the IP layer; communication with a different subnet requires a router.":
    "Eine IPv4-Adresse wird zusammen mit einer Subnetzmaske oder Präfixlänge ausgewertet. Sie gibt an, welche Bits das Netzwerk und welche Bits einen Host in diesem Netzwerk kennzeichnen. Zwei Geräte desselben Subnetzes können normalerweise direkt auf IP-Ebene kommunizieren. Für die Verbindung zu einem anderen Subnetz ist ein Router nötig.",
  "Private IPv4 ranges": "Private IPv4-Adressbereiche",
  Range: "Bereich",
  "Common use": "Typische Verwendung",
  "Large private networks (10.0.0.0/8)": "Große private Netzwerke (10.0.0.0/8)",
  "Private networks (172.16.0.0/12)": "Private Netzwerke (172.16.0.0/12)",
  "Common home and small-office networks (192.168.0.0/16)":
    "Häufig in Heim- und kleinen Büronetzwerken (192.168.0.0/16)",
  "Private addresses are not routed directly across the public internet. A home router often uses Network Address Translation (NAT) to allow multiple private devices to share a public IPv4 address.":
    "Private Adressen werden nicht direkt über das öffentliche Internet weitergeleitet. Ein Heimrouter verwendet häufig Network Address Translation (NAT), damit mehrere private Geräte eine öffentliche IPv4-Adresse gemeinsam nutzen können.",
  "The default gateway": "Das Standardgateway",
  "The default gateway is the router interface a device uses when it needs to reach an IP destination outside its own subnet. If the gateway is missing or incorrect, a computer may still communicate with nearby devices but fail to reach other networks.":
    "Das Standardgateway ist die Routerschnittstelle, über die ein Gerät IP-Ziele außerhalb des eigenen Subnetzes erreicht. Fehlt das Gateway oder ist es falsch eingestellt, kann ein Computer möglicherweise noch mit Geräten in der Nähe kommunizieren, aber keine anderen Netzwerke erreichen.",
  "A practical way to remember it": "Eine praktische Eselsbrücke",
  "Your IP address says where your device belongs logically. Your subnet mask says which destinations are local. Your default gateway is where traffic goes when the destination is not local.":
    "Die IP-Adresse gibt an, wo dein Gerät logisch eingeordnet ist. Die Subnetzmaske zeigt, welche Ziele lokal sind. Ist das Ziel nicht lokal, wird der Datenverkehr an das Standardgateway gesendet.",
  "IPv4 addresses are 32-bit logical addresses.":
    "IPv4-Adressen sind 32 Bit lange logische Adressen.",
  "An address must be interpreted with its subnet mask or prefix.":
    "Eine Adresse muss zusammen mit ihrer Subnetzmaske oder ihrem Präfix ausgewertet werden.",
  "Private IPv4 ranges are used inside private networks.":
    "Private IPv4-Bereiche werden in privaten Netzwerken verwendet.",
  "The default gateway forwards traffic to destinations outside the local subnet.":
    "Das Standardgateway leitet Datenverkehr zu Zielen außerhalb des lokalen Subnetzes weiter.",

  "Subnetting divides an IP address space into smaller networks. It helps organise devices, limit broadcast domains, use address space efficiently and apply different network policies to different groups.":
    "Subnetting teilt einen IP-Adressraum in kleinere Netzwerke auf. Dadurch lassen sich Geräte besser organisieren, Broadcast-Domänen begrenzen, Adressen effizient nutzen und für verschiedene Gruppen unterschiedliche Netzwerkregeln festlegen.",
  "What does a subnet mask do?": "Welche Aufgabe hat eine Subnetzmaske?",
  "A subnet mask is a 32-bit value that marks which bits of an IPv4 address belong to the network prefix. A 1 in the mask represents a network bit; a 0 represents a host bit. The familiar dotted-decimal format is one way to write it.":
    "Eine Subnetzmaske ist ein 32-Bit-Wert, der kennzeichnet, welche Bits einer IPv4-Adresse zum Netzwerkpräfix gehören. Eine 1 in der Maske steht für ein Netzwerkbit, eine 0 für ein Hostbit. Die bekannte Schreibweise mit Dezimalzahlen und Punkten ist eine Möglichkeit, sie darzustellen.",
  "CIDR prefix": "CIDR-Präfix",
  "Subnet mask": "Subnetzmaske",
  "Addresses in subnet": "Adressen im Subnetz",
  "256 total (254 commonly usable host addresses)":
    "Insgesamt 256 (üblicherweise 254 Hostadressen nutzbar)",
  "128 total (126 commonly usable)":
    "Insgesamt 128 (üblicherweise 126 nutzbar)",
  "64 total (62 commonly usable)": "Insgesamt 64 (üblicherweise 62 nutzbar)",
  "4 total (2 commonly usable)": "Insgesamt 4 (üblicherweise 2 nutzbar)",
  "CIDR notation": "CIDR-Notation",
  "Classless Inter-Domain Routing (CIDR) notation writes the prefix length after a slash. For example, 192.168.10.0/24 means the first 24 bits are the network prefix, leaving 8 host bits.":
    "Bei der Classless-Inter-Domain-Routing-Notation (CIDR) steht die Präfixlänge nach einem Schrägstrich. 192.168.10.0/24 bedeutet beispielsweise, dass die ersten 24 Bit das Netzwerkpräfix bilden und 8 Hostbits übrig bleiben.",
  "Example subnet": "Beispiel für ein Subnetz",
  "A typical /24 IPv4 subnet. The network and broadcast addresses are not assigned to normal hosts.":
    "Ein typisches IPv4-Subnetz mit /24. Die Netzwerk- und Broadcast-Adresse werden normalen Hosts nicht zugewiesen.",
  "Usable host counts have exceptions":
    "Bei nutzbaren Hostadressen gibt es Ausnahmen",
  "For ordinary IPv4 subnets, the all-zero host address identifies the network and the all-one host address is the directed broadcast. Very small prefixes and special-purpose networks have additional rules, so do not apply the simple host-count rule blindly.":
    "In gewöhnlichen IPv4-Subnetzen kennzeichnet die Hostadresse mit ausschließlich Nullen das Netzwerk; die Adresse mit ausschließlich Einsen ist die gerichtete Broadcast-Adresse. Für sehr kleine Präfixe und Spezialnetze gelten zusätzliche Regeln. Wende die einfache Berechnung der Hostanzahl daher nicht unüberlegt an.",
  "How a host decides whether a destination is local":
    "Wie ein Host erkennt, ob ein Ziel lokal ist",
  "A host applies its subnet mask to its own IP address and to the destination IP address. If the resulting network IDs match, it treats the destination as local and tries to deliver directly. If they differ, it sends the packet to its default gateway.":
    "Ein Host wendet seine Subnetzmaske sowohl auf die eigene IP-Adresse als auch auf die Zieladresse an. Stimmen die daraus berechneten Netzwerkkennungen überein, behandelt er das Ziel als lokal und versucht, die Daten direkt zuzustellen. Sind sie verschieden, sendet er das Paket an sein Standardgateway.",
  "A subnet mask separates network bits from host bits.":
    "Eine Subnetzmaske trennt Netzwerkbits von Hostbits.",
  "CIDR /24 means 24 network bits and 8 host bits.":
    "CIDR /24 steht für 24 Netzwerkbits und 8 Hostbits.",
  "Subnetting creates smaller logical networks.":
    "Subnetting bildet kleinere logische Netzwerke.",
  "Hosts use the subnet mask to decide whether to send traffic directly or via a router.":
    "Hosts nutzen die Subnetzmaske, um zu entscheiden, ob sie Daten direkt oder über einen Router senden.",

  "DHCP: automatic network configuration":
    "DHCP: automatische Netzwerkkonfiguration",
  "The Dynamic Host Configuration Protocol (DHCP) automatically provides clients with network settings such as an IP address, subnet mask, default gateway and DNS server addresses. Without DHCP, these settings can be entered manually, but that becomes difficult to manage at scale.":
    "Das Dynamic Host Configuration Protocol (DHCP) versorgt Clients automatisch mit Netzwerkeinstellungen wie IP-Adresse, Subnetzmaske, Standardgateway und DNS-Servern. Ohne DHCP lassen sich diese Angaben manuell eintragen, doch bei vielen Geräten wird ihre Verwaltung schnell aufwendig.",
  "The DHCP DORA process": "Der DHCP-DORA-Ablauf",
  Discover: "Suchen",
  "The client broadcasts a DHCP Discover message to find available DHCP servers.":
    "Der Client sendet eine DHCP-Discover-Nachricht als Rundruf, um verfügbare DHCP-Server zu finden.",
  Offer: "Anbieten",
  "A DHCP server offers an address and configuration options.":
    "Ein DHCP-Server bietet eine Adresse und Konfigurationsoptionen an.",
  Request: "Anfordern",
  "The client requests the offered address.":
    "Der Client fordert die angebotene Adresse an.",
  Acknowledge: "Bestätigen",
  "The server confirms the lease and the client can configure its interface.":
    "Der Server bestätigt die Zuweisung, und der Client kann seine Schnittstelle konfigurieren.",
  "Lease, not ownership": "Eine Leihe, kein Eigentum",
  "A DHCP address is normally leased for a period of time. The client may renew the lease, and the server manages which addresses are available to hand out.":
    "Eine DHCP-Adresse wird normalerweise nur für einen bestimmten Zeitraum vergeben. Der Client kann die Zuweisung verlängern, während der Server verwaltet, welche Adressen noch verfügbar sind.",
  "ARP: finding a MAC address on IPv4 LANs":
    "ARP: MAC-Adressen in IPv4-LANs finden",
  "The Address Resolution Protocol (ARP) maps an IPv4 address to a MAC address on a local network. If a computer knows the destination is local but does not know its MAC address, it broadcasts an ARP request asking which interface owns that IP address. The owner replies with its MAC address.":
    "Das Address Resolution Protocol (ARP) ordnet in einem lokalen Netzwerk einer IPv4-Adresse eine MAC-Adresse zu. Weiß ein Computer, dass sich das Ziel im lokalen Netz befindet, kennt aber dessen MAC-Adresse nicht, sendet er eine ARP-Anfrage als Rundruf. Darin fragt er, welche Schnittstelle die IP-Adresse verwendet. Das betreffende Gerät antwortet mit seiner MAC-Adresse.",
  "When the destination is outside the local subnet, the sender does not ARP for the remote host. It resolves the MAC address of the default gateway instead, because the router is the next hop on the local link.":
    "Liegt das Ziel außerhalb des lokalen Subnetzes, fragt der Absender nicht per ARP nach der MAC-Adresse des entfernten Hosts. Stattdessen ermittelt er die MAC-Adresse des Standardgateways, denn der Router ist der nächste Schritt auf der lokalen Verbindung.",
  "Windows: inspect the ARP cache": "Windows: ARP-Cache anzeigen",
  "Shows learned IPv4-to-MAC mappings on the local system.":
    "Zeigt die auf dem lokalen System ermittelten Zuordnungen von IPv4- zu MAC-Adressen.",
  "DHCP automates IP configuration.":
    "DHCP automatisiert die IP-Konfiguration.",
  "DORA stands for Discover, Offer, Request and Acknowledge.":
    "DORA steht für Discover, Offer, Request und Acknowledge.",
  "ARP resolves local IPv4 addresses to MAC addresses.":
    "ARP ordnet lokalen IPv4-Adressen die passenden MAC-Adressen zu.",
  "For remote destinations, a host resolves the MAC address of its next-hop gateway.":
    "Bei entfernten Zielen ermittelt ein Host die MAC-Adresse des nächsten Gateways.",

  "Networking involves many technologies working together. Layered models organise those responsibilities so that equipment and software can interoperate. The OSI model is a seven-layer reference model; the TCP/IP model is a practical model commonly used to describe internet protocols.":
    "In Netzwerken arbeiten viele Technologien zusammen. Schichtenmodelle ordnen ihre Aufgaben, damit Geräte und Software miteinander funktionieren. Das OSI-Modell ist ein Referenzmodell mit sieben Schichten. Das TCP/IP-Modell ist ein praxisnahes Modell zur Beschreibung der Internetprotokolle.",
  "Diagram of the seven OSI networking layers and their data units":
    "Diagramm der sieben OSI-Netzwerkschichten und ihrer Dateneinheiten",
  "The OSI reference model: seven layers, from the physical medium to applications.":
    "Das OSI-Referenzmodell umfasst sieben Schichten – vom Übertragungsmedium bis zu den Anwendungen.",
  "Image: Wikimedia Commons, Osi-model.png":
    "Bild: Wikimedia Commons, Osi-model.png",
  "The seven OSI layers": "Die sieben OSI-Schichten",
  Layer: "Schicht",
  Name: "Name",
  "What it broadly does": "Hauptaufgabe",
  Application: "Anwendung",
  Presentation: "Darstellung",
  Session: "Sitzung",
  Transport: "Transport",
  "Data Link": "Sicherung",
  Physical: "Bitübertragung",
  "Network services used by applications, such as HTTP and DNS":
    "Netzwerkdienste für Anwendungen, zum Beispiel HTTP und DNS",
  "Data representation, encoding and encryption concepts":
    "Darstellung, Kodierung und Verschlüsselung von Daten",
  "Manages communication sessions": "Verwaltet Kommunikationssitzungen",
  "End-to-end transport; TCP and UDP":
    "Transport zwischen Endpunkten; TCP und UDP",
  "Logical addressing and routing; IP": "Logische Adressierung und Routing; IP",
  "Local delivery, frames and MAC addressing; Ethernet":
    "Lokale Übertragung, Frames und MAC-Adressierung; Ethernet",
  "Signals, cabling, connectors and radio transmission":
    "Signale, Kabel, Anschlüsse und Funkübertragung",
  "The TCP/IP model": "Das TCP/IP-Modell",
  "The TCP/IP model is often shown with four layers: Application, Transport, Internet and Network Access (sometimes called Link). It groups some OSI responsibilities together and maps more directly to the protocol suite used on the internet.":
    "Das TCP/IP-Modell wird häufig mit vier Schichten dargestellt: Anwendung, Transport, Internet und Netzwerkzugriff (manchmal Verbindungsschicht genannt). Es fasst einige Aufgaben des OSI-Modells zusammen und bildet die im Internet verwendete Protokollfamilie direkter ab.",
  "Diagram showing the four layers of the TCP IP networking model":
    "Diagramm mit den vier Schichten des TCP/IP-Netzwerkmodells",
  "The four-layer TCP/IP model and examples of protocols associated with each layer.":
    "Das TCP/IP-Modell mit vier Schichten und Beispielen für zugehörige Protokolle.",
  "Image: Ivan Salloum, Understanding TCP":
    "Bild: Ivan Salloum, Understanding TCP",
  "Use layers as a troubleshooting map":
    "Schichten als Orientierung bei der Fehlersuche nutzen",
  "If a cable is unplugged, start at the Physical layer. If a host has the wrong IP settings, investigate the Network layer. If DNS lookup fails, investigate the application layer service and its configuration.":
    "Ist ein Kabel nicht angeschlossen, prüfe zuerst die Bitübertragungsschicht. Hat ein Host falsche IP-Einstellungen, untersuche die Vermittlungsschicht. Schlägt eine DNS-Abfrage fehl, prüfe den Dienst der Anwendungsschicht und seine Konfiguration.",
  "Layered models separate networking responsibilities.":
    "Schichtenmodelle trennen die Aufgaben der Netzwerktechnik.",
  "OSI has seven layers; TCP/IP is often represented with four.":
    "Das OSI-Modell hat sieben Schichten; TCP/IP wird häufig mit vier dargestellt.",
  "Ethernet is associated with the link layer; IP with the network/internet layer.":
    "Ethernet gehört zur Verbindungsschicht, IP zur Netzwerk- beziehungsweise Internetschicht.",
  "Layer models help explain protocols and isolate faults.":
    "Schichtenmodelle helfen dabei, Protokolle zu erklären und Fehler einzugrenzen.",

  "IP gets packets from one host to another, but applications on those hosts also need a way to identify which service should receive the data. The transport layer provides this process-to-process communication. Two important transport protocols are TCP and UDP.":
    "IP bringt Pakete von einem Host zu einem anderen. Die Anwendungen auf diesen Geräten müssen jedoch auch erkennen können, welcher Dienst die Daten erhalten soll. Die Transportschicht ermöglicht diese Kommunikation zwischen Prozessen. Zwei wichtige Transportprotokolle sind TCP und UDP.",
  "TCP: reliable, connection-oriented transport":
    "TCP: zuverlässiger, verbindungsorientierter Transport",
  "Transmission Control Protocol (TCP) establishes a connection, numbers bytes, acknowledges received data and retransmits missing data. It presents an ordered byte stream to the application. This reliability is useful for web pages, file transfers and many application protocols.":
    "Das Transmission Control Protocol (TCP) baut eine Verbindung auf, nummeriert Bytes, bestätigt empfangene Daten und sendet fehlende Daten erneut. Für die Anwendung stellt es einen geordneten Bytestrom bereit. Diese Zuverlässigkeit ist für Webseiten, Dateiübertragungen und viele Anwendungsprotokolle nützlich.",
  "The TCP three-way handshake": "Der Drei-Wege-Handshake von TCP",
  SYN: "SYN",
  "The client asks to start a connection and proposes initial sequence information.":
    "Der Client möchte eine Verbindung starten und übermittelt erste Sequenzinformationen.",
  "SYN-ACK": "SYN-ACK",
  "The server acknowledges the request and sends its own synchronisation information.":
    "Der Server bestätigt die Anfrage und sendet eigene Synchronisierungsinformationen.",
  ACK: "ACK",
  "The client acknowledges the server. The connection can now carry application data.":
    "Der Client bestätigt den Server. Nun kann die Verbindung Anwendungsdaten übertragen.",
  "UDP: lightweight datagrams": "UDP: schlanke Datagramme",
  "User Datagram Protocol (UDP) sends independent datagrams without establishing a connection or guaranteeing delivery, ordering or retransmission. It has less protocol overhead and is useful when low latency or application-controlled recovery matters, for example real-time voice, video, DNS queries and some games.":
    "Das User Datagram Protocol (UDP) versendet einzelne Datagramme, ohne eine Verbindung aufzubauen oder Zustellung, Reihenfolge und erneute Übertragung zu garantieren. Der Protokollaufwand ist geringer. UDP eignet sich, wenn geringe Verzögerung oder eine von der Anwendung gesteuerte Wiederherstellung wichtig ist, zum Beispiel bei Echtzeit-Audio und -Video, DNS-Abfragen und manchen Spielen.",
  "Connection-oriented": "Verbindungsorientiert",
  Connectionless: "Verbindungslos",
  "Reliable, ordered byte stream": "Zuverlässiger, geordneter Bytestrom",
  "Best-effort datagrams": "Datagramme ohne Zustellgarantie",
  "More transport management": "Mehr Verwaltungsaufwand beim Transport",
  "Small header and low overhead": "Kleiner Header und geringer Aufwand",
  "Web traffic, SSH, file transfer": "Webverkehr, SSH, Dateiübertragung",
  "DNS queries, voice/video, streaming and games":
    "DNS-Abfragen, Audio/Video, Streaming und Spiele",
  "Ports identify services": "Ports kennzeichnen Dienste",
  "A port is a 16-bit number used by TCP or UDP to identify an application endpoint on a host. An IP address identifies the host/interface; the transport protocol and port identify the destination service. A socket is commonly described using an IP address, transport protocol and port.":
    "Ein Port ist eine 16-Bit-Zahl, mit der TCP oder UDP einen Anwendungsendpunkt auf einem Host kennzeichnet. Die IP-Adresse bezeichnet den Host beziehungsweise die Schnittstelle; Transportprotokoll und Port bestimmen den Zieldienst. Ein Socket wird üblicherweise durch IP-Adresse, Transportprotokoll und Port beschrieben.",
  Port: "Port",
  "Common service": "Häufiger Dienst",
  "SSH — secure remote login": "SSH – sichere Anmeldung aus der Ferne",
  "DNS — domain name system": "DNS – Domain Name System",
  "HTTP — web traffic": "HTTP – Webverkehr",
  "HTTPS — encrypted web traffic": "HTTPS – verschlüsselter Webverkehr",
  "DHCP server/client": "DHCP-Server/-Client",
  "Ports are not physical connectors": "Ports sind keine physischen Anschlüsse",
  "A TCP/UDP port is a logical number used by software. An Ethernet port is a physical network interface. The same word is used for two different ideas.":
    "Ein TCP- oder UDP-Port ist eine logische Nummer, die Software verwendet. Ein Ethernet-Port ist eine physische Netzwerkschnittstelle. Dasselbe Wort bezeichnet also zwei unterschiedliche Dinge.",
  "TCP offers reliable, ordered delivery using acknowledgements and retransmissions.":
    "TCP ermöglicht eine zuverlässige, geordnete Übertragung mit Bestätigungen und erneuten Sendungen.",
  "UDP sends datagrams without built-in delivery guarantees.":
    "UDP versendet Datagramme ohne eingebaute Zustellgarantie.",
  "Port numbers help a host deliver traffic to the right application.":
    "Portnummern helfen einem Host, Daten an die richtige Anwendung zu übermitteln.",
  "A transport endpoint is commonly identified by protocol, IP address and port.":
    "Ein Transportendpunkt wird üblicherweise durch Protokoll, IP-Adresse und Port bestimmt.",

  "People use names such as example.com, but IP networks deliver packets using IP addresses. The Domain Name System (DNS) is a distributed, hierarchical naming system that allows clients to look up records associated with domain names.":
    "Menschen verwenden Namen wie example.com, doch IP-Netzwerke übermitteln Pakete mithilfe von IP-Adressen. Das Domain Name System (DNS) ist ein verteiltes, hierarchisches Namenssystem. Clients können damit Einträge zu Domainnamen abfragen.",
  "Flow diagram showing the steps in a DNS lookup":
    "Ablaufdiagramm der Schritte einer DNS-Abfrage",
  "A simplified DNS lookup: a resolver follows the DNS hierarchy until it finds an authoritative answer.":
    "Vereinfachte DNS-Abfrage: Ein Resolver folgt der DNS-Hierarchie, bis er eine verbindliche Antwort findet.",
  "Image: DNS Resolution Flow, DEV Community":
    "Bild: DNS Resolution Flow, DEV Community",
  "What happens during a lookup?": "Was geschieht bei einer Abfrage?",
  "The client checks locally": "Der Client prüft zuerst lokal",
  "The operating system or browser may have a cached answer. If not, it asks a configured recursive resolver.":
    "Das Betriebssystem oder der Browser hat möglicherweise eine Antwort im Cache. Andernfalls fragt es einen konfigurierten rekursiven Resolver.",
  "The resolver finds the answer": "Der Resolver sucht die Antwort",
  "If the answer is not cached, the resolver can query root, top-level-domain and authoritative DNS servers.":
    "Ist die Antwort nicht im Cache, kann der Resolver Root-, Top-Level-Domain- und autoritative DNS-Server abfragen.",
  "The answer returns": "Die Antwort wird zurückgegeben",
  "The resolver returns the requested record, commonly an A record for an IPv4 address or AAAA record for IPv6.":
    "Der Resolver gibt den angeforderten Eintrag zurück, häufig einen A-Record für eine IPv4-Adresse oder einen AAAA-Record für IPv6.",
  "The client connects": "Der Client stellt die Verbindung her",
  "The application can now use the IP address to establish a connection to the destination service.":
    "Die Anwendung kann nun mithilfe der IP-Adresse eine Verbindung zum Zieldienst herstellen.",
  "Common DNS record types": "Häufige DNS-Record-Typen",
  Record: "Record",
  Purpose: "Bedeutung",
  "Maps a name to an IPv4 address": "Ordnet einem Namen eine IPv4-Adresse zu",
  "Maps a name to an IPv6 address": "Ordnet einem Namen eine IPv6-Adresse zu",
  "Creates an alias pointing to another DNS name":
    "Erstellt einen Alias, der auf einen anderen DNS-Namen verweist",
  "Identifies mail servers for a domain": "Gibt die Mailserver einer Domain an",
  "Stores text data, often used for verification and email security policies":
    "Speichert Textdaten, oft zur Verifizierung und für E-Mail-Sicherheitsregeln",
  "Identifies authoritative name servers for a zone":
    "Gibt die autoritativen Nameserver einer Zone an",
  "Useful DNS commands": "Nützliche DNS-Befehle",
  "Windows, macOS and Linux": "Windows, macOS und Linux",
  "Queries DNS and displays the records returned by a resolver.":
    "Fragt DNS ab und zeigt die vom Resolver zurückgegebenen Einträge an.",
  "A classic troubleshooting clue": "Ein typischer Hinweis bei der Fehlersuche",
  "If you can reach a website by IP address but not by its domain name, DNS is one possible cause. It is not proof on its own, but it gives you a useful direction to investigate.":
    "Kannst du eine Website über ihre IP-Adresse, aber nicht über ihren Domainnamen erreichen, ist DNS eine mögliche Ursache. Das beweist es noch nicht, gibt dir aber einen sinnvollen Ansatzpunkt für die weitere Untersuchung.",
  "DNS translates names into records such as IP addresses.":
    "DNS löst Namen in Einträge wie IP-Adressen auf.",
  "Recursive resolvers cache responses to make lookups faster.":
    "Rekursive Resolver speichern Antworten zwischen, damit Abfragen schneller gehen.",
  "A and AAAA records contain IPv4 and IPv6 addresses respectively.":
    "A- und AAAA-Records enthalten IPv4- beziehungsweise IPv6-Adressen.",
  "nslookup and dig help investigate DNS issues.":
    "nslookup und dig helfen bei der Untersuchung von DNS-Problemen.",

  "Opening a website looks simple, but several networking steps happen behind the scenes. The exact sequence varies with caching, the protocol in use and browser behaviour, but this walkthrough shows the main ideas.":
    "Eine Website zu öffnen wirkt einfach, doch im Hintergrund laufen mehrere Netzwerkschritte ab. Die genaue Reihenfolge hängt unter anderem von Cache, verwendetem Protokoll und Browserverhalten ab. Diese Übersicht zeigt die wichtigsten Abläufe.",
  "You enter a URL": "Du gibst eine URL ein",
  "The browser parses the address, identifies the hostname and determines which protocol and port to use.":
    "Der Browser analysiert die Adresse, erkennt den Hostnamen und bestimmt das zu verwendende Protokoll und den Port.",
  "DNS resolution": "DNS-Auflösung",
  "The browser or operating system obtains an IP address for the hostname, using cached information or a DNS resolver.":
    "Der Browser oder das Betriebssystem ermittelt mithilfe zwischengespeicherter Informationen oder eines DNS-Resolvers die IP-Adresse des Hostnamens.",
  "The client reaches the server": "Der Client erreicht den Server",
  "The computer checks whether the destination is local. Usually it is remote, so the packet is sent to the default gateway and routed across networks.":
    "Der Computer prüft, ob sich das Ziel im lokalen Netz befindet. Meist liegt es außerhalb; deshalb wird das Paket an das Standardgateway gesendet und über mehrere Netzwerke weitergeleitet.",
  "A transport connection is created":
    "Eine Transportverbindung wird aufgebaut",
  "For traditional HTTP/1.1 and HTTP/2 over TCP, the client establishes TCP. Modern HTTP/3 uses QUIC over UDP.":
    "Bei herkömmlichem HTTP/1.1 und HTTP/2 über TCP baut der Client eine TCP-Verbindung auf. Das moderne HTTP/3 verwendet QUIC über UDP.",
  "Security is negotiated": "Die Sicherheit wird ausgehandelt",
  "For HTTPS, TLS provides encryption and authenticates the server certificate. With HTTP/3, TLS 1.3 is integrated into QUIC.":
    "Bei HTTPS sorgt TLS für Verschlüsselung und überprüft das Serverzertifikat. Bei HTTP/3 ist TLS 1.3 in QUIC integriert.",
  "HTTP request and response": "HTTP-Anfrage und -Antwort",
  "The browser sends an HTTP request. The server returns a response with a status code, headers and possibly page content.":
    "Der Browser sendet eine HTTP-Anfrage. Der Server antwortet mit einem Statuscode, Headern und gegebenenfalls dem Seiteninhalt.",
  "The browser renders the page": "Der Browser stellt die Seite dar",
  "The browser processes HTML, CSS, JavaScript and other resources, often making additional requests.":
    "Der Browser verarbeitet HTML, CSS, JavaScript und weitere Ressourcen und stellt dabei oft zusätzliche Anfragen.",
  "One URL, many connections": "Eine URL, viele Verbindungen",
  "A page can load scripts, images, fonts and API data from several hostnames. The browser may reuse connections or open multiple connections depending on the protocols and server configuration.":
    "Eine Seite kann Skripte, Bilder, Schriftarten und API-Daten von mehreren Hostnamen laden. Abhängig von Protokollen und Serverkonfiguration verwendet der Browser bestehende Verbindungen erneut oder öffnet weitere.",
  "HTTP and HTTPS": "HTTP und HTTPS",
  "HTTP is an application-layer protocol for requests and responses. HTTPS is HTTP protected by TLS. Encryption helps prevent outsiders on the path from reading or changing the application data, while certificate validation helps the browser verify the server identity.":
    "HTTP ist ein Protokoll der Anwendungsschicht für Anfragen und Antworten. HTTPS schützt HTTP mit TLS. Die Verschlüsselung erschwert es Dritten auf dem Übertragungsweg, Anwendungsdaten zu lesen oder zu verändern. Die Zertifikatsprüfung hilft dem Browser, die Identität des Servers zu bestätigen.",
  "Common web ports": "Häufige Web-Ports",
  "These are the usual default ports; administrators can configure services to use other ports.":
    "Dies sind die üblichen Standardports. Administratoren können Dienste auch für andere Ports konfigurieren.",
  "DNS resolves the site name to an IP address.":
    "DNS löst den Namen der Website in eine IP-Adresse auf.",
  "Routers move packets toward remote networks.":
    "Router leiten Pakete in Richtung entfernter Netzwerke weiter.",
  "TCP or QUIC provides the transport for modern web traffic.":
    "TCP oder QUIC übernimmt den Transport moderner Webdaten.",
  "HTTPS protects HTTP communication using TLS.":
    "HTTPS schützt die HTTP-Kommunikation mithilfe von TLS.",

  "Good troubleshooting is structured. Start with the symptom, identify what changed, test one layer at a time and record the result. Avoid changing several settings at once because that makes it difficult to identify the cause.":
    "Eine gute Fehlersuche folgt einem klaren Ablauf. Beginne mit dem beobachteten Problem, finde heraus, was sich geändert hat, prüfe eine Schicht nach der anderen und halte die Ergebnisse fest. Ändere nicht mehrere Einstellungen gleichzeitig, sonst lässt sich die Ursache schwer erkennen.",
  "1. Check your IP configuration": "1. IP-Konfiguration prüfen",
  "Windows commands": "Windows-Befehle",
  "Displays IP configuration. The /all option includes details such as physical address, DHCP and DNS settings.":
    "Zeigt die IP-Konfiguration an. Die Option /all liefert zusätzliche Angaben, etwa zur Hardwareadresse sowie zu DHCP und DNS.",
  "Check whether the interface is enabled, whether it has an expected IP address and subnet mask, and whether the default gateway and DNS servers are present. An address beginning with 169.254 often indicates that a Windows client has self-assigned an IPv4 link-local address after failing to obtain a DHCP lease.":
    "Prüfe, ob die Schnittstelle aktiviert ist, die erwartete IP-Adresse und Subnetzmaske besitzt und Standardgateway sowie DNS-Server eingetragen sind. Eine Adresse, die mit 169.254 beginnt, deutet oft darauf hin, dass ein Windows-Client sich selbst eine IPv4-Link-Local-Adresse zugewiesen hat, weil er keine DHCP-Zuweisung erhalten konnte.",
  "2. Test reachability with ping": "2. Erreichbarkeit mit ping testen",
  Examples: "Beispiele",
  "Tests IP reachability using ICMP Echo Request and Echo Reply messages.":
    "Prüft die Erreichbarkeit über IP mithilfe von ICMP-Echo-Request- und Echo-Reply-Nachrichten.",
  "A useful sequence is to ping the loopback address, your local gateway, a known external IP address and then a domain name. Some hosts and networks block ICMP, so a failed ping does not always mean the service itself is unavailable.":
    "Eine sinnvolle Reihenfolge ist: zuerst die Loopback-Adresse, dann das lokale Gateway, eine bekannte externe IP-Adresse und anschließend einen Domainnamen anpingen. Manche Hosts und Netzwerke blockieren ICMP. Ein fehlgeschlagener Ping bedeutet daher nicht immer, dass der Dienst selbst nicht verfügbar ist.",
  "3. See the path with tracert": "3. Den Netzwerkpfad mit tracert anzeigen",
  Windows: "Windows",
  "Shows the hops toward a destination, using TTL or hop-limit behaviour.":
    "Zeigt die Zwischenstationen zum Ziel anhand des TTL- beziehungsweise Hop-Limit-Verhaltens an.",
  "4. Test DNS separately": "4. DNS separat testen",
  "DNS lookup": "DNS-Abfrage",
  "Checks whether a resolver can return DNS information for a name.":
    "Prüft, ob ein Resolver DNS-Informationen zu einem Namen zurückgeben kann.",
  "A simple troubleshooting sequence": "Ein einfacher Ablauf zur Fehlersuche",
  "Define the problem": "Problem eingrenzen",
  "Is one device affected, one application, one site, or the whole network?":
    "Ist ein einzelnes Gerät, eine Anwendung, eine Website oder das gesamte Netzwerk betroffen?",
  "Check the physical and Wi-Fi connection":
    "Kabel- und WLAN-Verbindung prüfen",
  "Look at cables, link lights, Wi-Fi association and interface status.":
    "Prüfe Kabel, Verbindungsanzeigen, WLAN-Verbindung und den Status der Schnittstelle.",
  "Verify IP settings": "IP-Einstellungen überprüfen",
  "Check address, subnet mask, gateway and DNS configuration.":
    "Prüfe Adresse, Subnetzmaske, Gateway und DNS-Konfiguration.",
  "Test progressively": "Schrittweise testen",
  "Try loopback, local gateway, external IP, DNS lookup and application access.":
    "Teste Loopback, lokales Gateway, externe IP-Adresse, DNS-Abfrage und den Zugriff auf die Anwendung.",
  "Document and narrow it down": "Ergebnisse festhalten und Ursache eingrenzen",
  "Write down command output, timestamps and changes. Escalate with useful evidence if needed.":
    "Notiere Befehlsausgaben, Zeitpunkte und Änderungen. Gib das Problem bei Bedarf mit aussagekräftigen Informationen weiter.",
  "Troubleshoot from the local interface outward.":
    "Beginne die Fehlersuche an der lokalen Schnittstelle und arbeite dich nach außen vor.",
  "ipconfig reveals local IP configuration on Windows.":
    "ipconfig zeigt die lokale IP-Konfiguration unter Windows an.",
  "ping tests ICMP reachability but is not a definitive application test.":
    "ping prüft die Erreichbarkeit über ICMP, ist aber kein abschließender Test für eine Anwendung.",
  "tracert/traceroute and nslookup help isolate routing and DNS problems.":
    "tracert/traceroute und nslookup helfen, Routing- und DNS-Probleme einzugrenzen.",

  "A network should provide the connectivity people need while limiting unnecessary access. Security is not one device or one setting: it is a combination of architecture, configuration, updates, monitoring and user behaviour.":
    "Ein Netzwerk sollte die benötigten Verbindungen ermöglichen und gleichzeitig unnötige Zugriffe begrenzen. Sicherheit entsteht nicht durch ein einzelnes Gerät oder eine einzelne Einstellung, sondern durch das Zusammenspiel von Architektur, Konfiguration, Aktualisierungen, Überwachung und dem Verhalten der Nutzer.",
  "Firewalls and traffic rules": "Firewalls und Datenverkehrsregeln",
  "A firewall enforces rules about which network traffic is permitted. Rules may consider source and destination addresses, protocols, ports, connection state and application details. A default-deny approach blocks traffic unless it is explicitly allowed, although real policies must be designed carefully to support required services.":
    "Eine Firewall setzt Regeln dafür durch, welcher Netzwerkverkehr erlaubt ist. Dabei können Quell- und Zieladressen, Protokolle, Ports, Verbindungsstatus und Anwendungsdetails berücksichtigt werden. Bei der Standardverweigerung wird Verkehr blockiert, sofern er nicht ausdrücklich erlaubt ist. Richtlinien müssen jedoch sorgfältig geplant werden, damit benötigte Dienste funktionieren.",
  "Network segmentation": "Netzwerksegmentierung",
  "Segmentation divides a network into separate logical areas, often using VLANs and routing or firewall policies. For example, a business might separate staff devices, servers, guest Wi-Fi and building-management equipment. This can reduce unnecessary access and limit the impact of an incident.":
    "Bei der Segmentierung wird ein Netzwerk in getrennte logische Bereiche aufgeteilt, oft mithilfe von VLANs sowie Routing- oder Firewall-Regeln. Ein Unternehmen kann beispielsweise Geräte der Beschäftigten, Server, Gäste-WLAN und Gebäudetechnik voneinander trennen. So lassen sich unnötige Zugriffe reduzieren und die Auswirkungen eines Vorfalls begrenzen.",
  "Secure Wi-Fi": "WLAN sicher konfigurieren",
  "Use WPA2-AES or WPA3 where supported; avoid obsolete WEP and outdated security modes.":
    "Verwende, sofern unterstützt, WPA2-AES oder WPA3. Veraltetes WEP und unsichere ältere Modi solltest du vermeiden.",
  "Use a strong, unique Wi-Fi passphrase.":
    "Verwende eine starke, nur für dieses WLAN genutzte Passphrase.",
  "Change default administrator credentials on network equipment.":
    "Ändere die voreingestellten Administratorkennwörter von Netzwerkgeräten.",
  "Keep router and access point firmware updated.":
    "Halte die Firmware von Routern und Access Points aktuell.",
  "Provide a separate guest network where appropriate.":
    "Richte bei Bedarf ein separates Gästenetzwerk ein.",
  "Everyday security principles": "Grundlegende Sicherheitsprinzipien",
  "Least privilege — users and systems should receive only the access they need.":
    "Minimale Berechtigungen – Benutzer und Systeme sollten nur die Zugriffsrechte erhalten, die sie benötigen.",
  "Patch management — keep operating systems, network equipment and applications updated.":
    "Patch-Management – halte Betriebssysteme, Netzwerkgeräte und Anwendungen aktuell.",
  "Backups — maintain recoverable copies of important configurations and data.":
    "Sicherungen – bewahre wiederherstellbare Kopien wichtiger Konfigurationen und Daten auf.",
  "Monitoring — review logs and alerts for unusual activity.":
    "Überwachung – prüfe Protokolle und Warnmeldungen auf ungewöhnliche Aktivitäten.",
  "Physical security — protect wiring closets, network racks and console access.":
    "Physische Sicherheit – schütze Verteilerräume, Netzwerkschränke und Konsolenzugänge.",
  "Security is a process": "Sicherheit ist ein fortlaufender Prozess",
  "A firewall cannot compensate for every weak password, unpatched server, exposed management interface or unsafe user action. Use multiple defensive layers and review them regularly.":
    "Eine Firewall kann schwache Passwörter, ungepatchte Server, offen zugängliche Verwaltungsoberflächen oder riskantes Nutzerverhalten nicht vollständig ausgleichen. Nutze mehrere Schutzschichten und überprüfe sie regelmäßig.",
  "Firewalls enforce traffic policies.":
    "Firewalls setzen Regeln für den Netzwerkverkehr durch.",
  "Segmentation separates groups of systems and can limit unwanted access.":
    "Segmentierung trennt Systemgruppen und kann unerwünschte Zugriffe begrenzen.",
  "Use modern Wi-Fi security and strong credentials.":
    "Nutze aktuelle WLAN-Sicherheitsstandards und starke Zugangsdaten.",
  "Security depends on layered controls and ongoing maintenance.":
    "Sicherheit erfordert mehrere Schutzmaßnahmen und regelmäßige Pflege.",

  "You are helping set up a small office with desktop computers, laptops, a network printer and a file server. The office needs internet access, shared resources and a guest Wi-Fi network. Here is how the core networking pieces fit together.":
    "Du hilfst dabei, ein kleines Büro mit Desktop-PCs, Laptops, einem Netzwerkdrucker und einem Dateiserver einzurichten. Das Büro benötigt Internetzugang, gemeinsam genutzte Ressourcen und ein Gäste-WLAN. So greifen die wichtigsten Netzwerkkomponenten ineinander.",
  "A basic design": "Ein einfacher Netzwerkaufbau",
  "Connect the ISP service": "Anschluss des Internetanbieters verbinden",
  "The ISP handoff (for example, an ONT for fibre) connects to the organisation’s edge router or firewall.":
    "Der Übergabepunkt des Internetanbieters, zum Beispiel ein Glasfaser-ONT, wird mit dem Edge-Router oder der Firewall der Organisation verbunden.",
  "Connect the LAN switch": "LAN-Switch anschließen",
  "The router/firewall connects to a managed Ethernet switch. Endpoints, servers and access points connect to switch ports.":
    "Router oder Firewall werden mit einem verwalteten Ethernet-Switch verbunden. Endgeräte, Server und Access Points werden an dessen Ports angeschlossen.",
  "Provide Wi-Fi": "WLAN bereitstellen",
  "Wireless access points connect to the LAN. Staff and guest wireless networks can be placed into separate VLANs.":
    "Die WLAN-Access-Points werden mit dem LAN verbunden. WLAN für Beschäftigte und Gäste kann in getrennten VLANs betrieben werden.",
  "Assign network settings": "Netzwerkeinstellungen zuweisen",
  "DHCP provides addresses, subnet masks, gateways and DNS resolver information to clients.":
    "DHCP versorgt Clients mit Adressen, Subnetzmasken, Gateways und Angaben zum DNS-Resolver.",
  "Control access": "Zugriffe steuern",
  "Firewall and segmentation rules permit the services staff need while restricting guest access to internal systems.":
    "Firewall- und Segmentierungsregeln erlauben die benötigten Dienste und beschränken den Zugriff von Gästen auf interne Systeme.",
  "Example address plan": "Beispiel für einen Adressplan",
  Network: "Netzwerk",
  "Staff LAN": "LAN der Beschäftigten",
  "Employee computers and phones": "Computer und Telefone der Beschäftigten",
  "Server LAN": "Server-LAN",
  "Shared services and internal servers":
    "Gemeinsam genutzte Dienste und interne Server",
  "Guest Wi-Fi": "Gäste-WLAN",
  "Internet access for visitors only": "Nur Internetzugang für Gäste",
  "An example, not a universal design":
    "Ein Beispiel, keine allgemeingültige Lösung",
  "This is a learning example. A real network design needs requirements gathering, address planning, redundancy decisions, security review, capacity planning and documentation.":
    "Dies ist ein Lernbeispiel. Für ein echtes Netzwerk müssen Anforderungen erfasst, Adressen geplant, Redundanzentscheidungen getroffen und Sicherheit sowie Kapazität geprüft werden. Auch eine Dokumentation ist erforderlich.",
  "What to practise next": "Was du als Nächstes üben kannst",
  "Draw a home network and label the modem/ONT, router, switch, access point and endpoints.":
    "Zeichne ein Heimnetzwerk und beschrifte Modem/ONT, Router, Switch, Access Point und Endgeräte.",
  "Use ipconfig to identify your current IP address, subnet mask, gateway and DNS servers.":
    "Ermittle mit ipconfig deine aktuelle IP-Adresse, Subnetzmaske, dein Gateway und deine DNS-Server.",
  "Use ping and nslookup to compare connectivity by IP address and by domain name.":
    "Vergleiche mit ping und nslookup die Erreichbarkeit über IP-Adresse und Domainnamen.",
  "Practise explaining the difference between a switch and a router in your own words.":
    "Übe, den Unterschied zwischen Switch und Router mit eigenen Worten zu erklären.",
  "Create a small subnetting worksheet and calculate the range for a /24, /25 and /26.":
    "Erstelle eine kleine Subnetting-Übung und berechne die Adressbereiche für /24, /25 und /26.",
  "A typical office network combines a router/firewall, switches and access points.":
    "Ein typisches Büronetzwerk kombiniert Router oder Firewall, Switches und Access Points.",
  "DHCP gives clients the settings they need to communicate.":
    "DHCP versorgt Clients mit den für die Kommunikation benötigten Einstellungen.",
  "VLANs and firewall rules can separate staff, server and guest traffic.":
    "VLANs und Firewall-Regeln können den Datenverkehr von Beschäftigten, Servern und Gästen trennen.",
  "Documenting the design is part of good IT operations.":
    "Die Dokumentation des Aufbaus gehört zu einem guten IT-Betrieb.",
};

function translateString(value: string) {
  return translations[value] ?? value;
}

function translateBlock(block: ContentBlock): ContentBlock {
  switch (block.type) {
    case "paragraph":
    case "heading":
      return { ...block, text: translateString(block.text) };
    case "list":
      return { ...block, items: block.items.map(translateString) };
    case "callout":
      return {
        ...block,
        title: translateString(block.title),
        text: translateString(block.text),
      };
    case "code":
      return {
        ...block,
        label: translateString(block.label),
        description: block.description
          ? translateString(block.description)
          : undefined,
      };
    case "image":
      return {
        ...block,
        alt: translateString(block.alt),
        caption: translateString(block.caption),
        credit: translateString(block.credit),
      };
    case "table":
      return {
        ...block,
        headers: block.headers.map(translateString),
        rows: block.rows.map((row) => row.map(translateString)),
      };
    case "steps":
      return {
        ...block,
        items: block.items.map((item) => ({
          title: translateString(item.title),
          text: translateString(item.text),
        })),
      };
  }
}

export function translateLesson(lesson: Lesson): Lesson {
  return {
    ...lesson,
    title: translateString(lesson.title),
    section: translateString(lesson.section),
    description: translateString(lesson.description),
    readTime: translateString(lesson.readTime),
    blocks: lesson.blocks.map(translateBlock),
    takeaways: lesson.takeaways.map(translateString),
  };
}
