// CCNA Exam Topics Configuration (Official Cisco CCNA 200-301 Blueprint)
const examTopics = {
    'Network Fundamentals': {
        name: 'Network Fundamentals',
        description: 'Network components, topologies, TCP/IP, OSI model, cables/interfaces',
        weight: 20  // 20% of exam
    },
    'Network Access': {
        name: 'Network Access',
        description: 'VLANs, trunking, EtherChannel, STP, wireless LANs',
        weight: 20  // 20% of exam
    },
    'IP Connectivity': {
        name: 'IP Connectivity',
        description: 'IP routing, OSPFv2, first hop redundancy protocols',
        weight: 25  // 25% of exam
    },
    'IP Services': {
        name: 'IP Services',
        description: 'NAT, NTP, DHCP, DNS, SNMP, syslog, QoS',
        weight: 10  // 10% of exam
    },
    'Security Fundamentals': {
        name: 'Security Fundamentals',
        description: 'Security concepts, ACLs, Layer 2 security, wireless security, VPN',
        weight: 15  // 15% of exam
    },
    'Automation and Programmability': {
        name: 'Automation and Programmability',
        description: 'Network automation, programmability, APIs, JSON, Python basics',
        weight: 10  // 10% of exam
    }
};

const quizQuestions = [
    // IP Addressing Questions (includes subnetting)
    {
        id: 1,
        question: "What is the subnet mask for a /27 network?",
        type: "single",
        options: [
            "255.255.255.224",
            "255.255.255.240",
            "255.255.255.192",
            "255.255.255.248"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 2,
        question: "How many usable host addresses are available in a /26 subnet?",
        type: "single",
        options: [
            "30",
            "62",
            "126",
            "254"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 3,
        question: "Which of the following IP addresses belongs to the 192.168.10.64/27 network?",
        type: "single",
        options: [
            "192.168.10.63",
            "192.168.10.75",
            "192.168.10.96",
            "192.168.10.32"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 4,
        question: "What is the broadcast address for the network 172.16.50.0/24?",
        type: "single",
        options: [
            "172.16.50.0",
            "172.16.50.255",
            "172.16.51.255",
            "172.16.50.254"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 5,
        question: "You need to subnet the network 10.10.0.0/16 to create at least 30 subnets. What is the minimum subnet mask you should use?",
        type: "single",
        options: [
            "/20",
            "/21",
            "/22",
            "/23"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 14,
        question: "Which of the following is a private IP address range?",
        type: "single",
        options: [
            "192.167.1.0/24",
            "172.32.0.0/16",
            "10.0.0.0/8",
            "11.0.0.0/8"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 15,
        question: "What type of IPv6 address begins with FE80?",
        type: "single",
        options: [
            "Global Unicast",
            "Link-Local",
            "Multicast",
            "Unique Local"
        ],
        correct: [1],
        category: "IP Connectivity"
    },

    // Network Fundamentals Questions
    {
        id: 6,
        question: "Which layers of the OSI model are responsible for end-to-end communication? (Select all that apply)",
        type: "multiple",
        options: [
            "Physical Layer",
            "Transport Layer",
            "Network Layer",
            "Session Layer"
        ],
        correct: [1, 2],
        category: "Network Fundamentals"
    },
    {
        id: 7,
        question: "At which OSI layer does a switch operate?",
        type: "single",
        options: [
            "Layer 1 (Physical)",
            "Layer 2 (Data Link)",
            "Layer 3 (Network)",
            "Layer 4 (Transport)"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },

    // Routing Questions
    {
        id: 8,
        question: "What is the administrative distance of OSPF?",
        type: "single",
        options: [
            "90",
            "100",
            "110",
            "120"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 9,
        question: "Which routing protocol is considered a distance-vector protocol?",
        type: "single",
        options: [
            "OSPF",
            "IS-IS",
            "RIP",
            "BGP"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 10,
        question: "What command would you use to view the routing table on a Cisco router?",
        type: "single",
        options: [
            "show ip route",
            "show route",
            "display ip routing",
            "show routing-table"
        ],
        correct: [0],
        category: "IP Connectivity"
    },

    // Switching Questions
    {
        id: 11,
        question: "What is the primary purpose of VLANs?",
        type: "single",
        options: [
            "To increase bandwidth",
            "To segment broadcast domains",
            "To encrypt traffic",
            "To provide redundancy"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 12,
        question: "Which spanning-tree protocol is IEEE 802.1w?",
        type: "single",
        options: [
            "STP",
            "PVST+",
            "RSTP",
            "MST"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 13,
        question: "What are the benefits of using EtherChannel? (Select all that apply)",
        type: "multiple",
        options: [
            "Increased bandwidth",
            "Redundancy",
            "Lower cost hardware",
            "Load balancing"
        ],
        correct: [0, 1, 3],
        category: "Network Access"
    },

    // Security Questions
    {
        id: 17,
        question: "Which port security violation mode will drop packets but not send an SNMP trap?",
        type: "single",
        options: [
            "Shutdown",
            "Protect",
            "Restrict",
            "Monitor"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 18,
        question: "What is the purpose of the 'enable secret' command?",
        type: "single",
        options: [
            "To encrypt all passwords",
            "To set an encrypted privileged EXEC password",
            "To enable SSH",
            "To enable password recovery"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 19,
        question: "Which features are provided by AAA? (Select all that apply)",
        type: "multiple",
        options: [
            "Authentication",
            "Authorization",
            "Accounting",
            "Encryption"
        ],
        correct: [0, 1, 2],
        category: "Security Fundamentals"
    },
    {
        id: 25,
        question: "What is the range of standard ACL numbers?",
        type: "single",
        options: [
            "1-99 and 1300-1999",
            "100-199 and 2000-2699",
            "1-100",
            "100-200"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },

    // WAN Technologies
    {
        id: 16,
        question: "Which WAN encapsulation is used by default on Cisco serial interfaces?",
        type: "single",
        options: [
            "PPP",
            "Frame Relay",
            "HDLC",
            "ATM"
        ],
        correct: [2],
        category: "IP Connectivity"
    },

    // Infrastructure Services
    {
        id: 20,
        question: "What is the default lease time for DHCP in Cisco IOS?",
        type: "single",
        options: [
            "12 hours",
            "24 hours",
            "48 hours",
            "7 days"
        ],
        correct: [1],
        category: "IP Services"
    },
    {
        id: 21,
        question: "Which DNS record type is used for IPv6 addresses?",
        type: "single",
        options: [
            "A",
            "AAAA",
            "CNAME",
            "PTR"
        ],
        correct: [1],
        category: "IP Services"
    },
    {
        id: 22,
        question: "What does the 'show interface' command display? (Select all that apply)",
        type: "multiple",
        options: [
            "Interface status",
            "MAC address",
            "Routing table",
            "Encapsulation type"
        ],
        correct: [0, 1, 3],
        category: "IP Services"
    },
    {
        id: 23,
        question: "Which command would you use to test Layer 3 connectivity?",
        type: "single",
        options: [
            "traceroute",
            "ping",
            "telnet",
            "show ip interface brief"
        ],
        correct: [1],
        category: "IP Services"
    },
    {
        id: 24,
        question: "What is the default SSH version on modern Cisco devices?",
        type: "single",
        options: [
            "SSH version 1.0",
            "SSH version 1.5",
            "SSH version 2.0",
            "SSH version 3.0"
        ],
        correct: [2],
        category: "IP Services"
    },

    // Additional IP Addressing Questions (26-40)
    {
        id: 26,
        question: "What is the network address for the host 192.168.50.200/26?",
        type: "single",
        options: [
            "192.168.50.0",
            "192.168.50.128",
            "192.168.50.192",
            "192.168.50.64"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 27,
        question: "How many /29 subnets can be created from a /26 network?",
        type: "single",
        options: [
            "2",
            "4",
            "8",
            "16"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 28,
        question: "What is the first usable host address in the 10.1.1.64/28 subnet?",
        type: "single",
        options: [
            "10.1.1.64",
            "10.1.1.65",
            "10.1.1.66",
            "10.1.1.63"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 29,
        question: "Which IPv6 address type is used for one-to-many communication?",
        type: "single",
        options: [
            "Unicast",
            "Anycast",
            "Multicast",
            "Broadcast"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 30,
        question: "What is the IPv6 address notation for all zeros?",
        type: "single",
        options: [
            "0:0:0:0:0:0:0:0",
            "::",
            "0000:0000:0000:0000",
            "All of the above are valid"
        ],
        correct: [3],
        category: "IP Connectivity"
    },
    {
        id: 31,
        question: "What prefix length provides 2046 usable host addresses?",
        type: "single",
        options: [
            "/21",
            "/22",
            "/23",
            "/24"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 32,
        question: "Which class of IPv4 address has a first octet range of 192-223?",
        type: "single",
        options: [
            "Class A",
            "Class B",
            "Class C",
            "Class D"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 33,
        question: "What is the maximum number of host addresses in a /25 subnet?",
        type: "single",
        options: [
            "126",
            "128",
            "254",
            "256"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 34,
        question: "Which address range represents APIPA (Automatic Private IP Addressing)?",
        type: "single",
        options: [
            "10.0.0.0/8",
            "169.254.0.0/16",
            "172.16.0.0/12",
            "192.168.0.0/16"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 35,
        question: "What type of IPv6 address begins with 2001::",
        type: "single",
        options: [
            "Link-Local",
            "Unique Local",
            "Global Unicast",
            "Multicast"
        ],
        correct: [2],
        category: "IP Connectivity"
    },

    // Additional Network Fundamentals Questions (36-45)
    {
        id: 36,
        question: "What is the maximum transmission distance for Cat6 Ethernet cable?",
        type: "single",
        options: [
            "50 meters",
            "100 meters",
            "200 meters",
            "500 meters"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 37,
        question: "Which layer of the OSI model is responsible for flow control?",
        type: "single",
        options: [
            "Physical",
            "Data Link",
            "Transport",
            "Session"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 38,
        question: "What is the maximum frame size for standard Ethernet?",
        type: "single",
        options: [
            "1024 bytes",
            "1500 bytes",
            "1518 bytes",
            "9000 bytes"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 39,
        question: "Which protocol operates at Layer 2 of the OSI model? (Select all that apply)",
        type: "multiple",
        options: [
            "ARP",
            "IP",
            "Ethernet",
            "PPP"
        ],
        correct: [0, 2, 3],
        category: "Network Fundamentals"
    },
    {
        id: 40,
        question: "What type of cable is used for a direct connection between two switches?",
        type: "single",
        options: [
            "Straight-through",
            "Crossover",
            "Rollover",
            "Console"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 41,
        question: "Which topology provides the highest level of redundancy?",
        type: "single",
        options: [
            "Bus",
            "Star",
            "Ring",
            "Mesh"
        ],
        correct: [3],
        category: "Network Fundamentals"
    },
    {
        id: 42,
        question: "What is the function of the LLC sublayer in the Data Link layer?",
        type: "single",
        options: [
            "Physical addressing",
            "Logical link control and multiplexing",
            "Media access control",
            "Error detection"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 43,
        question: "Which wireless standard operates at 5 GHz only?",
        type: "single",
        options: [
            "802.11b",
            "802.11g",
            "802.11n",
            "802.11a"
        ],
        correct: [3],
        category: "Network Fundamentals"
    },
    {
        id: 44,
        question: "What is the purpose of the preamble in an Ethernet frame?",
        type: "single",
        options: [
            "Error checking",
            "Frame delimitation and synchronization",
            "Addressing",
            "Data encapsulation"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 45,
        question: "Which duplex mode allows simultaneous transmission and reception?",
        type: "single",
        options: [
            "Half duplex",
            "Full duplex",
            "Simplex",
            "Auto duplex"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },

    // Additional Routing Questions (46-60)
    {
        id: 46,
        question: "What is the default administrative distance of a directly connected route?",
        type: "single",
        options: [
            "0",
            "1",
            "5",
            "10"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 47,
        question: "Which routing protocol uses the Bellman-Ford algorithm?",
        type: "single",
        options: [
            "OSPF",
            "EIGRP",
            "RIP",
            "BGP"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 48,
        question: "What metric does OSPF use to calculate the best path?",
        type: "single",
        options: [
            "Hop count",
            "Bandwidth",
            "Cost (based on bandwidth)",
            "Delay"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 49,
        question: "What is the maximum hop count for RIPv2?",
        type: "single",
        options: [
            "15",
            "16",
            "100",
            "255"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 50,
        question: "Which OSPF router type connects different areas to the backbone?",
        type: "single",
        options: [
            "Internal Router",
            "Backbone Router",
            "Area Border Router (ABR)",
            "Autonomous System Boundary Router (ASBR)"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 51,
        question: "What command displays the routing table on a Cisco router?",
        type: "single",
        options: [
            "show routing",
            "show ip protocols",
            "show ip route",
            "display route"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 52,
        question: "What type of route is created when you configure an IP address on an interface?",
        type: "single",
        options: [
            "Static route",
            "Default route",
            "Connected route",
            "Dynamic route"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 53,
        question: "Which routing protocol supports VLSM and CIDR? (Select all that apply)",
        type: "multiple",
        options: [
            "RIPv1",
            "RIPv2",
            "OSPF",
            "IGRP"
        ],
        correct: [1, 2],
        category: "IP Connectivity"
    },
    {
        id: 54,
        question: "What is the administrative distance of EIGRP?",
        type: "single",
        options: [
            "90",
            "100",
            "110",
            "120"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 55,
        question: "Which command configures a default route?",
        type: "single",
        options: [
            "ip route 0.0.0.0 0.0.0.0 [next-hop]",
            "ip default-route [next-hop]",
            "default-gateway [next-hop]",
            "route default [next-hop]"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 56,
        question: "What does the R code represent in a routing table?",
        type: "single",
        options: [
            "RIP",
            "Redistribution",
            "Remote",
            "Any RIP learned route"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 57,
        question: "What protocol number does OSPF use?",
        type: "single",
        options: [
            "6",
            "17",
            "89",
            "88"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 58,
        question: "Which area is known as the backbone area in OSPF?",
        type: "single",
        options: [
            "Area 1",
            "Area 0",
            "Area 100",
            "Area 255"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 59,
        question: "What is the purpose of route summarization?",
        type: "single",
        options: [
            "Increase routing table size",
            "Reduce routing table size and overhead",
            "Improve security",
            "Enable load balancing"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 60,
        question: "Which routing protocol is classless by default?",
        type: "single",
        options: [
            "RIPv1",
            "IGRP",
            "OSPF",
            "RTMP"
        ],
        correct: [2],
        category: "IP Connectivity"
    },

    // Additional Switching Questions (61-75)
    {
        id: 61,
        question: "What is the IEEE standard for VLANs?",
        type: "single",
        options: [
            "802.1D",
            "802.1Q",
            "802.1X",
            "802.1W"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 62,
        question: "What is the default VLAN on a Cisco switch?",
        type: "single",
        options: [
            "VLAN 0",
            "VLAN 1",
            "VLAN 10",
            "VLAN 100"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 63,
        question: "Which STP port state forwards frames and learns MAC addresses?",
        type: "single",
        options: [
            "Listening",
            "Learning",
            "Forwarding",
            "Blocking"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 64,
        question: "What command creates a VLAN on a Cisco switch?",
        type: "single",
        options: [
            "vlan [number]",
            "create vlan [number]",
            "add vlan [number]",
            "new vlan [number]"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 65,
        question: "What is the purpose of a trunk port?",
        type: "single",
        options: [
            "Connect end devices",
            "Carry traffic for multiple VLANs",
            "Provide power to devices",
            "Block all traffic"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 66,
        question: "Which protocol does EtherChannel use for negotiation? (Select all that apply)",
        type: "multiple",
        options: [
            "LACP",
            "PAgP",
            "DTP",
            "VTP"
        ],
        correct: [0, 1],
        category: "Network Access"
    },
    {
        id: 67,
        question: "What is the maximum number of VLANs supported on a Cisco switch?",
        type: "single",
        options: [
            "1024",
            "2048",
            "4094",
            "65535"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 68,
        question: "What does VTP stand for?",
        type: "single",
        options: [
            "VLAN Transfer Protocol",
            "VLAN Trunking Protocol",
            "Virtual Transport Protocol",
            "VLAN Tagging Protocol"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 69,
        question: "Which STP version provides the fastest convergence?",
        type: "single",
        options: [
            "802.1D (STP)",
            "802.1W (RSTP)",
            "802.1S (MST)",
            "PVST+"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 70,
        question: "What is the default priority value for STP?",
        type: "single",
        options: [
            "0",
            "1",
            "32768",
            "65535"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 71,
        question: "What command assigns a port to a VLAN?",
        type: "single",
        options: [
            "vlan [number]",
            "switchport vlan [number]",
            "switchport access vlan [number]",
            "set vlan [number]"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 72,
        question: "What is the purpose of PortFast?",
        type: "single",
        options: [
            "Increase port speed",
            "Bypass STP listening and learning states",
            "Enable trunking",
            "Disable the port"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 73,
        question: "Which VTP mode can create, modify, and delete VLANs?",
        type: "single",
        options: [
            "Client",
            "Server",
            "Transparent",
            "Off"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 74,
        question: "What is BPDU Guard used for?",
        type: "single",
        options: [
            "Protect against BPDU flooding",
            "Protect edge ports from receiving BPDUs",
            "Speed up convergence",
            "Load balance traffic"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 75,
        question: "What command shows MAC address table on a Cisco switch?",
        type: "single",
        options: [
            "show mac",
            "show mac-address-table",
            "show arp",
            "show cam"
        ],
        correct: [1],
        category: "Network Access"
    },

    // Additional Security Questions (76-90)
    {
        id: 76,
        question: "What is the range of extended ACL numbers?",
        type: "single",
        options: [
            "1-99",
            "100-199",
            "200-299",
            "1000-1999"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 77,
        question: "Where should you apply an ACL to filter traffic entering a network?",
        type: "single",
        options: [
            "Inbound on the source interface",
            "Outbound on the source interface",
            "Inbound on the destination interface",
            "Outbound on the destination interface"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 78,
        question: "What does the implicit deny at the end of an ACL do?",
        type: "single",
        options: [
            "Permits all traffic",
            "Denies all traffic not explicitly permitted",
            "Logs all traffic",
            "Does nothing"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 79,
        question: "What command encrypts all passwords in the running configuration?",
        type: "single",
        options: [
            "enable password",
            "enable secret",
            "service password-encryption",
            "encrypt passwords"
        ],
        correct: [2],
        category: "Security Fundamentals"
    },
    {
        id: 80,
        question: "What port does SSH use by default?",
        type: "single",
        options: [
            "21",
            "22",
            "23",
            "443"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 81,
        question: "Which AAA component verifies user identity?",
        type: "single",
        options: [
            "Authentication",
            "Authorization",
            "Accounting",
            "Administration"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 82,
        question: "What is the maximum number of MAC addresses learned on a port with port security?",
        type: "single",
        options: [
            "1 by default",
            "5 by default",
            "Unlimited",
            "It depends on the violation mode"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 83,
        question: "Which security feature prevents DHCP spoofing?",
        type: "single",
        options: [
            "Port Security",
            "DHCP Snooping",
            "Dynamic ARP Inspection",
            "IP Source Guard"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 84,
        question: "What command configures SSH on a Cisco device? (Select all that apply)",
        type: "multiple",
        options: [
            "ip domain-name [name]",
            "crypto key generate rsa",
            "enable ssh",
            "transport input ssh"
        ],
        correct: [0, 1, 3],
        category: "Security Fundamentals"
    },
    {
        id: 85,
        question: "What is the purpose of Dynamic ARP Inspection?",
        type: "single",
        options: [
            "Prevent MAC flooding",
            "Prevent ARP spoofing",
            "Speed up ARP resolution",
            "Encrypt ARP packets"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 86,
        question: "Which standard ACL statement permits traffic from the 10.1.1.0/24 network?",
        type: "single",
        options: [
            "access-list 10 permit 10.1.1.0 255.255.255.0",
            "access-list 10 permit 10.1.1.0 0.0.0.255",
            "access-list 10 allow 10.1.1.0 0.0.0.255",
            "permit 10.1.1.0 0.0.0.255"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 87,
        question: "What happens when port security violation mode is set to restrict?",
        type: "single",
        options: [
            "Port shuts down",
            "Packets are dropped and logged",
            "Packets are allowed",
            "Port remains up but drops violating packets"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 88,
        question: "Which encryption type does 'enable secret' use?",
        type: "single",
        options: [
            "Type 5 (MD5)",
            "Type 7 (Cisco proprietary)",
            "Type 0 (plaintext)",
            "Type 9 (scrypt)"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 89,
        question: "What is the wildcard mask for a /28 subnet?",
        type: "single",
        options: [
            "0.0.0.7",
            "0.0.0.15",
            "0.0.0.31",
            "0.0.0.63"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 90,
        question: "Which command verifies port security configuration?",
        type: "single",
        options: [
            "show port-security",
            "show port-security interface",
            "show security",
            "show switchport security"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },

    // Additional WAN and Services Questions (91-100)
    {
        id: 91,
        question: "What encapsulation does Frame Relay use?",
        type: "single",
        options: [
            "HDLC",
            "PPP",
            "Frame Relay",
            "Ethernet"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 92,
        question: "Which PPP authentication protocol encrypts passwords?",
        type: "single",
        options: [
            "PAP",
            "CHAP",
            "Both",
            "Neither"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 93,
        question: "What is the purpose of NAT?",
        type: "single",
        options: [
            "Encrypt traffic",
            "Translate private IP addresses to public",
            "Route packets",
            "Filter traffic"
        ],
        correct: [1],
        category: "IP Services"
    },
    {
        id: 94,
        question: "Which DHCP message is sent first by a client?",
        type: "single",
        options: [
            "DHCPOFFER",
            "DHCPREQUEST",
            "DHCPDISCOVER",
            "DHCPACK"
        ],
        correct: [2],
        category: "IP Services"
    },
    {
        id: 95,
        question: "What port does DHCP server use?",
        type: "single",
        options: [
            "67",
            "68",
            "69",
            "53"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 96,
        question: "What is the purpose of NTP?",
        type: "single",
        options: [
            "Synchronize time across network devices",
            "Translate names to IP addresses",
            "Assign IP addresses",
            "Monitor network performance"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 97,
        question: "Which NAT type uses a pool of public IP addresses?",
        type: "single",
        options: [
            "Static NAT",
            "Dynamic NAT",
            "PAT",
            "Twice NAT"
        ],
        correct: [1],
        category: "IP Services"
    },
    {
        id: 98,
        question: "What protocol does traceroute use on Cisco devices?",
        type: "single",
        options: [
            "ICMP",
            "TCP",
            "UDP",
            "IP"
        ],
        correct: [2],
        category: "IP Services"
    },
    {
        id: 99,
        question: "Which SNMP version provides encryption?",
        type: "single",
        options: [
            "SNMPv1",
            "SNMPv2c",
            "SNMPv3",
            "All versions"
        ],
        correct: [2],
        category: "IP Services"
    },
    {
        id: 100,
        question: "What is the default port for DNS?",
        type: "single",
        options: [
            "20",
            "25",
            "53",
            "80"
        ],
        correct: [2],
        category: "IP Services"
    },

    // Additional questions 101-150
    {
        id: 101,
        question: "What is the last usable host address in the 192.168.1.128/26 subnet?",
        type: "single",
        options: [
            "192.168.1.190",
            "192.168.1.191",
            "192.168.1.189",
            "192.168.1.192"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 102,
        question: "How many bits are in an IPv6 address?",
        type: "single",
        options: [
            "32",
            "64",
            "128",
            "256"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 103,
        question: "What is CIDR notation for subnet mask 255.255.255.128?",
        type: "single",
        options: [
            "/24",
            "/25",
            "/26",
            "/27"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 104,
        question: "Which layer of the TCP/IP model corresponds to the OSI Transport layer?",
        type: "single",
        options: [
            "Internet",
            "Transport",
            "Application",
            "Network Access"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 105,
        question: "What is the decimal equivalent of binary 11001010?",
        type: "single",
        options: [
            "200",
            "202",
            "204",
            "206"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 106,
        question: "Which cable type uses RJ-45 connectors?",
        type: "single",
        options: [
            "Coaxial",
            "Fiber optic",
            "Twisted pair",
            "Serial"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 107,
        question: "What is the default metric for EIGRP?",
        type: "single",
        options: [
            "Hop count",
            "Bandwidth and delay",
            "Cost",
            "Administrative distance"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 108,
        question: "Which routing protocol uses autonomous system numbers?",
        type: "single",
        options: [
            "RIP",
            "OSPF",
            "EIGRP",
            "BGP"
        ],
        correct: [3],
        category: "IP Connectivity"
    },
    {
        id: 109,
        question: "What command shows OSPF neighbors?",
        type: "single",
        options: [
            "show ip ospf",
            "show ip ospf neighbor",
            "show ospf neighbor",
            "show neighbors"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 110,
        question: "What is the purpose of a loopback interface?",
        type: "single",
        options: [
            "Physical connectivity",
            "Logical interface for testing and management",
            "External routing",
            "VLAN tagging"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 111,
        question: "What command configures a trunk port on a Cisco switch?",
        type: "single",
        options: [
            "switchport mode trunk",
            "trunk enable",
            "set trunk",
            "enable trunk"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 112,
        question: "What is the native VLAN by default?",
        type: "single",
        options: [
            "VLAN 0",
            "VLAN 1",
            "VLAN 10",
            "VLAN 99"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 113,
        question: "Which port role in STP forwards traffic?",
        type: "single",
        options: [
            "Root port",
            "Designated port",
            "Blocking port",
            "Both A and B"
        ],
        correct: [3],
        category: "Network Access"
    },
    {
        id: 114,
        question: "What is the maximum number of EtherChannel member links?",
        type: "single",
        options: [
            "2",
            "4",
            "8",
            "16"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 115,
        question: "What does the switchport nonegotiate command do?",
        type: "single",
        options: [
            "Disables DTP",
            "Enables trunking",
            "Sets access mode",
            "Configures VTP"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 116,
        question: "What wildcard mask matches any host?",
        type: "single",
        options: [
            "0.0.0.0",
            "255.255.255.255",
            "0.0.0.255",
            "255.255.255.0"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 117,
        question: "Which command applies an ACL to an interface?",
        type: "single",
        options: [
            "ip access-group [number] in/out",
            "access-list apply [number]",
            "set access-list [number]",
            "apply acl [number]"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 118,
        question: "What is the purpose of the established keyword in an ACL?",
        type: "single",
        options: [
            "Permits all traffic",
            "Permits return traffic from established connections",
            "Denies new connections",
            "Logs traffic"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 119,
        question: "Which security feature protects against MAC address spoofing?",
        type: "single",
        options: [
            "Port security",
            "DHCP snooping",
            "IP Source Guard",
            "All of the above"
        ],
        correct: [3],
        category: "Security Fundamentals"
    },
    {
        id: 120,
        question: "What command shows current port security violations?",
        type: "single",
        options: [
            "show port-security",
            "show port-security address",
            "show violations",
            "show security violations"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 121,
        question: "What is the purpose of Frame Relay LMI?",
        type: "single",
        options: [
            "Encapsulation",
            "Management and status messages",
            "Routing",
            "Error correction"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 122,
        question: "Which WAN technology uses virtual circuits?",
        type: "single",
        options: [
            "Leased line",
            "Frame Relay",
            "HDLC",
            "DSL"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 123,
        question: "What is the purpose of PPP multilink?",
        type: "single",
        options: [
            "Authentication",
            "Load balancing across multiple links",
            "Error detection",
            "Compression"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 124,
        question: "What are the four DHCP messages in order?",
        type: "single",
        options: [
            "Discover, Offer, Request, Acknowledge",
            "Request, Offer, Discover, Acknowledge",
            "Offer, Request, Discover, Acknowledge",
            "Discover, Request, Offer, Acknowledge"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 125,
        question: "What protocol number does ICMP use?",
        type: "single",
        options: [
            "1",
            "6",
            "17",
            "89"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 126,
        question: "Which NAT type is also called NAT overload?",
        type: "single",
        options: [
            "Static NAT",
            "Dynamic NAT",
            "PAT",
            "Inside NAT"
        ],
        correct: [2],
        category: "IP Services"
    },
    {
        id: 127,
        question: "What command verifies NAT translations?",
        type: "single",
        options: [
            "show nat",
            "show ip nat translations",
            "show translations",
            "display nat"
        ],
        correct: [1],
        category: "IP Services"
    },
    {
        id: 128,
        question: "What is the default NTP stratum for a device synchronized to a stratum 1 server?",
        type: "single",
        options: [
            "0",
            "1",
            "2",
            "3"
        ],
        correct: [2],
        category: "IP Services"
    },
    {
        id: 129,
        question: "What is the binary equivalent of decimal 192?",
        type: "single",
        options: [
            "11000000",
            "11000001",
            "10110000",
            "11100000"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 130,
        question: "How many subnets can be created from a /24 network using a /27 mask?",
        type: "single",
        options: [
            "4",
            "6",
            "8",
            "16"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 131,
        question: "What does the D code represent in a routing table?",
        type: "single",
        options: [
            "Dynamic",
            "EIGRP",
            "Default",
            "Direct"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 132,
        question: "Which OSPF packet type is used to establish neighbor adjacencies?",
        type: "single",
        options: [
            "Hello",
            "DBD",
            "LSR",
            "LSU"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 133,
        question: "What is the hello interval for OSPF on broadcast networks?",
        type: "single",
        options: [
            "5 seconds",
            "10 seconds",
            "30 seconds",
            "40 seconds"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 134,
        question: "What command shows the STP root bridge?",
        type: "single",
        options: [
            "show spanning-tree",
            "show stp root",
            "show root bridge",
            "show bridge"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 135,
        question: "What is the purpose of Root Guard?",
        type: "single",
        options: [
            "Prevent a port from becoming root port",
            "Protect the root bridge",
            "Speed up convergence",
            "Load balance traffic"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 136,
        question: "Which VTP mode does not participate in VTP but forwards advertisements?",
        type: "single",
        options: [
            "Server",
            "Client",
            "Transparent",
            "Off"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 137,
        question: "What is the well-known port for HTTPS?",
        type: "single",
        options: [
            "80",
            "443",
            "8080",
            "8443"
        ],
        correct: [1],
        category: "IP Services"
    },
    {
        id: 138,
        question: "Which protocol uses port 161?",
        type: "single",
        options: [
            "SNMP",
            "TFTP",
            "SSH",
            "Telnet"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 139,
        question: "What command sets the hostname on a Cisco device?",
        type: "single",
        options: [
            "name [hostname]",
            "hostname [name]",
            "set hostname [name]",
            "device-name [name]"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 140,
        question: "What is the purpose of CDP?",
        type: "single",
        options: [
            "Routing protocol",
            "Discovery protocol for directly connected devices",
            "Security protocol",
            "Management protocol"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 141,
        question: "Which command disables CDP globally?",
        type: "single",
        options: [
            "no cdp enable",
            "no cdp run",
            "disable cdp",
            "cdp off"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 142,
        question: "What does a collision domain represent?",
        type: "single",
        options: [
            "Area where collisions can occur",
            "VLAN boundary",
            "Routing boundary",
            "Subnet boundary"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 143,
        question: "Which device operates at Layer 3?",
        type: "single",
        options: [
            "Hub",
            "Switch",
            "Router",
            "Bridge"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 144,
        question: "What is the maximum distance for 1000BASE-T?",
        type: "single",
        options: [
            "50 meters",
            "100 meters",
            "200 meters",
            "500 meters"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 145,
        question: "What is route poisoning in RIP?",
        type: "single",
        options: [
            "Deleting routes",
            "Setting metric to infinity (16)",
            "Blocking updates",
            "Flushing routing table"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 146,
        question: "What is the administrative distance of a static route?",
        type: "single",
        options: [
            "0",
            "1",
            "5",
            "10"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 147,
        question: "What is split horizon?",
        type: "single",
        options: [
            "Load balancing technique",
            "Loop prevention mechanism",
            "Routing protocol",
            "Convergence method"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 148,
        question: "What ACL number range is for IPv6?",
        type: "single",
        options: [
            "1-99",
            "100-199",
            "Named ACLs only",
            "1000-1099"
        ],
        correct: [2],
        category: "Security Fundamentals"
    },
    {
        id: 149,
        question: "What is the purpose of the any keyword in an ACL?",
        type: "single",
        options: [
            "Match specific host",
            "Match any source or destination",
            "Deny all",
            "Log traffic"
        ],
        correct: [1],
        category: "Security Fundamentals"
    },
    {
        id: 150,
        question: "Which Syslog severity level is the most severe?",
        type: "single",
        options: [
            "0 - Emergency",
            "1 - Alert",
            "2 - Critical",
            "7 - Debugging"
        ],
        correct: [0],
        category: "IP Services"
    },

    // Questions 151-200: Additional IP Addressing
    {
        id: 151,
        question: "What subnet mask provides exactly 62 usable host addresses?",
        type: "single",
        options: [
            "255.255.255.192",
            "255.255.255.224",
            "255.255.255.240",
            "255.255.255.128"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 152,
        question: "Which IPv6 address type is used for anycast?",
        type: "single",
        options: [
            "Any unicast address can be anycast",
            "Special anycast addresses only",
            "Multicast addresses",
            "Link-local addresses"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 153,
        question: "What is the network address for 172.16.35.123/21?",
        type: "single",
        options: [
            "172.16.32.0",
            "172.16.35.0",
            "172.16.0.0",
            "172.16.34.0"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 154,
        question: "How many /30 subnets can be created from a /28?",
        type: "single",
        options: [
            "2",
            "4",
            "8",
            "16"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 155,
        question: "Which private IP range is Class A?",
        type: "single",
        options: [
            "192.168.0.0/16",
            "172.16.0.0/12",
            "10.0.0.0/8",
            "169.254.0.0/16"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 156,
        question: "What is the broadcast address for 10.10.10.64/26?",
        type: "single",
        options: [
            "10.10.10.127",
            "10.10.10.255",
            "10.10.10.63",
            "10.10.10.128"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 157,
        question: "What IPv6 prefix is reserved for documentation?",
        type: "single",
        options: [
            "2001:DB8::/32",
            "FC00::/7",
            "FE80::/10",
            "FF00::/8"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 158,
        question: "How many bits are borrowed for a /29 subnet from a /24?",
        type: "single",
        options: [
            "3",
            "4",
            "5",
            "6"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 159,
        question: "What is the valid host range for 192.168.1.96/28?",
        type: "single",
        options: [
            "192.168.1.97 - 192.168.1.110",
            "192.168.1.96 - 192.168.1.111",
            "192.168.1.97 - 192.168.1.111",
            "192.168.1.97 - 192.168.1.109"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 160,
        question: "Which IPv6 address represents the loopback?",
        type: "single",
        options: [
            "::1",
            "127.0.0.1",
            "FE80::1",
            "::FFFF"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 161,
        question: "What is the purpose of IPv6 EUI-64?",
        type: "single",
        options: [
            "Generate interface ID from MAC address",
            "Compress IPv6 addresses",
            "Route IPv6 packets",
            "Encrypt IPv6 traffic"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 162,
        question: "How many usable hosts in a /30 subnet?",
        type: "single",
        options: [
            "1",
            "2",
            "4",
            "6"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 163,
        question: "What is the subnet mask for /20?",
        type: "single",
        options: [
            "255.255.240.0",
            "255.255.248.0",
            "255.255.224.0",
            "255.255.192.0"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 164,
        question: "Which class of address has the first bit set to 0?",
        type: "single",
        options: [
            "Class A",
            "Class B",
            "Class C",
            "Class D"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 165,
        question: "What is the IPv6 unique local address range?",
        type: "single",
        options: [
            "FC00::/7",
            "FE80::/10",
            "FF00::/8",
            "2001::/16"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 166,
        question: "How many /24 networks are in a /16?",
        type: "single",
        options: [
            "128",
            "256",
            "512",
            "1024"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 167,
        question: "What is the first usable address in 10.0.0.0/8?",
        type: "single",
        options: [
            "10.0.0.0",
            "10.0.0.1",
            "10.0.0.2",
            "10.1.0.0"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 168,
        question: "Which IPv6 multicast address is for all routers?",
        type: "single",
        options: [
            "FF02::1",
            "FF02::2",
            "FF02::5",
            "FF02::6"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 169,
        question: "What does VLSM allow?",
        type: "single",
        options: [
            "Variable length subnet masks",
            "Very large subnet masks",
            "VLAN subnet mapping",
            "Virtual LAN segmentation"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 170,
        question: "What is the next subnet after 192.168.10.128/26?",
        type: "single",
        options: [
            "192.168.10.192",
            "192.168.10.129",
            "192.168.10.160",
            "192.168.11.0"
        ],
        correct: [0],
        category: "IP Connectivity"
    },

    // Questions 171-220: Network Fundamentals
    {
        id: 171,
        question: "What is the maximum frame size for jumbo frames?",
        type: "single",
        options: [
            "1518 bytes",
            "4096 bytes",
            "9000 bytes",
            "16000 bytes"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 172,
        question: "Which layer adds source and destination MAC addresses?",
        type: "single",
        options: [
            "Physical",
            "Data Link",
            "Network",
            "Transport"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 173,
        question: "What is the IEEE standard for wireless LAN?",
        type: "single",
        options: [
            "802.3",
            "802.5",
            "802.11",
            "802.1Q"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 174,
        question: "What is the purpose of the FCS field in an Ethernet frame?",
        type: "single",
        options: [
            "Frame check sequence for error detection",
            "Forward control signaling",
            "Frame classification service",
            "Flow control system"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 175,
        question: "Which wireless frequency band has more channels?",
        type: "single",
        options: [
            "2.4 GHz",
            "5 GHz",
            "Both are equal",
            "6 GHz"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 176,
        question: "What is CSMA/CD?",
        type: "single",
        options: [
            "Collision detection mechanism",
            "Cable standard",
            "Cisco management protocol",
            "Cryptographic algorithm"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 177,
        question: "What is the difference between half and full duplex?",
        type: "single",
        options: [
            "Speed difference",
            "Simultaneous transmission capability",
            "Cable type",
            "Distance limitation"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 178,
        question: "Which OSI layer is responsible for data compression?",
        type: "single",
        options: [
            "Application",
            "Presentation",
            "Session",
            "Transport"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 179,
        question: "What is the purpose of LLDP?",
        type: "single",
        options: [
            "Link Layer Discovery Protocol",
            "Local Loop Data Protocol",
            "Logical Link Determination",
            "Layer 2 Distribution Protocol"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 180,
        question: "How many pins does an RJ-45 connector have?",
        type: "single",
        options: [
            "4",
            "6",
            "8",
            "12"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 181,
        question: "What is the speed of Fast Ethernet?",
        type: "single",
        options: [
            "10 Mbps",
            "100 Mbps",
            "1000 Mbps",
            "10 Gbps"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 182,
        question: "Which topology has a single point of failure?",
        type: "single",
        options: [
            "Star",
            "Mesh",
            "Ring",
            "Hybrid"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 183,
        question: "What is the minimum Ethernet frame size?",
        type: "single",
        options: [
            "46 bytes",
            "64 bytes",
            "128 bytes",
            "512 bytes"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 184,
        question: "Which cable standard supports 10GBASE-T?",
        type: "single",
        options: [
            "Cat5",
            "Cat5e",
            "Cat6",
            "Cat6a"
        ],
        correct: [3],
        category: "Network Fundamentals"
    },
    {
        id: 185,
        question: "What is encapsulation?",
        type: "single",
        options: [
            "Adding headers to data as it moves down OSI layers",
            "Removing headers",
            "Encrypting data",
            "Compressing data"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 186,
        question: "What is a MAC address?",
        type: "single",
        options: [
            "48-bit physical address",
            "32-bit logical address",
            "64-bit identifier",
            "128-bit address"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 187,
        question: "Which wireless standard provides the highest speed?",
        type: "single",
        options: [
            "802.11n",
            "802.11ac",
            "802.11ax",
            "802.11g"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 188,
        question: "What does MTU stand for?",
        type: "single",
        options: [
            "Maximum Transmission Unit",
            "Maximum Transfer Upload",
            "Media Type Unicast",
            "Multi-Tenant Utilization"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 189,
        question: "What is the purpose of ARP?",
        type: "single",
        options: [
            "Resolve IP to MAC address",
            "Resolve MAC to IP address",
            "Route packets",
            "Assign IP addresses"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 190,
        question: "Which command shows interface status?",
        type: "single",
        options: [
            "show ip interface brief",
            "show interfaces",
            "Both A and B",
            "display interfaces"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 191,
        question: "What is a broadcast domain?",
        type: "single",
        options: [
            "Area where broadcasts are propagated",
            "VLAN boundary",
            "Subnet boundary",
            "All of the above"
        ],
        correct: [3],
        category: "Network Fundamentals"
    },
    {
        id: 192,
        question: "Which device segments collision domains?",
        type: "single",
        options: [
            "Hub",
            "Switch",
            "Repeater",
            "Cable"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 193,
        question: "What is the purpose of the LLC sublayer?",
        type: "single",
        options: [
            "Interface between Network and MAC layers",
            "Physical addressing",
            "Error correction",
            "Routing"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 194,
        question: "What is Store-and-Forward switching?",
        type: "single",
        options: [
            "Receives entire frame before forwarding",
            "Forwards immediately",
            "Stores frames permanently",
            "Fragment-free switching"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 195,
        question: "Which standard defines Gigabit Ethernet?",
        type: "single",
        options: [
            "802.3",
            "802.3u",
            "802.3ab",
            "802.3z"
        ],
        correct: [3],
        category: "Network Fundamentals"
    },
    {
        id: 196,
        question: "What is cut-through switching?",
        type: "single",
        options: [
            "Forwards after reading destination MAC",
            "Reads entire frame",
            "Checks FCS first",
            "Stores frame"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 197,
        question: "What is the purpose of a preamble in Ethernet?",
        type: "single",
        options: [
            "Clock synchronization",
            "Error detection",
            "Addressing",
            "Data payload"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 198,
        question: "Which Layer 2 protocol is used for WAN connections?",
        type: "single",
        options: [
            "Ethernet",
            "PPP",
            "IP",
            "TCP"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },
    {
        id: 199,
        question: "What is the OUI in a MAC address?",
        type: "single",
        options: [
            "Organizationally Unique Identifier (first 24 bits)",
            "Optional Unicast Identifier",
            "Original Unit ID",
            "Operational Unique Index"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 200,
        question: "What happens when a switch receives a frame with an unknown destination MAC?",
        type: "single",
        options: [
            "Drops the frame",
            "Floods it out all ports except the source",
            "Sends to default gateway",
            "Buffers it"
        ],
        correct: [1],
        category: "Network Fundamentals"
    },

    // Questions 201-250: Routing
    {
        id: 201,
        question: "What is the purpose of route redistribution?",
        type: "single",
        options: [
            "Share routes between different routing protocols",
            "Load balance routes",
            "Filter routes",
            "Summarize routes"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 202,
        question: "What is a floating static route?",
        type: "single",
        options: [
            "Static route with higher AD used as backup",
            "Route that changes",
            "Default route",
            "Dynamic route"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 203,
        question: "What OSPF network type is used for point-to-point links?",
        type: "single",
        options: [
            "Broadcast",
            "Point-to-point",
            "Non-broadcast",
            "Point-to-multipoint"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 204,
        question: "What is the EIGRP feasible distance?",
        type: "single",
        options: [
            "Best metric to destination",
            "Advertised distance from neighbor",
            "Administrative distance",
            "Hop count"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 205,
        question: "Which OSPF state indicates full adjacency?",
        type: "single",
        options: [
            "Init",
            "2-Way",
            "ExStart",
            "Full"
        ],
        correct: [3],
        category: "IP Connectivity"
    },
    {
        id: 206,
        question: "What is the purpose of a stub area in OSPF?",
        type: "single",
        options: [
            "Reduce LSA flooding",
            "Increase convergence",
            "Load balancing",
            "Security"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 207,
        question: "What is EIGRP's reported distance?",
        type: "single",
        options: [
            "Neighbor's metric to destination",
            "Local metric to destination",
            "Administrative distance",
            "Hop count"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 208,
        question: "Which command configures OSPF on an interface?",
        type: "single",
        options: [
            "router ospf [process-id]",
            "network [address] [wildcard] area [area-id]",
            "ip ospf [process-id] area [area-id]",
            "ospf enable"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 209,
        question: "What is the default EIGRP K value configuration?",
        type: "single",
        options: [
            "K1=1, K2=0, K3=1, K4=0, K5=0",
            "All K values = 1",
            "K1=1, K2=1, K3=1",
            "K1=0, K2=1, K3=0"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 210,
        question: "What is passive interface used for?",
        type: "single",
        options: [
            "Prevent routing updates on interface",
            "Enable routing",
            "Speed up convergence",
            "Load balance"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 211,
        question: "Which OSPF LSA type describes router links?",
        type: "single",
        options: [
            "Type 1",
            "Type 2",
            "Type 3",
            "Type 4"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 212,
        question: "What is the default RIP version on Cisco routers?",
        type: "single",
        options: [
            "RIPv1",
            "RIPv2",
            "RIPng",
            "No default"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 213,
        question: "What multicast address does OSPF use on broadcast networks?",
        type: "single",
        options: [
            "224.0.0.5",
            "224.0.0.6",
            "224.0.0.9",
            "224.0.0.10"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 214,
        question: "What is the purpose of EIGRP successor?",
        type: "single",
        options: [
            "Best route to destination",
            "Backup route",
            "Load balancing route",
            "Default route"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 215,
        question: "Which routing protocol uses DUAL algorithm?",
        type: "single",
        options: [
            "OSPF",
            "EIGRP",
            "RIP",
            "BGP"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 216,
        question: "What is the OSPF dead interval on broadcast networks?",
        type: "single",
        options: [
            "10 seconds",
            "30 seconds",
            "40 seconds",
            "120 seconds"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 217,
        question: "What command shows EIGRP topology table?",
        type: "single",
        options: [
            "show ip eigrp topology",
            "show eigrp topology",
            "show ip route eigrp",
            "display eigrp topology"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 218,
        question: "What is the purpose of poison reverse?",
        type: "single",
        options: [
            "Prevent routing loops",
            "Speed convergence",
            "Load balance",
            "Summarize routes"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 219,
        question: "Which OSPF router has the highest priority becomes?",
        type: "single",
        options: [
            "DR (Designated Router)",
            "BDR (Backup Designated Router)",
            "ABR",
            "ASBR"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 220,
        question: "What is EIGRP variance used for?",
        type: "single",
        options: [
            "Unequal cost load balancing",
            "Metric calculation",
            "Authentication",
            "Summarization"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 221,
        question: "What does the O code mean in routing table?",
        type: "single",
        options: [
            "OSPF",
            "EIGRP",
            "Static",
            "Connected"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 222,
        question: "What is triggered update?",
        type: "single",
        options: [
            "Immediate update on topology change",
            "Scheduled update",
            "Periodic update",
            "Manual update"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 223,
        question: "Which EIGRP table stores feasible successors?",
        type: "single",
        options: [
            "Routing table",
            "Topology table",
            "Neighbor table",
            "Interface table"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 224,
        question: "What is the maximum paths for EIGRP equal cost load balancing?",
        type: "single",
        options: [
            "2",
            "4",
            "8",
            "16"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 225,
        question: "What is the purpose of OSPF router ID?",
        type: "single",
        options: [
            "Uniquely identify router in OSPF domain",
            "IP addressing",
            "Load balancing",
            "Authentication"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 226,
        question: "Which metric does RIP use?",
        type: "single",
        options: [
            "Hop count",
            "Bandwidth",
            "Delay",
            "Cost"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 227,
        question: "What is the EIGRP hello interval?",
        type: "single",
        options: [
            "5 seconds",
            "10 seconds",
            "30 seconds",
            "60 seconds"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 228,
        question: "What command clears routing table?",
        type: "single",
        options: [
            "clear ip route *",
            "clear routing table",
            "reset ip route",
            "delete routes"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 229,
        question: "What is summarization?",
        type: "single",
        options: [
            "Combining multiple routes into one",
            "Filtering routes",
            "Load balancing",
            "Authentication"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 230,
        question: "Which protocol is link-state?",
        type: "single",
        options: [
            "RIP",
            "IGRP",
            "OSPF",
            "BGP"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 231,
        question: "What is EIGRP stuck in active?",
        type: "single",
        options: [
            "Route query not answered in time",
            "Active routing",
            "Normal state",
            "Configuration error"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 232,
        question: "Which command shows routing protocol configuration?",
        type: "single",
        options: [
            "show ip protocols",
            "show protocols",
            "show running-config",
            "Both A and C"
        ],
        correct: [3],
        category: "IP Connectivity"
    },
    {
        id: 233,
        question: "What is the OSPF reference bandwidth default?",
        type: "single",
        options: [
            "1 Mbps",
            "10 Mbps",
            "100 Mbps",
            "1000 Mbps"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 234,
        question: "What does [120/5] mean in routing table?",
        type: "single",
        options: [
            "AD 120, metric 5",
            "Metric 120, AD 5",
            "Bandwidth 120, delay 5",
            "Cost 120, hop 5"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 235,
        question: "What is the purpose of EIGRP feasibility condition?",
        type: "single",
        options: [
            "Loop prevention",
            "Load balancing",
            "Metric calculation",
            "Authentication"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 236,
        question: "Which OSPF area type blocks Type 3 LSAs?",
        type: "single",
        options: [
            "Standard area",
            "Stub area",
            "Totally stubby area",
            "NSSA"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 237,
        question: "What is the default AD for OSPF external routes?",
        type: "single",
        options: [
            "110",
            "115",
            "120",
            "170"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 238,
        question: "What command enables RIPv2?",
        type: "single",
        options: [
            "router rip; version 2",
            "router ripv2",
            "rip version 2",
            "enable rip v2"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 239,
        question: "What is the EIGRP multicast address?",
        type: "single",
        options: [
            "224.0.0.9",
            "224.0.0.10",
            "224.0.0.5",
            "224.0.0.6"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 240,
        question: "What is recursive lookup?",
        type: "single",
        options: [
            "Multiple routing table lookups to find exit interface",
            "Loop in routing",
            "Route verification",
            "Load balancing"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 241,
        question: "Which command shows OSPF database?",
        type: "single",
        options: [
            "show ip ospf database",
            "show ospf database",
            "show ip ospf",
            "display ospf db"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 242,
        question: "What is the purpose of EIGRP split horizon?",
        type: "single",
        options: [
            "Prevent loops",
            "Load balance",
            "Speed convergence",
            "Authenticate"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 243,
        question: "What is the RIP update interval?",
        type: "single",
        options: [
            "15 seconds",
            "30 seconds",
            "60 seconds",
            "90 seconds"
        ],
        correct: [1],
        category: "IP Connectivity"
    },
    {
        id: 244,
        question: "What is OSPF LSA Type 5?",
        type: "single",
        options: [
            "External LSA",
            "Router LSA",
            "Network LSA",
            "Summary LSA"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 245,
        question: "What command verifies EIGRP neighbors?",
        type: "single",
        options: [
            "show ip eigrp neighbors",
            "show eigrp neighbors",
            "show ip eigrp",
            "display eigrp"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 246,
        question: "What is the maximum hop count for RIPv1?",
        type: "single",
        options: [
            "15",
            "16",
            "255",
            "Unlimited"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 247,
        question: "What is OSPF SPF algorithm also called?",
        type: "single",
        options: [
            "Dijkstra",
            "Bellman-Ford",
            "DUAL",
            "Distance Vector"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 248,
        question: "What is the EIGRP hold time default?",
        type: "single",
        options: [
            "5 seconds",
            "10 seconds",
            "15 seconds",
            "180 seconds"
        ],
        correct: [2],
        category: "IP Connectivity"
    },
    {
        id: 249,
        question: "What does the * symbol mean in routing table?",
        type: "single",
        options: [
            "Candidate default route",
            "Active route",
            "Static route",
            "Preferred route"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 250,
        question: "What is interarea route in OSPF?",
        type: "single",
        options: [
            "Route between different OSPF areas",
            "Route within same area",
            "External route",
            "Default route"
        ],
        correct: [0],
        category: "IP Connectivity"
    },

    // Questions 251-300: Switching
    {
        id: 251,
        question: "What is the default STP mode on Cisco switches?",
        type: "single",
        options: [
            "STP",
            "PVST+",
            "RSTP",
            "MST"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 252,
        question: "What is the aging time for MAC address table?",
        type: "single",
        options: [
            "60 seconds",
            "180 seconds",
            "300 seconds",
            "600 seconds"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 253,
        question: "What is DTP?",
        type: "single",
        options: [
            "Dynamic Trunking Protocol",
            "Data Transfer Protocol",
            "Dynamic VLAN Protocol",
            "Distributed Trunk Protocol"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 254,
        question: "What command shows VLAN database?",
        type: "single",
        options: [
            "show vlan brief",
            "show vlans",
            "display vlan",
            "show vlan database"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 255,
        question: "What is the STP port cost for 1 Gbps?",
        type: "single",
        options: [
            "4",
            "19",
            "100",
            "1000"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 256,
        question: "What is the purpose of UplinkFast?",
        type: "single",
        options: [
            "Fast convergence for access layer",
            "Load balancing",
            "Trunking",
            "VLAN routing"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 257,
        question: "Which VTP version supports extended VLANs?",
        type: "single",
        options: [
            "VTP v1",
            "VTP v2",
            "VTP v3",
            "All versions"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 258,
        question: "What is BackboneFast?",
        type: "single",
        options: [
            "Speeds up indirect link failure detection",
            "Increases bandwidth",
            "VLAN feature",
            "Trunking protocol"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 259,
        question: "What command enables PortFast?",
        type: "single",
        options: [
            "spanning-tree portfast",
            "portfast enable",
            "set portfast",
            "enable portfast"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 260,
        question: "What is the range of normal VLANs?",
        type: "single",
        options: [
            "1-1005",
            "1-4094",
            "0-1023",
            "1-1024"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 261,
        question: "What is BPDU?",
        type: "single",
        options: [
            "Bridge Protocol Data Unit",
            "Broadcast Protocol Data Unit",
            "Bridging Port Data Unit",
            "Bridge Port Dual Unit"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 262,
        question: "What is the STP forward delay?",
        type: "single",
        options: [
            "10 seconds",
            "15 seconds",
            "20 seconds",
            "30 seconds"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 263,
        question: "Which port states exist in RSTP?",
        type: "single",
        options: [
            "Discarding, Learning, Forwarding",
            "Blocking, Listening, Learning, Forwarding",
            "Disabled, Blocking, Forwarding",
            "Learning, Forwarding"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 264,
        question: "What is the purpose of Loop Guard?",
        type: "single",
        options: [
            "Prevent alternate or root ports from becoming designated",
            "Speed convergence",
            "Load balance",
            "Trunk protection"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 265,
        question: "What command shows trunk ports?",
        type: "single",
        options: [
            "show interfaces trunk",
            "show trunk",
            "show switchport trunk",
            "display trunk"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 266,
        question: "What is LACP?",
        type: "single",
        options: [
            "Link Aggregation Control Protocol",
            "Local Area Control Protocol",
            "Layer Access Control Protocol",
            "Link Authentication Control"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 267,
        question: "What is PAgP?",
        type: "single",
        options: [
            "Port Aggregation Protocol (Cisco proprietary)",
            "Public Aggregation Protocol",
            "Port Access Group Protocol",
            "Physical Aggregation Protocol"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 268,
        question: "What is the STP max age timer?",
        type: "single",
        options: [
            "10 seconds",
            "15 seconds",
            "20 seconds",
            "30 seconds"
        ],
        correct: [2],
        category: "Network Access"
    },
    {
        id: 269,
        question: "What command changes STP priority?",
        type: "single",
        options: [
            "spanning-tree vlan [id] priority [value]",
            "set stp priority [value]",
            "stp priority [value]",
            "priority [value]"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 270,
        question: "What is the extended VLAN range?",
        type: "single",
        options: [
            "1006-4094",
            "1024-4094",
            "1005-4095",
            "2000-4094"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 271,
        question: "What is the purpose of VLAN Trunking?",
        type: "single",
        options: [
            "Carry traffic for multiple VLANs over single link",
            "Increase bandwidth",
            "Provide redundancy",
            "Security"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 272,
        question: "What is a Voice VLAN?",
        type: "single",
        options: [
            "Separate VLAN for IP phones",
            "VLAN for voice servers",
            "Management VLAN",
            "Native VLAN"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 273,
        question: "What command creates an EtherChannel?",
        type: "single",
        options: [
            "channel-group [number] mode [mode]",
            "etherchannel [number]",
            "port-channel [number]",
            "create channel [number]"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 274,
        question: "What is UDLD?",
        type: "single",
        options: [
            "UniDirectional Link Detection",
            "Universal Data Link Detection",
            "Uplink Diagnostic Link Detection",
            "Unified Link Detection"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 275,
        question: "What is the STP hello timer?",
        type: "single",
        options: [
            "1 second",
            "2 seconds",
            "5 seconds",
            "10 seconds"
        ],
        correct: [1],
        category: "Network Access"
    },
    {
        id: 276,
        question: "What is PVST+?",
        type: "single",
        options: [
            "Per-VLAN Spanning Tree Plus",
            "Private VLAN STP",
            "Port VLAN Spanning Tree",
            "Protected VLAN STP"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 277,
        question: "What happens when VTP domain names don't match?",
        type: "single",
        options: [
            "VTP updates not exchanged",
            "Switch resets",
            "VLANs deleted",
            "Trunk disabled"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 278,
        question: "What is the purpose of BPDU Filter?",
        type: "single",
        options: [
            "Block sending/receiving BPDUs",
            "Speed convergence",
            "Load balance",
            "Authenticate BPDUs"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 279,
        question: "What is Inter-VLAN routing?",
        type: "single",
        options: [
            "Routing between different VLANs",
            "Routing within VLAN",
            "VLAN trunking",
            "VLAN switching"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 280,
        question: "What command shows STP information?",
        type: "single",
        options: [
            "show spanning-tree",
            "show stp",
            "display spanning-tree",
            "show bridge"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 281,
        question: "What is MST?",
        type: "single",
        options: [
            "Multiple Spanning Tree",
            "Multi-Service Transport",
            "Managed Spanning Tree",
            "Metro Spanning Tree"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 282,
        question: "What is the default DTP mode?",
        type: "single",
        options: [
            "Dynamic desirable",
            "Dynamic auto",
            "Trunk",
            "Access"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 283,
        question: "What is Private VLAN?",
        type: "single",
        options: [
            "Isolate ports within same VLAN",
            "Encrypted VLAN",
            "Management VLAN",
            "Voice VLAN"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 284,
        question: "What command shows EtherChannel status?",
        type: "single",
        options: [
            "show etherchannel summary",
            "show channel-group",
            "show port-channel",
            "All of the above"
        ],
        correct: [3],
        category: "Network Access"
    },
    {
        id: 285,
        question: "What is the purpose of Root Bridge?",
        type: "single",
        options: [
            "Central reference point for STP",
            "Backup switch",
            "VLAN router",
            "Management switch"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 286,
        question: "What is a designated port in STP?",
        type: "single",
        options: [
            "Port that forwards on a segment",
            "Port connected to root",
            "Blocked port",
            "Disabled port"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 287,
        question: "What is Storm Control?",
        type: "single",
        options: [
            "Limit broadcast/multicast/unicast flooding",
            "STP feature",
            "VLAN feature",
            "Security feature"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 288,
        question: "What command deletes VLAN?",
        type: "single",
        options: [
            "no vlan [number]",
            "delete vlan [number]",
            "remove vlan [number]",
            "clear vlan [number]"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 289,
        question: "What is the STP port cost for 10 Mbps?",
        type: "single",
        options: [
            "100",
            "19",
            "4",
            "2"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 290,
        question: "What is VTP pruning?",
        type: "single",
        options: [
            "Reduce unnecessary VLAN traffic on trunks",
            "Delete VLANs",
            "Filter VTP updates",
            "Disable VTP"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 291,
        question: "What happens when switch receives superior BPDU?",
        type: "single",
        options: [
            "Updates root bridge information",
            "Ignores it",
            "Shuts down port",
            "Sends alert"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 292,
        question: "What is the purpose of Access port?",
        type: "single",
        options: [
            "Connect end devices to single VLAN",
            "Trunk multiple VLANs",
            "Management",
            "Uplink"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 293,
        question: "What command shows MAC address table?",
        type: "single",
        options: [
            "show mac address-table",
            "show mac",
            "display mac",
            "show cam"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 294,
        question: "What is RSTP port role alternate?",
        type: "single",
        options: [
            "Backup path to root",
            "Active path to root",
            "Forwarding port",
            "Blocked port"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 295,
        question: "What is Cisco's EtherChannel mode for PAgP?",
        type: "single",
        options: [
            "Desirable or Auto",
            "Active or Passive",
            "On",
            "Dynamic"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 296,
        question: "What is the purpose of VTP password?",
        type: "single",
        options: [
            "Authenticate VTP updates",
            "Encrypt VLANs",
            "Secure trunk",
            "Prevent unauthorized access"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 297,
        question: "What happens in STP listening state?",
        type: "single",
        options: [
            "Processes BPDUs, no frame forwarding",
            "Forwards frames",
            "Learns MAC addresses",
            "Blocks all traffic"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 298,
        question: "What is the default VTP mode?",
        type: "single",
        options: [
            "Server",
            "Client",
            "Transparent",
            "Off"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 299,
        question: "What command shows DTP status?",
        type: "single",
        options: [
            "show dtp interface [interface]",
            "show dtp",
            "show interfaces switchport",
            "Both A and C"
        ],
        correct: [3],
        category: "Network Access"
    },
    {
        id: 300,
        question: "What is STP TCN (Topology Change Notification)?",
        type: "single",
        options: [
            "BPDU sent when topology changes",
            "Error message",
            "Configuration update",
            "Link failure alert"
        ],
        correct: [0],
        category: "Network Access"
    },

    // Questions 301-350: Security
    {
        id: 301,
        question: "What is the purpose of IP Source Guard?",
        type: "single",
        options: [
            "Prevent IP spoofing",
            "Filter MAC addresses",
            "Encrypt traffic",
            "Authenticate users"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 302,
        question: "What command enables DHCP snooping?",
        type: "single",
        options: [
            "ip dhcp snooping",
            "dhcp snooping enable",
            "enable dhcp snooping",
            "set dhcp snooping"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 303,
        question: "What is a reflexive ACL?",
        type: "single",
        options: [
            "Dynamic ACL for return traffic",
            "Standard ACL",
            "Extended ACL",
            "Named ACL"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 304,
        question: "What port does Telnet use?",
        type: "single",
        options: [
            "21",
            "22",
            "23",
            "25"
        ],
        correct: [2],
        category: "Security Fundamentals"
    },
    {
        id: 305,
        question: "What is 802.1X?",
        type: "single",
        options: [
            "Port-based network access control",
            "Encryption standard",
            "VLAN protocol",
            "Routing protocol"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 306,
        question: "What is the purpose of a honeypot?",
        type: "single",
        options: [
            "Attract and analyze attackers",
            "Firewall",
            "IPS",
            "Encryption"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 307,
        question: "What command shows ACL hits?",
        type: "single",
        options: [
            "show access-lists",
            "show ip access-lists",
            "Both A and B",
            "show acl statistics"
        ],
        correct: [2],
        category: "Security Fundamentals"
    },
    {
        id: 308,
        question: "What is AAA Authentication?",
        type: "single",
        options: [
            "Verify user identity",
            "Grant permissions",
            "Track activity",
            "Encrypt data"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 309,
        question: "What is AAA Authorization?",
        type: "single",
        options: [
            "Grant user permissions",
            "Verify identity",
            "Track activity",
            "Encrypt data"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 310,
        question: "What is AAA Accounting?",
        type: "single",
        options: [
            "Track user activity",
            "Verify identity",
            "Grant permissions",
            "Encrypt data"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 311,
        question: "What is TACACS+?",
        type: "single",
        options: [
            "Cisco AAA protocol",
            "Encryption protocol",
            "Routing protocol",
            "VLAN protocol"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 312,
        question: "What is RADIUS?",
        type: "single",
        options: [
            "AAA protocol",
            "Encryption protocol",
            "Routing protocol",
            "Switching protocol"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 313,
        question: "What is the difference between TACACS+ and RADIUS?",
        type: "single",
        options: [
            "TACACS+ encrypts entire payload, RADIUS only password",
            "No difference",
            "RADIUS is faster",
            "TACACS+ is open standard"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 314,
        question: "What port does RADIUS use?",
        type: "single",
        options: [
            "1645/1646 or 1812/1813",
            "49",
            "22",
            "443"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 315,
        question: "What port does TACACS+ use?",
        type: "single",
        options: [
            "49",
            "1812",
            "22",
            "443"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 316,
        question: "What is a time-based ACL?",
        type: "single",
        options: [
            "ACL active during specific time ranges",
            "ACL with timeout",
            "ACL for time servers",
            "Dynamic ACL"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 317,
        question: "What is the purpose of control plane policing?",
        type: "single",
        options: [
            "Protect router CPU from excessive traffic",
            "Filter traffic",
            "Route traffic",
            "Encrypt traffic"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 318,
        question: "What is a VLAN hopping attack?",
        type: "single",
        options: [
            "Attacker gains access to other VLANs",
            "DoS attack",
            "Password attack",
            "Virus"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 319,
        question: "How to prevent VLAN hopping?",
        type: "single",
        options: [
            "Disable DTP, use unused VLANs as native",
            "Enable VTP",
            "Use default VLAN",
            "Disable trunking"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 320,
        question: "What is MAC flooding attack?",
        type: "single",
        options: [
            "Overflow switch MAC table to force flooding",
            "ARP attack",
            "DHCP attack",
            "DNS attack"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 321,
        question: "How to prevent MAC flooding?",
        type: "single",
        options: [
            "Port security",
            "ACLs",
            "VLANs",
            "Encryption"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 322,
        question: "What is an ARP spoofing attack?",
        type: "single",
        options: [
            "Send fake ARP messages to redirect traffic",
            "MAC attack",
            "DHCP attack",
            "DNS attack"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 323,
        question: "What prevents ARP spoofing?",
        type: "single",
        options: [
            "Dynamic ARP Inspection",
            "Port security",
            "ACLs",
            "VLANs"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 324,
        question: "What is a DHCP starvation attack?",
        type: "single",
        options: [
            "Exhaust DHCP pool",
            "ARP attack",
            "MAC attack",
            "DNS attack"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 325,
        question: "What is a rogue DHCP server attack?",
        type: "single",
        options: [
            "Unauthorized DHCP server providing false information",
            "DHCP exhaustion",
            "ARP attack",
            "MAC attack"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 326,
        question: "What prevents rogue DHCP servers?",
        type: "single",
        options: [
            "DHCP snooping",
            "Port security",
            "ACLs",
            "VLANs"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 327,
        question: "What is a Layer 2 attack?",
        type: "single",
        options: [
            "Attack targeting switching infrastructure",
            "Network layer attack",
            "Application attack",
            "Physical attack"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 328,
        question: "What command shows port security violations?",
        type: "single",
        options: [
            "show port-security",
            "show violations",
            "show security",
            "show port violations"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 329,
        question: "What is sticky MAC address learning?",
        type: "single",
        options: [
            "Dynamically learn and save MAC addresses",
            "Static MAC assignment",
            "MAC filtering",
            "MAC encryption"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 330,
        question: "What command enables sticky MAC learning?",
        type: "single",
        options: [
            "switchport port-security mac-address sticky",
            "sticky mac enable",
            "port-security sticky",
            "enable sticky"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 331,
        question: "What is the default port security maximum?",
        type: "single",
        options: [
            "1",
            "2",
            "5",
            "Unlimited"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 332,
        question: "What happens in port security shutdown mode?",
        type: "single",
        options: [
            "Port enters err-disabled state",
            "Drops packets silently",
            "Logs violation only",
            "Allows traffic"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 333,
        question: "How to recover from err-disabled?",
        type: "single",
        options: [
            "shutdown then no shutdown",
            "Reboot switch",
            "Remove cable",
            "Wait for timeout"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 334,
        question: "What is object group in ACL?",
        type: "single",
        options: [
            "Group multiple objects for easier ACL management",
            "ACL type",
            "Security feature",
            "VLAN group"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 335,
        question: "What is standard ACL placement best practice?",
        type: "single",
        options: [
            "Close to destination",
            "Close to source",
            "On core router",
            "On firewall"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 336,
        question: "What is extended ACL placement best practice?",
        type: "single",
        options: [
            "Close to source",
            "Close to destination",
            "On core router",
            "On firewall"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 337,
        question: "What is named ACL?",
        type: "single",
        options: [
            "ACL with descriptive name instead of number",
            "ACL for DNS",
            "Numbered ACL",
            "Extended ACL"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 338,
        question: "Can you edit standard numbered ACLs?",
        type: "single",
        options: [
            "No, must recreate",
            "Yes, with sequence numbers",
            "Yes, always",
            "Only on new IOS"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 339,
        question: "Can you edit named ACLs?",
        type: "single",
        options: [
            "Yes, with sequence numbers",
            "No",
            "Only standard",
            "Only extended"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 340,
        question: "What is the ACL evaluation order?",
        type: "single",
        options: [
            "Top to bottom, first match wins",
            "Bottom to top",
            "Longest match",
            "Most specific first"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 341,
        question: "What happens if no ACL entry matches?",
        type: "single",
        options: [
            "Implicit deny",
            "Permit",
            "Log only",
            "Drop silently"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 342,
        question: "What command shows crypto keys?",
        type: "single",
        options: [
            "show crypto key mypubkey rsa",
            "show keys",
            "show rsa",
            "display crypto"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 343,
        question: "What is minimum RSA key size for SSH v2?",
        type: "single",
        options: [
            "768 bits",
            "1024 bits",
            "2048 bits",
            "4096 bits"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 344,
        question: "What command sets SSH version 2?",
        type: "single",
        options: [
            "ip ssh version 2",
            "ssh version 2",
            "set ssh v2",
            "enable ssh2"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 345,
        question: "What is banner motd?",
        type: "single",
        options: [
            "Message of the day banner",
            "Login banner",
            "Warning banner",
            "Error banner"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 346,
        question: "What command disables unused services?",
        type: "single",
        options: [
            "no service [service-name]",
            "disable service",
            "service disable",
            "shutdown service"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 347,
        question: "What is the purpose of login block-for?",
        type: "single",
        options: [
            "Block login attempts after failures",
            "Block all logins",
            "Set login timeout",
            "Enable login"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 348,
        question: "What command sets console timeout?",
        type: "single",
        options: [
            "exec-timeout [minutes] [seconds]",
            "timeout [minutes]",
            "set timeout",
            "console timeout"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 349,
        question: "What is privilege level 15?",
        type: "single",
        options: [
            "Full administrative access",
            "Read-only access",
            "No access",
            "User mode"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 350,
        question: "What command encrypts Type 7 passwords?",
        type: "single",
        options: [
            "service password-encryption",
            "encrypt passwords",
            "password encryption",
            "enable encryption"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },

    // Questions 351-400: WAN Technologies
    {
        id: 351,
        question: "What is the default PPP authentication method?",
        type: "single",
        options: [
            "None",
            "PAP",
            "CHAP",
            "MS-CHAP"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 352,
        question: "What is LCP in PPP?",
        type: "single",
        options: [
            "Link Control Protocol - establishes connection",
            "Link Configuration Protocol",
            "Layer Control Protocol",
            "Local Connection Protocol"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 353,
        question: "What is NCP in PPP?",
        type: "single",
        options: [
            "Network Control Protocol - configures network layer",
            "Network Configuration Protocol",
            "Node Control Protocol",
            "Network Connection Protocol"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 354,
        question: "What is PPPoE?",
        type: "single",
        options: [
            "PPP over Ethernet",
            "Point-to-Point over Ethernet",
            "Private Protocol over Ethernet",
            "Public PPP Ethernet"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 355,
        question: "What is Frame Relay DLCI?",
        type: "single",
        options: [
            "Data Link Connection Identifier",
            "Data Layer Circuit ID",
            "Distributed Link Control Identifier",
            "Dynamic Link Configuration ID"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 356,
        question: "What is Frame Relay CIR?",
        type: "single",
        options: [
            "Committed Information Rate",
            "Circuit Information Rate",
            "Connection Information Rate",
            "Controlled Information Rate"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 357,
        question: "What is the default Frame Relay encapsulation?",
        type: "single",
        options: [
            "Cisco",
            "IETF",
            "ANSI",
            "Q.933"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 358,
        question: "What is Frame Relay inverse ARP?",
        type: "single",
        options: [
            "Maps DLCI to IP address",
            "Maps IP to DLCI",
            "Maps MAC to IP",
            "Maps VLAN to IP"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 359,
        question: "What is a PVC in Frame Relay?",
        type: "single",
        options: [
            "Permanent Virtual Circuit",
            "Private Virtual Connection",
            "Public Virtual Circuit",
            "Protected Virtual Connection"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 360,
        question: "What is HDLC?",
        type: "single",
        options: [
            "High-Level Data Link Control",
            "High Density Link Control",
            "Hybrid Data Link Control",
            "Host Data Link Control"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 361,
        question: "Is Cisco HDLC proprietary?",
        type: "single",
        options: [
            "Yes",
            "No",
            "Partially",
            "Only on some models"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 362,
        question: "What is the difference between PAP and CHAP?",
        type: "single",
        options: [
            "CHAP encrypts password, PAP sends clear text",
            "No difference",
            "PAP is more secure",
            "CHAP is faster"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 363,
        question: "What is GRE?",
        type: "single",
        options: [
            "Generic Routing Encapsulation",
            "Global Routing Encapsulation",
            "General Route Encryption",
            "Gateway Routing Extension"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 364,
        question: "What protocol number does GRE use?",
        type: "single",
        options: [
            "47",
            "50",
            "51",
            "89"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 365,
        question: "Does GRE provide encryption?",
        type: "single",
        options: [
            "No",
            "Yes",
            "Optional",
            "Only with IPSec"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 366,
        question: "What is IPSec?",
        type: "single",
        options: [
            "IP Security protocol suite",
            "Internet Protocol Security",
            "IP Secure Connection",
            "Internet Privacy Security"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 367,
        question: "What are the two IPSec modes?",
        type: "single",
        options: [
            "Transport and Tunnel",
            "Public and Private",
            "Encrypted and Clear",
            "Local and Remote"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 368,
        question: "What is IKE in IPSec?",
        type: "single",
        options: [
            "Internet Key Exchange",
            "Internet Encryption Key",
            "IP Key Exchange",
            "Integrated Key Encryption"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 369,
        question: "What is ESP in IPSec?",
        type: "single",
        options: [
            "Encapsulating Security Payload",
            "Encrypted Security Protocol",
            "Extended Security Payload",
            "External Security Protocol"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 370,
        question: "What is AH in IPSec?",
        type: "single",
        options: [
            "Authentication Header",
            "Address Header",
            "Application Header",
            "Advanced Header"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 371,
        question: "Which provides encryption, ESP or AH?",
        type: "single",
        options: [
            "ESP only",
            "AH only",
            "Both",
            "Neither"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 372,
        question: "What is MPLS?",
        type: "single",
        options: [
            "Multiprotocol Label Switching",
            "Multiple Protocol Layer Switching",
            "Metro Protocol Label System",
            "Managed Protocol Link Service"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 373,
        question: "What is Metro Ethernet?",
        type: "single",
        options: [
            "Ethernet in metropolitan area",
            "Metro protocol",
            "Metropolitan routing",
            "Municipal Ethernet"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 374,
        question: "What is DMVPN?",
        type: "single",
        options: [
            "Dynamic Multipoint VPN",
            "Distributed Multipoint VPN",
            "Dynamic Metro VPN",
            "Direct Multipoint VPN"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 375,
        question: "What is NHRP?",
        type: "single",
        options: [
            "Next Hop Resolution Protocol",
            "Network Host Resolution Protocol",
            "Next Hub Routing Protocol",
            "Network Hop Resolution"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 376,
        question: "What is DSL?",
        type: "single",
        options: [
            "Digital Subscriber Line",
            "Direct Subscriber Link",
            "Digital Service Line",
            "Distributed Subscriber Line"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 377,
        question: "What is the difference between ADSL and SDSL?",
        type: "single",
        options: [
            "ADSL asymmetric, SDSL symmetric speeds",
            "No difference",
            "SDSL is faster",
            "ADSL is enterprise"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 378,
        question: "What is Cable Internet?",
        type: "single",
        options: [
            "Internet over cable TV infrastructure",
            "Fiber optic internet",
            "DSL variant",
            "Wireless internet"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 379,
        question: "What is DOCSIS?",
        type: "single",
        options: [
            "Data Over Cable Service Interface Specification",
            "Digital Online Cable System",
            "Distributed Cable Service Interface",
            "Data Optical Cable System"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 380,
        question: "What is T1 speed?",
        type: "single",
        options: [
            "1.544 Mbps",
            "2.048 Mbps",
            "10 Mbps",
            "100 Mbps"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 381,
        question: "What is E1 speed?",
        type: "single",
        options: [
            "2.048 Mbps",
            "1.544 Mbps",
            "10 Mbps",
            "100 Mbps"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 382,
        question: "What is T3 speed?",
        type: "single",
        options: [
            "44.736 Mbps",
            "1.544 Mbps",
            "10 Mbps",
            "100 Mbps"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 383,
        question: "What is OC-3 speed?",
        type: "single",
        options: [
            "155 Mbps",
            "622 Mbps",
            "1 Gbps",
            "10 Gbps"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 384,
        question: "What is SONET?",
        type: "single",
        options: [
            "Synchronous Optical Network",
            "Standard Optical Network",
            "Secure Optical Network",
            "Switched Optical Network"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 385,
        question: "What is SDH?",
        type: "single",
        options: [
            "Synchronous Digital Hierarchy",
            "Standard Digital Hierarchy",
            "Switched Digital Hierarchy",
            "Secure Digital Hierarchy"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 386,
        question: "What is leased line?",
        type: "single",
        options: [
            "Dedicated point-to-point connection",
            "Shared connection",
            "Internet connection",
            "VPN connection"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 387,
        question: "What is circuit switching?",
        type: "single",
        options: [
            "Dedicated path for duration of connection",
            "Packet switching",
            "Virtual circuit",
            "Message switching"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 388,
        question: "What is packet switching?",
        type: "single",
        options: [
            "Data broken into packets and routed independently",
            "Circuit switching",
            "Dedicated path",
            "Message switching"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 389,
        question: "What is ATM?",
        type: "single",
        options: [
            "Asynchronous Transfer Mode",
            "Automatic Transfer Mode",
            "Advanced Transfer Mode",
            "Adaptive Transfer Mode"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 390,
        question: "What is ATM cell size?",
        type: "single",
        options: [
            "53 bytes",
            "64 bytes",
            "128 bytes",
            "1500 bytes"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 391,
        question: "What is VPN?",
        type: "single",
        options: [
            "Virtual Private Network",
            "Virtual Public Network",
            "Variable Private Network",
            "Verified Private Network"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 392,
        question: "What is site-to-site VPN?",
        type: "single",
        options: [
            "Connects two networks",
            "Connects user to network",
            "Connects multiple users",
            "Connects servers"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 393,
        question: "What is remote access VPN?",
        type: "single",
        options: [
            "Connects remote user to network",
            "Connects two networks",
            "Connects servers",
            "Connects switches"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 394,
        question: "What is SSL VPN?",
        type: "single",
        options: [
            "VPN using SSL/TLS",
            "VPN using IPSec",
            "VPN using GRE",
            "VPN using PPTP"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 395,
        question: "What command shows serial interface encapsulation?",
        type: "single",
        options: [
            "show interfaces [interface]",
            "show encapsulation",
            "show serial",
            "display interface"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 396,
        question: "What command sets PPP encapsulation?",
        type: "single",
        options: [
            "encapsulation ppp",
            "set encapsulation ppp",
            "ppp encapsulation",
            "enable ppp"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 397,
        question: "What command configures PPP authentication?",
        type: "single",
        options: [
            "ppp authentication [pap|chap]",
            "authentication ppp",
            "set ppp auth",
            "enable authentication"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 398,
        question: "What is clock rate command used for?",
        type: "single",
        options: [
            "Set timing on DCE interface",
            "Set router clock",
            "Configure NTP",
            "Set timeout"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 399,
        question: "What is DCE vs DTE?",
        type: "single",
        options: [
            "DCE provides clocking, DTE receives",
            "No difference",
            "DTE provides clocking",
            "Both provide clocking"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 400,
        question: "What command shows Frame Relay map?",
        type: "single",
        options: [
            "show frame-relay map",
            "show frame map",
            "show fr map",
            "display frame-relay"
        ],
        correct: [0],
        category: "IP Connectivity"
    },

    // Questions 401-450: Infrastructure Services
    {
        id: 401,
        question: "What is the DHCP DORA process?",
        type: "single",
        options: [
            "Discover, Offer, Request, Acknowledge",
            "Discover, Obtain, Request, Accept",
            "Detect, Offer, Receive, Accept",
            "Discover, Obtain, Receive, Acknowledge"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 402,
        question: "What port does DHCP client use?",
        type: "single",
        options: [
            "68",
            "67",
            "69",
            "53"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 403,
        question: "What is DHCP relay?",
        type: "single",
        options: [
            "Forward DHCP requests to remote server",
            "Backup DHCP server",
            "DHCP encryption",
            "DHCP authentication"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 404,
        question: "What command configures DHCP relay?",
        type: "single",
        options: [
            "ip helper-address [server-ip]",
            "dhcp relay [server-ip]",
            "ip dhcp relay",
            "set dhcp relay"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 405,
        question: "What is DNS?",
        type: "single",
        options: [
            "Domain Name System",
            "Domain Network Service",
            "Distributed Name Service",
            "Dynamic Name System"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 406,
        question: "What DNS record type maps name to IPv4?",
        type: "single",
        options: [
            "A",
            "AAAA",
            "CNAME",
            "MX"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 407,
        question: "What DNS record type is for mail servers?",
        type: "single",
        options: [
            "MX",
            "A",
            "CNAME",
            "PTR"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 408,
        question: "What is a DNS CNAME record?",
        type: "single",
        options: [
            "Canonical name (alias)",
            "Computer name",
            "Client name",
            "Cache name"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 409,
        question: "What is DNS PTR record?",
        type: "single",
        options: [
            "Pointer for reverse lookup",
            "Primary record",
            "Port record",
            "Protocol record"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 410,
        question: "What is NAT?",
        type: "single",
        options: [
            "Network Address Translation",
            "Network Access Translation",
            "Node Address Translation",
            "Network Association Translation"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 411,
        question: "What is static NAT?",
        type: "single",
        options: [
            "One-to-one mapping",
            "Many-to-one mapping",
            "One-to-many mapping",
            "Many-to-many mapping"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 412,
        question: "What is dynamic NAT?",
        type: "single",
        options: [
            "Uses pool of addresses",
            "One-to-one mapping",
            "Port translation",
            "No translation"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 413,
        question: "What is PAT?",
        type: "single",
        options: [
            "Port Address Translation",
            "Public Address Translation",
            "Private Address Translation",
            "Protocol Address Translation"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 414,
        question: "What is inside local address?",
        type: "single",
        options: [
            "Private IP before NAT",
            "Public IP after NAT",
            "Remote IP",
            "Server IP"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 415,
        question: "What is inside global address?",
        type: "single",
        options: [
            "Public IP after NAT",
            "Private IP before NAT",
            "Remote IP",
            "Server IP"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 416,
        question: "What command shows NAT statistics?",
        type: "single",
        options: [
            "show ip nat statistics",
            "show nat stats",
            "show ip nat",
            "display nat"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 417,
        question: "What command clears NAT translations?",
        type: "single",
        options: [
            "clear ip nat translation *",
            "clear nat",
            "reset nat",
            "delete nat"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 418,
        question: "What is NTP stratum 0?",
        type: "single",
        options: [
            "Reference clock (atomic)",
            "Primary server",
            "Secondary server",
            "Client"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 419,
        question: "What is NTP stratum 1?",
        type: "single",
        options: [
            "Primary time server",
            "Reference clock",
            "Secondary server",
            "Client"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 420,
        question: "What port does NTP use?",
        type: "single",
        options: [
            "123",
            "161",
            "162",
            "514"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 421,
        question: "What command sets NTP server?",
        type: "single",
        options: [
            "ntp server [ip]",
            "set ntp [ip]",
            "ntp enable [ip]",
            "time server [ip]"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 422,
        question: "What is SNMP?",
        type: "single",
        options: [
            "Simple Network Management Protocol",
            "Secure Network Management Protocol",
            "Standard Network Monitoring Protocol",
            "System Network Management"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 423,
        question: "What is SNMP MIB?",
        type: "single",
        options: [
            "Management Information Base",
            "Managed Information Base",
            "Monitor Information Base",
            "Message Information Base"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 424,
        question: "What is SNMP trap?",
        type: "single",
        options: [
            "Unsolicited message to manager",
            "Query from manager",
            "Configuration update",
            "Error message"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 425,
        question: "What port does SNMP use for traps?",
        type: "single",
        options: [
            "162",
            "161",
            "163",
            "160"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 426,
        question: "What is SNMPv3 improvement?",
        type: "single",
        options: [
            "Authentication and encryption",
            "Faster",
            "More scalable",
            "Simpler"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 427,
        question: "What is Syslog?",
        type: "single",
        options: [
            "System logging protocol",
            "System monitor",
            "Security log",
            "Switch log"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 428,
        question: "What port does Syslog use?",
        type: "single",
        options: [
            "514",
            "161",
            "162",
            "123"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 429,
        question: "What is Syslog severity 0?",
        type: "single",
        options: [
            "Emergency",
            "Alert",
            "Critical",
            "Error"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 430,
        question: "What is Syslog severity 7?",
        type: "single",
        options: [
            "Debugging",
            "Informational",
            "Notice",
            "Warning"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 431,
        question: "What command sets syslog server?",
        type: "single",
        options: [
            "logging [ip]",
            "syslog server [ip]",
            "set logging [ip]",
            "log server [ip]"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 432,
        question: "What is TFTP?",
        type: "single",
        options: [
            "Trivial File Transfer Protocol",
            "Trusted File Transfer Protocol",
            "Transfer File Protocol",
            "Temporary File Transfer Protocol"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 433,
        question: "What port does TFTP use?",
        type: "single",
        options: [
            "69",
            "20",
            "21",
            "22"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 434,
        question: "What is FTP?",
        type: "single",
        options: [
            "File Transfer Protocol",
            "Fast Transfer Protocol",
            "Flexible Transfer Protocol",
            "Forwarding Transfer Protocol"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 435,
        question: "What ports does FTP use?",
        type: "single",
        options: [
            "20 and 21",
            "22 and 23",
            "80 and 443",
            "67 and 68"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 436,
        question: "What is the difference between TFTP and FTP?",
        type: "single",
        options: [
            "TFTP simpler, no authentication",
            "No difference",
            "FTP is faster",
            "TFTP is encrypted"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 437,
        question: "What is HTTP?",
        type: "single",
        options: [
            "Hypertext Transfer Protocol",
            "Host Transfer Protocol",
            "Hybrid Transfer Protocol",
            "High Transfer Protocol"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 438,
        question: "What port does HTTP use?",
        type: "single",
        options: [
            "80",
            "443",
            "8080",
            "22"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 439,
        question: "What is the difference between HTTP and HTTPS?",
        type: "single",
        options: [
            "HTTPS is encrypted",
            "No difference",
            "HTTP is faster",
            "HTTPS uses different protocol"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 440,
        question: "What is QoS?",
        type: "single",
        options: [
            "Quality of Service",
            "Queue of Service",
            "Quick of Service",
            "Quantity of Service"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 441,
        question: "What is traffic shaping?",
        type: "single",
        options: [
            "Control rate of traffic transmission",
            "Route traffic",
            "Filter traffic",
            "Encrypt traffic"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 442,
        question: "What is traffic policing?",
        type: "single",
        options: [
            "Drop or mark excess traffic",
            "Buffer traffic",
            "Route traffic",
            "Encrypt traffic"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 443,
        question: "What is the difference between shaping and policing?",
        type: "single",
        options: [
            "Shaping buffers, policing drops",
            "No difference",
            "Policing is faster",
            "Shaping drops traffic"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 444,
        question: "What is DSCP?",
        type: "single",
        options: [
            "Differentiated Services Code Point",
            "Distributed Service Code Point",
            "Dynamic Service Code Point",
            "Direct Service Code Point"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 445,
        question: "What is CoS?",
        type: "single",
        options: [
            "Class of Service",
            "Cost of Service",
            "Control of Service",
            "Configure of Service"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 446,
        question: "Where is CoS marked?",
        type: "single",
        options: [
            "Layer 2 (802.1p)",
            "Layer 3 (IP)",
            "Layer 4 (TCP)",
            "Layer 7 (Application)"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 447,
        question: "Where is DSCP marked?",
        type: "single",
        options: [
            "Layer 3 (IP ToS field)",
            "Layer 2 (Ethernet)",
            "Layer 4 (TCP)",
            "Layer 7 (Application)"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 448,
        question: "What is the purpose of priority queue?",
        type: "single",
        options: [
            "Guarantee low latency for critical traffic",
            "Fair bandwidth sharing",
            "Drop packets",
            "Encrypt traffic"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 449,
        question: "What is WRED?",
        type: "single",
        options: [
            "Weighted Random Early Detection",
            "Wide Random Early Drop",
            "Wireless Random Early Detection",
            "WAN Random Early Drop"
        ],
        correct: [0],
        category: "IP Services"
    },
    {
        id: 450,
        question: "What is the purpose of WRED?",
        type: "single",
        options: [
            "Prevent tail drop and TCP synchronization",
            "Encrypt traffic",
            "Route traffic",
            "Filter traffic"
        ],
        correct: [0],
        category: "IP Services"
    },

    // Questions 451-500: Mixed Topics for Full Coverage
    {
        id: 451,
        question: "What is the default administrative distance of eBGP?",
        type: "single",
        options: [
            "20",
            "90",
            "110",
            "120"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 452,
        question: "What is a default gateway?",
        type: "single",
        options: [
            "Router for traffic outside local subnet",
            "Switch for local traffic",
            "Firewall",
            "DHCP server"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 453,
        question: "What is the purpose of a default route?",
        type: "single",
        options: [
            "Route for unknown destinations",
            "Primary route",
            "Backup route",
            "Local route"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 454,
        question: "What is the multicast MAC address range?",
        type: "single",
        options: [
            "01-00-5E-00-00-00 to 01-00-5E-7F-FF-FF",
            "FF-FF-FF-FF-FF-FF",
            "00-00-00-00-00-00",
            "01-01-01-01-01-01"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 455,
        question: "What is broadcast MAC address?",
        type: "single",
        options: [
            "FF-FF-FF-FF-FF-FF",
            "00-00-00-00-00-00",
            "01-00-5E-00-00-00",
            "FF-00-00-00-00-00"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 456,
        question: "What command shows IP interface information?",
        type: "single",
        options: [
            "show ip interface brief",
            "show interface",
            "show ip",
            "display ip"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 457,
        question: "What is link aggregation?",
        type: "single",
        options: [
            "Combining multiple links for bandwidth/redundancy",
            "Single link",
            "Link encryption",
            "Link routing"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 458,
        question: "What is the purpose of router on a stick?",
        type: "single",
        options: [
            "Inter-VLAN routing with one router interface",
            "Load balancing",
            "Security",
            "Switching"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 459,
        question: "What is a Layer 3 switch?",
        type: "single",
        options: [
            "Switch that can route",
            "Regular switch",
            "Router",
            "Hub"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 460,
        question: "What command enables IP routing on a switch?",
        type: "single",
        options: [
            "ip routing",
            "enable routing",
            "routing enable",
            "set routing"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 461,
        question: "What is SVI?",
        type: "single",
        options: [
            "Switched Virtual Interface",
            "Switch VLAN Interface",
            "Standard Virtual Interface",
            "Secure VLAN Interface"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 462,
        question: "What command creates an SVI?",
        type: "single",
        options: [
            "interface vlan [number]",
            "create vlan interface",
            "vlan interface [number]",
            "set svi [number]"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 463,
        question: "What is the purpose of subinterfaces?",
        type: "single",
        options: [
            "Multiple logical interfaces on one physical",
            "Backup interfaces",
            "Fast interfaces",
            "Secure interfaces"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 464,
        question: "How to create a subinterface?",
        type: "single",
        options: [
            "interface [type] [number].[subinterface]",
            "subinterface [number]",
            "create subinterface",
            "interface sub [number]"
        ],
        correct: [0],
        category: "IP Connectivity"
    },
    {
        id: 465,
        question: "What is 802.1Q encapsulation?",
        type: "single",
        options: [
            "VLAN tagging standard",
            "Encryption standard",
            "Routing protocol",
            "Security protocol"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 466,
        question: "What is ISL?",
        type: "single",
        options: [
            "Inter-Switch Link (Cisco proprietary trunking)",
            "Internet Service Link",
            "Integrated Switch Link",
            "International Standard Link"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 467,
        question: "Is ISL still commonly used?",
        type: "single",
        options: [
            "No, deprecated",
            "Yes, standard",
            "Yes, required",
            "Only on new switches"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 468,
        question: "What is the maximum Ethernet frame size with 802.1Q?",
        type: "single",
        options: [
            "1522 bytes",
            "1518 bytes",
            "1500 bytes",
            "2000 bytes"
        ],
        correct: [0],
        category: "Network Access"
    },
    {
        id: 469,
        question: "What is autonegotiation?",
        type: "single",
        options: [
            "Automatic speed and duplex configuration",
            "Automatic IP assignment",
            "Automatic routing",
            "Automatic VLAN assignment"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 470,
        question: "What can cause duplex mismatch?",
        type: "single",
        options: [
            "Manual configuration on one side, auto on other",
            "Speed mismatch",
            "Cable issue",
            "VLAN mismatch"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 471,
        question: "What are symptoms of duplex mismatch?",
        type: "single",
        options: [
            "Slow performance, late collisions",
            "No connectivity",
            "Fast performance",
            "No symptoms"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 472,
        question: "What is the purpose of keepalive?",
        type: "single",
        options: [
            "Verify link is still active",
            "Maintain speed",
            "Maintain VLAN",
            "Maintain routes"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 473,
        question: "What command disables an interface?",
        type: "single",
        options: [
            "shutdown",
            "disable",
            "down",
            "no enable"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 474,
        question: "What command enables an interface?",
        type: "single",
        options: [
            "no shutdown",
            "enable",
            "up",
            "activate"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 475,
        question: "What does 'administratively down' mean?",
        type: "single",
        options: [
            "Interface is shutdown",
            "Cable unplugged",
            "Hardware failure",
            "Configuration error"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 476,
        question: "What does 'line protocol down' mean?",
        type: "single",
        options: [
            "Layer 2 issue",
            "Layer 1 issue",
            "Layer 3 issue",
            "No issue"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 477,
        question: "What is the purpose of description command?",
        type: "single",
        options: [
            "Document interface purpose",
            "Configure interface",
            "Enable interface",
            "Disable interface"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 478,
        question: "What is Cisco Discovery Protocol?",
        type: "single",
        options: [
            "Discovers directly connected Cisco devices",
            "Routes packets",
            "Assigns IP addresses",
            "Encrypts traffic"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 479,
        question: "Is CDP enabled by default?",
        type: "single",
        options: [
            "Yes",
            "No",
            "Only on routers",
            "Only on switches"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 480,
        question: "What command shows CDP neighbors?",
        type: "single",
        options: [
            "show cdp neighbors",
            "show neighbors",
            "show cdp",
            "display cdp"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 481,
        question: "What is the CDP update interval?",
        type: "single",
        options: [
            "60 seconds",
            "30 seconds",
            "90 seconds",
            "120 seconds"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 482,
        question: "What is the CDP holdtime?",
        type: "single",
        options: [
            "180 seconds",
            "60 seconds",
            "120 seconds",
            "240 seconds"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 483,
        question: "Why might you disable CDP?",
        type: "single",
        options: [
            "Security - prevent device discovery",
            "Improve performance",
            "Required for operation",
            "Reduce bandwidth"
        ],
        correct: [0],
        category: "Security Fundamentals"
    },
    {
        id: 484,
        question: "What is LLDP?",
        type: "single",
        options: [
            "Vendor-neutral discovery protocol",
            "Cisco proprietary",
            "Routing protocol",
            "Security protocol"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 485,
        question: "What is the difference between CDP and LLDP?",
        type: "single",
        options: [
            "CDP is Cisco, LLDP is standard",
            "No difference",
            "LLDP is Cisco",
            "CDP is standard"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 486,
        question: "What command shows running configuration?",
        type: "single",
        options: [
            "show running-config",
            "show config",
            "show run",
            "All of the above"
        ],
        correct: [3],
        category: "Network Fundamentals"
    },
    {
        id: 487,
        question: "What command shows startup configuration?",
        type: "single",
        options: [
            "show startup-config",
            "show startup",
            "show start",
            "All of the above"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 488,
        question: "What command saves configuration?",
        type: "single",
        options: [
            "copy running-config startup-config",
            "save config",
            "write memory",
            "A or C"
        ],
        correct: [3],
        category: "Network Fundamentals"
    },
    {
        id: 489,
        question: "What is NVRAM?",
        type: "single",
        options: [
            "Non-Volatile RAM (stores startup-config)",
            "Network Virtual RAM",
            "New Volatile RAM",
            "Node Virtual RAM"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 490,
        question: "What is Flash memory used for?",
        type: "single",
        options: [
            "Store IOS image",
            "Store configuration",
            "Store routes",
            "Store MAC table"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 491,
        question: "What is the ROM used for?",
        type: "single",
        options: [
            "Bootstrap and ROMMON",
            "Store configuration",
            "Store IOS",
            "Store routes"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 492,
        question: "What is ROMMON?",
        type: "single",
        options: [
            "ROM Monitor (recovery mode)",
            "Router Monitor",
            "ROM Memory",
            "Route Monitor"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 493,
        question: "How to enter ROMMON mode?",
        type: "single",
        options: [
            "Break sequence during boot",
            "Type rommon",
            "Automatic",
            "Cannot enter"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 494,
        question: "What is the boot sequence?",
        type: "single",
        options: [
            "POST, Bootstrap, IOS, Config",
            "IOS, POST, Config",
            "Config, IOS, POST",
            "Bootstrap, POST, IOS"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 495,
        question: "What is POST?",
        type: "single",
        options: [
            "Power-On Self-Test",
            "Post Operation System Test",
            "Primary Operation Start Test",
            "Protocol Operation System"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 496,
        question: "What command shows IOS version?",
        type: "single",
        options: [
            "show version",
            "show ios",
            "show system",
            "display version"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 497,
        question: "What command shows flash contents?",
        type: "single",
        options: [
            "show flash",
            "dir flash:",
            "Both A and B",
            "display flash"
        ],
        correct: [2],
        category: "Network Fundamentals"
    },
    {
        id: 498,
        question: "What is IOS?",
        type: "single",
        options: [
            "Internetwork Operating System",
            "Internet Operating System",
            "Internal Operating System",
            "Integrated Operating System"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 499,
        question: "What is configuration register?",
        type: "single",
        options: [
            "Controls boot behavior",
            "Stores configuration",
            "Controls routing",
            "Stores passwords"
        ],
        correct: [0],
        category: "Network Fundamentals"
    },
    {
        id: 500,
        question: "What is the default configuration register value?",
        type: "single",
        options: [
            "0x2102",
            "0x2142",
            "0x2100",
            "0x2101"
        ],
        correct: [0],
        category: "Network Fundamentals"
    }
,
    // Automation and Programmability Questions
    {
        id: 501,
        question: "Which HTTP method is used to retrieve data from a REST API?",
        type: "single",
        options: [
            "GET",
            "POST",
            "PUT",
            "DELETE"
        ],
        correct: [0],
        category: "Automation and Programmability"
    },
    {
        id: 502,
        question: "What is the purpose of the POST HTTP method in REST APIs?",
        type: "single",
        options: [
            "Retrieve existing data",
            "Create new resources",
            "Update existing resources",
            "Delete resources"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 503,
        question: "Which data format uses key-value pairs and is commonly used with REST APIs?",
        type: "single",
        options: [
            "CSV",
            "JSON",
            "Binary",
            "Plain text"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 504,
        question: "What is the main advantage of JSON over XML?",
        type: "single",
        options: [
            "More verbose and detailed",
            "Lighter weight and easier to parse",
            "Only works with Python",
            "Requires special hardware"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 505,
        question: "Which Python library is commonly used to make HTTP requests to REST APIs?",
        type: "single",
        options: [
            "requests",
            "os",
            "sys",
            "math"
        ],
        correct: [0],
        category: "Automation and Programmability"
    },
    {
        id: 506,
        question: "What does API stand for?",
        type: "single",
        options: [
            "Automated Programming Interface",
            "Application Programming Interface",
            "Advanced Protocol Integration",
            "Automatic Process Identifier"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 507,
        question: "Which configuration management tool uses playbooks written in YAML?",
        type: "single",
        options: [
            "Puppet",
            "Chef",
            "Ansible",
            "SaltStack"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 508,
        question: "What is the primary benefit of using Ansible for network automation?",
        type: "single",
        options: [
            "Requires agents on all devices",
            "Uses proprietary protocols only",
            "Agentless architecture using SSH",
            "Only works with Cisco devices"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 509,
        question: "Which protocol is used by NETCONF for network device configuration?",
        type: "single",
        options: [
            "HTTP",
            "SSH",
            "Telnet",
            "FTP"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 510,
        question: "What does RESTCONF combine?",
        type: "single",
        options: [
            "REST and SNMP",
            "REST and NETCONF",
            "HTTP and Telnet",
            "JSON and XML only"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 511,
        question: "Which Cisco platform provides centralized management and automation for enterprise networks?",
        type: "single",
        options: [
            "Cisco IOS",
            "Cisco DNA Center",
            "Cisco ASA",
            "Cisco Prime"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 512,
        question: "What type of API does Cisco Meraki primarily use?",
        type: "single",
        options: [
            "SOAP API",
            "REST API",
            "GraphQL",
            "RPC"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 513,
        question: "Which command is used to initialize a new Git repository?",
        type: "single",
        options: [
            "git start",
            "git create",
            "git init",
            "git new"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 514,
        question: "What is the purpose of 'git commit'?",
        type: "single",
        options: [
            "Upload changes to remote repository",
            "Save changes to local repository",
            "Delete changes",
            "Create a new branch"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 515,
        question: "In Python, which keyword is used to import a module?",
        type: "single",
        options: [
            "include",
            "require",
            "import",
            "load"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 516,
        question: "What is SDN?",
        type: "single",
        options: [
            "Standard Data Network",
            "Software-Defined Networking",
            "Secure Digital Network",
            "System Distribution Node"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 517,
        question: "Which layer does the SDN controller typically operate at?",
        type: "single",
        options: [
            "Infrastructure layer",
            "Control layer",
            "Application layer",
            "Physical layer"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 518,
        question: "What protocol is commonly used for communication between SDN controllers and network devices?",
        type: "single",
        options: [
            "SNMP",
            "OpenFlow",
            "Telnet",
            "FTP"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 519,
        question: "Which HTTP status code indicates a successful request?",
        type: "single",
        options: [
            "404",
            "500",
            "200",
            "301"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 520,
        question: "What does the HTTP status code 404 indicate?",
        type: "single",
        options: [
            "Success",
            "Not Found",
            "Server Error",
            "Unauthorized"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 521,
        question: "Which Python data structure is similar to JSON objects?",
        type: "single",
        options: [
            "List",
            "Tuple",
            "Dictionary",
            "Set"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 522,
        question: "What is the file extension for Ansible playbooks?",
        type: "single",
        options: [
            ".json",
            ".xml",
            ".yaml or .yml",
            ".txt"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 523,
        question: "Which of the following is a benefit of network automation?",
        type: "single",
        options: [
            "Increased manual configuration",
            "Reduced consistency",
            "Faster deployment and reduced errors",
            "More complex troubleshooting"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 524,
        question: "What does YAML stand for?",
        type: "single",
        options: [
            "Yet Another Markup Language",
            "YAML Ain't Markup Language",
            "Young Application Markup Language",
            "Yield All Markup Language"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 525,
        question: "Which Python module is used to work with JSON data?",
        type: "single",
        options: [
            "csv",
            "json",
            "xml",
            "parser"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 526,
        question: "What is the purpose of the PUT HTTP method?",
        type: "single",
        options: [
            "Create new resources",
            "Delete resources",
            "Update existing resources",
            "Retrieve resources"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 527,
        question: "Which version control system is most widely used for network automation code?",
        type: "single",
        options: [
            "SVN",
            "Git",
            "Mercurial",
            "CVS"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 528,
        question: "What is the purpose of 'git clone'?",
        type: "single",
        options: [
            "Delete a repository",
            "Create a copy of a remote repository",
            "Merge branches",
            "Initialize a new repository"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 529,
        question: "In REST APIs, what does CRUD stand for?",
        type: "single",
        options: [
            "Create, Read, Update, Delete",
            "Configure, Run, Upload, Deploy",
            "Connect, Request, Upload, Download",
            "Code, Review, Update, Debug"
        ],
        correct: [0],
        category: "Automation and Programmability"
    },
    {
        id: 530,
        question: "Which encoding format is used by NETCONF?",
        type: "single",
        options: [
            "JSON only",
            "XML",
            "CSV",
            "Plain text"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 531,
        question: "What is the default port for RESTCONF over HTTPS?",
        type: "single",
        options: [
            "80",
            "443",
            "830",
            "8080"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 532,
        question: "Which data model language is commonly used with NETCONF and RESTCONF?",
        type: "single",
        options: [
            "JSON Schema",
            "YANG",
            "XSD",
            "DTD"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 533,
        question: "What is the main purpose of Puppet in network automation?",
        type: "single",
        options: [
            "Network monitoring only",
            "Configuration management and automation",
            "Packet capture",
            "Traffic analysis"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 534,
        question: "Which Python operator is used for comparison (equality)?",
        type: "single",
        options: [
            "=",
            "==",
            "===",
            "!="
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 535,
        question: "What is the purpose of the DELETE HTTP method?",
        type: "single",
        options: [
            "Retrieve resources",
            "Update resources",
            "Remove resources",
            "Create resources"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 536,
        question: "Which Cisco technology provides intent-based networking automation?",
        type: "single",
        options: [
            "Cisco IOS",
            "Cisco DNA Center",
            "Cisco ASA",
            "Cisco Nexus"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 537,
        question: "What authentication method is commonly used with REST APIs?",
        type: "single",
        options: [
            "Open access only",
            "API keys or tokens",
            "No authentication needed",
            "Physical tokens only"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 538,
        question: "Which of the following is a northbound API?",
        type: "single",
        options: [
            "API between SDN controller and network devices",
            "API between applications and SDN controller",
            "API between switches",
            "API between routers"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 539,
        question: "What is a southbound API in SDN?",
        type: "single",
        options: [
            "API between applications and controller",
            "API between controller and network devices",
            "API between end users and applications",
            "API between different controllers"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 540,
        question: "Which command saves changes in Git?",
        type: "single",
        options: [
            "git save",
            "git commit",
            "git store",
            "git write"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 541,
        question: "What is the purpose of 'git push'?",
        type: "single",
        options: [
            "Pull changes from remote",
            "Upload local changes to remote repository",
            "Delete a branch",
            "Create a new repository"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 542,
        question: "Which Python function is used to print output?",
        type: "single",
        options: [
            "echo()",
            "print()",
            "output()",
            "display()"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 543,
        question: "What is an advantage of using APIs for network management?",
        type: "single",
        options: [
            "Requires manual CLI access",
            "Programmatic access and automation",
            "Slower than manual configuration",
            "Only works on legacy devices"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 544,
        question: "Which tool is used to test REST API endpoints?",
        type: "single",
        options: [
            "Microsoft Word",
            "Postman",
            "Excel",
            "PowerPoint"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 545,
        question: "What does the HTTP status code 201 indicate?",
        type: "single",
        options: [
            "Resource deleted",
            "Resource created successfully",
            "Bad request",
            "Unauthorized"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 546,
        question: "Which programming language is most commonly associated with network automation?",
        type: "single",
        options: [
            "Java",
            "C++",
            "Python",
            "Assembly"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 547,
        question: "What is Infrastructure as Code (IaC)?",
        type: "single",
        options: [
            "Writing code for applications only",
            "Managing infrastructure through code and automation",
            "Hardware programming",
            "Manual configuration documentation"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 548,
        question: "Which of the following is a benefit of using version control?",
        type: "single",
        options: [
            "Increased configuration errors",
            "No change tracking",
            "Track changes and rollback capability",
            "Slower deployment"
        ],
        correct: [2],
        category: "Automation and Programmability"
    },
    {
        id: 549,
        question: "What is the primary transport protocol used by RESTCONF?",
        type: "single",
        options: [
            "SSH",
            "HTTP/HTTPS",
            "Telnet",
            "FTP"
        ],
        correct: [1],
        category: "Automation and Programmability"
    },
    {
        id: 550,
        question: "Which Cisco platform is designed for cloud-managed networking?",
        type: "single",
        options: [
            "Cisco IOS",
            "Cisco Meraki",
            "Cisco ASA",
            "Cisco Catalyst"
        ],
        correct: [1],
        category: "Automation and Programmability"
    }
];
