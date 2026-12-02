import { translateLesson } from "./lessons.de";

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; id: string }
  | { type: "list"; items: string[] }
  | {
      type: "callout";
      tone: "tip" | "note" | "warning";
      title: string;
      text: string;
    }
  | { type: "code"; label: string; code: string; description?: string }
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
      credit: string;
      href: string;
    }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "steps"; items: { title: string; text: string }[] };

export type Lesson = {
  slug: string;
  title: string;
  section: string;
  description: string;
  readTime: string;
  level: "Beginner" | "Beginner+" | "Intermediate";
  blocks: ContentBlock[];
  takeaways: string[];
};

export type LessonSection = {
  title: string;
  description: string;
  lessons: Lesson[];
};

const lessons: Lesson[] = [
  {
    slug: "what-is-a-network",
    title: "What is a computer network?",
    section: "Networking essentials",
    description:
      "Understand what a network is, why we build one, and how devices exchange information.",
    readTime: "6 min read",
    level: "Beginner",
    blocks: [
      {
        type: "paragraph",
        text: "A computer network is a group of two or more devices connected so they can exchange data and share resources. Those devices might be laptops, phones, printers, servers, cameras, or even sensors. The connection can use copper cable, fibre-optic cable, radio waves, or a combination of them.",
      },
      {
        type: "image",
        src: "https://logtech.in/assets/images/services/networking.png",
        alt: "Network switches and organised Ethernet cabling in a server rack",
        caption:
          "A network rack: switches and structured cabling help connect devices across an organisation.",
        credit: "Image: Logtech networking services",
        href: "https://logtech.in/service",
      },
      { type: "heading", id: "why-network", text: "Why connect devices?" },
      {
        type: "paragraph",
        text: "Networks make it possible to share files, use a central printer, access applications hosted on a server, communicate with other people, and reach services on the internet. In a business, networking also makes it easier to manage devices, apply security rules, and keep services available.",
      },
      {
        type: "list",
        items: [
          "Resource sharing — several people can use the same printer, storage system, or application.",
          "Communication — email, messaging, voice and video calls depend on networks.",
          "Central management — administrators can manage users, devices, updates and access in one place.",
          "Access to services — clients can request websites, files, databases and other services from servers.",
        ],
      },
      {
        type: "heading",
        id: "how-it-works",
        text: "The basic idea: send and receive",
      },
      {
        type: "paragraph",
        text: "Most network communication follows a client–server or peer-to-peer pattern. A client requests something; a server or another device responds. For example, when you open a website, your browser sends a request to a web server and then receives the data needed to display the page.",
      },
      {
        type: "callout",
        tone: "tip",
        title: "Think in layers",
        text: "When a connection fails, ask which part might be broken: the cable or Wi-Fi link, the local network, IP configuration, name resolution, or the application itself. This layered way of thinking is useful throughout networking.",
      },
      {
        type: "heading",
        id: "network-example",
        text: "A small office example",
      },
      {
        type: "paragraph",
        text: "Imagine five workstations, one shared printer and a file server. Each endpoint connects to a switch. The switch provides connectivity inside the local network. A router connects that local network to other networks, such as the internet. A wireless access point can provide Wi-Fi for laptops and phones.",
      },
    ],
    takeaways: [
      "A network connects devices so they can exchange data and share resources.",
      "Networks can be wired, wireless, or a mixture of both.",
      "Clients request services; servers provide them.",
      "Switches connect devices locally, while routers connect different networks.",
    ],
  },
  {
    slug: "network-types-topologies",
    title: "Network types & topologies",
    section: "Networking essentials",
    description:
      "Learn the difference between LAN, WAN and WLAN, and recognise common network layouts.",
    readTime: "7 min read",
    level: "Beginner",
    blocks: [
      {
        type: "paragraph",
        text: "Networks are often described by the area they cover or by the way devices are arranged. These labels help you talk about the scope and design of a network.",
      },
      { type: "heading", id: "network-types", text: "Common network types" },
      {
        type: "table",
        headers: ["Type", "Meaning", "Typical example"],
        rows: [
          ["LAN", "Local Area Network", "A home, office or school network"],
          ["WLAN", "Wireless LAN", "A Wi-Fi network in a building"],
          [
            "WAN",
            "Wide Area Network",
            "A company connecting offices across cities",
          ],
          [
            "PAN",
            "Personal Area Network",
            "Bluetooth between a phone and earbuds",
          ],
          [
            "MAN",
            "Metropolitan Area Network",
            "A network spanning a city or campus area",
          ],
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "The internet is not one LAN",
        text: "The internet is a global network of interconnected networks. A home LAN normally reaches it through a router and an internet service provider (ISP).",
      },
      { type: "heading", id: "topologies", text: "Network topology" },
      {
        type: "paragraph",
        text: "A topology describes how network devices and links are arranged. The physical topology is the actual cabling or radio layout; the logical topology describes how data flows.",
      },
      {
        type: "list",
        items: [
          "Star — endpoints connect to a central switch or access point. It is common in modern Ethernet LANs and straightforward to troubleshoot.",
          "Bus — devices share one main cable. It is mainly of historical interest for classic Ethernet.",
          "Ring — each device connects to two neighbours, forming a loop. Some technologies use rings for resilience.",
          "Mesh — devices have multiple paths between them. This can improve availability but adds cost and complexity.",
        ],
      },
      {
        type: "heading",
        id: "choosing-topology",
        text: "Why topology matters",
      },
      {
        type: "paragraph",
        text: "Topology affects performance, cost, expansion and fault isolation. In a star network, one endpoint cable failure normally affects just that endpoint. If the central switch fails, however, many connected devices can lose access. Network designers think about these failure points when planning infrastructure.",
      },
    ],
    takeaways: [
      "LAN describes a local network; WAN connects networks over larger areas.",
      "WLAN is a wireless local area network.",
      "Star is a common physical layout for Ethernet LANs.",
      "A topology influences reliability, scalability and troubleshooting.",
    ],
  },
  {
    slug: "network-devices",
    title: "Network devices",
    section: "Networking essentials",
    description:
      "Identify the job of a switch, router, access point, modem, firewall and network adapter.",
    readTime: "8 min read",
    level: "Beginner",
    blocks: [
      {
        type: "paragraph",
        text: "A network is made of endpoints and infrastructure. The devices below perform different jobs, even though consumer routers often combine several functions in one box.",
      },
      {
        type: "heading",
        id: "switch",
        text: "Switch: connect devices in a LAN",
      },
      {
        type: "paragraph",
        text: "An Ethernet switch connects devices within the same local network. It learns which MAC addresses are reachable through each port and forwards Ethernet frames toward the correct destination port. This avoids sending every frame to every device, as a traditional hub would.",
      },
      {
        type: "heading",
        id: "router",
        text: "Router: connect different networks",
      },
      {
        type: "paragraph",
        text: "A router forwards IP packets between networks. Your home router commonly connects your private home network to your ISP. It may also provide DHCP, NAT, firewalling and Wi-Fi, but those are additional functions rather than the definition of routing.",
      },
      {
        type: "heading",
        id: "access-point",
        text: "Wireless access point (AP)",
      },
      {
        type: "paragraph",
        text: "An access point allows Wi-Fi devices to join a network. In a typical setup, the AP bridges wireless clients onto the wired LAN. Multiple access points can provide coverage across a building.",
      },
      { type: "heading", id: "other-devices", text: "Other common equipment" },
      {
        type: "table",
        headers: ["Device", "Main role"],
        rows: [
          [
            "Modem / ONT",
            "Terminates the ISP access technology, such as cable, DSL or fibre.",
          ],
          ["Firewall", "Allows or blocks traffic according to security rules."],
          [
            "NIC",
            "Network Interface Card/controller; gives a device a wired or wireless network interface.",
          ],
          [
            "Server",
            "Provides a service or resource to other devices, such as files, DNS or websites.",
          ],
          [
            "Patch panel",
            "Organises building cabling and makes it easier to connect cable runs to switch ports.",
          ],
        ],
      },
      {
        type: "image",
        src: "https://logtech.in/assets/images/services/networking.png",
        alt: "Network switches mounted in a rack and connected with Ethernet patch cables",
        caption:
          "Switches provide multiple Ethernet ports for wired devices and other network equipment.",
        credit: "Image: Logtech networking services",
        href: "https://logtech.in/service",
      },
      {
        type: "callout",
        tone: "tip",
        title: "Interview-ready distinction",
        text: "A switch connects devices within a network; a router connects different networks. This is one of the most important distinctions to understand as a networking beginner.",
      },
    ],
    takeaways: [
      "A switch forwards frames within a LAN using MAC address information.",
      "A router forwards IP packets between networks.",
      "An access point connects Wi-Fi clients to a network.",
      "Consumer gateway devices often combine several networking functions.",
    ],
  },
  {
    slug: "cables-and-media",
    title: "Cables & transmission media",
    section: "Networking essentials",
    description:
      "Explore Ethernet copper, fibre optics, wireless links and the basics of structured cabling.",
    readTime: "7 min read",
    level: "Beginner",
    blocks: [
      {
        type: "paragraph",
        text: "A network needs a medium to carry signals. The medium can be electrical signals over copper, light through optical fibre, or radio waves through the air. The choice affects distance, speed, cost and resistance to interference.",
      },
      { type: "heading", id: "twisted-pair", text: "Twisted-pair Ethernet" },
      {
        type: "image",
        src: "https://api.e-server.com.ua/storage/55970/ethernet-kabel-ili-optika-chto-zhe-vibrati.jpg",
        alt: "Ethernet cable connector beside a cutaway view of fibre optic cable strands",
        caption:
          "Copper Ethernet and fibre-optic media carry signals in different ways.",
        credit: "Image: EServer, Ethernet cable or fibre?",
        href: "https://e-server.com.ua/uk/poradi/ethernet-kabel-abo-optika-shho-zh-vibrati",
      },
      {
        type: "paragraph",
        text: "Most office Ethernet connections use twisted-pair copper cable terminated with 8P8C modular connectors, often casually called RJ45. The pairs are twisted to help reduce electromagnetic interference and crosstalk. Common cable categories include Cat5e, Cat6 and Cat6A.",
      },
      {
        type: "list",
        items: [
          "Cat5e commonly supports 1 Gbit/s Ethernet up to 100 metres in a compliant installation.",
          "Cat6 can support 10 Gbit/s over shorter distances (up to 55 metres under specified conditions).",
          "Cat6A is designed to support 10 Gbit/s up to 100 metres.",
          "Good installation practices matter: avoid sharp bends, excessive pulling force and untidy termination.",
        ],
      },
      { type: "heading", id: "fibre", text: "Fibre-optic cable" },
      {
        type: "paragraph",
        text: "Fibre carries information as pulses of light. It is useful for high bandwidth and longer distances, and it is not affected by electromagnetic interference in the same way as copper. Single-mode fibre is commonly used for longer distances; multimode fibre is often used within buildings and data centres.",
      },
      { type: "heading", id: "wireless", text: "Wireless transmission" },
      {
        type: "paragraph",
        text: "Wi-Fi uses radio frequencies to connect devices without a physical cable. It is convenient and supports mobility, but radio performance depends on distance, walls, interference, channel use and the capabilities of both access point and client.",
      },
      {
        type: "callout",
        tone: "note",
        title: "Link speed is not the same as internet speed",
        text: "A 1 Gbit/s Ethernet link describes the negotiated speed between two interfaces. Your internet throughput may be lower because of your ISP plan, congestion, server capacity, Wi-Fi conditions or other bottlenecks.",
      },
    ],
    takeaways: [
      "Copper Ethernet is common for endpoint connections.",
      "Fibre is well suited to high bandwidth and longer distances.",
      "Wi-Fi uses radio and is affected by the environment.",
      "Cable category, distance and installation quality influence performance.",
    ],
  },
  {
    slug: "ethernet-and-mac",
    title: "Ethernet & MAC addresses",
    section: "Addressing & local delivery",
    description:
      "See how Ethernet frames move across a LAN and what a MAC address represents.",
    readTime: "7 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "paragraph",
        text: "Ethernet is a family of technologies used to create wired local area networks. At the data-link layer, Ethernet carries frames between interfaces on the same local link or LAN segment.",
      },
      { type: "heading", id: "mac-address", text: "What is a MAC address?" },
      {
        type: "paragraph",
        text: "A MAC address identifies a network interface at the data-link layer. A common Ethernet MAC address is 48 bits long and is usually written as six hexadecimal pairs, for example 00:1A:2B:3C:4D:5E. The first part is typically associated with the manufacturer assignment, while the remaining part identifies the interface within that assignment.",
      },
      {
        type: "code",
        label: "Example MAC address",
        code: "00:1A:2B:3C:4D:5E",
        description: "Six hexadecimal octets (48 bits) separated by colons.",
      },
      { type: "heading", id: "frames", text: "Frames and switching" },
      {
        type: "paragraph",
        text: "An Ethernet frame contains source and destination MAC addresses plus a payload and error-detection information. When a frame reaches a switch, the switch can learn the source MAC address on the incoming port. It then uses its MAC address table to decide where to forward frames for known destinations.",
      },
      {
        type: "steps",
        items: [
          {
            title: "A device sends a frame",
            text: "The Ethernet frame includes the sender’s source MAC and the intended destination MAC.",
          },
          {
            title: "The switch learns",
            text: "The switch records that the source MAC address is reachable through the port where the frame arrived.",
          },
          {
            title: "The switch forwards",
            text: "If the destination MAC is known, the switch forwards the frame to the associated port. If unknown, it floods the frame within the VLAN (except the incoming port).",
          },
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "MAC vs IP",
        text: "A MAC address is used for local link delivery; an IP address provides logical addressing that can work across multiple networks. They solve different problems and are both important.",
      },
    ],
    takeaways: [
      "Ethernet sends data in frames.",
      "A MAC address identifies a network interface on a local link.",
      "Switches learn MAC-to-port mappings dynamically.",
      "MAC addressing and IP addressing are complementary, not competing.",
    ],
  },
  {
    slug: "ipv4-addressing",
    title: "IPv4 addressing",
    section: "Addressing & local delivery",
    description:
      "Understand IP addresses, private ranges, public addresses and the default gateway.",
    readTime: "9 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "paragraph",
        text: "An Internet Protocol (IP) address is a logical address assigned to a network interface. Routers use destination IP addresses to forward packets toward other networks. IPv4 addresses are 32 bits long and are usually written as four decimal numbers separated by dots.",
      },
      {
        type: "code",
        label: "Example IPv4 address",
        code: "192.168.1.25",
        description: "Four octets; each is in the range 0–255.",
      },
      {
        type: "heading",
        id: "network-host",
        text: "Network portion and host portion",
      },
      {
        type: "paragraph",
        text: "An IPv4 address is interpreted together with a subnet mask or prefix length. That tells a device which bits identify the network and which bits identify a host within that network. Two devices in the same subnet can normally communicate directly at the IP layer; communication with a different subnet requires a router.",
      },
      { type: "heading", id: "private-ranges", text: "Private IPv4 ranges" },
      {
        type: "table",
        headers: ["Range", "Common use"],
        rows: [
          ["10.0.0.0 – 10.255.255.255", "Large private networks (10.0.0.0/8)"],
          ["172.16.0.0 – 172.31.255.255", "Private networks (172.16.0.0/12)"],
          [
            "192.168.0.0 – 192.168.255.255",
            "Common home and small-office networks (192.168.0.0/16)",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Private addresses are not routed directly across the public internet. A home router often uses Network Address Translation (NAT) to allow multiple private devices to share a public IPv4 address.",
      },
      { type: "heading", id: "gateway", text: "The default gateway" },
      {
        type: "paragraph",
        text: "The default gateway is the router interface a device uses when it needs to reach an IP destination outside its own subnet. If the gateway is missing or incorrect, a computer may still communicate with nearby devices but fail to reach other networks.",
      },
      {
        type: "callout",
        tone: "tip",
        title: "A practical way to remember it",
        text: "Your IP address says where your device belongs logically. Your subnet mask says which destinations are local. Your default gateway is where traffic goes when the destination is not local.",
      },
    ],
    takeaways: [
      "IPv4 addresses are 32-bit logical addresses.",
      "An address must be interpreted with its subnet mask or prefix.",
      "Private IPv4 ranges are used inside private networks.",
      "The default gateway forwards traffic to destinations outside the local subnet.",
    ],
  },
  {
    slug: "subnet-masks-cidr",
    title: "Subnet masks & CIDR",
    section: "Addressing & local delivery",
    description:
      "Learn how subnet masks divide IP addresses into network and host portions.",
    readTime: "10 min read",
    level: "Intermediate",
    blocks: [
      {
        type: "paragraph",
        text: "Subnetting divides an IP address space into smaller networks. It helps organise devices, limit broadcast domains, use address space efficiently and apply different network policies to different groups.",
      },
      { type: "heading", id: "mask", text: "What does a subnet mask do?" },
      {
        type: "paragraph",
        text: "A subnet mask is a 32-bit value that marks which bits of an IPv4 address belong to the network prefix. A 1 in the mask represents a network bit; a 0 represents a host bit. The familiar dotted-decimal format is one way to write it.",
      },
      {
        type: "table",
        headers: ["CIDR prefix", "Subnet mask", "Addresses in subnet"],
        rows: [
          [
            "/24",
            "255.255.255.0",
            "256 total (254 commonly usable host addresses)",
          ],
          ["/25", "255.255.255.128", "128 total (126 commonly usable)"],
          ["/26", "255.255.255.192", "64 total (62 commonly usable)"],
          ["/30", "255.255.255.252", "4 total (2 commonly usable)"],
        ],
      },
      { type: "heading", id: "cidr", text: "CIDR notation" },
      {
        type: "paragraph",
        text: "Classless Inter-Domain Routing (CIDR) notation writes the prefix length after a slash. For example, 192.168.10.0/24 means the first 24 bits are the network prefix, leaving 8 host bits.",
      },
      {
        type: "code",
        label: "Example subnet",
        code: "Network:      192.168.10.0/24\nSubnet mask:  255.255.255.0\nFirst host:   192.168.10.1\nLast host:    192.168.10.254\nBroadcast:    192.168.10.255",
        description:
          "A typical /24 IPv4 subnet. The network and broadcast addresses are not assigned to normal hosts.",
      },
      {
        type: "callout",
        tone: "warning",
        title: "Usable host counts have exceptions",
        text: "For ordinary IPv4 subnets, the all-zero host address identifies the network and the all-one host address is the directed broadcast. Very small prefixes and special-purpose networks have additional rules, so do not apply the simple host-count rule blindly.",
      },
      {
        type: "heading",
        id: "same-subnet",
        text: "How a host decides whether a destination is local",
      },
      {
        type: "paragraph",
        text: "A host applies its subnet mask to its own IP address and to the destination IP address. If the resulting network IDs match, it treats the destination as local and tries to deliver directly. If they differ, it sends the packet to its default gateway.",
      },
    ],
    takeaways: [
      "A subnet mask separates network bits from host bits.",
      "CIDR /24 means 24 network bits and 8 host bits.",
      "Subnetting creates smaller logical networks.",
      "Hosts use the subnet mask to decide whether to send traffic directly or via a router.",
    ],
  },
  {
    slug: "dhcp-and-arp",
    title: "DHCP & ARP",
    section: "Addressing & local delivery",
    description:
      "See how devices receive IP settings automatically and find local MAC addresses.",
    readTime: "8 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "heading",
        id: "dhcp",
        text: "DHCP: automatic network configuration",
      },
      {
        type: "paragraph",
        text: "The Dynamic Host Configuration Protocol (DHCP) automatically provides clients with network settings such as an IP address, subnet mask, default gateway and DNS server addresses. Without DHCP, these settings can be entered manually, but that becomes difficult to manage at scale.",
      },
      { type: "heading", id: "dora", text: "The DHCP DORA process" },
      {
        type: "steps",
        items: [
          {
            title: "Discover",
            text: "The client broadcasts a DHCP Discover message to find available DHCP servers.",
          },
          {
            title: "Offer",
            text: "A DHCP server offers an address and configuration options.",
          },
          {
            title: "Request",
            text: "The client requests the offered address.",
          },
          {
            title: "Acknowledge",
            text: "The server confirms the lease and the client can configure its interface.",
          },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "Lease, not ownership",
        text: "A DHCP address is normally leased for a period of time. The client may renew the lease, and the server manages which addresses are available to hand out.",
      },
      {
        type: "heading",
        id: "arp",
        text: "ARP: finding a MAC address on IPv4 LANs",
      },
      {
        type: "paragraph",
        text: "The Address Resolution Protocol (ARP) maps an IPv4 address to a MAC address on a local network. If a computer knows the destination is local but does not know its MAC address, it broadcasts an ARP request asking which interface owns that IP address. The owner replies with its MAC address.",
      },
      {
        type: "paragraph",
        text: "When the destination is outside the local subnet, the sender does not ARP for the remote host. It resolves the MAC address of the default gateway instead, because the router is the next hop on the local link.",
      },
      {
        type: "code",
        label: "Windows: inspect the ARP cache",
        code: "arp -a",
        description: "Shows learned IPv4-to-MAC mappings on the local system.",
      },
    ],
    takeaways: [
      "DHCP automates IP configuration.",
      "DORA stands for Discover, Offer, Request and Acknowledge.",
      "ARP resolves local IPv4 addresses to MAC addresses.",
      "For remote destinations, a host resolves the MAC address of its next-hop gateway.",
    ],
  },
  {
    slug: "osi-and-tcp-ip",
    title: "OSI & TCP/IP models",
    section: "Protocols & services",
    description:
      "Use networking layers to understand where protocols and troubleshooting fit.",
    readTime: "9 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "paragraph",
        text: "Networking involves many technologies working together. Layered models organise those responsibilities so that equipment and software can interoperate. The OSI model is a seven-layer reference model; the TCP/IP model is a practical model commonly used to describe internet protocols.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Osi-model.png",
        alt: "Diagram of the seven OSI networking layers and their data units",
        caption:
          "The OSI reference model: seven layers, from the physical medium to applications.",
        credit: "Image: Wikimedia Commons, Osi-model.png",
        href: "https://commons.wikimedia.org/wiki/File:Osi-model.png",
      },
      { type: "heading", id: "osi-layers", text: "The seven OSI layers" },
      {
        type: "table",
        headers: ["Layer", "Name", "What it broadly does"],
        rows: [
          [
            "7",
            "Application",
            "Network services used by applications, such as HTTP and DNS",
          ],
          [
            "6",
            "Presentation",
            "Data representation, encoding and encryption concepts",
          ],
          ["5", "Session", "Manages communication sessions"],
          ["4", "Transport", "End-to-end transport; TCP and UDP"],
          ["3", "Network", "Logical addressing and routing; IP"],
          [
            "2",
            "Data Link",
            "Local delivery, frames and MAC addressing; Ethernet",
          ],
          [
            "1",
            "Physical",
            "Signals, cabling, connectors and radio transmission",
          ],
        ],
      },
      { type: "heading", id: "tcp-model", text: "The TCP/IP model" },
      {
        type: "paragraph",
        text: "The TCP/IP model is often shown with four layers: Application, Transport, Internet and Network Access (sometimes called Link). It groups some OSI responsibilities together and maps more directly to the protocol suite used on the internet.",
      },
      {
        type: "image",
        src: "https://ivansalloum.com/content/images/2024/11/TCP-IP.png",
        alt: "Diagram showing the four layers of the TCP IP networking model",
        caption:
          "The four-layer TCP/IP model and examples of protocols associated with each layer.",
        credit: "Image: Ivan Salloum, Understanding TCP",
        href: "https://ivansalloum.com/understanding-tcp-and-the-three-way-handshake/",
      },
      {
        type: "callout",
        tone: "tip",
        title: "Use layers as a troubleshooting map",
        text: "If a cable is unplugged, start at the Physical layer. If a host has the wrong IP settings, investigate the Network layer. If DNS lookup fails, investigate the application layer service and its configuration.",
      },
    ],
    takeaways: [
      "Layered models separate networking responsibilities.",
      "OSI has seven layers; TCP/IP is often represented with four.",
      "Ethernet is associated with the link layer; IP with the network/internet layer.",
      "Layer models help explain protocols and isolate faults.",
    ],
  },
  {
    slug: "tcp-udp-and-ports",
    title: "TCP, UDP & port numbers",
    section: "Protocols & services",
    description:
      "Understand transport protocols, connection behaviour and the meaning of ports.",
    readTime: "9 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "paragraph",
        text: "IP gets packets from one host to another, but applications on those hosts also need a way to identify which service should receive the data. The transport layer provides this process-to-process communication. Two important transport protocols are TCP and UDP.",
      },
      {
        type: "heading",
        id: "tcp",
        text: "TCP: reliable, connection-oriented transport",
      },
      {
        type: "paragraph",
        text: "Transmission Control Protocol (TCP) establishes a connection, numbers bytes, acknowledges received data and retransmits missing data. It presents an ordered byte stream to the application. This reliability is useful for web pages, file transfers and many application protocols.",
      },
      { type: "heading", id: "handshake", text: "The TCP three-way handshake" },
      {
        type: "steps",
        items: [
          {
            title: "SYN",
            text: "The client asks to start a connection and proposes initial sequence information.",
          },
          {
            title: "SYN-ACK",
            text: "The server acknowledges the request and sends its own synchronisation information.",
          },
          {
            title: "ACK",
            text: "The client acknowledges the server. The connection can now carry application data.",
          },
        ],
      },
      { type: "heading", id: "udp", text: "UDP: lightweight datagrams" },
      {
        type: "paragraph",
        text: "User Datagram Protocol (UDP) sends independent datagrams without establishing a connection or guaranteeing delivery, ordering or retransmission. It has less protocol overhead and is useful when low latency or application-controlled recovery matters, for example real-time voice, video, DNS queries and some games.",
      },
      {
        type: "table",
        headers: ["TCP", "UDP"],
        rows: [
          ["Connection-oriented", "Connectionless"],
          ["Reliable, ordered byte stream", "Best-effort datagrams"],
          ["More transport management", "Small header and low overhead"],
          [
            "Web traffic, SSH, file transfer",
            "DNS queries, voice/video, streaming and games",
          ],
        ],
      },
      { type: "heading", id: "ports", text: "Ports identify services" },
      {
        type: "paragraph",
        text: "A port is a 16-bit number used by TCP or UDP to identify an application endpoint on a host. An IP address identifies the host/interface; the transport protocol and port identify the destination service. A socket is commonly described using an IP address, transport protocol and port.",
      },
      {
        type: "table",
        headers: ["Port", "Common service"],
        rows: [
          ["22/TCP", "SSH — secure remote login"],
          ["53/TCP & UDP", "DNS — domain name system"],
          ["80/TCP", "HTTP — web traffic"],
          ["443/TCP", "HTTPS — encrypted web traffic"],
          ["67/68 UDP", "DHCP server/client"],
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "Ports are not physical connectors",
        text: "A TCP/UDP port is a logical number used by software. An Ethernet port is a physical network interface. The same word is used for two different ideas.",
      },
    ],
    takeaways: [
      "TCP offers reliable, ordered delivery using acknowledgements and retransmissions.",
      "UDP sends datagrams without built-in delivery guarantees.",
      "Port numbers help a host deliver traffic to the right application.",
      "A transport endpoint is commonly identified by protocol, IP address and port.",
    ],
  },
  {
    slug: "dns",
    title: "DNS: names to IP addresses",
    section: "Protocols & services",
    description:
      "Follow a DNS lookup and learn why domain names need a distributed naming system.",
    readTime: "8 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "paragraph",
        text: "People use names such as example.com, but IP networks deliver packets using IP addresses. The Domain Name System (DNS) is a distributed, hierarchical naming system that allows clients to look up records associated with domain names.",
      },
      {
        type: "image",
        src: "https://media2.dev.to/dynamic/image/width%3D800%2Cheight%3D%2Cfit%3Dscale-down%2Cgravity%3Dauto%2Cformat%3Dauto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Ft2gacakndpckhu4rz9sl.png",
        alt: "Flow diagram showing the steps in a DNS lookup",
        caption:
          "A simplified DNS lookup: a resolver follows the DNS hierarchy until it finds an authoritative answer.",
        credit: "Image: DNS Resolution Flow, DEV Community",
        href: "https://dev.to/rajesh_kumar_b7a2c16a37b1/how-dns-resolution-works-17jg",
      },
      { type: "heading", id: "lookup", text: "What happens during a lookup?" },
      {
        type: "steps",
        items: [
          {
            title: "The client checks locally",
            text: "The operating system or browser may have a cached answer. If not, it asks a configured recursive resolver.",
          },
          {
            title: "The resolver finds the answer",
            text: "If the answer is not cached, the resolver can query root, top-level-domain and authoritative DNS servers.",
          },
          {
            title: "The answer returns",
            text: "The resolver returns the requested record, commonly an A record for an IPv4 address or AAAA record for IPv6.",
          },
          {
            title: "The client connects",
            text: "The application can now use the IP address to establish a connection to the destination service.",
          },
        ],
      },
      { type: "heading", id: "records", text: "Common DNS record types" },
      {
        type: "table",
        headers: ["Record", "Purpose"],
        rows: [
          ["A", "Maps a name to an IPv4 address"],
          ["AAAA", "Maps a name to an IPv6 address"],
          ["CNAME", "Creates an alias pointing to another DNS name"],
          ["MX", "Identifies mail servers for a domain"],
          [
            "TXT",
            "Stores text data, often used for verification and email security policies",
          ],
          ["NS", "Identifies authoritative name servers for a zone"],
        ],
      },
      {
        type: "heading",
        id: "troubleshooting-dns",
        text: "Useful DNS commands",
      },
      {
        type: "code",
        label: "Windows, macOS and Linux",
        code: "nslookup example.com\n# On systems with dig installed:\ndig example.com",
        description:
          "Queries DNS and displays the records returned by a resolver.",
      },
      {
        type: "callout",
        tone: "tip",
        title: "A classic troubleshooting clue",
        text: "If you can reach a website by IP address but not by its domain name, DNS is one possible cause. It is not proof on its own, but it gives you a useful direction to investigate.",
      },
    ],
    takeaways: [
      "DNS translates names into records such as IP addresses.",
      "Recursive resolvers cache responses to make lookups faster.",
      "A and AAAA records contain IPv4 and IPv6 addresses respectively.",
      "nslookup and dig help investigate DNS issues.",
    ],
  },
  {
    slug: "how-the-web-works",
    title: "What happens when you open a website?",
    section: "Protocols & services",
    description:
      "Connect the concepts: DNS, routing, TCP, TLS and HTTP in one practical flow.",
    readTime: "8 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "paragraph",
        text: "Opening a website looks simple, but several networking steps happen behind the scenes. The exact sequence varies with caching, the protocol in use and browser behaviour, but this walkthrough shows the main ideas.",
      },
      {
        type: "steps",
        items: [
          {
            title: "You enter a URL",
            text: "The browser parses the address, identifies the hostname and determines which protocol and port to use.",
          },
          {
            title: "DNS resolution",
            text: "The browser or operating system obtains an IP address for the hostname, using cached information or a DNS resolver.",
          },
          {
            title: "The client reaches the server",
            text: "The computer checks whether the destination is local. Usually it is remote, so the packet is sent to the default gateway and routed across networks.",
          },
          {
            title: "A transport connection is created",
            text: "For traditional HTTP/1.1 and HTTP/2 over TCP, the client establishes TCP. Modern HTTP/3 uses QUIC over UDP.",
          },
          {
            title: "Security is negotiated",
            text: "For HTTPS, TLS provides encryption and authenticates the server certificate. With HTTP/3, TLS 1.3 is integrated into QUIC.",
          },
          {
            title: "HTTP request and response",
            text: "The browser sends an HTTP request. The server returns a response with a status code, headers and possibly page content.",
          },
          {
            title: "The browser renders the page",
            text: "The browser processes HTML, CSS, JavaScript and other resources, often making additional requests.",
          },
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "One URL, many connections",
        text: "A page can load scripts, images, fonts and API data from several hostnames. The browser may reuse connections or open multiple connections depending on the protocols and server configuration.",
      },
      { type: "heading", id: "http-https", text: "HTTP and HTTPS" },
      {
        type: "paragraph",
        text: "HTTP is an application-layer protocol for requests and responses. HTTPS is HTTP protected by TLS. Encryption helps prevent outsiders on the path from reading or changing the application data, while certificate validation helps the browser verify the server identity.",
      },
      {
        type: "code",
        label: "Common web ports",
        code: "HTTP   TCP/80\nHTTPS  TCP/443\nHTTP/3 UDP/443 (QUIC)",
        description:
          "These are the usual default ports; administrators can configure services to use other ports.",
      },
    ],
    takeaways: [
      "DNS resolves the site name to an IP address.",
      "Routers move packets toward remote networks.",
      "TCP or QUIC provides the transport for modern web traffic.",
      "HTTPS protects HTTP communication using TLS.",
    ],
  },
  {
    slug: "troubleshooting-tools",
    title: "Basic troubleshooting tools",
    section: "Practical networking",
    description:
      "Build a repeatable troubleshooting routine with ipconfig, ping, tracert and nslookup.",
    readTime: "9 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "paragraph",
        text: "Good troubleshooting is structured. Start with the symptom, identify what changed, test one layer at a time and record the result. Avoid changing several settings at once because that makes it difficult to identify the cause.",
      },
      {
        type: "heading",
        id: "ipconfig",
        text: "1. Check your IP configuration",
      },
      {
        type: "code",
        label: "Windows commands",
        code: "ipconfig\nipconfig /all",
        description:
          "Displays IP configuration. The /all option includes details such as physical address, DHCP and DNS settings.",
      },
      {
        type: "paragraph",
        text: "Check whether the interface is enabled, whether it has an expected IP address and subnet mask, and whether the default gateway and DNS servers are present. An address beginning with 169.254 often indicates that a Windows client has self-assigned an IPv4 link-local address after failing to obtain a DHCP lease.",
      },
      { type: "heading", id: "ping", text: "2. Test reachability with ping" },
      {
        type: "code",
        label: "Examples",
        code: "ping 127.0.0.1\nping 192.168.1.1\nping 1.1.1.1\nping example.com",
        description:
          "Tests IP reachability using ICMP Echo Request and Echo Reply messages.",
      },
      {
        type: "paragraph",
        text: "A useful sequence is to ping the loopback address, your local gateway, a known external IP address and then a domain name. Some hosts and networks block ICMP, so a failed ping does not always mean the service itself is unavailable.",
      },
      { type: "heading", id: "tracert", text: "3. See the path with tracert" },
      {
        type: "code",
        label: "Windows",
        code: "tracert example.com\n\n# Linux / macOS often use:\ntraceroute example.com",
        description:
          "Shows the hops toward a destination, using TTL or hop-limit behaviour.",
      },
      { type: "heading", id: "nslookup", text: "4. Test DNS separately" },
      {
        type: "code",
        label: "DNS lookup",
        code: "nslookup example.com",
        description:
          "Checks whether a resolver can return DNS information for a name.",
      },
      {
        type: "heading",
        id: "routine",
        text: "A simple troubleshooting sequence",
      },
      {
        type: "steps",
        items: [
          {
            title: "Define the problem",
            text: "Is one device affected, one application, one site, or the whole network?",
          },
          {
            title: "Check the physical and Wi-Fi connection",
            text: "Look at cables, link lights, Wi-Fi association and interface status.",
          },
          {
            title: "Verify IP settings",
            text: "Check address, subnet mask, gateway and DNS configuration.",
          },
          {
            title: "Test progressively",
            text: "Try loopback, local gateway, external IP, DNS lookup and application access.",
          },
          {
            title: "Document and narrow it down",
            text: "Write down command output, timestamps and changes. Escalate with useful evidence if needed.",
          },
        ],
      },
    ],
    takeaways: [
      "Troubleshoot from the local interface outward.",
      "ipconfig reveals local IP configuration on Windows.",
      "ping tests ICMP reachability but is not a definitive application test.",
      "tracert/traceroute and nslookup help isolate routing and DNS problems.",
    ],
  },
  {
    slug: "network-security-basics",
    title: "Network security basics",
    section: "Practical networking",
    description:
      "Get familiar with segmentation, firewalls, secure Wi-Fi and everyday defensive practices.",
    readTime: "8 min read",
    level: "Beginner",
    blocks: [
      {
        type: "paragraph",
        text: "A network should provide the connectivity people need while limiting unnecessary access. Security is not one device or one setting: it is a combination of architecture, configuration, updates, monitoring and user behaviour.",
      },
      { type: "heading", id: "firewalls", text: "Firewalls and traffic rules" },
      {
        type: "paragraph",
        text: "A firewall enforces rules about which network traffic is permitted. Rules may consider source and destination addresses, protocols, ports, connection state and application details. A default-deny approach blocks traffic unless it is explicitly allowed, although real policies must be designed carefully to support required services.",
      },
      { type: "heading", id: "segmentation", text: "Network segmentation" },
      {
        type: "paragraph",
        text: "Segmentation divides a network into separate logical areas, often using VLANs and routing or firewall policies. For example, a business might separate staff devices, servers, guest Wi-Fi and building-management equipment. This can reduce unnecessary access and limit the impact of an incident.",
      },
      { type: "heading", id: "wifi", text: "Secure Wi-Fi" },
      {
        type: "list",
        items: [
          "Use WPA2-AES or WPA3 where supported; avoid obsolete WEP and outdated security modes.",
          "Use a strong, unique Wi-Fi passphrase.",
          "Change default administrator credentials on network equipment.",
          "Keep router and access point firmware updated.",
          "Provide a separate guest network where appropriate.",
        ],
      },
      {
        type: "heading",
        id: "principles",
        text: "Everyday security principles",
      },
      {
        type: "list",
        items: [
          "Least privilege — users and systems should receive only the access they need.",
          "Patch management — keep operating systems, network equipment and applications updated.",
          "Backups — maintain recoverable copies of important configurations and data.",
          "Monitoring — review logs and alerts for unusual activity.",
          "Physical security — protect wiring closets, network racks and console access.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "Security is a process",
        text: "A firewall cannot compensate for every weak password, unpatched server, exposed management interface or unsafe user action. Use multiple defensive layers and review them regularly.",
      },
    ],
    takeaways: [
      "Firewalls enforce traffic policies.",
      "Segmentation separates groups of systems and can limit unwanted access.",
      "Use modern Wi-Fi security and strong credentials.",
      "Security depends on layered controls and ongoing maintenance.",
    ],
  },
  {
    slug: "putting-it-together",
    title: "Putting it all together",
    section: "Practical networking",
    description:
      "Walk through a small office network and connect the concepts you have learned.",
    readTime: "7 min read",
    level: "Beginner+",
    blocks: [
      {
        type: "paragraph",
        text: "You are helping set up a small office with desktop computers, laptops, a network printer and a file server. The office needs internet access, shared resources and a guest Wi-Fi network. Here is how the core networking pieces fit together.",
      },
      { type: "heading", id: "design", text: "A basic design" },
      {
        type: "steps",
        items: [
          {
            title: "Connect the ISP service",
            text: "The ISP handoff (for example, an ONT for fibre) connects to the organisation’s edge router or firewall.",
          },
          {
            title: "Connect the LAN switch",
            text: "The router/firewall connects to a managed Ethernet switch. Endpoints, servers and access points connect to switch ports.",
          },
          {
            title: "Provide Wi-Fi",
            text: "Wireless access points connect to the LAN. Staff and guest wireless networks can be placed into separate VLANs.",
          },
          {
            title: "Assign network settings",
            text: "DHCP provides addresses, subnet masks, gateways and DNS resolver information to clients.",
          },
          {
            title: "Control access",
            text: "Firewall and segmentation rules permit the services staff need while restricting guest access to internal systems.",
          },
        ],
      },
      {
        type: "heading",
        id: "example-address-plan",
        text: "Example address plan",
      },
      {
        type: "table",
        headers: ["Network", "Example subnet", "Purpose"],
        rows: [
          ["Staff LAN", "192.168.10.0/24", "Employee computers and phones"],
          [
            "Server LAN",
            "192.168.20.0/24",
            "Shared services and internal servers",
          ],
          [
            "Guest Wi-Fi",
            "192.168.30.0/24",
            "Internet access for visitors only",
          ],
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "An example, not a universal design",
        text: "This is a learning example. A real network design needs requirements gathering, address planning, redundancy decisions, security review, capacity planning and documentation.",
      },
      {
        type: "heading",
        id: "what-to-practice",
        text: "What to practise next",
      },
      {
        type: "list",
        items: [
          "Draw a home network and label the modem/ONT, router, switch, access point and endpoints.",
          "Use ipconfig to identify your current IP address, subnet mask, gateway and DNS servers.",
          "Use ping and nslookup to compare connectivity by IP address and by domain name.",
          "Practise explaining the difference between a switch and a router in your own words.",
          "Create a small subnetting worksheet and calculate the range for a /24, /25 and /26.",
        ],
      },
    ],
    takeaways: [
      "A typical office network combines a router/firewall, switches and access points.",
      "DHCP gives clients the settings they need to communicate.",
      "VLANs and firewall rules can separate staff, server and guest traffic.",
      "Documenting the design is part of good IT operations.",
    ],
  },
];

const sectionOrder = [
  "Networking essentials",
  "Addressing & local delivery",
  "Protocols & services",
  "Practical networking",
];

export const lessonSections: LessonSection[] = sectionOrder.map((title) => ({
  title,
  description:
    title === "Networking essentials"
      ? "Build your mental model"
      : title === "Addressing & local delivery"
        ? "How devices are identified"
        : title === "Protocols & services"
          ? "How communication works"
          : "Apply the fundamentals",
  lessons: lessons.filter((lesson) => lesson.section === title),
}));

export const allLessons = lessons;
export const getLesson = (slug: string) =>
  lessons.find((lesson) => lesson.slug === slug);
export const getLessonIndex = (slug: string) =>
  lessons.findIndex((lesson) => lesson.slug === slug);

const germanSectionTitles: Record<string, string> = {
  "Networking essentials": "Grundlagen der Netzwerktechnik",
  "Addressing & local delivery": "Adressierung und lokale Übertragung",
  "Protocols & services": "Protokolle und Dienste",
  "Practical networking": "Netzwerktechnik in der Praxis",
};

const germanSectionDescriptions: Record<string, string> = {
  "Networking essentials": "Ein solides Grundverständnis aufbauen",
  "Addressing & local delivery": "Geräte identifizieren und lokal verbinden",
  "Protocols & services": "Kommunikation und Netzwerkdienste verstehen",
  "Practical networking": "Grundlagen praktisch anwenden",
};

export function getLessons(language: "en" | "de") {
  return language === "de" ? lessons.map(translateLesson) : lessons;
}

export function getLessonSections(language: "en" | "de") {
  const localizedLessons = getLessons(language);
  return sectionOrder.map((title) => {
    const localizedTitle =
      language === "de" ? germanSectionTitles[title] : title;
    return {
      title: localizedTitle,
      description:
        language === "de"
          ? germanSectionDescriptions[title]
          : title === "Networking essentials"
            ? "Build your mental model"
            : title === "Addressing & local delivery"
              ? "How devices are identified"
              : title === "Protocols & services"
                ? "How communication works"
                : "Apply the fundamentals",
      lessons: localizedLessons.filter(
        (lesson) => lesson.section === localizedTitle,
      ),
    };
  });
}
