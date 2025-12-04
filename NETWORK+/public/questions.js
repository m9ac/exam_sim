// CompTIA Network+ N10-009 Exam Topics Configuration
const examTopics = {
    'Networking Concepts': {
        name: 'Networking Concepts',
        description: 'OSI model, IP addressing, subnetting, protocols, network topologies, cloud concepts',
        weight: 23
    },
    'Network Implementation': {
        name: 'Network Implementation',
        description: 'Routing, switching, wireless, network services, WAN technologies',
        weight: 20
    },
    'Network Operations': {
        name: 'Network Operations',
        description: 'Documentation, monitoring, disaster recovery, scanning, patching, remote access',
        weight: 19
    },
    'Network Security': {
        name: 'Network Security',
        description: 'Physical security, authentication, encryption, access control, wireless security',
        weight: 14
    },
    'Network Troubleshooting': {
        name: 'Network Troubleshooting',
        description: 'Troubleshooting methodology, common issues, tools, performance optimization',
        weight: 24
    }
};

const quizQuestions = [
    // Networking Concepts (46 questions)
    {
        id: 1,
        question: "At which layer of the OSI model does a router primarily operate?",
        type: "single",
        options: [
            "Layer 2 - Data Link",
            "Layer 3 - Network",
            "Layer 4 - Transport",
            "Layer 7 - Application"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 2,
        question: "Which protocols operate at the Transport layer of the OSI model?",
        type: "multiple",
        options: [
            "TCP",
            "UDP",
            "IP",
            "ICMP"
        ],
        correct: [0, 1],
        category: "Networking Concepts"
    },
    {
        id: 3,
        question: "What is the maximum number of usable host addresses in a /26 subnet?",
        type: "single",
        options: [
            "30",
            "62",
            "126",
            "254"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 4,
        question: "Which subnet mask corresponds to a /24 CIDR notation?",
        type: "single",
        options: [
            "255.255.0.0",
            "255.255.255.0",
            "255.255.255.128",
            "255.255.255.252"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 5,
        question: "What is the default port number for HTTPS traffic?",
        type: "single",
        options: [
            "80",
            "443",
            "8080",
            "8443"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 6,
        question: "Which of the following are valid IPv6 address types?",
        type: "multiple",
        options: [
            "Unicast",
            "Multicast",
            "Anycast",
            "Broadcast"
        ],
        correct: [0, 1, 2],
        category: "Networking Concepts"
    },
    {
        id: 7,
        question: "What is the loopback address range in IPv4?",
        type: "single",
        options: [
            "10.0.0.0/8",
            "127.0.0.0/8",
            "169.254.0.0/16",
            "192.168.0.0/16"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 8,
        question: "Which protocol is used to automatically assign IP addresses to devices on a network?",
        type: "single",
        options: [
            "DNS",
            "DHCP",
            "ARP",
            "ICMP"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 9,
        question: "What are the characteristics of TCP?",
        type: "multiple",
        options: [
            "Connection-oriented",
            "Guaranteed delivery",
            "Connectionless",
            "Error checking"
        ],
        correct: [0, 1, 3],
        category: "Networking Concepts"
    },
    {
        id: 10,
        question: "Which port does SSH use by default?",
        type: "single",
        options: [
            "21",
            "22",
            "23",
            "25"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 11,
        question: "At which OSI layer does MAC addressing occur?",
        type: "single",
        options: [
            "Physical",
            "Data Link",
            "Network",
            "Transport"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 12,
        question: "What is the primary purpose of the DNS protocol?",
        type: "single",
        options: [
            "Assign IP addresses dynamically",
            "Resolve domain names to IP addresses",
            "Transfer files between hosts",
            "Synchronize time across networks"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 13,
        question: "Which of the following are private IPv4 address ranges?",
        type: "multiple",
        options: [
            "10.0.0.0/8",
            "172.16.0.0/12",
            "192.168.0.0/16",
            "224.0.0.0/4"
        ],
        correct: [0, 1, 2],
        category: "Networking Concepts"
    },
    {
        id: 14,
        question: "What is the maximum transmission unit (MTU) for standard Ethernet?",
        type: "single",
        options: [
            "1024 bytes",
            "1500 bytes",
            "9000 bytes",
            "65535 bytes"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 15,
        question: "Which protocol uses port 161?",
        type: "single",
        options: [
            "SNMP",
            "LDAP",
            "RDP",
            "SIP"
        ],
        correct: [0],
        category: "Networking Concepts"
    },
    {
        id: 16,
        question: "How many bits are in an IPv6 address?",
        type: "single",
        options: [
            "32",
            "64",
            "128",
            "256"
        ],
        correct: [2],
        category: "Networking Concepts"
    },
    {
        id: 17,
        question: "Which protocols are connectionless?",
        type: "multiple",
        options: [
            "UDP",
            "TCP",
            "ICMP",
            "IP"
        ],
        correct: [0, 2, 3],
        category: "Networking Concepts"
    },
    {
        id: 18,
        question: "What is the purpose of ARP?",
        type: "single",
        options: [
            "Resolve IP addresses to MAC addresses",
            "Resolve domain names to IP addresses",
            "Assign IP addresses dynamically",
            "Route packets between networks"
        ],
        correct: [0],
        category: "Networking Concepts"
    },
    {
        id: 19,
        question: "Which port does FTP use for data transfer by default?",
        type: "single",
        options: [
            "20",
            "21",
            "22",
            "23"
        ],
        correct: [0],
        category: "Networking Concepts"
    },
    {
        id: 20,
        question: "What is the network address for 192.168.10.150/28?",
        type: "single",
        options: [
            "192.168.10.0",
            "192.168.10.128",
            "192.168.10.144",
            "192.168.10.160"
        ],
        correct: [2],
        category: "Networking Concepts"
    },
    {
        id: 21,
        question: "Which OSI layers are combined in the TCP/IP model's Application layer?",
        type: "multiple",
        options: [
            "Application",
            "Presentation",
            "Session",
            "Transport"
        ],
        correct: [0, 1, 2],
        category: "Networking Concepts"
    },
    {
        id: 22,
        question: "What is the broadcast address for the network 10.20.30.0/25?",
        type: "single",
        options: [
            "10.20.30.127",
            "10.20.30.128",
            "10.20.30.255",
            "10.20.31.255"
        ],
        correct: [0],
        category: "Networking Concepts"
    },
    {
        id: 23,
        question: "Which protocol is used for sending email?",
        type: "single",
        options: [
            "POP3",
            "IMAP",
            "SMTP",
            "SNMP"
        ],
        correct: [2],
        category: "Networking Concepts"
    },
    {
        id: 24,
        question: "What are characteristics of UDP?",
        type: "multiple",
        options: [
            "Connectionless",
            "No guaranteed delivery",
            "Lower overhead than TCP",
            "Three-way handshake"
        ],
        correct: [0, 1, 2],
        category: "Networking Concepts"
    },
    {
        id: 25,
        question: "Which port does Telnet use?",
        type: "single",
        options: [
            "21",
            "22",
            "23",
            "25"
        ],
        correct: [2],
        category: "Networking Concepts"
    },
    {
        id: 26,
        question: "What is the purpose of the NTP protocol?",
        type: "single",
        options: [
            "Transfer files",
            "Synchronize time",
            "Monitor networks",
            "Encrypt data"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 27,
        question: "How many usable host addresses are in a /30 subnet?",
        type: "single",
        options: [
            "0",
            "2",
            "4",
            "6"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 28,
        question: "Which of the following are link-local addresses?",
        type: "multiple",
        options: [
            "169.254.0.0/16",
            "fe80::/10",
            "127.0.0.0/8",
            "::1/128"
        ],
        correct: [0, 1],
        category: "Networking Concepts"
    },
    {
        id: 29,
        question: "What does CIDR stand for?",
        type: "single",
        options: [
            "Classless Internet Domain Routing",
            "Classless Inter-Domain Routing",
            "Classified Internal Domain Routing",
            "Classified Internet Data Routing"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 30,
        question: "Which protocol operates at port 3389?",
        type: "single",
        options: [
            "SSH",
            "Telnet",
            "RDP",
            "VNC"
        ],
        correct: [2],
        category: "Networking Concepts"
    },
    {
        id: 31,
        question: "What is the IPv6 loopback address?",
        type: "single",
        options: [
            "::1",
            "127.0.0.1",
            "fe80::1",
            "::0"
        ],
        correct: [0],
        category: "Networking Concepts"
    },
    {
        id: 32,
        question: "Which encapsulation occurs at the Data Link layer?",
        type: "single",
        options: [
            "Segments",
            "Packets",
            "Frames",
            "Bits"
        ],
        correct: [2],
        category: "Networking Concepts"
    },
    {
        id: 33,
        question: "What are valid uses of ICMP?",
        type: "multiple",
        options: [
            "Ping",
            "Traceroute",
            "Error reporting",
            "File transfer"
        ],
        correct: [0, 1, 2],
        category: "Networking Concepts"
    },
    {
        id: 34,
        question: "Which port does LDAP use?",
        type: "single",
        options: [
            "389",
            "443",
            "636",
            "3389"
        ],
        correct: [0],
        category: "Networking Concepts"
    },
    {
        id: 35,
        question: "What is the default subnet mask for a Class C network?",
        type: "single",
        options: [
            "255.0.0.0",
            "255.255.0.0",
            "255.255.255.0",
            "255.255.255.255"
        ],
        correct: [2],
        category: "Networking Concepts"
    },
    {
        id: 36,
        question: "Which protocols use port 53?",
        type: "multiple",
        options: [
            "DNS (TCP)",
            "DNS (UDP)",
            "DHCP",
            "TFTP"
        ],
        correct: [0, 1],
        category: "Networking Concepts"
    },
    {
        id: 37,
        question: "What is the purpose of a subnet mask?",
        type: "single",
        options: [
            "Identify the network and host portions of an IP address",
            "Encrypt network traffic",
            "Assign IP addresses automatically",
            "Route packets between networks"
        ],
        correct: [0],
        category: "Networking Concepts"
    },
    {
        id: 38,
        question: "Which protocol is used for VoIP signaling?",
        type: "single",
        options: [
            "RTP",
            "SIP",
            "FTP",
            "SNMP"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 39,
        question: "How many subnets can be created from a /24 network using a /27 mask?",
        type: "single",
        options: [
            "2",
            "4",
            "8",
            "16"
        ],
        correct: [2],
        category: "Networking Concepts"
    },
    {
        id: 40,
        question: "Which are characteristics of multicast addresses?",
        type: "multiple",
        options: [
            "One-to-many communication",
            "Class D addresses (224.0.0.0-239.255.255.255)",
            "Used for streaming media",
            "Each host has a unique address"
        ],
        correct: [0, 1, 2],
        category: "Networking Concepts"
    },
    {
        id: 41,
        question: "What does TTL stand for in networking?",
        type: "single",
        options: [
            "Total Transfer Limit",
            "Time To Live",
            "Transport Layer Logic",
            "Transmission Time Length"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 42,
        question: "Which port does SMTP use?",
        type: "single",
        options: [
            "25",
            "110",
            "143",
            "587"
        ],
        correct: [0],
        category: "Networking Concepts"
    },
    {
        id: 43,
        question: "What is the maximum number of hosts in a /29 subnet?",
        type: "single",
        options: [
            "2",
            "6",
            "8",
            "14"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 44,
        question: "Which protocols operate at the Application layer?",
        type: "multiple",
        options: [
            "HTTP",
            "FTP",
            "TCP",
            "SMTP"
        ],
        correct: [0, 1, 3],
        category: "Networking Concepts"
    },
    {
        id: 45,
        question: "What is the purpose of the three-way handshake in TCP?",
        type: "single",
        options: [
            "Encrypt data",
            "Establish a connection",
            "Route packets",
            "Assign IP addresses"
        ],
        correct: [1],
        category: "Networking Concepts"
    },
    {
        id: 46,
        question: "Which addressing type sends data to all devices on a network segment?",
        type: "single",
        options: [
            "Unicast",
            "Multicast",
            "Broadcast",
            "Anycast"
        ],
        correct: [2],
        category: "Networking Concepts"
    },

    // Network Implementation (40 questions)
    {
        id: 47,
        question: "What is the maximum data rate for 802.11ac?",
        type: "single",
        options: [
            "54 Mbps",
            "600 Mbps",
            "1.3 Gbps",
            "9.6 Gbps"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 48,
        question: "Which wireless standards operate on the 5 GHz band?",
        type: "multiple",
        options: [
            "802.11a",
            "802.11b",
            "802.11n",
            "802.11ac"
        ],
        correct: [0, 2, 3],
        category: "Network Implementation"
    },
    {
        id: 49,
        question: "What is the maximum cable length for Cat6 at 10 Gbps?",
        type: "single",
        options: [
            "55 meters",
            "100 meters",
            "150 meters",
            "300 meters"
        ],
        correct: [0],
        category: "Network Implementation"
    },
    {
        id: 50,
        question: "Which routing protocol is considered a hybrid protocol?",
        type: "single",
        options: [
            "RIP",
            "OSPF",
            "EIGRP",
            "BGP"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 51,
        question: "What does VLAN stand for?",
        type: "single",
        options: [
            "Virtual Local Area Network",
            "Variable Link Area Network",
            "Verified Local Access Network",
            "Virtual Link Access Node"
        ],
        correct: [0],
        category: "Network Implementation"
    },
    {
        id: 52,
        question: "Which protocols are used for trunking VLANs?",
        type: "multiple",
        options: [
            "802.1Q",
            "ISL",
            "VTP",
            "STP"
        ],
        correct: [0, 1],
        category: "Network Implementation"
    },
    {
        id: 53,
        question: "What is the primary purpose of Spanning Tree Protocol (STP)?",
        type: "single",
        options: [
            "Encrypt traffic",
            "Prevent switching loops",
            "Load balance traffic",
            "Assign VLANs"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 54,
        question: "Which fiber optic cable type is best for long-distance transmission?",
        type: "single",
        options: [
            "Multimode",
            "Single-mode",
            "Coaxial",
            "Twisted pair"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 55,
        question: "What are the non-overlapping channels in the 2.4 GHz band?",
        type: "multiple",
        options: [
            "1",
            "6",
            "11",
            "14"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 56,
        question: "Which device operates at Layer 2 of the OSI model?",
        type: "single",
        options: [
            "Router",
            "Switch",
            "Firewall",
            "Load balancer"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 57,
        question: "What is the maximum distance for single-mode fiber?",
        type: "single",
        options: [
            "550 meters",
            "2 kilometers",
            "40+ kilometers",
            "100 meters"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 58,
        question: "Which routing protocol is best suited for large enterprise networks?",
        type: "single",
        options: [
            "RIP",
            "OSPF",
            "Static routing",
            "Default routing"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 59,
        question: "What are characteristics of BGP?",
        type: "multiple",
        options: [
            "Exterior gateway protocol",
            "Path vector protocol",
            "Used between autonomous systems",
            "Link-state protocol"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 60,
        question: "Which cable category supports 10 Gbps up to 100 meters?",
        type: "single",
        options: [
            "Cat5e",
            "Cat6",
            "Cat6a",
            "Cat7"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 61,
        question: "What is the purpose of NAT?",
        type: "single",
        options: [
            "Translate private IP addresses to public IP addresses",
            "Encrypt network traffic",
            "Filter network traffic",
            "Load balance traffic"
        ],
        correct: [0],
        category: "Network Implementation"
    },
    {
        id: 62,
        question: "Which wireless standard is also known as Wi-Fi 6?",
        type: "single",
        options: [
            "802.11n",
            "802.11ac",
            "802.11ax",
            "802.11g"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 63,
        question: "What are advantages of using VLANs?",
        type: "multiple",
        options: [
            "Improved security",
            "Reduced broadcast domains",
            "Better performance",
            "Increased cable length"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 64,
        question: "Which type of NAT maps multiple private IP addresses to a single public IP address?",
        type: "single",
        options: [
            "Static NAT",
            "Dynamic NAT",
            "PAT (NAT Overload)",
            "Double NAT"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 65,
        question: "What is the maximum data rate for 802.11ax?",
        type: "single",
        options: [
            "600 Mbps",
            "1.3 Gbps",
            "3.5 Gbps",
            "9.6 Gbps"
        ],
        correct: [3],
        category: "Network Implementation"
    },
    {
        id: 66,
        question: "Which connector is commonly used with fiber optic cables?",
        type: "multiple",
        options: [
            "SC",
            "LC",
            "ST",
            "RJ45"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 67,
        question: "What is the administrative distance of OSPF?",
        type: "single",
        options: [
            "90",
            "100",
            "110",
            "120"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 68,
        question: "Which protocol prevents loops in switched networks?",
        type: "single",
        options: [
            "VTP",
            "STP",
            "DTP",
            "CDP"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 69,
        question: "What are characteristics of multimode fiber?",
        type: "multiple",
        options: [
            "Larger core diameter than single-mode",
            "Shorter distance than single-mode",
            "Less expensive than single-mode",
            "Used for backbone connections"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 70,
        question: "Which device can segment collision domains?",
        type: "single",
        options: [
            "Hub",
            "Repeater",
            "Switch",
            "Bridge"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 71,
        question: "What is the maximum distance for Cat5e cable?",
        type: "single",
        options: [
            "55 meters",
            "100 meters",
            "150 meters",
            "300 meters"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 72,
        question: "Which VPN type connects two networks over the internet?",
        type: "single",
        options: [
            "Client-to-site VPN",
            "Remote access VPN",
            "Site-to-site VPN",
            "SSL VPN"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 73,
        question: "What are benefits of using a load balancer?",
        type: "multiple",
        options: [
            "Distributes traffic across multiple servers",
            "Improves availability",
            "Increases performance",
            "Encrypts all traffic"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 74,
        question: "Which routing protocol uses hop count as its metric?",
        type: "single",
        options: [
            "OSPF",
            "EIGRP",
            "RIP",
            "BGP"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 75,
        question: "What is the IEEE standard for wireless networking?",
        type: "single",
        options: [
            "802.3",
            "802.11",
            "802.1Q",
            "802.1X"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 76,
        question: "Which technologies are used for WAN connectivity?",
        type: "multiple",
        options: [
            "MPLS",
            "Metro Ethernet",
            "DSL",
            "STP"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 77,
        question: "What is the purpose of a default gateway?",
        type: "single",
        options: [
            "Assign IP addresses",
            "Route traffic to other networks",
            "Filter incoming traffic",
            "Translate domain names"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 78,
        question: "Which wireless frequency has more non-overlapping channels?",
        type: "single",
        options: [
            "2.4 GHz",
            "5 GHz",
            "Both have the same",
            "Neither has non-overlapping channels"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 79,
        question: "What are characteristics of EIGRP?",
        type: "multiple",
        options: [
            "Cisco proprietary",
            "Fast convergence",
            "Uses DUAL algorithm",
            "Distance-vector protocol"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 80,
        question: "Which cable type is most resistant to EMI?",
        type: "single",
        options: [
            "UTP",
            "STP",
            "Coaxial",
            "Fiber optic"
        ],
        correct: [3],
        category: "Network Implementation"
    },
    {
        id: 81,
        question: "What is the purpose of HSRP?",
        type: "single",
        options: [
            "Load balancing",
            "Gateway redundancy",
            "VLAN trunking",
            "Loop prevention"
        ],
        correct: [1],
        category: "Network Implementation"
    },
    {
        id: 82,
        question: "Which protocols are used for VPN encryption?",
        type: "multiple",
        options: [
            "IPsec",
            "SSL/TLS",
            "L2TP",
            "PPTP"
        ],
        correct: [0, 1],
        category: "Network Implementation"
    },
    {
        id: 83,
        question: "What is the maximum hop count for RIP?",
        type: "single",
        options: [
            "15",
            "16",
            "255",
            "Unlimited"
        ],
        correct: [0],
        category: "Network Implementation"
    },
    {
        id: 84,
        question: "Which device operates at both Layer 2 and Layer 3?",
        type: "single",
        options: [
            "Hub",
            "Switch",
            "Layer 3 switch",
            "Bridge"
        ],
        correct: [2],
        category: "Network Implementation"
    },
    {
        id: 85,
        question: "What are advantages of 802.11ac over 802.11n?",
        type: "multiple",
        options: [
            "Higher data rates",
            "Wider channel bandwidth",
            "5 GHz only",
            "Better range"
        ],
        correct: [0, 1, 2],
        category: "Network Implementation"
    },
    {
        id: 86,
        question: "Which WAN technology uses dedicated point-to-point connections?",
        type: "single",
        options: [
            "DSL",
            "Cable",
            "T1/T3",
            "MPLS"
        ],
        correct: [2],
        category: "Network Implementation"
    },

    // Network Operations (38 questions)
    {
        id: 87,
        question: "What information should be included in network documentation?",
        type: "multiple",
        options: [
            "Network topology diagrams",
            "IP address schemes",
            "Configuration files",
            "User passwords"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 88,
        question: "Which protocol is used for network monitoring and management?",
        type: "single",
        options: [
            "SMTP",
            "SNMP",
            "NTP",
            "FTP"
        ],
        correct: [1],
        category: "Network Operations"
    },
    {
        id: 89,
        question: "What is the purpose of a change management process?",
        type: "single",
        options: [
            "Document network changes to minimize disruptions",
            "Monitor network performance",
            "Backup network configurations",
            "Scan for vulnerabilities"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 90,
        question: "Which backup types include all modified files since the last full backup?",
        type: "single",
        options: [
            "Full backup",
            "Incremental backup",
            "Differential backup",
            "Snapshot backup"
        ],
        correct: [2],
        category: "Network Operations"
    },
    {
        id: 91,
        question: "What are components of a disaster recovery plan?",
        type: "multiple",
        options: [
            "Recovery time objective (RTO)",
            "Recovery point objective (RPO)",
            "Backup procedures",
            "Default passwords"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 92,
        question: "Which SNMP version provides encryption and authentication?",
        type: "single",
        options: [
            "SNMPv1",
            "SNMPv2",
            "SNMPv2c",
            "SNMPv3"
        ],
        correct: [3],
        category: "Network Operations"
    },
    {
        id: 93,
        question: "What is the purpose of a baseline in network monitoring?",
        type: "single",
        options: [
            "Identify normal network behavior for comparison",
            "Backup network configurations",
            "Document network topology",
            "Scan for vulnerabilities"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 94,
        question: "Which remote access protocols are commonly used?",
        type: "multiple",
        options: [
            "RDP",
            "SSH",
            "VNC",
            "ICMP"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 95,
        question: "What is the primary purpose of patch management?",
        type: "single",
        options: [
            "Keep systems updated and secure",
            "Monitor network traffic",
            "Create network backups",
            "Document network changes"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 96,
        question: "Which metrics should be monitored for network performance?",
        type: "multiple",
        options: [
            "Bandwidth utilization",
            "Latency",
            "Packet loss",
            "User passwords"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 97,
        question: "What is the purpose of a network performance baseline?",
        type: "single",
        options: [
            "Establish normal operating parameters",
            "Configure firewalls",
            "Assign IP addresses",
            "Encrypt data"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 98,
        question: "Which log types are important for network operations?",
        type: "multiple",
        options: [
            "System logs",
            "Security logs",
            "Application logs",
            "Shopping lists"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 99,
        question: "What is a cold site in disaster recovery?",
        type: "single",
        options: [
            "A facility with no equipment ready",
            "A facility with equipment but no data",
            "A fully operational backup site",
            "A virtual backup location"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 100,
        question: "Which are best practices for network documentation?",
        type: "multiple",
        options: [
            "Keep documentation up to date",
            "Store securely",
            "Include physical and logical diagrams",
            "Share publicly on the internet"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 101,
        question: "What is the difference between RTO and RPO?",
        type: "single",
        options: [
            "RTO is recovery time, RPO is acceptable data loss",
            "RTO is data loss, RPO is recovery time",
            "They are the same thing",
            "RTO is for backups, RPO is for restores"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 102,
        question: "Which SNMP components are used for monitoring?",
        type: "multiple",
        options: [
            "SNMP manager",
            "SNMP agent",
            "MIB",
            "SMTP server"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 103,
        question: "What is the purpose of syslog?",
        type: "single",
        options: [
            "Centralize log collection",
            "Encrypt network traffic",
            "Assign IP addresses",
            "Route packets"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 104,
        question: "Which factors affect bandwidth utilization?",
        type: "multiple",
        options: [
            "Number of users",
            "Type of applications",
            "Time of day",
            "Cable color"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 105,
        question: "What is a warm site in disaster recovery?",
        type: "single",
        options: [
            "No equipment or data",
            "Equipment ready but no current data",
            "Fully operational with current data",
            "Virtual only"
        ],
        correct: [1],
        category: "Network Operations"
    },
    {
        id: 106,
        question: "Which are common network documentation types?",
        type: "multiple",
        options: [
            "Wiring diagrams",
            "Network maps",
            "Asset inventories",
            "Personal diaries"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 107,
        question: "What is the 3-2-1 backup rule?",
        type: "single",
        options: [
            "3 copies, 2 media types, 1 offsite",
            "3 servers, 2 backups, 1 restore",
            "3 days, 2 weeks, 1 month",
            "3 backups, 2 sites, 1 cloud"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 108,
        question: "Which tools are used for network monitoring?",
        type: "multiple",
        options: [
            "Packet analyzers",
            "SNMP managers",
            "NetFlow collectors",
            "Text editors"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 109,
        question: "What is the purpose of NetFlow?",
        type: "single",
        options: [
            "Collect and analyze network traffic patterns",
            "Assign IP addresses",
            "Encrypt data",
            "Route packets"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 110,
        question: "Which are characteristics of a hot site?",
        type: "multiple",
        options: [
            "Fully equipped",
            "Current data replicated",
            "Ready for immediate operation",
            "Most expensive option"
        ],
        correct: [0, 1, 2, 3],
        category: "Network Operations"
    },
    {
        id: 111,
        question: "What should be included in an acceptable use policy?",
        type: "single",
        options: [
            "Permitted and prohibited network activities",
            "Network device configurations",
            "IP address assignments",
            "Routing protocols"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 112,
        question: "Which protocols are used for remote desktop access?",
        type: "multiple",
        options: [
            "RDP",
            "VNC",
            "SNMP",
            "NTP"
        ],
        correct: [0, 1],
        category: "Network Operations"
    },
    {
        id: 113,
        question: "What is the purpose of configuration management?",
        type: "single",
        options: [
            "Track and control network device configurations",
            "Monitor bandwidth",
            "Scan for vulnerabilities",
            "Assign IP addresses"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 114,
        question: "Which are important elements of an SLA?",
        type: "multiple",
        options: [
            "Uptime guarantees",
            "Response times",
            "Performance metrics",
            "Personal opinions"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 115,
        question: "What is the purpose of a maintenance window?",
        type: "single",
        options: [
            "Schedule time for updates and changes",
            "Monitor network performance",
            "Backup configurations",
            "Scan for viruses"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 116,
        question: "Which factors should be considered when scheduling maintenance?",
        type: "multiple",
        options: [
            "Business hours",
            "User impact",
            "Change complexity",
            "Weather forecast"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 117,
        question: "What is the purpose of an incident response plan?",
        type: "single",
        options: [
            "Define procedures for handling security incidents",
            "Configure routers",
            "Assign IP addresses",
            "Monitor bandwidth"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 118,
        question: "Which are common capacity planning metrics?",
        type: "multiple",
        options: [
            "Bandwidth utilization trends",
            "User growth projections",
            "Storage requirements",
            "Employee birthdays"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 119,
        question: "What is the purpose of vulnerability scanning?",
        type: "single",
        options: [
            "Identify security weaknesses",
            "Monitor bandwidth",
            "Backup configurations",
            "Assign VLANs"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 120,
        question: "Which are types of network scans?",
        type: "multiple",
        options: [
            "Port scan",
            "Vulnerability scan",
            "Compliance scan",
            "Weather scan"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 121,
        question: "What is the purpose of an asset management system?",
        type: "single",
        options: [
            "Track hardware and software inventory",
            "Monitor network traffic",
            "Encrypt data",
            "Route packets"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 122,
        question: "Which are benefits of automated patch management?",
        type: "multiple",
        options: [
            "Consistent updates",
            "Reduced manual effort",
            "Better compliance",
            "Slower deployment"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },
    {
        id: 123,
        question: "What is the purpose of a standard operating procedure (SOP)?",
        type: "single",
        options: [
            "Provide step-by-step instructions for tasks",
            "Monitor bandwidth",
            "Configure VLANs",
            "Assign IP addresses"
        ],
        correct: [0],
        category: "Network Operations"
    },
    {
        id: 124,
        question: "Which logs are most important for security monitoring?",
        type: "multiple",
        options: [
            "Authentication logs",
            "Firewall logs",
            "IDS/IPS logs",
            "Personal browsing logs"
        ],
        correct: [0, 1, 2],
        category: "Network Operations"
    },

    // Network Security (28 questions)
    {
        id: 125,
        question: "Which authentication protocol uses tickets?",
        type: "single",
        options: [
            "RADIUS",
            "TACACS+",
            "Kerberos",
            "LDAP"
        ],
        correct: [2],
        category: "Network Security"
    },
    {
        id: 126,
        question: "What are types of access control?",
        type: "multiple",
        options: [
            "Role-based (RBAC)",
            "Mandatory (MAC)",
            "Discretionary (DAC)",
            "Random (RAC)"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 127,
        question: "Which wireless security protocol is most secure?",
        type: "single",
        options: [
            "WEP",
            "WPA",
            "WPA2",
            "WPA3"
        ],
        correct: [3],
        category: "Network Security"
    },
    {
        id: 128,
        question: "What is the purpose of a firewall?",
        type: "single",
        options: [
            "Filter network traffic based on rules",
            "Assign IP addresses",
            "Route packets",
            "Monitor bandwidth"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 129,
        question: "Which are common attack types?",
        type: "multiple",
        options: [
            "DDoS",
            "Man-in-the-middle",
            "Phishing",
            "Software update"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 130,
        question: "What does AAA stand for in network security?",
        type: "single",
        options: [
            "Access, Authorization, Accounting",
            "Authentication, Authorization, Accounting",
            "Authentication, Access, Authorization",
            "Authorization, Accounting, Access"
        ],
        correct: [1],
        category: "Network Security"
    },
    {
        id: 131,
        question: "Which port does RADIUS use for authentication?",
        type: "single",
        options: [
            "1645",
            "1812",
            "49",
            "389"
        ],
        correct: [1],
        category: "Network Security"
    },
    {
        id: 132,
        question: "What are characteristics of WPA3?",
        type: "multiple",
        options: [
            "SAE (Simultaneous Authentication of Equals)",
            "128-bit encryption minimum",
            "Protection against brute force attacks",
            "Uses WEP encryption"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 133,
        question: "Which protocol provides secure remote access?",
        type: "single",
        options: [
            "Telnet",
            "HTTP",
            "SSH",
            "FTP"
        ],
        correct: [2],
        category: "Network Security"
    },
    {
        id: 134,
        question: "What is the purpose of port security on a switch?",
        type: "single",
        options: [
            "Limit devices based on MAC address",
            "Assign VLANs",
            "Route traffic",
            "Monitor bandwidth"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 135,
        question: "Which are types of VPNs?",
        type: "multiple",
        options: [
            "IPsec",
            "SSL/TLS",
            "L2TP",
            "HTTP"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 136,
        question: "What is the purpose of network segmentation?",
        type: "single",
        options: [
            "Isolate network traffic for security",
            "Increase bandwidth",
            "Assign IP addresses",
            "Monitor logs"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 137,
        question: "Which encryption algorithms are symmetric?",
        type: "multiple",
        options: [
            "AES",
            "DES",
            "RSA",
            "3DES"
        ],
        correct: [0, 1, 3],
        category: "Network Security"
    },
    {
        id: 138,
        question: "What is the purpose of 802.1X?",
        type: "single",
        options: [
            "Port-based network access control",
            "VLAN trunking",
            "Wireless encryption",
            "Loop prevention"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 139,
        question: "Which are physical security measures?",
        type: "multiple",
        options: [
            "Locked server rooms",
            "Badge access",
            "Security cameras",
            "Antivirus software"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 140,
        question: "What is a DMZ in network security?",
        type: "single",
        options: [
            "A buffer zone between internal and external networks",
            "A type of firewall",
            "An encryption protocol",
            "A wireless standard"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 141,
        question: "Which are characteristics of IDS?",
        type: "multiple",
        options: [
            "Detects suspicious activity",
            "Monitors network traffic",
            "Automatically blocks threats",
            "Generates alerts"
        ],
        correct: [0, 1, 3],
        category: "Network Security"
    },
    {
        id: 142,
        question: "What is the difference between IDS and IPS?",
        type: "single",
        options: [
            "IDS detects, IPS detects and prevents",
            "IPS detects, IDS prevents",
            "They are the same",
            "IDS is wireless, IPS is wired"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 143,
        question: "Which authentication factors exist?",
        type: "multiple",
        options: [
            "Something you know",
            "Something you have",
            "Something you are",
            "Something you want"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 144,
        question: "What is the purpose of a VLAN in security?",
        type: "single",
        options: [
            "Segment network traffic logically",
            "Encrypt data",
            "Route packets",
            "Assign IP addresses"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 145,
        question: "Which are common social engineering attacks?",
        type: "multiple",
        options: [
            "Phishing",
            "Tailgating",
            "Pretexting",
            "Firmware update"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 146,
        question: "What is the purpose of MAC filtering?",
        type: "single",
        options: [
            "Control which devices can connect",
            "Route packets",
            "Encrypt data",
            "Monitor bandwidth"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 147,
        question: "Which are best practices for wireless security?",
        type: "multiple",
        options: [
            "Use WPA3",
            "Disable SSID broadcast",
            "Change default credentials",
            "Use WEP encryption"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 148,
        question: "What is a rogue access point?",
        type: "single",
        options: [
            "An unauthorized AP on the network",
            "A backup AP",
            "A guest AP",
            "A management AP"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 149,
        question: "Which protocols provide encryption for VPNs?",
        type: "multiple",
        options: [
            "IPsec",
            "SSL/TLS",
            "HTTP",
            "AES"
        ],
        correct: [0, 1, 3],
        category: "Network Security"
    },
    {
        id: 150,
        question: "What is the purpose of disabling unused ports on a switch?",
        type: "single",
        options: [
            "Prevent unauthorized access",
            "Increase speed",
            "Save power",
            "Improve routing"
        ],
        correct: [0],
        category: "Network Security"
    },
    {
        id: 151,
        question: "Which are characteristics of a stateful firewall?",
        type: "multiple",
        options: [
            "Tracks connection state",
            "Makes decisions based on context",
            "More secure than stateless",
            "Only filters based on port numbers"
        ],
        correct: [0, 1, 2],
        category: "Network Security"
    },
    {
        id: 152,
        question: "What is the purpose of network access control (NAC)?",
        type: "single",
        options: [
            "Enforce security policies before allowing access",
            "Route packets",
            "Assign IP addresses",
            "Monitor bandwidth"
        ],
        correct: [0],
        category: "Network Security"
    },

    // Network Troubleshooting (48 questions)
    {
        id: 153,
        question: "What is the first step in the troubleshooting methodology?",
        type: "single",
        options: [
            "Implement a solution",
            "Identify the problem",
            "Establish a theory",
            "Test the solution"
        ],
        correct: [1],
        category: "Network Troubleshooting"
    },
    {
        id: 154,
        question: "Which tools are used for network troubleshooting?",
        type: "multiple",
        options: [
            "Ping",
            "Traceroute",
            "Packet analyzer",
            "Word processor"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 155,
        question: "What does a ping command test?",
        type: "single",
        options: [
            "Network connectivity using ICMP",
            "DNS resolution",
            "Bandwidth speed",
            "Cable integrity"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 156,
        question: "Which command displays the local IP configuration in Windows?",
        type: "single",
        options: [
            "ifconfig",
            "ipconfig",
            "ip addr",
            "netstat"
        ],
        correct: [1],
        category: "Network Troubleshooting"
    },
    {
        id: 157,
        question: "What are common causes of network latency?",
        type: "multiple",
        options: [
            "Distance",
            "Congestion",
            "Processing delays",
            "Blue cables"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 158,
        question: "Which tool captures and analyzes network packets?",
        type: "single",
        options: [
            "Ping",
            "Wireshark",
            "Nslookup",
            "Netstat"
        ],
        correct: [1],
        category: "Network Troubleshooting"
    },
    {
        id: 159,
        question: "What does the traceroute command do?",
        type: "single",
        options: [
            "Shows the path packets take to a destination",
            "Tests DNS resolution",
            "Displays IP configuration",
            "Monitors bandwidth"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 160,
        question: "Which are indicators of a broadcast storm?",
        type: "multiple",
        options: [
            "High CPU on switches",
            "Network slowdown",
            "Excessive broadcasts",
            "Low temperature"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 161,
        question: "What does nslookup test?",
        type: "single",
        options: [
            "DNS resolution",
            "Network connectivity",
            "Cable integrity",
            "Bandwidth speed"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 162,
        question: "Which command displays the ARP cache?",
        type: "single",
        options: [
            "arp -a",
            "ipconfig /all",
            "netstat -r",
            "tracert"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 163,
        question: "What are symptoms of a duplex mismatch?",
        type: "multiple",
        options: [
            "Slow performance",
            "Collisions",
            "Errors on interface",
            "No link light"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 164,
        question: "Which tool tests cable continuity?",
        type: "single",
        options: [
            "Packet analyzer",
            "Cable tester",
            "Multimeter",
            "Spectrum analyzer"
        ],
        correct: [1],
        category: "Network Troubleshooting"
    },
    {
        id: 165,
        question: "What does the netstat command display?",
        type: "single",
        options: [
            "Active connections and listening ports",
            "Cable type",
            "Wireless signal strength",
            "MAC addresses"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 166,
        question: "Which are common causes of wireless connectivity issues?",
        type: "multiple",
        options: [
            "Interference",
            "Distance from AP",
            "Obstructions",
            "Cable color"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 167,
        question: "What is the purpose of a loopback test?",
        type: "single",
        options: [
            "Test the network adapter itself",
            "Test Internet connectivity",
            "Test DNS",
            "Test routing"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 168,
        question: "Which command flushes the DNS cache in Windows?",
        type: "single",
        options: [
            "ipconfig /flushdns",
            "ipconfig /release",
            "ipconfig /renew",
            "ipconfig /all"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 169,
        question: "What are signs of a routing loop?",
        type: "multiple",
        options: [
            "High CPU on routers",
            "Packet loss",
            "Increasing TTL",
            "Stable network"
        ],
        correct: [0, 1],
        category: "Network Troubleshooting"
    },
    {
        id: 170,
        question: "Which tool measures wireless signal strength?",
        type: "single",
        options: [
            "Cable tester",
            "Wi-Fi analyzer",
            "Multimeter",
            "Packet analyzer"
        ],
        correct: [1],
        category: "Network Troubleshooting"
    },
    {
        id: 171,
        question: "What does a 169.254.x.x IP address indicate?",
        type: "single",
        options: [
            "APIPA - DHCP server not reached",
            "Valid public IP",
            "Private IP assigned correctly",
            "DNS failure"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 172,
        question: "Which are steps in the troubleshooting methodology?",
        type: "multiple",
        options: [
            "Identify the problem",
            "Establish a theory",
            "Test the theory",
            "Ignore the issue"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 173,
        question: "What is the purpose of a baseline in troubleshooting?",
        type: "single",
        options: [
            "Compare current performance to normal",
            "Test cables",
            "Configure routers",
            "Assign VLANs"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 174,
        question: "Which command displays the routing table in Windows?",
        type: "single",
        options: [
            "route print",
            "ipconfig /all",
            "netstat -a",
            "tracert"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 175,
        question: "What are common causes of high latency?",
        type: "multiple",
        options: [
            "Network congestion",
            "Long distance",
            "Slow DNS",
            "Green cables"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 176,
        question: "Which tool identifies the physical location of a cable?",
        type: "single",
        options: [
            "Tone generator and probe",
            "Packet analyzer",
            "Ping",
            "Multimeter"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 177,
        question: "What does a successful ping to 127.0.0.1 verify?",
        type: "single",
        options: [
            "TCP/IP stack is functioning",
            "Internet connectivity",
            "DNS is working",
            "Cable is good"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 178,
        question: "Which are symptoms of a failing network adapter?",
        type: "multiple",
        options: [
            "Intermittent connectivity",
            "Slow speeds",
            "Driver errors",
            "Perfect performance"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 179,
        question: "What tool measures cable length and identifies breaks?",
        type: "single",
        options: [
            "Time-domain reflectometer (TDR)",
            "Multimeter",
            "Ping",
            "Packet analyzer"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 180,
        question: "Which command releases a DHCP-assigned IP address?",
        type: "single",
        options: [
            "ipconfig /release",
            "ipconfig /renew",
            "ipconfig /flushdns",
            "ipconfig /all"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 181,
        question: "What are indicators of a DNS issue?",
        type: "multiple",
        options: [
            "Can ping IP but not hostname",
            "Cannot resolve domain names",
            "Nslookup fails",
            "All websites work perfectly"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 182,
        question: "Which layer does a ping test primarily operate at?",
        type: "single",
        options: [
            "Layer 2",
            "Layer 3",
            "Layer 4",
            "Layer 7"
        ],
        correct: [1],
        category: "Network Troubleshooting"
    },
    {
        id: 183,
        question: "What does a Request Timed Out message indicate?",
        type: "single",
        options: [
            "No response received",
            "DNS failure",
            "Cable is unplugged",
            "Perfect connectivity"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 184,
        question: "Which are causes of packet loss?",
        type: "multiple",
        options: [
            "Network congestion",
            "Faulty hardware",
            "Misconfigured devices",
            "Proper maintenance"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 185,
        question: "What tool verifies cable wiring standards?",
        type: "single",
        options: [
            "Wire map tester",
            "Spectrum analyzer",
            "Packet analyzer",
            "Multimeter"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 186,
        question: "Which command shows active TCP/UDP connections?",
        type: "single",
        options: [
            "netstat -an",
            "ipconfig /all",
            "ping",
            "tracert"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 187,
        question: "What are symptoms of EMI affecting cables?",
        type: "multiple",
        options: [
            "Intermittent connectivity",
            "Increased errors",
            "Performance degradation",
            "Improved speed"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 188,
        question: "Which tool analyzes wireless channel utilization?",
        type: "single",
        options: [
            "Spectrum analyzer",
            "Cable tester",
            "Ping",
            "Multimeter"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 189,
        question: "What does Destination Host Unreachable mean?",
        type: "single",
        options: [
            "No route to destination",
            "DNS failed",
            "Cable unplugged",
            "Connection successful"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 190,
        question: "Which are common switch issues?",
        type: "multiple",
        options: [
            "Port failures",
            "Spanning tree problems",
            "VLAN misconfigurations",
            "Too much documentation"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 191,
        question: "What tool identifies sources of wireless interference?",
        type: "single",
        options: [
            "Spectrum analyzer",
            "Cable tester",
            "Ping",
            "Traceroute"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 192,
        question: "Which command tests DNS resolution for a specific domain?",
        type: "single",
        options: [
            "nslookup domain.com",
            "ping domain.com",
            "ipconfig domain.com",
            "netstat domain.com"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 193,
        question: "What are indicators of a faulty network cable?",
        type: "multiple",
        options: [
            "Intermittent connection",
            "No link light",
            "High error rate",
            "Gigabit speeds"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 194,
        question: "Which tool tests for open ports on a remote host?",
        type: "single",
        options: [
            "Port scanner",
            "Cable tester",
            "Ping",
            "Multimeter"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 195,
        question: "What does ipconfig /all display?",
        type: "single",
        options: [
            "Detailed IP configuration information",
            "Only IP address",
            "Only MAC address",
            "Cable type"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 196,
        question: "Which are reasons for slow network performance?",
        type: "multiple",
        options: [
            "Bandwidth saturation",
            "Hardware limitations",
            "Misconfigured QoS",
            "Proper optimization"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 197,
        question: "What is the purpose of a multimeter in networking?",
        type: "single",
        options: [
            "Test voltage and continuity",
            "Analyze packets",
            "Test DNS",
            "Monitor bandwidth"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 198,
        question: "Which command displays network interface statistics?",
        type: "single",
        options: [
            "netstat -e",
            "ping",
            "nslookup",
            "tracert"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    },
    {
        id: 199,
        question: "What are common router issues?",
        type: "multiple",
        options: [
            "Routing table errors",
            "Interface failures",
            "Configuration problems",
            "Too many lights"
        ],
        correct: [0, 1, 2],
        category: "Network Troubleshooting"
    },
    {
        id: 200,
        question: "Which tool helps identify network bottlenecks?",
        type: "single",
        options: [
            "Network monitor/analyzer",
            "Cable tester",
            "Tone generator",
            "Multimeter"
        ],
        correct: [0],
        category: "Network Troubleshooting"
    }
];

// Export for use in application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { examTopics, quizQuestions };
}
