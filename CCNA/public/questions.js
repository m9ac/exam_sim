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
    {
        "id": 1,
        "question": "What is the subnet mask for a /27 network?",
        "type": "single",
        "options": [
            "255.255.255.192",
            "255.255.255.224",
            "255.255.255.240",
            "255.255.255.248"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 2,
        "question": "How many usable host addresses are available in a /26 subnet?",
        "type": "single",
        "options": [
            "30",
            "32",
            "62",
            "64"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 3,
        "question": "Which of the following IP addresses belongs to the 192.168.10.64/27 network?",
        "type": "single",
        "options": [
            "192.168.10.63",
            "192.168.10.96",
            "192.168.10.75",
            "192.168.10.32"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 4,
        "question": "What is the broadcast address for the network 172.16.50.0/24?",
        "type": "single",
        "options": [
            "172.16.50.254",
            "172.16.50.255",
            "172.16.51.255",
            "172.16.50.0"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 5,
        "question": "You need to subnet the network 10.10.0.0/16 to create at least 30 subnets. What is the minimum subnet mask you should use?",
        "type": "single",
        "options": [
            "/20",
            "/22",
            "/21",
            "/23"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 6,
        "question": "What is the network address for the host 192.168.50.200/26?",
        "type": "single",
        "options": [
            "192.168.50.128",
            "192.168.50.192",
            "192.168.50.0",
            "192.168.50.64"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 7,
        "question": "How many /29 subnets can be created from a /26 network?",
        "type": "single",
        "options": [
            "2",
            "4",
            "16",
            "8"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 8,
        "question": "What is the first usable host address in the 10.1.1.64/28 subnet?",
        "type": "single",
        "options": [
            "10.1.1.65",
            "10.1.1.64",
            "10.1.1.66",
            "10.1.1.63"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 9,
        "question": "What prefix length provides 2046 usable host addresses?",
        "type": "single",
        "options": [
            "/21",
            "/22",
            "/20",
            "/23"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 10,
        "question": "What is the maximum number of usable host addresses in a /25 subnet?",
        "type": "single",
        "options": [
            "254",
            "126",
            "128",
            "256"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 11,
        "question": "What is the last usable host address in the 192.168.1.128/26 subnet?",
        "type": "single",
        "options": [
            "192.168.1.189",
            "192.168.1.190",
            "192.168.1.191",
            "192.168.1.192"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 12,
        "question": "What is CIDR notation for subnet mask 255.255.255.128?",
        "type": "single",
        "options": [
            "/24",
            "/26",
            "/27",
            "/25"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 13,
        "question": "What subnet mask provides exactly 62 usable host addresses?",
        "type": "single",
        "options": [
            "255.255.255.224",
            "255.255.255.240",
            "255.255.255.128",
            "255.255.255.192"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 14,
        "question": "What is the network address for 172.16.35.123/21?",
        "type": "single",
        "options": [
            "172.16.35.0",
            "172.16.32.0",
            "172.16.0.0",
            "172.16.34.0"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 15,
        "question": "How many /30 subnets can be created from a /28 network?",
        "type": "single",
        "options": [
            "2",
            "8",
            "16",
            "4"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 16,
        "question": "What is the broadcast address for 10.10.10.64/26?",
        "type": "single",
        "options": [
            "10.10.10.255",
            "10.10.10.63",
            "10.10.10.128",
            "10.10.10.127"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 17,
        "question": "How many bits are borrowed for a /29 subnet from a /24 network?",
        "type": "single",
        "options": [
            "3",
            "4",
            "6",
            "5"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 18,
        "question": "What is the valid host range for 192.168.1.96/28?",
        "type": "single",
        "options": [
            "192.168.1.96 - 192.168.1.111",
            "192.168.1.97 - 192.168.1.109",
            "192.168.1.97 - 192.168.1.110",
            "192.168.1.97 - 192.168.1.111"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 19,
        "question": "How many usable hosts are in a /30 subnet?",
        "type": "single",
        "options": [
            "1",
            "4",
            "6",
            "2"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 20,
        "question": "What is the subnet mask for /20?",
        "type": "single",
        "options": [
            "255.255.248.0",
            "255.255.224.0",
            "255.255.192.0",
            "255.255.240.0"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 21,
        "question": "How many subnets can be created from a /24 network using a /27 mask?",
        "type": "single",
        "options": [
            "4",
            "6",
            "16",
            "8"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 22,
        "question": "What is the binary equivalent of decimal 192?",
        "type": "single",
        "options": [
            "10110000",
            "11100000",
            "11000000",
            "11000001"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 23,
        "question": "What is the decimal equivalent of binary 11001010?",
        "type": "single",
        "options": [
            "200",
            "204",
            "206",
            "202"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 24,
        "question": "Which layers of the OSI model are responsible for end-to-end communication? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Physical Layer",
            "Network Layer",
            "Transport Layer",
            "Session Layer"
        ],
        "correct": [1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 25,
        "question": "At which OSI layer does a Layer 2 switch primarily operate?",
        "type": "single",
        "options": [
            "Layer 1 (Physical)",
            "Layer 3 (Network)",
            "Layer 4 (Transport)",
            "Layer 2 (Data Link)"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 26,
        "question": "Which of the following is a private IPv4 address range?",
        "type": "single",
        "options": [
            "192.167.1.0/24",
            "11.0.0.0/8",
            "10.0.0.0/8",
            "172.32.0.0/16"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 27,
        "question": "What address range represents APIPA (Automatic Private IP Addressing)?",
        "type": "single",
        "options": [
            "10.0.0.0/8",
            "172.16.0.0/12",
            "192.168.0.0/16",
            "169.254.0.0/16"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 28,
        "question": "What is the maximum transmission distance for Cat6 Ethernet cable?",
        "type": "single",
        "options": [
            "50 meters",
            "200 meters",
            "500 meters",
            "100 meters"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 29,
        "question": "Which layer of the OSI model is responsible for flow control?",
        "type": "single",
        "options": [
            "Physical",
            "Session",
            "Data Link",
            "Transport"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 30,
        "question": "What is the maximum frame size for standard Ethernet (including headers and FCS)?",
        "type": "single",
        "options": [
            "1024 bytes",
            "1500 bytes",
            "9000 bytes",
            "1518 bytes"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 31,
        "question": "Which protocols operate at Layer 2 of the OSI model? (Select all that apply)",
        "type": "multiple",
        "options": [
            "ARP",
            "IP",
            "Ethernet",
            "PPP"
        ],
        "correct": [0, 2, 3],
        "category": "Network Fundamentals"
    },
    {
        "id": 32,
        "question": "What type of cable is traditionally used for a direct connection between two switches?",
        "type": "single",
        "options": [
            "Straight-through",
            "Rollover",
            "Console",
            "Crossover"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 33,
        "question": "Which network topology provides the highest level of redundancy?",
        "type": "single",
        "options": [
            "Bus",
            "Ring",
            "Star",
            "Mesh"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 34,
        "question": "Which duplex mode allows simultaneous transmission and reception?",
        "type": "single",
        "options": [
            "Half duplex",
            "Simplex",
            "Auto duplex",
            "Full duplex"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 35,
        "question": "What device operates at Layer 3 of the OSI model?",
        "type": "single",
        "options": [
            "Hub",
            "Bridge",
            "Switch",
            "Router"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 36,
        "question": "What is the maximum distance for 1000BASE-T?",
        "type": "single",
        "options": [
            "50 meters",
            "200 meters",
            "500 meters",
            "100 meters"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 37,
        "question": "Which cable type uses RJ-45 connectors?",
        "type": "single",
        "options": [
            "Coaxial",
            "Serial",
            "Fiber optic",
            "Twisted pair"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 38,
        "question": "What does a collision domain represent?",
        "type": "single",
        "options": [
            "a virtual LAN",
            "a subnet",
            "a method for increasing bandwitdh in an IP domain",
            "an area where two frames can interfere with each other"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 39,
        "question": "Which TCP/IP model layer corresponds to the OSI Transport layer?",
        "type": "single",
        "options": [
            "Internet",
            "Application",
            "Network Access",
            "Transport"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 40,
        "question": "What is the primary difference between TCP and UDP?",
        "type": "single",
        "options": [
            "TCP uses port numbers, UDP does not",
            "UDP is connection-oriented, TCP is connectionless",
            "TCP operates at Layer 3, UDP at Layer 4",
            "TCP is connection-oriented, UDP is connectionless"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 41,
        "question": "Which network architecture model uses a collapsed core design with distribution and access layers?",
        "type": "single",
        "options": [
            "Three-tier",
            "Spine-leaf",
            "Mesh",
            "Two-tier"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 42,
        "question": "What is the primary benefit of a spine-leaf network architecture?",
        "type": "single",
        "options": [
            "Lower equipment costs",
            "Simplified configuration",
            "Better security",
            "Predictable latency and bandwidth"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 43,
        "question": "In switching, what happens when a switch receives a frame destined for an unknown MAC address?",
        "type": "single",
        "options": [
            "Drops the frame",
            "Sends to the default gateway",
            "Sends to the root bridge",
            "Floods the frame out all ports except the receiving port"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 44,
        "question": "What is the default MAC address aging time on most Cisco switches?",
        "type": "single",
        "options": [
            "60 seconds",
            "120 seconds",
            "600 seconds",
            "300 seconds"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 45,
        "question": "Which technology allows a network interface to receive power and data over the same cable?",
        "type": "single",
        "options": [
            "EtherChannel",
            "Trunking",
            "VLAN",
            "PoE (Power over Ethernet)"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 46,
        "question": "What is the purpose of a next-generation firewall (NGFW) compared to a traditional firewall?",
        "type": "single",
        "options": [
            "Only filters based on port numbers",
            "Operates at Layer 2 only",
            "Provides NAT functionality",
            "Performs deep packet inspection and application awareness"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 47,
        "question": "In virtualization, what is a VRF (Virtual Routing and Forwarding)?",
        "type": "single",
        "options": [
            "A virtual machine type",
            "A container technology",
            "A hypervisor feature",
            "Multiple routing tables on a single router"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 48,
        "question": "Which nonoverlapping channels are recommended for 2.4 GHz Wi-Fi deployment in North America?",
        "type": "single",
        "options": [
            "Channels 1, 3, 5",
            "Channels 2, 6, 10",
            "Channels 1, 5, 9",
            "Channels 1, 6, 11"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 49,
        "question": "What does SSID stand for in wireless networking?",
        "type": "single",
        "options": [
            "Secure Service Interface Descriptor",
            "System Service ID",
            "Signal Strength Identity",
            "Service Set Identifier"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 50,
        "question": "Which wireless encryption method is the most secure?",
        "type": "single",
        "options": [
            "WEP",
            "WPA",
            "WPA2",
            "WPA3"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 51,
        "question": "What frequency bands does 802.11ac operate on?",
        "type": "single",
        "options": [
            "2.4 GHz only",
            "2.4 GHz and 5 GHz",
            "6 GHz only",
            "5 GHz only"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 52,
        "question": "Which device is used to manage multiple wireless access points in an enterprise environment?",
        "type": "single",
        "options": [
            "Router",
            "Switch",
            "Repeater",
            "Wireless LAN Controller (WLC)"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 53,
        "question": "In which wireless AP mode does the AP join a WLC for centralized management?",
        "type": "single",
        "options": [
            "Autonomous mode",
            "Monitor mode",
            "Standalone mode",
            "Lightweight mode"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 54,
        "question": "What is the purpose of CDP (Cisco Discovery Protocol)?",
        "type": "single",
        "options": [
            "Routing protocol",
            "Security protocol",
            "Management protocol",
            "Discover directly connected Cisco devices"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 55,
        "question": "Which industry-standard protocol provides similar functionality to CDP?",
        "type": "single",
        "options": [
            "STP",
            "VTP",
            "DTP",
            "LLDP"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 56,
        "question": "What type of IPv6 address begins with FE80?",
        "type": "single",
        "options": [
            "Global Unicast",
            "Multicast",
            "Unique Local",
            "Link-Local"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 57,
        "question": "Which IPv6 address type is used for one-to-many communication?",
        "type": "single",
        "options": [
            "Unicast",
            "Anycast",
            "Broadcast",
            "Multicast"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 58,
        "question": "What is the IPv6 address notation for all zeros?",
        "type": "single",
        "options": [
            "0:0:0:0:0:0:0:0",
            "0000:0000:0000:0000",
            "All of the above",
            "::"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 59,
        "question": "What type of IPv6 address begins with 2001::",
        "type": "single",
        "options": [
            "Link-Local",
            "Unique Local",
            "Multicast",
            "Global Unicast"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 60,
        "question": "How many bits are in an IPv6 address?",
        "type": "single",
        "options": [
            "32",
            "64",
            "256",
            "128"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 61,
        "question": "Which IPv6 address represents the loopback?",
        "type": "single",
        "options": [
            "127.0.0.1",
            "FE80::1",
            "::FFFF",
            "::1"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 62,
        "question": "What is the purpose of IPv6 EUI-64?",
        "type": "single",
        "options": [
            "Compress IPv6 addresses",
            "Route IPv6 packets",
            "Encrypt IPv6 traffic",
            "Generate interface ID from MAC address"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 63,
        "question": "What IPv6 prefix is reserved for documentation?",
        "type": "single",
        "options": [
            "FC00::/7",
            "FE80::/10",
            "FF00::/8",
            "2001:DB8::/32"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 64,
        "question": "Which IPv6 address type can be configured on multiple interfaces for load distribution?",
        "type": "single",
        "options": [
            "Unicast",
            "Multicast",
            "Link-local",
            "Anycast"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 65,
        "question": "What is the IPv6 unique local address range?",
        "type": "single",
        "options": [
            "2000::/3",
            "FE80::/10",
            "FF00::/8",
            "FC00::/7"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 66,
        "question": "What is the administrative distance of OSPF?",
        "type": "single",
        "options": [
            "90",
            "100",
            "120",
            "110"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 67,
        "question": "What is the default administrative distance of a directly connected route?",
        "type": "single",
        "options": [
            "1",
            "5",
            "10",
            "0"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 68,
        "question": "Which OSPF router type connects different areas to the backbone?",
        "type": "single",
        "options": [
            "Internal Router",
            "Backbone Router",
            "Autonomous System Boundary Router (ASBR)",
            "Area Border Router (ABR)"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 69,
        "question": "What metric does OSPF use to calculate the best path?",
        "type": "single",
        "options": [
            "Hop count",
            "Bandwidth",
            "Delay",
            "Cost (based on bandwidth)"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 70,
        "question": "Which area is known as the backbone area in OSPF?",
        "type": "single",
        "options": [
            "Area 1",
            "Area 100",
            "Area 255",
            "Area 0"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 71,
        "question": "What type of route is automatically created when you configure an IP address on an interface?",
        "type": "single",
        "options": [
            "Static route",
            "Default route",
            "Dynamic route",
            "Connected route"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 72,
        "question": "What is the purpose of route summarization?",
        "type": "single",
        "options": [
            "Increase routing table size",
            "Improve security",
            "Enable load balancing",
            "Reduce routing table size and overhead"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 73,
        "question": "What is the administrative distance of a static route?",
        "type": "single",
        "options": [
            "0",
            "5",
            "10",
            "1"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 74,
        "question": "In OSPF, which packet type is used to establish neighbor adjacencies?",
        "type": "single",
        "options": [
            "DBD",
            "LSR",
            "LSU",
            "Hello"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 75,
        "question": "What is the default hello interval for OSPF on broadcast networks?",
        "type": "single",
        "options": [
            "5 seconds",
            "30 seconds",
            "40 seconds",
            "10 seconds"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 76,
        "question": "What protocol number does OSPF use?",
        "type": "single",
        "options": [
            "6",
            "17",
            "88",
            "89"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 77,
        "question": "In a routing table, what does the 'O' code represent?",
        "type": "single",
        "options": [
            "Connected",
            "Static",
            "RIP",
            "OSPF"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 78,
        "question": "What is the purpose of the OSPF Router ID?",
        "type": "single",
        "options": [
            "Assigns IP addresses",
            "Determines routing metrics",
            "Filters routes",
            "Uniquely identifies the router in OSPF domain"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 79,
        "question": "In OSPF broadcast networks, which two router types are elected?",
        "type": "single",
        "options": [
            "ABR and ASBR",
            "Master and Slave",
            "Primary and Secondary",
            "DR and BDR"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 80,
        "question": "When a router receives packets for multiple networks with different prefix lengths, which route does it choose?",
        "type": "single",
        "options": [
            "Route with lowest administrative distance",
            "Route with lowest metric",
            "First route in the table",
            "Longest prefix match"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 81,
        "question": "What is a floating static route?",
        "type": "single",
        "options": [
            "A route that changes frequently",
            "A default route",
            "A load-balanced route",
            "A backup static route with higher AD"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 82,
        "question": "Which first hop redundancy protocol is Cisco proprietary?",
        "type": "single",
        "options": [
            "VRRP",
            "GLBP",
            "Both A and B",
            "HSRP"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 83,
        "question": "What is the purpose of first hop redundancy protocols (FHRP)?",
        "type": "single",
        "options": [
            "Load balance traffic between routers",
            "Provide routing between VLANs",
            "Increase routing speed",
            "Provide gateway redundancy for end hosts"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 84,
        "question": "In HSRP, what is the virtual MAC address format?",
        "type": "single",
        "options": [
            "0000.5E00.01xx",
            "0000.0C9F.F0xx",
            "0000.DEAD.BExx",
            "0000.0C07.ACxx"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 85,
        "question": "What is the default HSRP priority?",
        "type": "single",
        "options": [
            "0",
            "1",
            "255",
            "100"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 86,
        "question": "Which routing protocol characteristic describes OSPF?",
        "type": "single",
        "options": [
            "Distance vector",
            "Hybrid",
            "Path vector",
            "Link state"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 87,
        "question": "What happens when two OSPF routers have mismatched subnet masks on the same link?",
        "type": "single",
        "options": [
            "They form adjacency normally",
            "One router becomes the DR",
            "They use the smaller subnet",
            "They will not form adjacency"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 88,
        "question": "What is the OSPF network type for Ethernet interfaces by default?",
        "type": "single",
        "options": [
            "Point-to-point",
            "Point-to-multipoint",
            "Non-broadcast",
            "Broadcast"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 89,
        "question": "In IPv4, what is the purpose of a default route (0.0.0.0/0)?",
        "type": "single",
        "options": [
            "Routes local traffic",
            "Routes traffic within a subnet",
            "Blocks all traffic",
            "Routes traffic when no specific route exists"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 90,
        "question": "When would you use a /31 subnet mask?",
        "type": "single",
        "options": [
            "For end user devices",
            "For large LANs",
            "For server networks",
            "For point-to-point links"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 91,
        "question": "What is the primary purpose of VLANs?",
        "type": "single",
        "options": [
            "Increase bandwidth",
            "Encrypt traffic",
            "Provide redundancy",
            "Segment broadcast domains"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 92,
        "question": "What is the IEEE standard for VLANs?",
        "type": "single",
        "options": [
            "802.1D",
            "802.1X",
            "802.1W",
            "802.1Q"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 93,
        "question": "What is the default VLAN on a Cisco switch?",
        "type": "single",
        "options": [
            "VLAN 0",
            "VLAN 10",
            "VLAN 100",
            "VLAN 1"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 94,
        "question": "What is the purpose of a trunk port?",
        "type": "single",
        "options": [
            "Connect end devices",
            "Provide power to devices",
            "Block all traffic",
            "Carry traffic for multiple VLANs"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 95,
        "question": "What is the default native VLAN?",
        "type": "single",
        "options": [
            "VLAN 0",
            "VLAN 10",
            "VLAN 99",
            "VLAN 1"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 96,
        "question": "What is the maximum number of VLANs supported on a Cisco switch using standard range?",
        "type": "single",
        "options": [
            "1024",
            "2048",
            "65535",
            "4094"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 97,
        "question": "Which spanning-tree protocol is IEEE 802.1w?",
        "type": "single",
        "options": [
            "STP",
            "PVST+",
            "MST",
            "RSTP"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 98,
        "question": "Which STP port state forwards frames and learns MAC addresses?",
        "type": "single",
        "options": [
            "Listening",
            "Learning",
            "Blocking",
            "Forwarding"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 99,
        "question": "What is the default priority value for STP?",
        "type": "single",
        "options": [
            "0",
            "1",
            "65535",
            "32768"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 100,
        "question": "What is the purpose of PortFast?",
        "type": "single",
        "options": [
            "Increase port speed",
            "Enable trunking",
            "Disable the port",
            "Bypass STP listening and learning states"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 101,
        "question": "What is BPDU Guard used for?",
        "type": "single",
        "options": [
            "Protect against BPDU flooding",
            "Speed up convergence",
            "Load balance traffic",
            "Protect edge ports from receiving BPDUs"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 102,
        "question": "What is the purpose of Root Guard?",
        "type": "single",
        "options": [
            "Protect the root bridge",
            "Speed up convergence",
            "Load balance traffic",
            "Prevent a port from becoming root port"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 103,
        "question": "Which STP enhancement provides the fastest convergence?",
        "type": "single",
        "options": [
            "802.1D (STP)",
            "802.1S (MST)",
            "PVST+",
            "802.1W (RSTP)"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 104,
        "question": "Which port roles in STP forward traffic? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Root port",
            "Blocking port",
            "Designated port",
            "Alternate port"
        ],
        "correct": [0, 2],
        "category": "Network Access"
    },
    {
        "id": 105,
        "question": "What are the benefits of using EtherChannel? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Increased bandwidth",
            "Lower cost hardware",
            "Redundancy",
            "Load balancing"
        ],
        "correct": [0, 2, 3],
        "category": "Network Access"
    },
    {
        "id": 106,
        "question": "Which protocols does EtherChannel use for negotiation? (Select all that apply)",
        "type": "multiple",
        "options": [
            "DTP",
            "VTP",
            "LACP",
            "PAgP"
        ],
        "correct": [2, 3],
        "category": "Network Access"
    },
    {
        "id": 107,
        "question": "What is the maximum number of physical links in an EtherChannel?",
        "type": "single",
        "options": [
            "2",
            "4",
            "16",
            "8"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 108,
        "question": "Which EtherChannel protocol is IEEE standard?",
        "type": "single",
        "options": [
            "PAgP",
            "DTP",
            "VTP",
            "LACP"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 109,
        "question": "What does VTP stand for?",
        "type": "single",
        "options": [
            "VLAN Transfer Protocol",
            "Virtual Transport Protocol",
            "VLAN Tagging Protocol",
            "VLAN Trunking Protocol"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 110,
        "question": "Which VTP mode can create, modify, and delete VLANs?",
        "type": "single",
        "options": [
            "Client",
            "Transparent",
            "Off",
            "Server"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 111,
        "question": "Which VTP mode does not participate in VTP but forwards advertisements?",
        "type": "single",
        "options": [
            "Server",
            "Client",
            "Off",
            "Transparent"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 112,
        "question": "What is DTP used for?",
        "type": "single",
        "options": [
            "VLAN creation",
            "Port security",
            "STP configuration",
            "Automatic trunk negotiation"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 113,
        "question": "For a voice VLAN configuration, which type of traffic uses the voice VLAN?",
        "type": "single",
        "options": [
            "All traffic from IP phone",
            "PC traffic behind the phone",
            "Management traffic",
            "VoIP traffic from IP phone"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 114,
        "question": "What is Inter-VLAN routing?",
        "type": "single",
        "options": [
            "Routing within a single VLAN",
            "Routing between switches",
            "VLAN trunking",
            "Routing between different VLANs"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 115,
        "question": "In router-on-a-stick configuration, what type of interface connects to the switch?",
        "type": "single",
        "options": [
            "Access port",
            "Routed port",
            "Loopback",
            "Trunk port"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 116,
        "question": "What is the range of standard ACL numbers?",
        "type": "single",
        "options": [
            "100-199 and 2000-2699",
            "1-100",
            "100-200",
            "1-99 and 1300-1999"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 117,
        "question": "What is the range of extended ACL numbers?",
        "type": "single",
        "options": [
            "1-99",
            "200-299",
            "1000-1999",
            "100-199 and 2000-2699"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 118,
        "question": "What does the implicit deny at the end of an ACL do?",
        "type": "single",
        "options": [
            "Permits all traffic",
            "Logs all traffic",
            "Does nothing",
            "Denies all traffic not explicitly permitted"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 119,
        "question": "Where should you typically place a standard ACL?",
        "type": "single",
        "options": [
            "Close to the source",
            "On every router",
            "On the firewall only",
            "Close to the destination"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 120,
        "question": "What wildcard mask matches a single specific host?",
        "type": "single",
        "options": [
            "255.255.255.255",
            "0.0.0.255",
            "255.255.255.0",
            "0.0.0.0"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 121,
        "question": "What is the wildcard mask for a /28 subnet?",
        "type": "single",
        "options": [
            "0.0.0.7",
            "0.0.0.31",
            "0.0.0.63",
            "0.0.0.15"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 122,
        "question": "Which port security violation mode will drop packets and send an SNMP trap?",
        "type": "single",
        "options": [
            "Shutdown",
            "Protect",
            "Monitor",
            "Restrict"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 123,
        "question": "What is the default maximum number of MAC addresses for port security?",
        "type": "single",
        "options": [
            "5",
            "Unlimited",
            "Depends on violation mode",
            "1"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 124,
        "question": "Which security feature prevents DHCP spoofing attacks?",
        "type": "single",
        "options": [
            "Port Security",
            "Dynamic ARP Inspection",
            "IP Source Guard",
            "DHCP Snooping"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 125,
        "question": "What is the purpose of Dynamic ARP Inspection (DAI)?",
        "type": "single",
        "options": [
            "Prevent MAC flooding",
            "Speed up ARP resolution",
            "Encrypt ARP packets",
            "Prevent ARP spoofing attacks"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 126,
        "question": "Which features are provided by AAA? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Authentication",
            "Auditing",
            "Authorization",
            "Accounting"
        ],
        "correct": [0, 2, 3],
        "category": "Security Fundamentals"
    },
    {
        "id": 127,
        "question": "Which AAA component verifies user identity?",
        "type": "single",
        "options": [
            "Authorization",
            "Accounting",
            "Administration",
            "Authentication"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 128,
        "question": "What port does SSH use by default?",
        "type": "single",
        "options": [
            "21",
            "23",
            "443",
            "22"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 129,
        "question": "Which encryption type does 'enable secret' use?",
        "type": "single",
        "options": [
            "Type 7 (Cisco proprietary)",
            "Type 0 (plaintext)",
            "Type 9 (scrypt)",
            "Type 5 (MD5)"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 130,
        "question": "What security protocol provides both authentication and encryption for remote access?",
        "type": "single",
        "options": [
            "Telnet",
            "HTTP",
            "SNMP",
            "SSH"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 131,
        "question": "Which wireless security protocol is considered deprecated and insecure?",
        "type": "single",
        "options": [
            "WPA",
            "WPA2",
            "WPA3",
            "WEP"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 132,
        "question": "What does WPA2 use for encryption?",
        "type": "single",
        "options": [
            "RC4",
            "DES",
            "3DES",
            "AES"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 133,
        "question": "What is the primary improvement of WPA3 over WPA2?",
        "type": "single",
        "options": [
            "Faster speeds",
            "More devices supported",
            "Backwards compatibility",
            "Enhanced encryption and protection against offline attacks"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 134,
        "question": "In AAA, which component determines what resources a user can access?",
        "type": "single",
        "options": [
            "Authentication",
            "Accounting",
            "Auditing",
            "Authorization"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 135,
        "question": "What type of VPN connects a remote user to a corporate network?",
        "type": "single",
        "options": [
            "Site-to-site VPN",
            "GRE tunnel",
            "MPLS VPN",
            "Remote access VPN"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 136,
        "question": "Which protocol suite does IPsec use for VPN encryption and authentication?",
        "type": "single",
        "options": [
            "SSL/TLS",
            "SSH",
            "HTTPS",
            "AH and ESP"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 137,
        "question": "What is a key element of a strong password policy?",
        "type": "single",
        "options": [
            "Same password for all users",
            "Never expire passwords",
            "Short and simple",
            "Complexity requirements"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 138,
        "question": "Which authentication method is more secure than passwords alone?",
        "type": "single",
        "options": [
            "Longer passwords",
            "Shared passwords",
            "Password hints",
            "Multifactor authentication (MFA)"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 139,
        "question": "What is the relationship between a threat and a vulnerability?",
        "type": "single",
        "options": [
            "They are the same thing",
            "Vulnerabilities cause threats",
            "Neither are security concerns",
            "A threat exploits a vulnerability"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 140,
        "question": "What is an exploit in security terminology?",
        "type": "single",
        "options": [
            "A security policy",
            "A firewall rule",
            "A vulnerability",
            "A method to take advantage of a vulnerability"
        ],
        "correct": [3],
        "category": "Security Fundamentals"
    },
    {
        "id": 141,
        "question": "What is the purpose of NAT?",
        "type": "single",
        "options": [
            "Encrypt traffic",
            "Route packets",
            "Filter traffic",
            "Translate private IP addresses to public"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 142,
        "question": "Which NAT type uses a pool of public IP addresses?",
        "type": "single",
        "options": [
            "Static NAT",
            "PAT",
            "Twice NAT",
            "Dynamic NAT"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 143,
        "question": "Which NAT type is also called NAT overload?",
        "type": "single",
        "options": [
            "Static NAT",
            "Dynamic NAT",
            "Inside NAT",
            "PAT (Port Address Translation)"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 144,
        "question": "What are the four DHCP messages in order?",
        "type": "single",
        "options": [
            "Request, Offer, Discover, Acknowledge",
            "Offer, Request, Discover, Acknowledge",
            "Discover, Request, Offer, Acknowledge",
            "Discover, Offer, Request, Acknowledge"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 145,
        "question": "What port does a DHCP server use?",
        "type": "single",
        "options": [
            "68",
            "69",
            "53",
            "67"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 146,
        "question": "What is the default DHCP lease time on Cisco IOS?",
        "type": "single",
        "options": [
            "12 hours",
            "48 hours",
            "7 days",
            "24 hours"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 147,
        "question": "What is the purpose of a DHCP relay agent?",
        "type": "single",
        "options": [
            "Assign IP addresses",
            "Encrypt DHCP traffic",
            "Cache DHCP responses",
            "Forward DHCP messages between subnets"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 148,
        "question": "Which DNS record type is used for IPv6 addresses?",
        "type": "single",
        "options": [
            "A",
            "CNAME",
            "PTR",
            "AAAA"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 149,
        "question": "What is the default port for DNS?",
        "type": "single",
        "options": [
            "20",
            "25",
            "80",
            "53"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 150,
        "question": "What is the purpose of NTP?",
        "type": "single",
        "options": [
            "Translate names to IP addresses",
            "Assign IP addresses",
            "Monitor network performance",
            "Synchronize time across network devices"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 151,
        "question": "What is the NTP stratum of a device synchronized to a stratum 1 server?",
        "type": "single",
        "options": [
            "0",
            "1",
            "3",
            "2"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 152,
        "question": "Which SNMP version provides encryption and authentication?",
        "type": "single",
        "options": [
            "SNMPv1",
            "SNMPv2c",
            "All versions",
            "SNMPv3"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 153,
        "question": "What UDP port does SNMP use for agent communication?",
        "type": "single",
        "options": [
            "162",
            "163",
            "160",
            "161"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 154,
        "question": "Which Syslog severity level is the most severe?",
        "type": "single",
        "options": [
            "Alert",
            "Critical",
            "Debugging",
            "Emergency"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 155,
        "question": "What protocol number does ICMP use?",
        "type": "single",
        "options": [
            "6",
            "17",
            "89",
            "1"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 156,
        "question": "In QoS, what does classification do?",
        "type": "single",
        "options": [
            "Drops packets",
            "Encrypts and forwards traffic",
            "Routes and tagspackets",
            "Identifies and categorizes traffic"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 157,
        "question": "What is the purpose of QoS marking?",
        "type": "single",
        "options": [
            "Encrypt packets",
            "Route packets",
            "Drop packets",
            "Tag packets for priority treatment"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 158,
        "question": "Which QoS mechanism limits bandwidth usage?",
        "type": "single",
        "options": [
            "Queuing",
            "Marking",
            "Classification",
            "Policing"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 159,
        "question": "What does queuing do in QoS?",
        "type": "single",
        "options": [
            "Drops all outbound traffic",
            "Encrypts traffic",
            "Routes traffic",
            "Manages packet order and delay"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 160,
        "question": "What file transfer protocol provides simple, connectionless file transfer?",
        "type": "single",
        "options": [
            "FTP",
            "SSH",
            "HTTP",
            "TFTP"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 161,
        "question": "How does network automation impact network management?",
        "type": "single",
        "options": [
            "Increases manual configuration needs",
            "Makes networks more complex",
            "Requires more staff",
            "Reduces human error and increases efficiency"
        ],
        "correct": [3],
        "category": "Automation and Programmability"
    },
    {
        "id": 162,
        "question": "In controller-based networking, what does the control plane do?",
        "type": "single",
        "options": [
            "Forwards packets",
            "Switches frames",
            "Transmits data",
            "Makes forwarding decisions"
        ],
        "correct": [3],
        "category": "Automation and Programmability"
    },
    {
        "id": 163,
        "question": "What is a northbound API in SDN architecture?",
        "type": "single",
        "options": [
            "Connects switches to routers",
            "Connects end devices to switches",
            "Connects controller to data plane",
            "Connects applications to controller"
        ],
        "correct": [3],
        "category": "Automation and Programmability"
    },
    {
        "id": 164,
        "question": "Which REST API operation is used to retrieve data?",
        "type": "single",
        "options": [
            "POST",
            "PUT",
            "DELETE",
            "GET"
        ],
        "correct": [3],
        "category": "Automation and Programmability"
    },
    {
        "id": 165,
        "question": "What data format does REST APIs commonly use?",
        "type": "single",
        "options": [
            "CSV",
            "Binary",
            "Plain text",
            "JSON or XML"
        ],
        "correct": [3],
        "category": "Automation and Programmability"
    },
    {
        "id": 166,
        "question": "What is the subnet mask for a /24 network?",
        "type": "single",
        "options": [
            "255.255.254.0",
            "255.255.255.0",
            "255.255.0.0",
            "255.255.255.128"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 167,
        "question": "How many usable host addresses are available in a /28 subnet?",
        "type": "single",
        "options": [
            "6",
            "8",
            "14",
            "16"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 168,
        "question": "Which of the following IP addresses belongs to the 10.20.30.0/25 network?",
        "type": "single",
        "options": [
            "10.20.30.128",
            "10.20.30.127",
            "10.20.30.200",
            "10.20.30.50"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 169,
        "question": "What is the broadcast address for the network 192.168.100.0/27?",
        "type": "single",
        "options": [
            "192.168.100.30",
            "192.168.100.31",
            "192.168.100.32",
            "192.168.100.255"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 170,
        "question": "You need to create 8 subnets from 172.16.0.0/22. What prefix length do you need?",
        "type": "single",
        "options": [
            "/25",
            "/26",
            "/24",
            "/23"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 171,
        "question": "What is the network address for the host 10.50.100.200/23?",
        "type": "single",
        "options": [
            "10.50.100.0",
            "10.50.101.0",
            "10.50.0.0",
            "10.50.100.128"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 172,
        "question": "How many /30 subnets can be created from a /25 network?",
        "type": "single",
        "options": [
            "8",
            "16",
            "32",
            "64"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 173,
        "question": "What is the first usable host address in the 192.168.50.192/26 subnet?",
        "type": "single",
        "options": [
            "192.168.50.193",
            "192.168.50.192",
            "192.168.50.224",
            "192.168.50.225"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 174,
        "question": "What prefix length provides exactly 14 usable host addresses?",
        "type": "single",
        "options": [
            "/27",
            "/28",
            "/29",
            "/30"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 175,
        "question": "How many usable hosts are in a /20 network?",
        "type": "single",
        "options": [
            "254",
            "510",
            "1022",
            "4094"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 176,
        "question": "What is the last usable host address in the 10.1.1.0/28 subnet?",
        "type": "single",
        "options": [
            "10.1.1.14",
            "10.1.1.15",
            "10.1.1.13",
            "10.1.1.16"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 177,
        "question": "What is the CIDR notation for subnet mask 255.255.255.240?",
        "type": "single",
        "options": [
            "/27",
            "/28",
            "/26",
            "/29"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 178,
        "question": "What subnet mask provides exactly 510 usable host addresses?",
        "type": "single",
        "options": [
            "255.255.254.0",
            "255.255.252.0",
            "255.255.255.0",
            "255.255.248.0"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 179,
        "question": "What is the network address for 172.16.50.75/24?",
        "type": "single",
        "options": [
            "172.16.50.0",
            "172.16.49.0",
            "172.16.51.0",
            "172.16.0.0"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 180,
        "question": "How many /26 subnets can be created from a /24 network?",
        "type": "single",
        "options": [
            "2",
            "4",
            "8",
            "16"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 181,
        "question": "What is the broadcast address for 192.168.1.0/27?",
        "type": "single",
        "options": [
            "192.168.1.30",
            "192.168.1.31",
            "192.168.1.32",
            "192.168.1.63"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 182,
        "question": "Which prefix length corresponds to subnet mask 255.255.192.0?",
        "type": "single",
        "options": [
            "/16",
            "/18",
            "/20",
            "/22"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 183,
        "question": "What is the network address for host 10.100.50.150/25?",
        "type": "single",
        "options": [
            "10.100.50.0",
            "10.100.50.128",
            "10.100.49.0",
            "10.100.50.150"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 184,
        "question": "How many usable hosts can a /29 subnet support?",
        "type": "single",
        "options": [
            "2",
            "4",
            "6",
            "8"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 185,
        "question": "What is the first usable host address in 172.16.0.0/22?",
        "type": "single",
        "options": [
            "172.16.0.0",
            "172.16.0.1",
            "172.16.0.2",
            "172.16.1.0"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 186,
        "question": "How many /24 subnets can be created from 10.0.0.0/16?",
        "type": "single",
        "options": [
            "32",
            "64",
            "128",
            "256"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 187,
        "question": "What is the last usable host address in 192.168.1.0/26?",
        "type": "single",
        "options": [
            "192.168.1.62",
            "192.168.1.63",
            "192.168.1.64",
            "192.168.1.255"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 188,
        "question": "Which IP address belongs to 172.16.10.128/25?",
        "type": "single",
        "options": [
            "172.16.10.127",
            "172.16.10.200",
            "172.16.10.64",
            "172.16.11.0"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 189,
        "question": "What prefix length is needed for exactly 254 usable host addresses?",
        "type": "single",
        "options": [
            "/24",
            "/25",
            "/26",
            "/27"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 190,
        "question": "What is the network address for 10.10.10.200/28?",
        "type": "single",
        "options": [
            "10.10.10.192",
            "10.10.10.200",
            "10.10.10.0",
            "10.10.10.128"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 191,
        "question": "Which of the following is a valid private IPv4 address range?",
        "type": "single",
        "options": [
            "172.31.0.0 - 172.31.255.255",
            "192.168.0.0 - 192.168.255.255",
            "10.0.0.0 - 10.255.255.255",
            "All of the above"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 192,
        "question": "What is the private IP address range for Class B networks?",
        "type": "single",
        "options": [
            "10.0.0.0/8",
            "172.16.0.0/12",
            "192.168.0.0/16",
            "127.0.0.0/8"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 193,
        "question": "Which address range is reserved for link-local addressing?",
        "type": "single",
        "options": [
            "10.0.0.0/8",
            "169.254.0.0/16",
            "172.16.0.0/12",
            "192.0.2.0/24"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 194,
        "question": "What is the broadcast address for the private network 10.0.0.0/8?",
        "type": "single",
        "options": [
            "10.255.255.255",
            "10.0.0.0",
            "10.0.0.255",
            "10.255.255.0"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 195,
        "question": "Which private address range provides the largest number of hosts?",
        "type": "single",
        "options": [
            "172.16.0.0/12",
            "192.168.0.0/16",
            "10.0.0.0/8",
            "127.0.0.0/8"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 196,
        "question": "What is the default IPv6 prefix length for a global unicast address?",
        "type": "single",
        "options": [
            "/32",
            "/48",
            "/64",
            "/128"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 197,
        "question": "Which IPv6 address type is used for communication within a single link?",
        "type": "single",
        "options": [
            "Global unicast",
            "Unique local",
            "Link-local",
            "Multicast"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 198,
        "question": "What does the address starting with fe80::/10 represent?",
        "type": "single",
        "options": [
            "Global unicast address",
            "Link-local address",
            "Multicast address",
            "Unique local address"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 199,
        "question": "What does the address starting with fc00::/7 represent?",
        "type": "single",
        "options": [
            "Global unicast address",
            "Link-local address",
            "Unique local address",
            "Multicast address"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 200,
        "question": "What does the address starting with 2000::/3 represent?",
        "type": "single",
        "options": [
            "Link-local unicast",
            "Global unicast",
            "Unique local unicast",
            "Loopback address"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 201,
        "question": "Which IPv6 address type is used when a single packet is delivered to the nearest host?",
        "type": "single",
        "options": [
            "Unicast",
            "Multicast",
            "Anycast",
            "Broadcast"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 202,
        "question": "What does the address starting with ff00::/8 represent?",
        "type": "single",
        "options": [
            "Unicast address",
            "Multicast address",
            "Link-local address",
            "Anycast address"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 203,
        "question": "What is the IPv6 loopback address?",
        "type": "single",
        "options": [
            "fe80::1",
            "::1",
            "2000::1",
            "fc00::1"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 204,
        "question": "In Modified EUI-64, what is appended to the 48-bit MAC address?",
        "type": "single",
        "options": [
            "16 bits",
            "32 bits",
            "48 bits",
            "64 bits"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 205,
        "question": "What is the IPv6 address compression rule that removes consecutive zeros?",
        "type": "single",
        "options": [
            "Can only be used once per address",
            "Can be used multiple times",
            "Cannot be used in host addresses",
            "Must be at the beginning"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 206,
        "question": "Which protocol is connectionless and does not require acknowledgment?",
        "type": "single",
        "options": [
            "TCP",
            "UDP",
            "ICMP",
            "IGMP"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 207,
        "question": "What is the primary advantage of UDP over TCP?",
        "type": "single",
        "options": [
            "Higher reliability",
            "Lower overhead and latency",
            "Guaranteed delivery",
            "Connection establishment"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 208,
        "question": "Which protocol establishes a connection before sending data?",
        "type": "single",
        "options": [
            "UDP",
            "TCP",
            "ICMP",
            "DNS"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 209,
        "question": "What is the TCP three-way handshake used for?",
        "type": "single",
        "options": [
            "Data transmission",
            "Connection establishment",
            "Data acknowledgment",
            "Flow control"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 210,
        "question": "Which protocol is best suited for real-time video streaming?",
        "type": "single",
        "options": [
            "TCP",
            "UDP",
            "SCTP",
            "DCCP"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 211,
        "question": "TCP provides which of the following services?",
        "type": "multiple",
        "options": [
            "Flow control",
            "Error detection",
            "Guaranteed delivery order",
            "Multicast support"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 212,
        "question": "What does TCP use to ensure reliability?",
        "type": "single",
        "options": [
            "Sequence numbers and acknowledgments",
            "Checksums only",
            "Port numbers",
            "Timestamps"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 213,
        "question": "Which application protocol uses UDP?",
        "type": "multiple",
        "options": [
            "DNS",
            "DHCP",
            "SNMP",
            "SSH"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 214,
        "question": "What is the TCP connection termination sequence called?",
        "type": "single",
        "options": [
            "Three-way handshake",
            "Four-way handshake",
            "SYN-ACK",
            "RST sequence"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 215,
        "question": "Which protocol uses port 53 for DNS queries?",
        "type": "single",
        "options": [
            "TCP only",
            "UDP only",
            "Both TCP and UDP",
            "ICMP"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 216,
        "question": "What is the primary function of a Layer 3 switch?",
        "type": "single",
        "options": [
            "Switching frames between ports",
            "Filtering traffic based on MAC addresses",
            "Routing packets between VLANs",
            "Preventing broadcasts"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 217,
        "question": "Which network component is used to separate broadcast domains?",
        "type": "single",
        "options": [
            "Switch",
            "Hub",
            "Router",
            "Bridge"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 218,
        "question": "What does PoE (Power over Ethernet) allow?",
        "type": "single",
        "options": [
            "Power devices through network cables",
            "Increased network speed",
            "Bidirectional communication",
            "Multiple connections per port"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 219,
        "question": "Which device controls access points in a wireless network?",
        "type": "single",
        "options": [
            "Router",
            "Wireless LAN Controller (WLC)",
            "Access point",
            "Network switch"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 220,
        "question": "What is the main function of an IPS (Intrusion Prevention System)?",
        "type": "single",
        "options": [
            "Encrypt traffic",
            "Detect and prevent malicious traffic",
            "Route packets",
            "Switch frames"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 221,
        "question": "What does a next-generation firewall do that traditional firewalls do not?",
        "type": "multiple",
        "options": [
            "Inspects application layer traffic",
            "Inspects Layer 7 content",
            "Performs deep packet inspection",
            "Routes between subnets"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 222,
        "question": "Which device operates primarily at Layer 2?",
        "type": "single",
        "options": [
            "Router",
            "Layer 3 switch",
            "Network switch",
            "Firewall"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 223,
        "question": "What is an access point (AP) used for in a wireless network?",
        "type": "single",
        "options": [
            "Routing traffic between networks",
            "Providing wireless connectivity to clients",
            "Filtering broadcast traffic",
            "Encrypting all traffic"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 224,
        "question": "Which of the following are examples of network endpoints?",
        "type": "multiple",
        "options": [
            "Desktop computers",
            "Mobile devices",
            "Printers",
            "Switches"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 225,
        "question": "What is the primary role of a server in a network?",
        "type": "single",
        "options": [
            "Switching frames",
            "Providing services and resources to clients",
            "Filtering traffic",
            "Amplifying signals"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 226,
        "question": "In a two-tier network architecture, what are the two layers?",
        "type": "single",
        "options": [
            "Access and distribution",
            "Core and access",
            "Distribution and core",
            "Access and core"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 227,
        "question": "What is the third layer added in a three-tier network architecture?",
        "type": "single",
        "options": [
            "Application layer",
            "Core layer",
            "Services layer",
            "Gateway layer"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 228,
        "question": "Which topology is commonly used in data center networks for high scalability?",
        "type": "single",
        "options": [
            "Two-tier",
            "Three-tier",
            "Spine-leaf",
            "Star"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 229,
        "question": "What is the primary advantage of a spine-leaf topology?",
        "type": "single",
        "options": [
            "Lower cost",
            "Non-blocking bandwidth between any two points",
            "Simpler configuration",
            "Fewer devices needed"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 230,
        "question": "Which topology is best suited for a small office/home office (SOHO)?",
        "type": "single",
        "options": [
            "Spine-leaf",
            "Three-tier",
            "Star",
            "Mesh"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 231,
        "question": "What describes an on-premises network deployment?",
        "type": "single",
        "options": [
            "Network hosted in the cloud",
            "Network infrastructure owned and maintained by the organization",
            "Network shared with other organizations",
            "Network managed by a cloud provider"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 232,
        "question": "What is an advantage of cloud-based network deployment?",
        "type": "multiple",
        "options": [
            "Reduced capital expenditure",
            "Scalability on demand",
            "Lower operational costs",
            "Complete control over hardware"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 233,
        "question": "What is a WAN (Wide Area Network) topology used for?",
        "type": "single",
        "options": [
            "Connecting devices within a building",
            "Connecting networks across geographic distances",
            "Connecting devices in a single room",
            "Connecting wireless devices only"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 234,
        "question": "Which layers are present in a three-tier network architecture?",
        "type": "multiple",
        "options": [
            "Access layer",
            "Distribution layer",
            "Core layer",
            "Application layer"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 235,
        "question": "In a spine-leaf topology, what is the main traffic flow?",
        "type": "single",
        "options": [
            "All traffic through spine switches",
            "Direct leaf-to-leaf connections",
            "Through a central hub",
            "Only within leaf switches"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 236,
        "question": "What is the maximum transmission distance for single-mode fiber?",
        "type": "single",
        "options": [
            "Up to 100 meters",
            "Up to 500 meters",
            "Up to 2 kilometers",
            "Up to 100 kilometers"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 237,
        "question": "What is the maximum transmission distance for multimode fiber?",
        "type": "single",
        "options": [
            "Up to 100 meters",
            "Up to 500 meters",
            "Up to 2 kilometers",
            "Up to 5 kilometers"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 238,
        "question": "What is the maximum cable length for twisted pair copper Ethernet?",
        "type": "single",
        "options": [
            "50 meters",
            "100 meters",
            "500 meters",
            "1000 meters"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 239,
        "question": "Which type of fiber optic cable uses multiple light paths?",
        "type": "single",
        "options": [
            "Single-mode fiber",
            "Multimode fiber",
            "Copper fiber",
            "Hybrid fiber"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 240,
        "question": "What is an advantage of fiber optic cabling over copper?",
        "type": "multiple",
        "options": [
            "Greater distance capability",
            "Immune to electromagnetic interference",
            "Higher bandwidth capacity",
            "Lower installation cost"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 241,
        "question": "What does point-to-point connection refer to?",
        "type": "single",
        "options": [
            "Multiple devices on one cable segment",
            "Direct connection between two devices",
            "Shared media connection",
            "Hub-based network"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 242,
        "question": "What is Ethernet shared media?",
        "type": "single",
        "options": [
            "Direct connection between two devices",
            "Multiple devices sharing one cable segment",
            "Wireless connection between devices",
            "Fiber optic connection"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 243,
        "question": "What is a characteristic of single-mode fiber?",
        "type": "single",
        "options": [
            "Multiple light paths",
            "Single light path",
            "Shorter maximum distance",
            "Higher installation cost"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 244,
        "question": "What type of copper cabling is most commonly used in LANs?",
        "type": "single",
        "options": [
            "Coaxial cable",
            "Twisted pair",
            "Flat ribbon cable",
            "Serial cable"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 245,
        "question": "What is the difference between shielded and unshielded twisted pair?",
        "type": "single",
        "options": [
            "Speed difference",
            "Shielded provides EMI protection",
            "Unshielded is faster",
            "Distance difference"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 246,
        "question": "What causes collisions in Ethernet networks?",
        "type": "single",
        "options": [
            "Speed mismatch",
            "Duplex mismatch",
            "Multiple devices transmitting simultaneously on shared media",
            "Cable distance"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 247,
        "question": "What is a symptom of duplex mismatch on a network interface?",
        "type": "multiple",
        "options": [
            "High collision count",
            "FCS errors",
            "Late collisions",
            "Increased latency"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 248,
        "question": "What happens when speed mismatch occurs on an interface?",
        "type": "single",
        "options": [
            "Automatic negotiation corrects it",
            "Connection fails or operates at lower speed",
            "Errors increase but connection continues",
            "The interface shuts down"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 249,
        "question": "Which error counter indicates a bad Ethernet frame checksum?",
        "type": "single",
        "options": [
            "Collisions",
            "Runts",
            "FCS errors",
            "Underruns"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 250,
        "question": "What is a late collision in Ethernet?",
        "type": "single",
        "options": [
            "Collision within the normal window",
            "Collision detected after frame transmission started",
            "Collision on fiber optic cable",
            "Collision between two VLANs"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 251,
        "question": "Which command shows interface errors and collisions in Cisco IOS?",
        "type": "single",
        "options": [
            "show interface summary",
            "show interface counters",
            "show interface",
            "show protocol"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 252,
        "question": "What does autonegotiation determine between devices?",
        "type": "multiple",
        "options": [
            "Speed",
            "Duplex mode",
            "Flow control",
            "VLAN assignment"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 253,
        "question": "What indicates a runt frame in Ethernet?",
        "type": "single",
        "options": [
            "Frame larger than 1518 bytes",
            "Frame smaller than 64 bytes",
            "Frame with wrong VLAN tag",
            "Fragmented frame"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 254,
        "question": "What is a giant frame in Ethernet?",
        "type": "single",
        "options": [
            "Frame smaller than 64 bytes",
            "Frame larger than 1518 bytes",
            "Frame with multiple VLANs",
            "Broadcast frame"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 255,
        "question": "What causes frame loss on a network interface?",
        "type": "multiple",
        "options": [
            "Buffer overflows",
            "High collision rate",
            "CRC errors",
            "Enabled spanning tree"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 256,
        "question": "How many non-overlapping Wi-Fi channels are available in the 2.4 GHz band?",
        "type": "single",
        "options": [
            "1",
            "2",
            "3",
            "13"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 257,
        "question": "What does SSID stand for?",
        "type": "single",
        "options": [
            "Service Set Interface Definition",
            "Service Set Identifier",
            "Signal Strength Identification",
            "Secure Service Identifier"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 258,
        "question": "What does RF stand for in wireless networks?",
        "type": "single",
        "options": [
            "Rate Frequency",
            "Radio Frequency",
            "Receive Frequency",
            "Rapid Frequency"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 259,
        "question": "Which wireless encryption standard is considered most secure?",
        "type": "single",
        "options": [
            "WEP",
            "WPA",
            "WPA2",
            "WPA3"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 260,
        "question": "What is the primary advantage of 5 GHz wireless over 2.4 GHz?",
        "type": "multiple",
        "options": [
            "More non-overlapping channels",
            "Higher data rates",
            "Less interference",
            "Greater range"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 261,
        "question": "What is channel bandwidth in 802.11ac?",
        "type": "single",
        "options": [
            "20 MHz",
            "40 MHz",
            "80 MHz",
            "160 MHz"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 262,
        "question": "What does MIMO stand for in wireless networks?",
        "type": "single",
        "options": [
            "Multiple In/Multiple Out",
            "Multipath In/Multipath Out",
            "Multiple Input/Multiple Output",
            "Management In/Message Out"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 263,
        "question": "Which wireless standard operates in the 2.4 GHz band?",
        "type": "multiple",
        "options": [
            "802.11a",
            "802.11b",
            "802.11g",
            "802.11ac"
        ],
        "correct": [1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 264,
        "question": "What is the relationship between SSID broadcast and network visibility?",
        "type": "single",
        "options": [
            "Broadcast SSID hides the network",
            "Non-broadcast SSID is more secure",
            "SSID broadcast has no security impact",
            "Broadcast SSID makes the network visible"
        ],
        "correct": [3],
        "category": "Network Fundamentals"
    },
    {
        "id": 265,
        "question": "What RF concept describes the reduction in signal strength over distance?",
        "type": "single",
        "options": [
            "Interference",
            "Path loss",
            "Attenuation",
            "Fading"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 266,
        "question": "What is server virtualization?",
        "type": "single",
        "options": [
            "Running multiple physical servers",
            "Running multiple virtual machines on a single physical server",
            "Connecting servers over a network",
            "Backing up server data"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 267,
        "question": "What is a hypervisor in virtualization?",
        "type": "single",
        "options": [
            "A network switch for virtual networks",
            "Software that manages virtual machines",
            "A security tool for virtual networks",
            "A backup system for virtual servers"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 268,
        "question": "What are containers in network virtualization?",
        "type": "single",
        "options": [
            "Storage devices for virtual machines",
            "Lightweight virtualized environments",
            "Network security appliances",
            "Virtual switches"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 269,
        "question": "What does VRF stand for?",
        "type": "single",
        "options": [
            "Virtual Routing Framework",
            "Virtual Routing and Forwarding",
            "Virtual Route Forwarding Protocol",
            "Virtual Resource Firewall"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 270,
        "question": "What is the primary purpose of VRF in networks?",
        "type": "single",
        "options": [
            "Encrypt network traffic",
            "Create multiple independent routing tables on a single device",
            "Reduce bandwidth usage",
            "Increase device processing power"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 271,
        "question": "What is an advantage of containers over virtual machines?",
        "type": "multiple",
        "options": [
            "Lower overhead",
            "Faster deployment",
            "Easier portability",
            "Better isolation"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 272,
        "question": "What allows multiple VRF instances on a single router?",
        "type": "single",
        "options": [
            "Multiple physical routers",
            "Multiple interfaces",
            "VRF lite",
            "MPLS"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 273,
        "question": "What is network virtualization used for?",
        "type": "multiple",
        "options": [
            "Isolation of traffic",
            "Multi-tenancy support",
            "Network flexibility",
            "Increasing switch ports"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 274,
        "question": "What separates VRF routing tables?",
        "type": "single",
        "options": [
            "Physical routers",
            "VLANs",
            "Logical instances",
            "Access lists"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 275,
        "question": "What is a benefit of server virtualization?",
        "type": "multiple",
        "options": [
            "Reduced hardware costs",
            "Improved resource utilization",
            "Faster deployment",
            "Increased network bandwidth"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 276,
        "question": "What is MAC learning in a switch?",
        "type": "single",
        "options": [
            "Blocking MAC addresses",
            "Recording the MAC address and port mapping",
            "Encrypting MAC addresses",
            "Filtering broadcast frames"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 277,
        "question": "What is the default MAC aging time on a switch?",
        "type": "single",
        "options": [
            "30 seconds",
            "60 seconds",
            "300 seconds",
            "3600 seconds"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 278,
        "question": "What is frame switching?",
        "type": "single",
        "options": [
            "Switching between TCP and UDP",
            "Forwarding frames based on MAC address lookup",
            "Changing frame priority",
            "Converting frame formats"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 279,
        "question": "What is frame flooding in a switch?",
        "type": "single",
        "options": [
            "Sending frames at high speed",
            "Forwarding a frame to all ports except the incoming port",
            "Discarding frames",
            "Blocking incoming frames"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 280,
        "question": "When does a switch flood a frame?",
        "type": "single",
        "options": [
            "When the destination MAC is known",
            "When the destination MAC is unknown",
            "When it receives a broadcast frame",
            "When the MAC table is full"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 281,
        "question": "What information is stored in a MAC address table?",
        "type": "multiple",
        "options": [
            "MAC addresses",
            "Associated ports",
            "VLAN information",
            "Frame priorities"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 282,
        "question": "What triggers MAC table learning?",
        "type": "single",
        "options": [
            "Receiving a frame with a known source MAC",
            "Receiving a frame with an unknown source MAC",
            "Sending a broadcast frame",
            "Adding a VLAN"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 283,
        "question": "What happens when a MAC table is full?",
        "type": "single",
        "options": [
            "The oldest entry is replaced",
            "New frames are discarded",
            "The switch stops learning",
            "A warning is generated"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 284,
        "question": "What is an advantage of switch forwarding over hub forwarding?",
        "type": "multiple",
        "options": [
            "Reduced collision domain",
            "Dedicated bandwidth per port",
            "Improved security",
            "Increased broadcast traffic"
        ],
        "correct": [0, 1, 2],
        "category": "Network Fundamentals"
    },
    {
        "id": 285,
        "question": "What protocol causes frame flooding in a switch?",
        "type": "single",
        "options": [
            "TCP",
            "Broadcast",
            "Unicast",
            "Multicast"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 286,
        "question": "What does CAM stand for in switch terminology?",
        "type": "single",
        "options": [
            "Content Addressable Memory",
            "Computer Access Module",
            "Connectivity Access Method",
            "Control Access Matrix"
        ],
        "correct": [0],
        "category": "Network Fundamentals"
    },
    {
        "id": 287,
        "question": "How does a switch determine frame forwarding decisions?",
        "type": "single",
        "options": [
            "IP address lookup",
            "MAC address table lookup",
            "Protocol identification",
            "Port priority"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 288,
        "question": "What is a broadcast domain in switch context?",
        "type": "single",
        "options": [
            "All ports on a single switch",
            "Multiple switches connected together",
            "All devices that receive a broadcast frame",
            "Devices within the same VLAN"
        ],
        "correct": [2],
        "category": "Network Fundamentals"
    },
    {
        "id": 289,
        "question": "What is a collision domain in switch context?",
        "type": "single",
        "options": [
            "All ports on a switch",
            "Each port is a separate collision domain",
            "Multiple switches connected together",
            "Devices in the same subnet"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 290,
        "question": "What is the purpose of MAC aging in a switch?",
        "type": "single",
        "options": [
            "Prevent broadcast storms",
            "Remove inactive MAC entries from the table",
            "Speed up frame forwarding",
            "Increase security"
        ],
        "correct": [1],
        "category": "Network Fundamentals"
    },
    {
        "id": 291,
        "question": "What is the range of standard (normal range) VLAN IDs that can be used on a Cisco switch?",
        "type": "single",
        "options": [
            "0-1024",
            "1-4094",
            "1-1005",
            "1-4096"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 292,
        "question": "When configuring an access port for both data and voice, what is the primary difference in VLAN assignment?",
        "type": "multiple",
        "options": [
            "Data traffic uses the access VLAN",
            "Voice traffic requires a separate VLAN configured on the port",
            "Both use the same VLAN automatically",
            "Voice VLAN is configured independently from data VLAN"
        ],
        "correct": [0, 1, 3],
        "category": "Network Access"
    },
    {
        "id": 293,
        "question": "In a voice VLAN configuration using Cisco IP phones, which statement is correct?",
        "type": "single",
        "options": [
            "The phone must be configured with both access and trunk ports",
            "Traffic from the phone uses only the voice VLAN",
            "Data from the connected PC uses the access VLAN, while phone traffic uses the voice VLAN",
            "Both voice and data use the access VLAN"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 294,
        "question": "What command adds a VLAN to the interface level on a switch?",
        "type": "single",
        "options": [
            "switchport access vlan 10",
            "vlan 10 name Finance",
            "interface vlan 10",
            "switchport vlan 10"
        ],
        "correct": [0],
        "category": "Network Access"
    },
    {
        "id": 295,
        "question": "How does VLAN spanning multiple switches improve network management?",
        "type": "multiple",
        "options": [
            "Allows users in same VLAN across different physical switches",
            "Centralizes broadcast domains logically",
            "Reduces need for inter-VLAN routing",
            "Eliminates the need for trunk links between switches"
        ],
        "correct": [0, 1],
        "category": "Network Access"
    },
    {
        "id": 296,
        "question": "When a switch port is first configured, what is its default VLAN assignment?",
        "type": "single",
        "options": [
            "VLAN 0",
            "VLAN 1",
            "VLAN 10",
            "No VLAN until configured"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 297,
        "question": "Which statement best describes InterVLAN routing?",
        "type": "single",
        "options": [
            "Allows devices in the same VLAN to communicate",
            "Uses trunk ports to forward traffic between VLANs",
            "Requires a router or Layer 3 switch to route between different VLANs",
            "Happens automatically on Layer 2 switches"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 298,
        "question": "In a router-on-a-stick topology, how many physical connections exist between the router and switch?",
        "type": "single",
        "options": [
            "One trunk port per VLAN",
            "Multiple access ports",
            "One trunk port with multiple subinterfaces",
            "One access port per VLAN"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 299,
        "question": "What issue occurs if two connected switches have different default VLAN configurations?",
        "type": "single",
        "options": [
            "Devices in default VLAN cannot communicate across the trunk",
            "One switch forces its configuration on the other",
            "The switches automatically negotiate a common default VLAN",
            "No issue; each switch maintains its own default VLAN"
        ],
        "correct": [0],
        "category": "Network Access"
    },
    {
        "id": 300,
        "question": "When would you use a voice access VLAN on a switch port?",
        "type": "single",
        "options": [
            "To block voice traffic from the network",
            "To provide telephony services through the IP phone's built-in port",
            "To prioritize management traffic",
            "Only when using legacy analog phones"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 301,
        "question": "What is the primary function of a trunk port on a switch?",
        "type": "single",
        "options": [
            "Connect an endpoint device",
            "Carry traffic for multiple VLANs between switches",
            "Provide power over Ethernet",
            "Block all inter-switch communication"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 302,
        "question": "Which IEEE standard defines VLAN tagging using the 802.1Q protocol?",
        "type": "single",
        "options": [
            "802.1D",
            "802.1W",
            "802.1Q",
            "802.1X"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 303,
        "question": "What does 802.1Q tagging add to an Ethernet frame?",
        "type": "single",
        "options": [
            "A security header with encryption",
            "A 4-byte tag containing VLAN ID and priority information",
            "A MAC address rewrite",
            "A new Ethernet type field"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 304,
        "question": "What is the native VLAN on a trunk port used for?",
        "type": "single",
        "options": [
            "Only to communicate with untagged endpoints",
            "To carry management traffic",
            "To carry untagged traffic on the trunk link",
            "To provide redundancy between switches"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 305,
        "question": "What happens when a frame belonging to the native VLAN is sent on a trunk port?",
        "type": "single",
        "options": [
            "It is tagged with a VLAN ID",
            "It is encrypted",
            "It is dropped",
            "It is sent untagged across the trunk"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 306,
        "question": "What is a potential security issue with mismatched native VLANs on a trunk?",
        "type": "single",
        "options": [
            "It prevents any traffic from flowing",
            "It can allow VLAN hopping attacks if an attacker sends double-tagged frames",
            "It encrypts all traffic automatically",
            "It blocks the entire trunk link"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 307,
        "question": "Which command sets a switch port as a trunk port and allows all VLANs?",
        "type": "single",
        "options": [
            "switchport mode access",
            "switchport mode trunk",
            "switchport trunk allowed all",
            "port-channel mode trunk"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 308,
        "question": "How can you restrict which VLANs are allowed on a trunk link?",
        "type": "single",
        "options": [
            "Using access control lists",
            "Using the 'switchport trunk allowed vlan' command",
            "By configuring port security",
            "Through VLAN database only"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 309,
        "question": "What is the default native VLAN for a Cisco trunk port?",
        "type": "single",
        "options": [
            "VLAN 0",
            "VLAN 10",
            "VLAN 1",
            "The first VLAN in the allowed list"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 310,
        "question": "When two switches are connected with a trunk that has a native VLAN mismatch, what occurs?",
        "type": "single",
        "options": [
            "The trunk automatically renegotiates",
            "A native VLAN mismatch warning appears in the log",
            "The trunk link functions normally",
            "The trunk shuts down immediately"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 311,
        "question": "What is the primary purpose of Spanning Tree Protocol in a switched network?",
        "type": "single",
        "options": [
            "Increase bandwidth between switches",
            "Encrypt traffic between devices",
            "Prevent layer 2 loops while maintaining redundancy",
            "Route packets between subnets"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 312,
        "question": "How long does RSTP (Rapid Spanning Tree Protocol) typically take to reconverge after a topology change?",
        "type": "single",
        "options": [
            "30-40 seconds",
            "1-2 seconds",
            "5-10 seconds",
            "15-20 seconds"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 313,
        "question": "Which of the following is NOT a port role in Rapid PVST+?",
        "type": "single",
        "options": [
            "Root port",
            "Designated port",
            "Backup port",
            "Trunk port"
        ],
        "correct": [3],
        "category": "Network Access"
    },
    {
        "id": 314,
        "question": "In RSTP/PVST+, which port forwards traffic and helps elect the root bridge?",
        "type": "single",
        "options": [
            "Blocking port",
            "Alternate port",
            "Designated port",
            "Disabled port"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 315,
        "question": "What are the valid port states in Rapid PVST+? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Listening",
            "Learning",
            "Discarding",
            "Forwarding"
        ],
        "correct": [2, 3],
        "category": "Network Access"
    },
    {
        "id": 316,
        "question": "How is the root bridge selected in PVST+?",
        "type": "single",
        "options": [
            "The switch with the highest priority",
            "The switch with the lowest priority value",
            "The switch with the most ports",
            "The switch with the fastest links"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 317,
        "question": "What is the purpose of the root port in STP?",
        "type": "single",
        "options": [
            "To connect directly to the root bridge",
            "To block all traffic from the root bridge",
            "To provide the lowest-cost path to the root bridge",
            "To control which VLANs can pass through"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 318,
        "question": "In a multi-switch topology, how many root ports does a non-root switch have?",
        "type": "single",
        "options": [
            "One per VLAN",
            "Zero",
            "One",
            "Multiple to provide load balancing"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 319,
        "question": "What does PortFast do when enabled on a port?",
        "type": "single",
        "options": [
            "Increases the link speed",
            "Skips learning and listening states, moving directly to forwarding",
            "Disables the port entirely",
            "Blocks all BPDU frames on the port"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 320,
        "question": "When should PortFast be enabled on a switch port?",
        "type": "single",
        "options": [
            "On all ports for maximum performance",
            "Only on trunk ports",
            "Only on access ports connected to end devices",
            "On root bridge ports only"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 321,
        "question": "What is the purpose of Root Guard?",
        "type": "single",
        "options": [
            "Protect the root bridge from being elected",
            "Ensure a PortFast port doesn't become the root port by receiving superior BPDUs",
            "Prevent BPDUs from being sent on a port",
            "Increase the priority of the root bridge"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 322,
        "question": "What happens when Root Guard detects a superior BPDU on a protected port?",
        "type": "single",
        "options": [
            "The BPDU is forwarded normally",
            "The port enters discarding state",
            "The port immediately becomes the root port",
            "The switch crashes"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 323,
        "question": "What is Loop Guard designed to protect against?",
        "type": "single",
        "options": [
            "BPDU flooding attacks",
            "Unidirectional link failures that prevent BPDU reception",
            "MAC address table overflow",
            "VLAN hopping"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 324,
        "question": "What does BPDU Guard do when it detects a BPDU on a PortFast port?",
        "type": "single",
        "options": [
            "Forwards the BPDU normally",
            "Discards the BPDU and logs the event",
            "Disables the port by putting it into errdisable state",
            "Switches the port to blocking mode"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 325,
        "question": "What is the purpose of BPDU Filter?",
        "type": "single",
        "options": [
            "Prevents the port from sending or receiving BPDUs",
            "Filters specific VLAN traffic on the port",
            "Encrypts BPDU messages",
            "Increases BPDU transmission rate"
        ],
        "correct": [0],
        "category": "Network Access"
    },
    {
        "id": 326,
        "question": "In PVST+, how many spanning trees exist in a network with 10 VLANs?",
        "type": "single",
        "options": [
            "One spanning tree for all VLANs",
            "Ten separate spanning trees",
            "Two spanning trees per VLAN",
            "One per trunk link"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 327,
        "question": "What does MST (Multiple Spanning Tree) optimize that PVST+ does not?",
        "type": "single",
        "options": [
            "Reduces CPU usage by mapping multiple VLANs to fewer spanning tree instances",
            "Increases link speed",
            "Eliminates the need for trunking",
            "Prevents all loops automatically"
        ],
        "correct": [0],
        "category": "Network Access"
    },
    {
        "id": 328,
        "question": "What is the default priority value range for STP bridge priority?",
        "type": "single",
        "options": [
            "0-1024",
            "0-4096",
            "0-65535",
            "1-100"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 329,
        "question": "If two switches have the same STP priority, what becomes the tiebreaker for root bridge selection?",
        "type": "single",
        "options": [
            "The switch with the highest number of ports",
            "The switch with the lowest MAC address",
            "The switch that starts first",
            "Random selection"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 330,
        "question": "What is the relationship between port cost and link speed in STP?",
        "type": "single",
        "options": [
            "Faster links have higher costs",
            "Link speed is calculated from the cost value",
            "Faster links have lower costs",
            "Cost is independent of link speed"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 331,
        "question": "What is the primary benefit of EtherChannel in a network?",
        "type": "single",
        "options": [
            "Encrypts traffic between switches",
            "Combines multiple physical links into a single logical link for increased bandwidth and redundancy",
            "Eliminates the need for spanning tree",
            "Routes traffic between different subnets"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 332,
        "question": "What is the maximum number of physical interfaces that can be bundled in one EtherChannel on a Cisco switch?",
        "type": "single",
        "options": [
            "4",
            "8",
            "16",
            "32"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 333,
        "question": "Which EtherChannel protocol is defined by IEEE 802.3ad standard?",
        "type": "single",
        "options": [
            "PAgP",
            "LACP",
            "RSTP",
            "VTP"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 334,
        "question": "What is PAgP and who created it?",
        "type": "single",
        "options": [
            "An IEEE standard for link aggregation",
            "A Cisco proprietary EtherChannel negotiation protocol",
            "A security protocol for securing trunk links",
            "A method for VLAN pruning"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 335,
        "question": "When configuring EtherChannel with LACP, which mode parameter enables protocol negotiation?",
        "type": "single",
        "options": [
            "on",
            "auto",
            "active",
            "passive"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 336,
        "question": "What is required for two switches to form an EtherChannel successfully?",
        "type": "multiple",
        "options": [
            "Same VLAN configuration on all member ports",
            "Same speed on all member ports",
            "Same duplex on all member ports",
            "All ports must be access ports"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 337,
        "question": "In a Layer 3 EtherChannel configuration, what is different from Layer 2 EtherChannel?",
        "type": "single",
        "options": [
            "Layer 3 EtherChannel cannot be used between switches",
            "The port-channel interface has an IP address and acts as a routed interface",
            "Layer 3 EtherChannel requires STP to operate",
            "No difference; they function identically"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 338,
        "question": "What happens if one physical link in an EtherChannel fails?",
        "type": "single",
        "options": [
            "The entire EtherChannel goes down",
            "The entire switch reboots",
            "Traffic is automatically redistributed across the remaining links",
            "Manual failover is required"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 339,
        "question": "Which load-balancing method for EtherChannel uses source and destination IP addresses by default on most Cisco switches?",
        "type": "single",
        "options": [
            "MAC-based",
            "Port-based",
            "IP-based",
            "Round-robin"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 340,
        "question": "What must be identical on all member ports of an EtherChannel for the channel to form? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Speed settings",
            "Duplex settings",
            "VLAN configuration (for Layer 2)",
            "Port security settings"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 341,
        "question": "What is the primary function of CDP (Cisco Discovery Protocol)?",
        "type": "single",
        "options": [
            "Encrypts management traffic",
            "Discovers directly connected Cisco devices and shares information",
            "Routes traffic between VLANs",
            "Prevents MAC address spoofing"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 342,
        "question": "Is CDP a vendor-neutral protocol?",
        "type": "single",
        "options": [
            "Yes, it is defined by IEEE standards",
            "Yes, it is open-source and works with any vendor",
            "No, it is Cisco proprietary",
            "No, it only works with Cisco routers"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 343,
        "question": "What information does CDP advertise about a Cisco device? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Device hostname",
            "IP addresses",
            "Device software version",
            "OSPF neighbor relationships"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 344,
        "question": "What is the default CDP advertisement interval on a Cisco device?",
        "type": "single",
        "options": [
            "30 seconds",
            "60 seconds",
            "120 seconds",
            "180 seconds"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 345,
        "question": "What is LLDP and which standards body manages it?",
        "type": "single",
        "options": [
            "Cisco Discovery Protocol variant by Cisco",
            "Link Layer Discovery Protocol defined by IEEE 802.1ab",
            "A proprietary Juniper discovery protocol",
            "A wireless-only discovery protocol"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 346,
        "question": "What is the main advantage of LLDP over CDP?",
        "type": "single",
        "options": [
            "LLDP is faster than CDP",
            "LLDP is a standards-based protocol that works across different vendors",
            "LLDP consumes less bandwidth",
            "LLDP provides encryption by default"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 347,
        "question": "By default, is LLDP enabled on Cisco switches?",
        "type": "single",
        "options": [
            "Yes, on all interfaces",
            "No, it must be configured globally",
            "Yes, but only on uplinks",
            "No, Cisco only uses CDP"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 348,
        "question": "What is the default LLDP advertisement interval on a Cisco device?",
        "type": "single",
        "options": [
            "30 seconds",
            "60 seconds",
            "120 seconds",
            "180 seconds"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 349,
        "question": "Which command displays information about directly connected CDP neighbors?",
        "type": "single",
        "options": [
            "show neighbors",
            "show cdp",
            "show cdp neighbors",
            "show connected"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 350,
        "question": "What security concern exists with having CDP or LLDP enabled on edge ports?",
        "type": "single",
        "options": [
            "It encrypts sensitive information",
            "It provides detailed information about device software versions and IP addresses to potential attackers",
            "It prevents the port from functioning properly",
            "It slows down network performance significantly"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 351,
        "question": "What are the two main Cisco wireless deployment architectures?",
        "type": "multiple",
        "options": [
            "Autonomous mode",
            "Lightweight mode",
            "Mesh mode",
            "Hybrid mode"
        ],
        "correct": [0, 1],
        "category": "Network Access"
    },
    {
        "id": 352,
        "question": "What characterizes an autonomous access point?",
        "type": "single",
        "options": [
            "It is managed by a central Wireless LAN Controller",
            "It operates independently with self-contained configuration and management",
            "It requires a wired connection to the controller at all times",
            "It supports only WEP encryption"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 353,
        "question": "In lightweight AP mode, where does the AP send wireless traffic after capturing it from clients?",
        "type": "single",
        "options": [
            "Directly to the client's gateway",
            "To the Wireless LAN Controller via encrypted CAPWAP tunnel",
            "To the switch's management VLAN",
            "To the nearest router"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 354,
        "question": "What is CAPWAP and what does it encapsulate?",
        "type": "single",
        "options": [
            "It is a Cisco proprietary protocol for VLAN configuration",
            "It is a Control and Provisioning of Wireless Access Points protocol that encapsulates AP management and client data traffic",
            "It is a routing protocol for wireless networks",
            "It is an encryption standard for WLANs"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 355,
        "question": "What is a key advantage of lightweight AP deployment over autonomous APs?",
        "type": "single",
        "options": [
            "Lower equipment cost",
            "No need for controller management",
            "Centralized management through WLC simplifies configuration and policy enforcement",
            "Better performance on individual APs"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 356,
        "question": "What mode would a Cisco AP operate in if being managed by a Cisco Wireless LAN Controller?",
        "type": "single",
        "options": [
            "Autonomous mode",
            "Monitor mode",
            "Lightweight mode",
            "Standalone mode"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 357,
        "question": "What is monitor mode used for in wireless AP deployments?",
        "type": "single",
        "options": [
            "To serve clients on the network",
            "To detect rogue access points and intrusions without serving clients",
            "To bridge two wireless networks together",
            "To provide guest network access"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 358,
        "question": "In what scenario would a Cisco AP operate in standalone mode?",
        "type": "single",
        "options": [
            "When controlled by a WLC",
            "When no WLC is available and the AP operates autonomously",
            "When connected to a Meraki dashboard",
            "When providing guest wireless access"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 359,
        "question": "What is the primary role of a Wireless LAN Controller (WLC) in a wireless network?",
        "type": "single",
        "options": [
            "To amplify wireless signals",
            "To centrally manage multiple lightweight APs, handle roaming, and enforce wireless policies",
            "To encrypt wireless traffic",
            "To serve as a wireless client"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 360,
        "question": "What are the benefits of using mesh networking in wireless deployments? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Extended coverage without additional wired infrastructure",
            "Automatic path optimization between APs",
            "Reduced need for wired backhaul",
            "Better security than traditional APs"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 361,
        "question": "What type of switch port is typically used to connect an AP to the network?",
        "type": "single",
        "options": [
            "A routed port",
            "An access port configured for the AP management VLAN",
            "A trunk port with all VLANs allowed",
            "A port-channel interface"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 362,
        "question": "Why would you use a trunk port to connect an AP instead of an access port?",
        "type": "single",
        "options": [
            "For increased bandwidth to a single AP",
            "To pass multiple VLANs to the AP for different client groups (guest, data, voice)",
            "To simplify the network configuration",
            "To provide redundancy to the AP"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 363,
        "question": "What does PoE provide to wireless access points?",
        "type": "single",
        "options": [
            "Encrypted wireless signal",
            "Both power and data transmission over a single Ethernet cable",
            "Wireless roaming capability",
            "VLAN isolation"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 364,
        "question": "What is the maximum PoE power delivery on a standard PoE (802.3af) port?",
        "type": "single",
        "options": [
            "30W",
            "15.4W",
            "60W",
            "90W"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 365,
        "question": "When multiple APs need to be connected to a switch with redundancy, what can be used?",
        "type": "single",
        "options": [
            "Multiple static routes",
            "EtherChannel (LAG) on the switch and possibly on APs",
            "VTP to synchronize AP configurations",
            "Autonomous mode on all APs"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 366,
        "question": "What is the relationship between a WLC and the switch ports where APs connect?",
        "type": "single",
        "options": [
            "The WLC must connect directly to each AP port",
            "Lightweight APs communicate with the WLC through the switch infrastructure",
            "The WLC replaces the need for a switch",
            "The WLC is independent of the switch configuration"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 367,
        "question": "How does a lightweight AP initially discover the WLC?",
        "type": "single",
        "options": [
            "Manual IP configuration",
            "DHCP option 60 or other discovery methods like DNS lookups",
            "CDP protocol",
            "Broadcast flooding"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 368,
        "question": "What VLAN configuration consideration is important for wireless controllers?",
        "type": "single",
        "options": [
            "The controller and APs must be in different VLANs",
            "The controller must be on the same VLAN as APs for discovery",
            "VLANs are not relevant for wireless controllers",
            "Each AP requires its own unique VLAN"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 369,
        "question": "In a multi-switch environment, where should the WLC ideally be placed?",
        "type": "single",
        "options": [
            "On a branch switch near edge devices",
            "On the core/distribution layer for centralized management",
            "On every switch for redundancy",
            "Connected wirelessly to an AP"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 370,
        "question": "What configuration on the switch is critical for supporting lightweight APs with different SSIDs on separate VLANs?",
        "type": "single",
        "options": [
            "All access ports set to VLAN 1",
            "Trunk ports configured between switch and AP with appropriate VLAN pruning",
            "Router-on-a-stick for each VLAN",
            "ACLs to filter wireless traffic"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 371,
        "question": "What is the primary security difference between Telnet and SSH?",
        "type": "single",
        "options": [
            "Telnet is faster",
            "SSH encrypts the connection; Telnet sends credentials in plaintext",
            "Telnet is more reliable",
            "SSH requires a physical serial connection"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 372,
        "question": "Which management access method should be disabled for security best practices?",
        "type": "single",
        "options": [
            "SSH",
            "HTTPS",
            "Telnet",
            "Console"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 373,
        "question": "What port does SSH use by default for remote access?",
        "type": "single",
        "options": [
            "21",
            "23",
            "22",
            "25"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 374,
        "question": "What is required to enable SSH on a Cisco device? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Hostname configuration",
            "IP domain name configuration",
            "RSA key generation",
            "OSPF enabled"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 375,
        "question": "What is the difference between HTTP and HTTPS for web-based management?",
        "type": "single",
        "options": [
            "HTTPS is faster",
            "HTTPS encrypts the communication; HTTP is unencrypted",
            "HTTP is more secure",
            "HTTPS requires special cables"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 376,
        "question": "What is the console port used for?",
        "type": "single",
        "options": [
            "Remote SSH access",
            "Local out-of-band management using a serial/USB cable",
            "Web-based management",
            "SNMP monitoring"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 377,
        "question": "What is TACACS+ used for in network device management?",
        "type": "single",
        "options": [
            "Encrypting web traffic",
            "Centralized authentication, authorization, and accounting for device access",
            "Discovering network devices",
            "Managing wireless clients"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 378,
        "question": "What is the difference between TACACS+ and RADIUS?",
        "type": "multiple",
        "options": [
            "TACACS+ separates authentication and authorization; RADIUS combines them",
            "TACACS+ uses TCP; RADIUS uses UDP",
            "TACACS+ encrypts the entire payload; RADIUS only encrypts the password",
            "Both are identical in function"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 379,
        "question": "What is cloud-based device management for network equipment?",
        "type": "single",
        "options": [
            "Managing devices via the internet through a centralized cloud platform instead of on-premises controllers",
            "Using a local server in the cloud data center",
            "Only applicable to wireless access points",
            "Storing device configurations in a public cloud storage"
        ],
        "correct": [0],
        "category": "Network Access"
    },
    {
        "id": 380,
        "question": "Which management access method is most secure when properly implemented?",
        "type": "single",
        "options": [
            "Telnet with port restriction",
            "HTTP with IP filtering",
            "SSH with strong authentication and encryption",
            "Console access without passwords"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 381,
        "question": "What is a WLAN in the context of a Wireless LAN Controller?",
        "type": "single",
        "options": [
            "A physical access point",
            "A logical wireless network configuration that can be broadcast on multiple APs",
            "A virtual router on the switch",
            "An EtherChannel interface"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 382,
        "question": "What does the SSID define in a WLAN configuration?",
        "type": "single",
        "options": [
            "The physical location of the AP",
            "The wireless network name visible to clients",
            "The encryption protocol used",
            "The VLAN ID for the network"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 383,
        "question": "In a WLC GUI, what security settings are configured for a WLAN? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Encryption type (WPA2, WPA3)",
            "Authentication method (PSK, Enterprise)",
            "Passphrase or certificate settings",
            "Physical layer speed"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 384,
        "question": "What is a QoS profile in wireless LAN GUI configuration?",
        "type": "single",
        "options": [
            "A configuration that sets quality of service parameters like bandwidth limits and traffic prioritization",
            "A security encryption method",
            "A backup configuration for failover",
            "A device type identifier"
        ],
        "correct": [0],
        "category": "Network Access"
    },
    {
        "id": 385,
        "question": "What advanced WLAN settings might include? (Select all that apply)",
        "type": "multiple",
        "options": [
            "AP group assignment",
            "Band steering (2.4 GHz vs 5 GHz)",
            "Client isolation",
            "IP address assignment mechanism"
        ],
        "correct": [0, 1, 2, 3],
        "category": "Network Access"
    },
    {
        "id": 386,
        "question": "In WLC GUI configuration, what does the VLAN association do?",
        "type": "single",
        "options": [
            "Encrypts wireless traffic",
            "Associates a WLAN with a specific VLAN for client traffic",
            "Prevents client access to the network",
            "Enables AP discovery"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 387,
        "question": "What does 'client connectivity' configuration in WLC GUI handle?",
        "type": "single",
        "options": [
            "Physical cable connections",
            "IP assignment method (DHCP, static), default gateway, and DNS settings for wireless clients",
            "AP firmware updates",
            "VTP pruning"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 388,
        "question": "In a WLC, what is the purpose of creating separate WLANs with different security settings?",
        "type": "single",
        "options": [
            "To increase bandwidth for each WLAN",
            "To provide different security levels and access policies for different user groups",
            "To support more physical access points",
            "To eliminate the need for VLANs"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 389,
        "question": "What is a guest WLAN typically configured with in the WLC GUI?",
        "type": "single",
        "options": [
            "Enterprise WPA2 authentication",
            "Complex security settings",
            "Open security or PSK with limited access to internal resources",
            "Console-only management access"
        ],
        "correct": [2],
        "category": "Network Access"
    },
    {
        "id": 390,
        "question": "How does a WLC GUI help manage multiple APs with consistent configurations?",
        "type": "single",
        "options": [
            "Each AP must be configured individually",
            "The WLC applies the same WLAN and security settings to all managed APs automatically",
            "APs use random configurations for security",
            "WLC is only for monitoring, not configuring"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 391,
        "question": "What happens when two access ports from different VLANs are directly connected?",
        "type": "single",
        "options": [
            "Devices can communicate freely",
            "Communication requires inter-VLAN routing",
            "The ports automatically merge into one VLAN",
            "The link is disabled"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 392,
        "question": "In a production network, which configuration is recommended for the default VLAN?",
        "type": "single",
        "options": [
            "Keep all user devices in VLAN 1",
            "Dedicate VLAN 1 to management only, use separate VLANs for user traffic",
            "Disable VLAN 1 completely",
            "Use VLAN 1 only for uplinks"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 393,
        "question": "What is a potential issue when using default VLAN (VLAN 1) for production traffic?",
        "type": "multiple",
        "options": [
            "Increased broadcast traffic",
            "Difficulty in managing and troubleshooting",
            "Higher risk if VLAN 1 is compromised",
            "Reduced link speed"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 394,
        "question": "What is the benefit of isolating voice traffic in a separate VLAN from data?",
        "type": "single",
        "options": [
            "It encrypts voice calls",
            "It allows different QoS treatment and security policies for each traffic type",
            "It eliminates the need for firewalls",
            "It increases bandwidth availability"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 395,
        "question": "In a network with both EtherChannel and STP, which feature takes precedence for loop prevention?",
        "type": "single",
        "options": [
            "EtherChannel blocks all redundant links",
            "STP still operates on the port-channel as a single logical link",
            "EtherChannel disables STP",
            "They cannot coexist in the same network"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 396,
        "question": "What is the consequence of configuring mismatched speeds on EtherChannel member ports?",
        "type": "single",
        "options": [
            "The ports automatically adjust to the fastest speed",
            "The EtherChannel fails to form",
            "The slower port is automatically disabled",
            "No issue; mismatched speeds are allowed"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 397,
        "question": "Which discovery protocol would be best to use in an environment with mixed vendor equipment?",
        "type": "single",
        "options": [
            "CDP because it's universally supported",
            "LLDP because it's vendor-neutral and standards-based",
            "VTP because it works across all vendors",
            "STP because it's open standard"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 398,
        "question": "What is a key design principle when planning VLAN and trunk configurations?",
        "type": "multiple",
        "options": [
            "Minimize the number of trunk links",
            "Segment users into logical groups by function or department",
            "Allow all VLANs on all trunk ports",
            "Use native VLAN mismatch detection"
        ],
        "correct": [0, 1, 3],
        "category": "Network Access"
    },
    {
        "id": 399,
        "question": "When planning a wireless deployment with multiple APs, what network access consideration is important?",
        "type": "multiple",
        "options": [
            "Sufficient switch port capacity and PoE power",
            "Proper VLAN configuration for different client groups",
            "Trunk ports or access ports based on AP connection needs",
            "Elimination of EtherChannel for better performance"
        ],
        "correct": [0, 1, 2],
        "category": "Network Access"
    },
    {
        "id": 400,
        "question": "What is the relationship between port security and VLAN configuration on access ports?",
        "type": "single",
        "options": [
            "They are completely independent features",
            "Port security restricts MAC addresses on a VLAN-aware access port, adding security to VLAN membership",
            "VLAN assignment overrides port security",
            "Port security only works on trunk ports"
        ],
        "correct": [1],
        "category": "Network Access"
    },
    {
        "id": 401,
        "question": "In a routing table entry '10.0.0.0/24 [110/10] via 192.168.1.1', what does the value 110 represent?",
        "type": "single",
        "options": [
            "Cost of the route",
            "Administrative distance",
            "Metric value",
            "Hop count"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 402,
        "question": "What is the administrative distance of RIPv2?",
        "type": "single",
        "options": [
            "90",
            "100",
            "120",
            "110"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 403,
        "question": "Which administrative distance value indicates a directly connected route?",
        "type": "single",
        "options": [
            "1",
            "90",
            "100",
            "0"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 404,
        "question": "In the routing table, what does the 'C' code represent?",
        "type": "single",
        "options": [
            "BGP route",
            "Directly connected route",
            "OSPF route",
            "Static route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 405,
        "question": "What is the gateway of last resort used for?",
        "type": "single",
        "options": [
            "Routing to the default gateway",
            "Packets destined to unknown networks",
            "Local subnet traffic",
            "Broadcast traffic"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 406,
        "question": "In a routing table, what does the prefix length indicate?",
        "type": "single",
        "options": [
            "The metric of the route",
            "The next hop address",
            "Number of network bits in the destination",
            "Administrative distance"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 407,
        "question": "How is OSPF route cost calculated by default?",
        "type": "single",
        "options": [
            "100 / bandwidth in Kbps",
            "10 / bandwidth in Gbps",
            "Hop count",
            "100000000 / bandwidth in bps"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 408,
        "question": "What does the 'S' code represent in a routing table?",
        "type": "single",
        "options": [
            "Summary route",
            "Switched route",
            "Static route",
            "Subnet route"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 409,
        "question": "In OSPF, routers in the same area share the same?",
        "type": "single",
        "options": [
            "Routing metrics",
            "Default gateway",
            "Link-state database",
            "Subnet mask"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 410,
        "question": "What does the metric value in a routing table entry indicate?",
        "type": "single",
        "options": [
            "Speed of the link",
            "Cost to reach the destination",
            "Number of routers",
            "Priority of the route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 411,
        "question": "Which administrative distance is used for an EIGRP external route?",
        "type": "single",
        "options": [
            "90",
            "170",
            "110",
            "120"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 412,
        "question": "In the routing table, how is the next hop determined for an OSPF route?",
        "type": "single",
        "options": [
            "Always the interface IP",
            "The advertising router or neighbor IP",
            "The destination network",
            "Random selection"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 413,
        "question": "What does a network mask of 255.255.255.0 in a routing entry represent?",
        "type": "single",
        "options": [
            "A /32 subnet",
            "A /16 subnet",
            "A /24 subnet",
            "A /8 subnet"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 414,
        "question": "When multiple routes to the same destination exist with different ADs, which is preferred?",
        "type": "single",
        "options": [
            "The route with the highest AD",
            "The route with the lowest AD",
            "The most specific route",
            "The first route in the table"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 415,
        "question": "What does '*' in the gateway of last resort indicate?",
        "type": "single",
        "options": [
            "A backup route",
            "A default route is set",
            "Route is deprecated",
            "Candidate default route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 416,
        "question": "In a routing table entry, what is the significance of the 'via' keyword?",
        "type": "single",
        "options": [
            "Outgoing interface",
            "Next hop router address",
            "Virtual interface",
            "Backup route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 417,
        "question": "Which routing protocol uses an administrative distance of 20?",
        "type": "single",
        "options": [
            "OSPF",
            "RIPv2",
            "EIGRP internal",
            "BGP external"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 418,
        "question": "What is indicated by a routing table entry of 'S 0.0.0.0/0 [1/0]'?",
        "type": "single",
        "options": [
            "OSPF default route",
            "Connected default route",
            "Static default route",
            "Dynamic default route"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 419,
        "question": "In OSPF routing table entries, what does the internal route code 'O' indicate?",
        "type": "single",
        "options": [
            "External OSPF route",
            "OSPF inter-area route",
            "Intra-area OSPF route",
            "Any OSPF-learned route"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 420,
        "question": "When comparing two routes to the same destination with equal AD but different metrics, which is chosen?",
        "type": "single",
        "options": [
            "The one with highest metric",
            "The one with lowest metric",
            "Both are installed for load balancing",
            "The first one entered"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 421,
        "question": "What does '[O IA 110/20]' represent in a routing table?",
        "type": "single",
        "options": [
            "Intra-area OSPF route with cost 20",
            "OSPF inter-area route with cost 20",
            "Static route with metric 20",
            "OSPF external route with metric 20"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 422,
        "question": "Which routing table entry represents a summary address range?",
        "type": "single",
        "options": [
            "[120/1]",
            "[0/0]",
            "[110/10]",
            "All of the above"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 423,
        "question": "In the routing table, what is the purpose of the outgoing interface field?",
        "type": "single",
        "options": [
            "Identifies the destination network",
            "Shows which physical port to use for forwarding",
            "Indicates the protocol used",
            "Displays the next hop router"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 424,
        "question": "Which OSPF route code indicates an external Type 1 route?",
        "type": "single",
        "options": [
            "O E1",
            "O E2",
            "O IA",
            "O N1"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 425,
        "question": "What does the metric for a static route default to?",
        "type": "single",
        "options": [
            "1",
            "10",
            "100",
            "0"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 426,
        "question": "In a routing table, how is a /32 entry typically used?",
        "type": "single",
        "options": [
            "For network routes",
            "For host-specific routes",
            "For subnet routes",
            "For default routes"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 427,
        "question": "What does an administrative distance of 255 indicate?",
        "type": "single",
        "options": [
            "Trusted source",
            "Unreachable/unusable route",
            "External route",
            "Backup route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 428,
        "question": "In OSPF, what is the significance of a Type 2 external route (O E2)?",
        "type": "single",
        "options": [
            "Internal cost is considered",
            "Only external cost is used",
            "Equal to internal routes",
            "Used for backup only"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 429,
        "question": "Which routing table entry indicates a route learned via RIP protocol?",
        "type": "single",
        "options": [
            "C",
            "R",
            "O",
            "S"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 430,
        "question": "What is the maximum number of equal-cost paths that can be loaded in the routing table simultaneously?",
        "type": "single",
        "options": [
            "1",
            "2",
            "4",
            "Depends on router and protocol configuration"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 431,
        "question": "In a routing table, what does the prefix represent?",
        "type": "single",
        "options": [
            "The destination network address",
            "The source network",
            "The next hop",
            "The outgoing interface"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 432,
        "question": "Which of these is NOT a component of a routing table entry? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Destination network",
            "Routing protocol source MAC",
            "Administrative distance",
            "Next hop address"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 433,
        "question": "What does the 'B' code represent in a routing table?",
        "type": "single",
        "options": [
            "OSPF border route",
            "BGP route",
            "Backup route",
            "Broadcast route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 434,
        "question": "In OSPF, how does a Type 1 external route differ from Type 2?",
        "type": "single",
        "options": [
            "Type 1 uses only external metric",
            "Type 1 adds internal cost to external metric",
            "Type 2 uses external cost only",
            "No difference"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 435,
        "question": "What is the default metric value for a directly connected route?",
        "type": "single",
        "options": [
            "0",
            "1",
            "10",
            "255"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 436,
        "question": "In a routing table entry 'O 172.16.0.0/22 [110/30]', what does the /22 indicate?",
        "type": "single",
        "options": [
            "22 megabits bandwidth",
            "22 hosts in the network",
            "22 network bits in the subnet mask",
            "Administrative distance of 22"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 437,
        "question": "Which routing entry takes precedence when forwarding a packet: 10.0.0.0/8 or 10.1.0.0/16?",
        "type": "single",
        "options": [
            "10.0.0.0/8 always",
            "10.1.0.0/16 (longest prefix match)",
            "Depends on AD",
            "Both are used equally"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 438,
        "question": "What administrative distance value would make a route unreachable?",
        "type": "single",
        "options": [
            "254",
            "100",
            "255",
            "200"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 439,
        "question": "In OSPF, which areas require ABR routers to distribute routes?",
        "type": "single",
        "options": [
            "Area 0 only",
            "Non-backbone areas to Area 0",
            "All areas with more than 10 routers",
            "Area 1 exclusively"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 440,
        "question": "What is the purpose of identifying the 'gateway of last resort' in routing?",
        "type": "single",
        "options": [
            "Load balancing traffic",
            "Backup when primary route fails",
            "Default route for unknown destinations",
            "Security filtering"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 441,
        "question": "In router forwarding, what is the first step when a packet arrives?",
        "type": "single",
        "options": [
            "Decrement TTL",
            "Compare destination IP to routing table",
            "Check MAC address",
            "Encrypt the packet"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 442,
        "question": "What is the longest prefix match algorithm?",
        "type": "single",
        "options": [
            "Matches shortest subnet mask first",
            "Matches the most specific route (longest CIDR prefix)",
            "Matches first route in table",
            "Matches default route always"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 443,
        "question": "When a router has two routes with different administrative distances to the same destination, which is used?",
        "type": "single",
        "options": [
            "The one with highest AD",
            "The one with lowest AD",
            "Load balancing between both",
            "The connected route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 444,
        "question": "What happens when a router receives a packet destined for a network not in its routing table?",
        "type": "single",
        "options": [
            "Forwards to the default route if configured",
            "Drops the packet",
            "Sends ICMP Destination Unreachable",
            "Broadcasts on all interfaces"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 445,
        "question": "In IPv4 forwarding, what is the TTL used for?",
        "type": "single",
        "options": [
            "Identifying the source",
            "Preventing routing loops",
            "Calculating route cost",
            "Marking priority traffic"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 446,
        "question": "Which occurs first in route selection: AD comparison or metric comparison?",
        "type": "single",
        "options": [
            "Metric comparison",
            "Administrative distance comparison",
            "TTL comparison",
            "Destination comparison"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 447,
        "question": "What does it mean if a routing protocol metric has a value of 16 in RIPv2?",
        "type": "single",
        "options": [
            "16 hops (unreachable)",
            "16 Mbps speed",
            "16 seconds delay",
            "16 routers away"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 448,
        "question": "When two equal-cost paths exist to the destination, what does the router do?",
        "type": "single",
        "options": [
            "Uses only the first one",
            "Alternates between them",
            "Installs both and load balances",
            "Uses the one with better metric"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 449,
        "question": "In forwarding decisions, how does a router determine the outgoing interface?",
        "type": "single",
        "options": [
            "From the source IP address",
            "From the destination MAC address",
            "From the routing table entry",
            "From the VLAN ID"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 450,
        "question": "What is the maximum RIPv2 hop count before a route is considered unreachable?",
        "type": "single",
        "options": [
            "10",
            "15",
            "20",
            "255"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 451,
        "question": "When a router needs to choose between OSPF (AD 110) and RIP (AD 120) routes, which takes precedence?",
        "type": "single",
        "options": [
            "RIP route",
            "OSPF route",
            "Both equally",
            "Depends on metric"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 452,
        "question": "In OSPF, what metric component is typically most important for route selection?",
        "type": "single",
        "options": [
            "Hop count",
            "Bandwidth of the path",
            "Delay",
            "Reliability"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 453,
        "question": "What occurs when a router receives a packet with TTL of 1?",
        "type": "single",
        "options": [
            "Forwards normally",
            "Decrements to 0 and drops it",
            "Sends ICMP Time Exceeded",
            "Forwards with error notification"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 454,
        "question": "In the forwarding process, after a matching route is found, what is the next step?",
        "type": "single",
        "options": [
            "Rewrite source IP",
            "Determine the outgoing interface and next hop",
            "Update MAC addresses",
            "Encrypt the packet"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 455,
        "question": "Which routing decision method is used first if both AD and metric need to be evaluated?",
        "type": "single",
        "options": [
            "Metric evaluation",
            "AD evaluation",
            "Interface speed",
            "Hop count"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 456,
        "question": "When using static routes with equal administrative distances, how many can be installed?",
        "type": "single",
        "options": [
            "Only one",
            "Two maximum",
            "All equal-cost paths",
            "Depends on router model"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 457,
        "question": "In OSPF metric calculation, what is the default reference bandwidth?",
        "type": "single",
        "options": [
            "1 Mbps",
            "10 Mbps",
            "100 Mbps",
            "1000 Mbps"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 458,
        "question": "What is the primary advantage of using longest prefix match in routing?",
        "type": "single",
        "options": [
            "Faster forwarding",
            "More efficient use of address space",
            "Better packet security",
            "Reduced routing table size"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 459,
        "question": "In a forwarding decision, if destination 192.168.1.50 matches both 192.168.0.0/16 and 192.168.1.0/24, which is used?",
        "type": "single",
        "options": [
            "192.168.0.0/16",
            "192.168.1.0/24 (more specific)",
            "Both are used equally",
            "The first one entered"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 460,
        "question": "When a router needs to forward a packet to an unknown network and no default route exists, what happens?",
        "type": "single",
        "options": [
            "Floods on all interfaces",
            "Drops the packet and sends ICMP Unreachable",
            "Forwards to the broadcast address",
            "Sends back to source"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 461,
        "question": "What information is used to make forwarding decisions at Layer 3?",
        "type": "single",
        "options": [
            "Source MAC address",
            "Destination IP address",
            "VLAN ID",
            "Port number"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 462,
        "question": "In route selection, what is the role of route metric?",
        "type": "single",
        "options": [
            "Determines administrative trust level",
            "Selects best route among same AD routes",
            "Identifies route type",
            "Encrypts route information"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 463,
        "question": "When OSPF and static routes have the same destination with different costs, which is chosen if AD is equal?",
        "type": "single",
        "options": [
            "OSPF route",
            "Static route (lower default AD)",
            "The one with better metric",
            "Load balance between both"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 464,
        "question": "What is the impact of decreasing a routing protocol's metric on route selection?",
        "type": "single",
        "options": [
            "Route becomes less preferred",
            "Route becomes more preferred",
            "No impact on selection",
            "Affects only bandwidth"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 465,
        "question": "In IPv6 forwarding, what is equivalent to the TTL in IPv4?",
        "type": "single",
        "options": [
            "Hop Limit",
            "Traffic Class",
            "Flow Label",
            "Version field"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 466,
        "question": "What determines the order of operations when multiple forwarding decision criteria apply?",
        "type": "single",
        "options": [
            "Interface speed",
            "Entry order in routing table",
            "Longest prefix match first, then AD, then metric",
            "Random selection"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 467,
        "question": "When would a router use a less specific route instead of a more specific route?",
        "type": "single",
        "options": [
            "When forwarding to the same destination",
            "Never, longest prefix match always wins",
            "Only if AD is different",
            "If metric is better"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 468,
        "question": "In OSPF, what triggers a route recalculation?",
        "type": "single",
        "options": [
            "Every 30 seconds",
            "Every hello interval",
            "When topology changes",
            "Every LSA reception"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 469,
        "question": "What is the default behavior when a router receives multiple valid routes?",
        "type": "single",
        "options": [
            "Uses all of them",
            "Uses only the first one",
            "Selects based on AD and metric",
            "Drops the packet"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 470,
        "question": "In RIPv2, what is the purpose of the infinite distance (metric 16)?",
        "type": "single",
        "options": [
            "Mark routes as unreachable",
            "Indicate network is infinitely far",
            "Trigger route withdrawal",
            "All of the above"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 471,
        "question": "When comparing routes, which is evaluated first in the decision tree?",
        "type": "single",
        "options": [
            "Route metric",
            "Next hop address",
            "Destination network",
            "Administrative distance"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 472,
        "question": "What is the purpose of the routing metric in OSPF?",
        "type": "single",
        "options": [
            "Identify the routing protocol",
            "Calculate the cost based on bandwidth",
            "Determine the hop count",
            "Measure latency in milliseconds"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 473,
        "question": "In forwarding, how does a router decide between two equal-metric OSPF routes?",
        "type": "single",
        "options": [
            "Uses the first one learned",
            "Installs both for load balancing",
            "Drops the second one",
            "Uses manual configuration"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 474,
        "question": "What does a metric value of 0 typically indicate in routing?",
        "type": "single",
        "options": [
            "Unreachable route",
            "Directly connected network",
            "Default route",
            "Static route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 475,
        "question": "In the forwarding process, what is the significance of comparing prefix lengths?",
        "type": "single",
        "options": [
            "Determines network size",
            "Ensures longest prefix match is found",
            "Calculates subnet boundaries",
            "Identifies routing protocol"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 476,
        "question": "When would administrative distance be more important than metric in route selection?",
        "type": "single",
        "options": [
            "Never, metric always takes precedence",
            "When routes are from different protocols",
            "When routes have the same destination",
            "Only for static routes"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 477,
        "question": "What is the default action when a packet's TTL reaches zero?",
        "type": "single",
        "options": [
            "Forward normally",
            "Drop packet and send ICMP Time Exceeded",
            "Reset to 255",
            "Send to default route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 478,
        "question": "In OSPF, how often is the SPF algorithm run by default?",
        "type": "single",
        "options": [
            "Every 5 seconds",
            "Every 30 seconds",
            "Only when topology changes",
            "Every hello interval"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 479,
        "question": "What determines the next hop for a forwarded packet?",
        "type": "single",
        "options": [
            "The destination IP address",
            "The routing table entry for that destination",
            "The source MAC address",
            "The VLAN configuration"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 480,
        "question": "When a router needs to select between routes with the same prefix length, what is the tiebreaker?",
        "type": "single",
        "options": [
            "First in routing table",
            "Lowest administrative distance, then lowest metric",
            "Interface speed",
            "Hop count"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 481,
        "question": "What is the syntax for a default static route in IPv4?",
        "type": "single",
        "options": [
            "ip route 255.255.255.0 0.0.0.0 <next-hop>",
            "ip route 0.0.0.0 0.0.0.0 <next-hop>",
            "ip route 192.168.0.0 255.255.0.0 <next-hop>",
            "ip route * * <next-hop>"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 482,
        "question": "What is the purpose of a floating static route?",
        "type": "single",
        "options": [
            "Load balancing between primary and secondary paths",
            "Backup route when primary dynamic route is unavailable",
            "Primary route to a destination",
            "Route redundancy at Layer 2"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 483,
        "question": "How is a floating static route configured differently from a standard static route?",
        "type": "single",
        "options": [
            "Uses a different routing protocol",
            "Assigned a higher administrative distance",
            "Applied only on backup interfaces",
            "Requires no next hop"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 484,
        "question": "What is a network static route?",
        "type": "single",
        "options": [
            "A route to a single host address",
            "A route to an entire network or subnet",
            "A route with default gateway",
            "A route used only for broadcast"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 485,
        "question": "What is a host static route?",
        "type": "single",
        "options": [
            "A route to a specific single IP address (using /32)",
            "A route to multiple hosts",
            "A default route",
            "A route that dynamically updates"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 486,
        "question": "In IPv6, what is the equivalent command for static routing?",
        "type": "single",
        "options": [
            "route ipv6 add",
            "ipv6 route",
            "static ipv6",
            "configure ipv6 route"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 487,
        "question": "What is the default administrative distance for a static route?",
        "type": "single",
        "options": [
            "0",
            "5",
            "10",
            "1"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 488,
        "question": "When configuring a static default route, what destination address and mask are used?",
        "type": "single",
        "options": [
            "255.255.255.255 and 255.255.255.255",
            "192.168.0.0 and 255.255.0.0",
            "0.0.0.0 and 0.0.0.0",
            "10.0.0.0 and 255.0.0.0"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 489,
        "question": "What is the next hop in a static route?",
        "type": "single",
        "options": [
            "The destination network address",
            "The IP address of the next router or exit interface",
            "The source IP address",
            "The MAC address of the gateway"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 490,
        "question": "Can a static route specify an outgoing interface instead of a next-hop address?",
        "type": "single",
        "options": [
            "No, next hop is always required",
            "Yes, but only for point-to-point links",
            "Yes, for both point-to-point and broadcast links",
            "Only in IPv6 routing"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 491,
        "question": "What happens when a floating static route's AD is lower than a dynamic route's AD?",
        "type": "single",
        "options": [
            "Floating route is installed only after dynamic route fails",
            "Both routes are installed for load balancing",
            "Floating route is always preferred",
            "Dynamic route takes priority"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 492,
        "question": "In IPv6 static routing, what is the default prefix length for a host route?",
        "type": "single",
        "options": [
            "/32",
            "/48",
            "/64",
            "/128"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 493,
        "question": "What is the purpose of a default static route?",
        "type": "single",
        "options": [
            "Route packets to all known networks",
            "Route packets to unknown destinations",
            "Route local network traffic",
            "Block all traffic"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 494,
        "question": "When would you use a host static route (/32 in IPv4)?",
        "type": "single",
        "options": [
            "For all traffic in a subnet",
            "For specific single host or server traffic",
            "For default gateway traffic",
            "For broadcast traffic"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 495,
        "question": "What is the advantage of using a static route over a dynamic protocol?",
        "type": "single",
        "options": [
            "Automatically adapts to network changes",
            "No overhead from routing advertisements",
            "Better scalability",
            "Requires no configuration"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 496,
        "question": "In static routing, if multiple routes have the same destination but different next hops, what happens?",
        "type": "single",
        "options": [
            "Only the first one is installed",
            "All are installed if AD is equal",
            "Manual selection is required",
            "The more specific one is used"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 497,
        "question": "What is a summary static route?",
        "type": "single",
        "options": [
            "A single route representing multiple subnets",
            "A route to a single host",
            "A default route",
            "A dynamic route"
        ],
        "correct": [0],
        "category": "IP Connectivity"
    },
    {
        "id": 498,
        "question": "What command is used to configure a static route for network 10.0.0.0/24 via 192.168.1.1?",
        "type": "single",
        "options": [
            "route add 10.0.0.0/24 192.168.1.1",
            "ip route 10.0.0.0 255.255.255.0 192.168.1.1",
            "static 10.0.0.0/24 via 192.168.1.1",
            "router route 10.0.0.0 192.168.1.1"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 499,
        "question": "In IPv4, what is the significance of the 0.0.0.0/0 network in routing?",
        "type": "single",
        "options": [
            "No route available",
            "Default route matching all destinations",
            "Loopback address",
            "Local network"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 500,
        "question": "What is the disadvantage of static routing in large networks?",
        "type": "single",
        "options": [
            "Uses too much bandwidth",
            "Manual configuration overhead and no automatic adaptation to topology changes",
            "Inefficient metric calculation",
            "Limited to 255 routes"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 501,
        "question": "Can static routes be used in combination with dynamic routing protocols?",
        "type": "single",
        "options": [
            "No, they conflict",
            "Yes, with proper AD configuration",
            "Only in small networks",
            "Only for default routes"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 502,
        "question": "What does it mean to set a static route's AD to 255?",
        "type": "single",
        "options": [
            "Route is always preferred",
            "Route is unreachable/disabled",
            "Route is for backup only",
            "Route has lowest priority"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 503,
        "question": "In IPv6 static routing, what is the command format for a default route?",
        "type": "single",
        "options": [
            "ipv6 route 0:0:0:0:0:0:0:0/0 <next-hop>",
            "ipv6 route ::/0 <next-hop>",
            "ipv6 default <next-hop>",
            "Both A and B"
        ],
        "correct": [3],
        "category": "IP Connectivity"
    },
    {
        "id": 504,
        "question": "What is the primary use case for a network static route?",
        "type": "single",
        "options": [
            "Connecting to a single server",
            "Routing traffic to an entire remote network or subnet",
            "Load balancing",
            "Security filtering"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 505,
        "question": "When configuring a static route, which is more efficient: using interface or next-hop?",
        "type": "single",
        "options": [
            "Interface is always better",
            "Next-hop is usually better (reduces ARP)",
            "Both are equally efficient",
            "Depends on topology"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 506,
        "question": "In a floating static route scenario, what should the AD value be relative to the primary dynamic route?",
        "type": "single",
        "options": [
            "Lower than primary route",
            "Equal to primary route",
            "Higher than primary route",
            "Always 255"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 507,
        "question": "What is the difference between a default static route and a default dynamic route?",
        "type": "single",
        "options": [
            "No functional difference",
            "Default static is configured manually; default dynamic is learned",
            "Default static requires OSPF; default dynamic requires BGP",
            "Default dynamic handles only IPv6"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 508,
        "question": "Can a static host route (/32) be used to override a network route?",
        "type": "single",
        "options": [
            "No, network routes always take precedence",
            "Yes, via longest prefix match",
            "Only if AD is configured differently",
            "Never, they conflict"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 509,
        "question": "What happens if you configure a static route to a next-hop that is unreachable?",
        "type": "single",
        "options": [
            "Route is installed normally",
            "Router attempts recursion until a connected route is found",
            "Route is not installed",
            "Error is returned"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 510,
        "question": "In static routing for redundancy, how many backup routes can be configured?",
        "type": "single",
        "options": [
            "One maximum",
            "Two maximum",
            "Multiple with different ADs",
            "Unlimited"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 511,
        "question": "What is the purpose of OSPF Router ID?",
        "type": "single",
        "options": [
            "Identifies the interface IP",
            "Uniquely identifies the router within the OSPF domain",
            "Specifies the default route",
            "Determines router priority"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 512,
        "question": "How is the OSPF Router ID selected by default?",
        "type": "single",
        "options": [
            "Lowest IP address",
            "Highest loopback IP address or highest physical IP",
            "Serial number of router",
            "First configured interface"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 513,
        "question": "What is the OSPF hello interval on broadcast networks?",
        "type": "single",
        "options": [
            "5 seconds",
            "10 seconds",
            "30 seconds",
            "40 seconds"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 514,
        "question": "What is the OSPF dead timer on broadcast networks?",
        "type": "single",
        "options": [
            "10 seconds",
            "30 seconds",
            "40 seconds",
            "120 seconds"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 515,
        "question": "In OSPF neighbor adjacency, what is the first step?",
        "type": "single",
        "options": [
            "Exchange LSAs",
            "Exchange hello packets",
            "Elect DR/BDR",
            "Synchronize databases"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 516,
        "question": "What must match for two OSPF routers to become neighbors?",
        "type": "single",
        "options": [
            "Router ID only",
            "Hello and dead intervals, area ID, subnet mask, authentication",
            "IP address only",
            "Serial numbers"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 517,
        "question": "What is the significance of the OSPF area concept?",
        "type": "single",
        "options": [
            "Determines interface speed",
            "Hierarchical routing domain for scalability",
            "Specifies encryption type",
            "Limits number of routers"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 518,
        "question": "Which OSPF area is considered the backbone?",
        "type": "single",
        "options": [
            "Area 1",
            "Area 100",
            "Area 0",
            "Area 255"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 519,
        "question": "What is the primary function of the DR in OSPF?",
        "type": "single",
        "options": [
            "Forwards all packets",
            "Creates and floods LSAs on behalf of the network",
            "Breaks ties in OSPF elections",
            "Filters routing updates"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 520,
        "question": "In OSPF DR/BDR election, what parameter is considered first?",
        "type": "single",
        "options": [
            "Interface cost",
            "Router priority",
            "Router ID",
            "Interface speed"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 521,
        "question": "What happens if all OSPF routers on a network have the same priority?",
        "type": "single",
        "options": [
            "Election is not performed",
            "Highest Router ID becomes DR",
            "No DR is elected",
            "Manual election is required"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 522,
        "question": "In OSPF, what is the purpose of the Link State Advertisement (LSA)?",
        "type": "single",
        "options": [
            "Request routing updates",
            "Flood topology information to all routers",
            "Acknowledge received packets",
            "Establish neighbor relationships"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 523,
        "question": "What OSPF packet type is used to request missing LSAs?",
        "type": "single",
        "options": [
            "Hello",
            "DBD (Database Description)",
            "LSR (Link State Request)",
            "LSU (Link State Update)"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 524,
        "question": "What is point-to-point OSPF network type typically used for?",
        "type": "single",
        "options": [
            "LAN segments",
            "Serial or direct router-to-router links",
            "Wireless networks",
            "Multi-access segments"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 525,
        "question": "What is the default OSPF network type for Ethernet interfaces?",
        "type": "single",
        "options": [
            "Point-to-point",
            "Non-broadcast",
            "Broadcast",
            "Point-to-multipoint"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 526,
        "question": "In broadcast networks, what multicast address do OSPF hello packets use?",
        "type": "single",
        "options": [
            "224.0.0.1",
            "224.0.0.5",
            "224.0.0.9",
            "224.0.0.10"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 527,
        "question": "What is required for two OSPF routers on a broadcast network to be adjacent?",
        "type": "single",
        "options": [
            "Both must be DR/BDR",
            "One must be DR or BDR",
            "Both must be the same priority",
            "Directly connected link"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 528,
        "question": "In OSPF, how often are LSAs refreshed?",
        "type": "single",
        "options": [
            "Every 10 seconds",
            "Every 30 minutes",
            "Every 1 hour",
            "Never, only when changed"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 529,
        "question": "What is the maximum age for an OSPF LSA in the database?",
        "type": "single",
        "options": [
            "30 minutes",
            "60 minutes",
            "120 minutes",
            "Unlimited"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 530,
        "question": "What is an OSPF Area Border Router (ABR)?",
        "type": "single",
        "options": [
            "A router connected to the Internet",
            "A router that connects different OSPF areas",
            "A router that blocks external routes",
            "A router that only handles broadcast traffic"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 531,
        "question": "What is the purpose of stub areas in OSPF?",
        "type": "single",
        "options": [
            "Improve performance for edge networks",
            "Reduce LSDB size by filtering external routes",
            "Increase security",
            "Speed up convergence"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 532,
        "question": "In OSPF, what is a completely stubby area?",
        "type": "single",
        "options": [
            "Area with no ABRs",
            "Area that receives only default route from ABR",
            "Area with single router",
            "Area without ASBR"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 533,
        "question": "What happens if two OSPF routers have mismatched subnet masks?",
        "type": "single",
        "options": [
            "They form adjacency with warning",
            "They do not form adjacency",
            "One router rejects the adjacency",
            "They auto-correct the mask"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 534,
        "question": "What is the default OSPF cost for a 100 Mbps link?",
        "type": "single",
        "options": [
            "1",
            "10",
            "100",
            "1000"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 535,
        "question": "In OSPF, what does the SPF algorithm calculate?",
        "type": "single",
        "options": [
            "Shortest Prefix First routes",
            "Shortest Path First tree from each router",
            "Static Policy Framework",
            "Fastest Forwarding Path"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 536,
        "question": "What is the purpose of OSPF authentication?",
        "type": "single",
        "options": [
            "Encrypt routing updates",
            "Prevent unauthorized routers from joining OSPF domain",
            "Speed up convergence",
            "Reduce bandwidth usage"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 537,
        "question": "In OSPF, what types of authentication are available? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Clear text",
            "MD5",
            "SHA-256",
            "RSA"
        ],
        "correct": [0, 1],
        "category": "IP Connectivity"
    },
    {
        "id": 538,
        "question": "What is an OSPF ASBR?",
        "type": "single",
        "options": [
            "Area System Border Router",
            "Autonomous System Boundary Router that imports external routes",
            "Advanced Security Border Router",
            "Area Synchronization Border Router"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 539,
        "question": "In OSPF, what is the relationship between cost and bandwidth?",
        "type": "single",
        "options": [
            "Higher bandwidth = higher cost",
            "Higher bandwidth = lower cost",
            "No relationship",
            "Cost depends on latency"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 540,
        "question": "What does the auto-cost reference-bandwidth command do in OSPF?",
        "type": "single",
        "options": [
            "Adjusts interface bandwidth",
            "Changes the default reference for cost calculation",
            "Limits interface speed",
            "Enables link-state flooding"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 541,
        "question": "In OSPF, what is the maximum number of equal-cost paths for load balancing?",
        "type": "single",
        "options": [
            "2",
            "4",
            "16",
            "Unlimited"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 542,
        "question": "What triggers an OSPF SPF recalculation?",
        "type": "single",
        "options": [
            "Hello packet received",
            "LSA sequence number change",
            "Topology change detected",
            "Manual command"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 543,
        "question": "In OSPF, what is the metric called?",
        "type": "single",
        "options": [
            "Hop count",
            "Cost",
            "Distance",
            "Delay"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 544,
        "question": "What is the default priority for OSPF router election?",
        "type": "single",
        "options": [
            "0",
            "1",
            "100",
            "255"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 545,
        "question": "In OSPF broadcast networks, which routers are DR and BDR selected from?",
        "type": "single",
        "options": [
            "Highest priority routers only",
            "All routers on the segment",
            "Manually configured routers",
            "Backbone area routers"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 546,
        "question": "What is a non-broadcast OSPF network type used for?",
        "type": "single",
        "options": [
            "Ethernet LANs",
            "Frame Relay or X.25 with manual neighbor configuration",
            "Wireless networks",
            "Point-to-point links"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 547,
        "question": "In OSPF, what state indicates a router is synchronized with its neighbor?",
        "type": "single",
        "options": [
            "Init",
            "Exstart",
            "Full",
            "2-Way"
        ],
        "correct": [2],
        "category": "IP Connectivity"
    },
    {
        "id": 548,
        "question": "What is the purpose of the OSPF Database Description (DBD) packet?",
        "type": "single",
        "options": [
            "Describe network topology",
            "Exchange LSA headers for database synchronization",
            "Request specific LSAs",
            "Establish neighbor relationships"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 549,
        "question": "In OSPF, what determines the number of adjacencies on a broadcast network?",
        "type": "single",
        "options": [
            "Number of routers",
            "Number of routers minus non-adjacencies (DRothers)",
            "Always one adjacency per router",
            "Priority value"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 550,
        "question": "What is OSPF Type 1 LSA?",
        "type": "single",
        "options": [
            "Network LSA",
            "Router LSA describing router links",
            "Summary LSA",
            "External LSA"
        ],
        "correct": [1],
        "category": "IP Connectivity"
    },
    {
        "id": 551,
        "question": "When configuring static NAT on a Cisco router, which interface should be marked as 'inside' and which as 'outside'?",
        "type": "single",
        "options": [
            "Inside faces the LAN, outside faces the Internet",
            "Inside faces the Internet, outside faces the LAN",
            "Both must face the Internet",
            "Both must face the LAN"
        ],
        "correct": [0],
        "category": "IP Services"
    },
    {
        "id": 552,
        "question": "What is the primary difference between static NAT and dynamic NAT?",
        "type": "single",
        "options": [
            "Static NAT is faster than dynamic NAT",
            "Static NAT provides a permanent one-to-one mapping, dynamic maps multiple addresses to a pool",
            "Dynamic NAT requires more configuration",
            "Static NAT is used for external servers only"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 553,
        "question": "In PAT (Port Address Translation), how many internal addresses can be translated to a single public IP?",
        "type": "single",
        "options": [
            "1",
            "16",
            "256",
            "Up to 65,536 (limited by available ports)"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 554,
        "question": "Which command on a Cisco router enables inside source NAT?",
        "type": "single",
        "options": [
            "ip nat enable",
            "ip nat inside source",
            "nat inside",
            "enable nat inside"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 555,
        "question": "In dynamic NAT, when a session ends, what happens to the mapping in the NAT table?",
        "type": "single",
        "options": [
            "The mapping persists indefinitely",
            "The mapping is immediately cleared",
            "The mapping is cleared after the translation timeout expires",
            "The mapping is converted to static NAT"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 556,
        "question": "What does the 'ip nat inside' command do on an interface?",
        "type": "single",
        "options": [
            "Marks the interface as connected to the external network",
            "Enables NAT for all protocols",
            "Marks the interface as connected to the internal network",
            "Automatically configures static NAT"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 557,
        "question": "Which of the following is a characteristic of inside global addresses in NAT? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Assigned by the service provider",
            "Used to represent external hosts after translation",
            "Routable on the external network",
            "Used to represent internal hosts after translation"
        ],
        "correct": [2, 3],
        "category": "IP Services"
    },
    {
        "id": 558,
        "question": "What is the default timeout for NAT translations on a Cisco router?",
        "type": "single",
        "options": [
            "30 seconds",
            "5 minutes",
            "24 hours",
            "60 seconds"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 559,
        "question": "A company needs to allow external users to access an internal web server at 192.168.1.10. Which NAT configuration should be used?",
        "type": "single",
        "options": [
            "Dynamic NAT with a pool",
            "PAT overload",
            "Static NAT mapping 203.0.113.50 to 192.168.1.10",
            "No NAT needed"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 560,
        "question": "In a PAT configuration, how are different internal connections differentiated when using the same public IP?",
        "type": "single",
        "options": [
            "By source MAC address",
            "By different VLAN tags",
            "By different port numbers",
            "By different protocols only"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 561,
        "question": "What is an NTP stratum 0?",
        "type": "single",
        "options": [
            "A device synchronized to GPS",
            "A device that acts as an NTP server",
            "A highly accurate atomic clock or similar timing source",
            "A device that fails to synchronize"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 562,
        "question": "Which NTP stratum level is typically used by ISPs and large organizations?",
        "type": "single",
        "options": [
            "Stratum 0",
            "Stratum 1",
            "Stratum 2",
            "Stratum 3"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 563,
        "question": "What port number does NTP use for communication?",
        "type": "single",
        "options": [
            "67",
            "53",
            "123",
            "161"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 564,
        "question": "On a Cisco router, which command configures the device as an NTP server?",
        "type": "single",
        "options": [
            "ntp server",
            "ntp client",
            "ntp enable",
            "ntp master"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 565,
        "question": "What is the purpose of NTP authentication?",
        "type": "single",
        "options": [
            "Encrypt all NTP messages",
            "Verify the identity of NTP peers and prevent unauthorized time updates",
            "Increase the speed of time synchronization",
            "Allow NTP to work across firewalls"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 566,
        "question": "What is the typical accuracy of NTP on a LAN?",
        "type": "single",
        "options": [
            "Within 1 millisecond",
            "Within 1 second",
            "Within 10 milliseconds",
            "Within 100 milliseconds"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 567,
        "question": "In an NTP hierarchy, what does the maximum stratum value (16) indicate?",
        "type": "single",
        "options": [
            "The device is a primary server",
            "The device is unsynchronized",
            "The device has very poor accuracy",
            "The device is an atomic clock"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 568,
        "question": "Which NTP mode should be configured on edge routers that synchronize to a core NTP server?",
        "type": "single",
        "options": [
            "NTP server mode",
            "NTP client mode",
            "NTP symmetric mode",
            "NTP broadcast mode"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 569,
        "question": "What is NTP snooping used for?",
        "type": "single",
        "options": [
            "Encrypting NTP messages",
            "Filtering unauthorized NTP servers on a network",
            "Increasing NTP synchronization speed",
            "Monitoring NTP server performance"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 570,
        "question": "If an NTP client cannot reach its configured NTP server, what will happen?",
        "type": "single",
        "options": [
            "The device will use a default stratum 15",
            "The device will use its local hardware clock",
            "The device will become unsynchronized (stratum 16)",
            "The device will automatically find another NTP server"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 571,
        "question": "In the DHCP DORA process, which message does the client broadcast to request an IP address?",
        "type": "single",
        "options": [
            "DHCPOFFER",
            "DHCPREQUEST",
            "DHCPDISCOVER",
            "DHCPACK"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 572,
        "question": "What is the purpose of a DHCP relay agent (ip helper-address)?",
        "type": "single",
        "options": [
            "To encrypt DHCP messages",
            "To forward DHCP broadcasts to a DHCP server on a different subnet",
            "To filter unauthorized DHCP requests",
            "To automatically renew all DHCP leases"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 573,
        "question": "Which DHCP option is used to specify the default gateway?",
        "type": "single",
        "options": [
            "Option 3",
            "Option 6",
            "Option 15",
            "Option 5"
        ],
        "correct": [0],
        "category": "IP Services"
    },
    {
        "id": 574,
        "question": "A host receives a DHCPACK message. What does this indicate?",
        "type": "single",
        "options": [
            "The server rejected the IP address request",
            "The client should send a DHCPREQUEST",
            "The server has accepted the requested IP configuration",
            "The lease has expired"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 575,
        "question": "What is the default DHCP renewal time as a percentage of the lease duration?",
        "type": "single",
        "options": [
            "25% of lease time",
            "50% of lease time",
            "75% of lease time",
            "90% of lease time"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 576,
        "question": "On a Cisco switch, what is the consequence of enabling DHCP snooping? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Prevents unauthorized DHCP servers",
            "Untrusted ports cannot send DHCPOFFER messages",
            "Increases switch CPU usage",
            "Disables dynamic trunking"
        ],
        "correct": [0, 1, 2],
        "category": "IP Services"
    },
    {
        "id": 577,
        "question": "How many DHCP servers can a client receive offers from during DHCP discovery?",
        "type": "single",
        "options": [
            "1",
            "2",
            "Up to 255",
            "Unlimited"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 578,
        "question": "What is DHCP option 150 used for?",
        "type": "single",
        "options": [
            "DNS server",
            "Default gateway",
            "TFTP server for IP phones",
            "NTP server"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 579,
        "question": "Which DNS record type is used to map an IPv4 address to a fully qualified domain name?",
        "type": "single",
        "options": [
            "AAAA",
            "PTR",
            "A",
            "CNAME"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 580,
        "question": "What is a DNS CNAME record used for?",
        "type": "single",
        "options": [
            "To map IPv6 addresses",
            "To create an alias for another domain name",
            "To specify the mail server",
            "To verify domain ownership"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 581,
        "question": "Which DNS record type specifies the mail server for a domain?",
        "type": "single",
        "options": [
            "A",
            "NS",
            "MX",
            "TXT"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 582,
        "question": "What port does DNS use for zone transfers?",
        "type": "single",
        "options": [
            "53 UDP",
            "53 TCP",
            "25 TCP",
            "161 UDP"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 583,
        "question": "In DNS, what does the TTL (Time To Live) value control?",
        "type": "single",
        "options": [
            "How long a DNS query takes to complete",
            "How long DNS records are cached before expiring",
            "The maximum number of DNS hops",
            "The number of DNS servers queried"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 584,
        "question": "Which DNS query type returns all available records for a domain?",
        "type": "single",
        "options": [
            "A query",
            "MX query",
            "AXFR query",
            "AAAA query"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 585,
        "question": "What is the purpose of a DNS NS record?",
        "type": "single",
        "options": [
            "Maps domain name to IP address",
            "Specifies authoritative nameservers for a domain",
            "Specifies the mail server",
            "Creates domain aliases"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 586,
        "question": "What is DNS NXDOMAIN response?",
        "type": "single",
        "options": [
            "The DNS server is not responding",
            "The requested domain name does not exist",
            "The DNS query has incorrect syntax",
            "The DNS server cannot reach the authoritative server"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 587,
        "question": "What is a key security advantage of SNMPv3 over SNMPv2c?",
        "type": "single",
        "options": [
            "SNMPv3 is faster than SNMPv2c",
            "SNMPv3 supports encryption and message integrity verification",
            "SNMPv3 uses a shared community string",
            "SNMPv3 requires fewer network packets"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 588,
        "question": "What UDP port does SNMP use to send traps (unsolicited notifications)?",
        "type": "single",
        "options": [
            "161",
            "162",
            "163",
            "160"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 589,
        "question": "What is an SNMP OID (Object Identifier) used for?",
        "type": "single",
        "options": [
            "Identifying the SNMP version",
            "Uniquely identifying managed objects in the MIB tree",
            "Specifying the SNMP community string",
            "Encrypting SNMP messages"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 590,
        "question": "Which SNMP operation allows a management station to modify values on a managed device?",
        "type": "single",
        "options": [
            "GET",
            "GET-NEXT",
            "TRAP",
            "SET"
        ],
        "correct": [3],
        "category": "IP Services"
    },
    {
        "id": 591,
        "question": "What does an SNMP trap represent?",
        "type": "single",
        "options": [
            "A query from the manager to the agent",
            "An error in the SNMP protocol",
            "An asynchronous notification from an agent to a manager",
            "A failed SET operation"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 592,
        "question": "In SNMPv2c, what vulnerability exists with community strings?",
        "type": "single",
        "options": [
            "Community strings are sent encrypted",
            "Community strings are sent in plain text",
            "Community strings cannot be changed",
            "Community strings are never used"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 593,
        "question": "What is the MIB in SNMP?",
        "type": "single",
        "options": [
            "The protocol used to transfer data",
            "The Management Information Base containing object definitions",
            "The encryption method used",
            "The port number SNMP uses"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 594,
        "question": "Which SNMP version is recommended for secure network monitoring? (Select all that apply)",
        "type": "multiple",
        "options": [
            "SNMPv1",
            "SNMPv3",
            "SNMPv2c",
            "SNMPv4"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 595,
        "question": "What syslog severity level would be used for a condition requiring immediate action?",
        "type": "single",
        "options": [
            "Alert (1)",
            "Emergency (0)",
            "Critical (2)",
            "Error (3)"
        ],
        "correct": [0],
        "category": "IP Services"
    },
    {
        "id": 596,
        "question": "Which syslog severity levels are considered critical? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Emergency (0)",
            "Alert (1)",
            "Critical (2)",
            "Warning (4)"
        ],
        "correct": [0, 1, 2],
        "category": "IP Services"
    },
    {
        "id": 597,
        "question": "What is a syslog facility?",
        "type": "single",
        "options": [
            "A severity level classification",
            "A source or category of system messages",
            "The destination port for syslog",
            "The encryption method used by syslog"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 598,
        "question": "Which syslog facility code represents kernel messages?",
        "type": "single",
        "options": [
            "0",
            "1",
            "16",
            "23"
        ],
        "correct": [0],
        "category": "IP Services"
    },
    {
        "id": 599,
        "question": "What is the default port for syslog?",
        "type": "single",
        "options": [
            "161",
            "514",
            "53",
            "67"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 600,
        "question": "On a Cisco device, which command sends syslog messages to a remote syslog server?",
        "type": "single",
        "options": [
            "logging enable",
            "logging host",
            "syslog server",
            "log server"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 601,
        "question": "What does syslog severity level 'Informational' represent?",
        "type": "single",
        "options": [
            "Error conditions",
            "Routine informational messages",
            "Warning conditions",
            "Debug messages"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 602,
        "question": "In QoS, what does the classification step accomplish?",
        "type": "single",
        "options": [
            "Reduces packet size",
            "Identifies traffic characteristics and groups packets into classes",
            "Encrypts sensitive data",
            "Prioritizes all traffic equally"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 603,
        "question": "What is DSCP (Differentiated Services Code Point) used for in QoS?",
        "type": "single",
        "options": [
            "To encrypt packets",
            "To mark packets for QoS treatment in the IP header",
            "To assign bandwidth limits",
            "To drop packets during congestion"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 604,
        "question": "Which QoS mechanism drops packets when traffic exceeds a defined rate?",
        "type": "single",
        "options": [
            "Shaping",
            "Queuing",
            "Policing",
            "Marking"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 605,
        "question": "What is the difference between QoS policing and shaping?",
        "type": "single",
        "options": [
            "Policing drops excess traffic, shaping buffers it",
            "Shaping drops traffic, policing buffers it",
            "They are identical mechanisms",
            "Policing works at Layer 2, shaping at Layer 3"
        ],
        "correct": [0],
        "category": "IP Services"
    },
    {
        "id": 606,
        "question": "In QoS queuing, what does FIFO (First In, First Out) mean?",
        "type": "single",
        "options": [
            "High-priority traffic is processed first",
            "Packets are processed in the order they arrive",
            "Packets from specific applications are prioritized",
            "Traffic is dropped when the queue is full"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 607,
        "question": "What is weighted round-robin queuing used for in QoS?",
        "type": "single",
        "options": [
            "Dropping all traffic equally",
            "Prioritizing traffic based on IP addresses",
            "Allocating bandwidth proportionally based on weights",
            "Encrypting traffic based on priority"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 608,
        "question": "Which QoS mechanism involves assigning packets to priority levels or classes?",
        "type": "single",
        "options": [
            "Policing",
            "Shaping",
            "Classification",
            "Congestion avoidance"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 609,
        "question": "What does the IP Precedence field offer compared to DSCP?",
        "type": "single",
        "options": [
            "More granular marking options (3 bits vs 8 bits)",
            "Less granular marking options (3 bits vs 8 bits)",
            "The same functionality",
            "Better encryption"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 610,
        "question": "In QoS, what is congestion avoidance?",
        "type": "single",
        "options": [
            "Preventing access to congested networks",
            "Dropping packets proactively before queue overflow",
            "Routing around congested paths",
            "Increasing link bandwidth automatically"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 611,
        "question": "Which QoS marking mechanism operates at Layer 2 in Ethernet frames?",
        "type": "single",
        "options": [
            "IP Precedence",
            "DSCP",
            "Class of Service (CoS)",
            "MPLS label"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 612,
        "question": "What is the purpose of Per-Hop Behavior (PHB) in QoS?",
        "type": "single",
        "options": [
            "To encrypt traffic at each hop",
            "To define how traffic is treated at each network node",
            "To prevent traffic from hopping between routers",
            "To balance traffic across multiple paths"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 613,
        "question": "What is a key advantage of SSH over Telnet for remote device access?",
        "type": "single",
        "options": [
            "SSH is faster than Telnet",
            "SSH provides encryption and authentication",
            "SSH uses less bandwidth",
            "SSH supports more simultaneous connections"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 614,
        "question": "What does SSH version 2 improve upon SSH version 1? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Better encryption algorithms",
            "Protection against packet insertion attacks",
            "Support for more platforms",
            "Lower bandwidth usage"
        ],
        "correct": [0, 1],
        "category": "IP Services"
    },
    {
        "id": 615,
        "question": "On a Cisco router, what is required to enable SSH access?",
        "type": "single",
        "options": [
            "Only a password configuration",
            "Hostname, domain name, and RSA key generation",
            "No additional configuration needed",
            "Only RADIUS authentication"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 616,
        "question": "What key size is recommended for SSH RSA encryption on Cisco devices?",
        "type": "single",
        "options": [
            "512 bits",
            "768 bits",
            "1024 bits minimum, 2048 bits recommended",
            "256 bits"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 617,
        "question": "Which SSH version should be disabled for security reasons?",
        "type": "single",
        "options": [
            "SSH v2",
            "SSH v1",
            "SSH v3",
            "All versions should be disabled"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 618,
        "question": "What is the default SSH port number?",
        "type": "single",
        "options": [
            "20",
            "21",
            "22",
            "23"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 619,
        "question": "What does SSH key-based authentication provide compared to password authentication?",
        "type": "single",
        "options": [
            "Faster connection speeds",
            "Greater security and resistance to brute force attacks",
            "Lower CPU usage on devices",
            "Compatibility with older network devices"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 620,
        "question": "What is the primary difference between TFTP and FTP?",
        "type": "single",
        "options": [
            "TFTP is faster than FTP",
            "TFTP is simpler, connectionless, and uses UDP; FTP is connection-oriented and uses TCP",
            "FTP is used for network devices, TFTP for servers",
            "They are identical protocols"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 621,
        "question": "What port does TFTP use?",
        "type": "single",
        "options": [
            "20",
            "21",
            "69",
            "70"
        ],
        "correct": [2],
        "category": "IP Services"
    },
    {
        "id": 622,
        "question": "Which protocol is commonly used to transfer router and switch configurations?",
        "type": "single",
        "options": [
            "FTP only",
            "TFTP only",
            "Both FTP and TFTP",
            "HTTP only"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 623,
        "question": "What is a disadvantage of TFTP compared to FTP? (Select all that apply)",
        "type": "multiple",
        "options": [
            "No error correction",
            "No authentication mechanism",
            "Slower than FTP",
            "Cannot transfer large files"
        ],
        "correct": [0, 1],
        "category": "IP Services"
    },
    {
        "id": 624,
        "question": "Which port does FTP use for the control connection?",
        "type": "single",
        "options": [
            "20",
            "21",
            "22",
            "25"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 625,
        "question": "What does TFTP stand for?",
        "type": "single",
        "options": [
            "Transfer File Transport Protocol",
            "Trivial File Transfer Protocol",
            "Temporary File Transfer Protocol",
            "TCP File Transfer Protocol"
        ],
        "correct": [1],
        "category": "IP Services"
    },
    {
        "id": 626,
        "question": "Which of the following best describes a vulnerability?",
        "type": "single",
        "options": [
            "An actual attack on network resources",
            "A weakness or flaw in security controls",
            "A malicious user attempting to gain access",
            "A network performance issue"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 627,
        "question": "What is the relationship between a threat, vulnerability, and exploit?",
        "type": "single",
        "options": [
            "They are unrelated security terms",
            "A threat is an exploit of a vulnerability",
            "An exploit is a method to take advantage of a vulnerability, and a threat is the potential danger",
            "A vulnerability causes a threat to become an exploit"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 628,
        "question": "Which type of attack involves an attacker impersonating a legitimate user?",
        "type": "single",
        "options": [
            "Brute force attack",
            "Man-in-the-middle attack",
            "Spoofing",
            "Denial of service"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 629,
        "question": "What is a zero-day vulnerability?",
        "type": "single",
        "options": [
            "A vulnerability that has been patched for one day",
            "A vulnerability unknown to vendors and without a patch available",
            "A vulnerability exploited on the first day of the year",
            "A vulnerability with zero security impact"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 630,
        "question": "Which mitigation technique reduces the likelihood of a security breach by limiting access?",
        "type": "single",
        "options": [
            "Encryption",
            "Principle of least privilege",
            "Network segmentation",
            "Logging and monitoring"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 631,
        "question": "What is the primary purpose of network segmentation as a security mitigation?",
        "type": "single",
        "options": [
            "Increase bandwidth",
            "Reduce latency",
            "Limit lateral movement and contain breaches",
            "Improve routing performance"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 632,
        "question": "Which of the following is an example of a social engineering attack?",
        "type": "single",
        "options": [
            "SQL injection",
            "Phishing email requesting credentials",
            "Buffer overflow",
            "XSS attack"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 633,
        "question": "What is the difference between a confidentiality breach and an integrity breach?",
        "type": "single",
        "options": [
            "Confidentiality is more severe than integrity",
            "Confidentiality involves unauthorized disclosure; integrity involves unauthorized modification",
            "They are the same thing",
            "Integrity is external; confidentiality is internal"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 634,
        "question": "Which security principle ensures that users can only access resources they need?",
        "type": "single",
        "options": [
            "Defense in depth",
            "Zero trust",
            "Principle of least privilege",
            "Layered security"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 635,
        "question": "What is defense in depth?",
        "type": "single",
        "options": [
            "A single firewall protecting the network",
            "Multiple layers of security controls working together",
            "Encryption of all data",
            "Blocking all inbound traffic"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 636,
        "question": "Which type of attack floods a network with traffic to make services unavailable?",
        "type": "single",
        "options": [
            "Man-in-the-middle",
            "Replay attack",
            "Denial of service",
            "Eavesdropping"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 637,
        "question": "What does user awareness and training as a security program element accomplish?",
        "type": "single",
        "options": [
            "Eliminates all security threats",
            "Reduces human error and increases security consciousness",
            "Replaces technical controls",
            "Only applies to IT staff"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 638,
        "question": "Which physical access control method prevents unauthorized personnel from entering secure areas?",
        "type": "single",
        "options": [
            "Firewalls",
            "Encryption",
            "Badging, locks, and surveillance systems",
            "ACLs"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 639,
        "question": "What is a common indicator of compromise (IOC)?",
        "type": "single",
        "options": [
            "A successful patch installation",
            "Normal network traffic patterns",
            "Suspicious file hashes, unusual connections, or malicious domains",
            "Scheduled system maintenance"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 640,
        "question": "Which security concept refers to the ability to prove who performed an action?",
        "type": "single",
        "options": [
            "Authentication",
            "Authorization",
            "Non-repudiation",
            "Accounting"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 641,
        "question": "Where should a standard ACL typically be placed to minimize impact on network traffic?",
        "type": "single",
        "options": [
            "Near the source of traffic",
            "At the network core",
            "As close to the destination as possible",
            "On every router interface"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 642,
        "question": "What is the correct placement for an extended ACL?",
        "type": "single",
        "options": [
            "Always on the source device",
            "As close to the source of traffic as possible",
            "Always on the destination device",
            "On core routers only"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 643,
        "question": "Which ACL type can filter based on source AND destination IP addresses?",
        "type": "single",
        "options": [
            "Standard ACL",
            "Named ACL",
            "Extended ACL",
            "Dynamic ACL"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 644,
        "question": "What does the 'any' keyword in an ACL represent?",
        "type": "single",
        "options": [
            "A specific host address",
            "Any interface on a router",
            "All IP addresses (0.0.0.0/0)",
            "Multiple specific subnets"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 645,
        "question": "What does 'host' keyword in an ACL specify?",
        "type": "single",
        "options": [
            "A subnet of addresses",
            "A single specific IP address",
            "All hosts on a network",
            "A range of addresses"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 646,
        "question": "What is the wildcard mask for matching 192.168.1.128 through 192.168.1.135?",
        "type": "single",
        "options": [
            "0.0.0.3",
            "0.0.0.7",
            "0.0.0.15",
            "0.0.0.31"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 647,
        "question": "How should ACL entries be ordered for optimal processing?",
        "type": "single",
        "options": [
            "Most general rules first, then specific rules",
            "Alphabetically by IP address",
            "Most specific rules first, then general rules",
            "In random order for security"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 648,
        "question": "What happens when a packet matches an ACL entry?",
        "type": "single",
        "options": [
            "Processing continues to check remaining entries",
            "Processing stops and the permit/deny action is applied",
            "The packet is always denied",
            "The packet is sent to the administrator"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 649,
        "question": "Which extended ACL can match on protocol and port numbers?",
        "type": "single",
        "options": [
            "Numbered standard ACL",
            "Named standard ACL",
            "Numbered extended ACL",
            "Standard protocol ACL"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 650,
        "question": "What is the purpose of the 'log' keyword in an ACL?",
        "type": "single",
        "options": [
            "Permanently blocks traffic",
            "Records packet information when a match occurs",
            "Slows down packet processing",
            "Encrypts the traffic"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 651,
        "question": "When should a named ACL be used instead of a numbered ACL?",
        "type": "single",
        "options": [
            "Named ACLs are never used",
            "For better readability and easier modification",
            "Only on core routers",
            "When filtering wireless traffic"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 652,
        "question": "Which command applies an ACL to a router interface?",
        "type": "single",
        "options": [
            "apply-acl",
            "access-list",
            "ip access-group",
            "filter-acl"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 653,
        "question": "Can an extended ACL be used to filter traffic on source IP address alone?",
        "type": "single",
        "options": [
            "No, extended ACLs only filter on ports",
            "Yes, but it's inefficient compared to a standard ACL",
            "Only on inbound interfaces",
            "Only for IPv6 traffic"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 654,
        "question": "What is the effect of applying an inbound ACL vs. an outbound ACL?",
        "type": "single",
        "options": [
            "They have no difference",
            "Inbound filters before routing; outbound filters after routing",
            "Outbound is more secure",
            "Inbound is only for IPv4"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 655,
        "question": "Which statement best describes the function of reflexive ACLs?",
        "type": "single",
        "options": [
            "They filter all traffic bidirectionally",
            "They automatically allow return traffic for established connections",
            "They are only used for IPv6",
            "They block all inbound traffic"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 656,
        "question": "Which Layer 2 security feature prevents unauthorized switches from receiving VLAN information?",
        "type": "single",
        "options": [
            "Port Security",
            "IP Source Guard",
            "DHCP Snooping",
            "VLAN access lists"
        ],
        "correct": [0],
        "category": "Security Fundamentals"
    },
    {
        "id": 657,
        "question": "What is the primary purpose of DHCP Snooping?",
        "type": "single",
        "options": [
            "Increase DHCP performance",
            "Prevent rogue DHCP servers from distributing IP addresses",
            "Monitor all network traffic",
            "Encrypt DHCP messages"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 658,
        "question": "How does DHCP Snooping distinguish between trusted and untrusted ports?",
        "type": "single",
        "options": [
            "Automatically by packet inspection",
            "By port speed only",
            "Administrator manually configures trusted ports",
            "DHCP servers automatically identify them"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 659,
        "question": "Which Dynamic ARP Inspection (DAI) feature prevents ARP poisoning?",
        "type": "single",
        "options": [
            "Blocks all ARP traffic",
            "Validates ARP packets against DHCP snooping database",
            "Encrypts all ARP packets",
            "Limits ARP to one message per hour"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 660,
        "question": "What is IP Source Guard used to prevent?",
        "type": "single",
        "options": [
            "DDoS attacks",
            "IP spoofing attacks",
            "DNS attacks",
            "BGP hijacking"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 661,
        "question": "In port security, what happens when the maximum number of MAC addresses is exceeded?",
        "type": "single",
        "options": [
            "A new MAC address is automatically added",
            "The violation mode determines the action (shutdown, protect, or restrict)",
            "The port is always disabled",
            "The switch automatically increases the limit"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 662,
        "question": "Which port security violation mode will send an SNMP notification but allow traffic?",
        "type": "single",
        "options": [
            "Shutdown",
            "Protect",
            "Restrict",
            "Monitor"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 663,
        "question": "How can port security MAC addresses be configured? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Statically configured",
            "Dynamically learned",
            "Manually entered",
            "Copied from a file"
        ],
        "correct": [0, 1],
        "category": "Security Fundamentals"
    },
    {
        "id": 664,
        "question": "What is the relationship between DAI and DHCP Snooping?",
        "type": "single",
        "options": [
            "They are independent of each other",
            "DAI relies on the DHCP snooping database for validation",
            "DHCP Snooping requires DAI to function",
            "They are the same feature with different names"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 665,
        "question": "Which command enables port security on a Cisco switch interface?",
        "type": "single",
        "options": [
            "enable security",
            "port security enable",
            "switchport port-security",
            "interface security"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 666,
        "question": "How long does a port security violation typically last in shutdown mode?",
        "type": "single",
        "options": [
            "1 minute",
            "5 minutes",
            "Until manual intervention to restore the port",
            "1 hour"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 667,
        "question": "What is sticky learning in port security?",
        "type": "single",
        "options": [
            "A sticky note reminder for administrators",
            "Dynamically learned MAC addresses are retained in running config",
            "MAC addresses that are always permitted",
            "A backup mechanism for port security"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 668,
        "question": "Which of these is a Layer 2 security feature? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Port Security",
            "DHCP Snooping",
            "Extended ACL",
            "Dynamic ARP Inspection"
        ],
        "correct": [0, 1, 3],
        "category": "Security Fundamentals"
    },
    {
        "id": 669,
        "question": "What happens if you disable DHCP Snooping on the VLAN?",
        "type": "single",
        "options": [
            "DHCP traffic increases",
            "All ports become trusted ports",
            "Rogue DHCP servers can distribute addresses undetected",
            "DAI becomes more effective"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 670,
        "question": "In port security, can a single port have multiple allowed MAC addresses?",
        "type": "single",
        "options": [
            "No, only one MAC is allowed per port",
            "Yes, if configured to allow multiple",
            "Only on trunk ports",
            "Only if port security is in protect mode"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 671,
        "question": "What does the 'A' stand for in AAA? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Authentication",
            "Access",
            "Authorization",
            "Accounting"
        ],
        "correct": [0, 2, 3],
        "category": "Security Fundamentals"
    },
    {
        "id": 672,
        "question": "Which AAA component is responsible for granting or denying access to resources?",
        "type": "single",
        "options": [
            "Authentication",
            "Authorization",
            "Accounting",
            "Administration"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 673,
        "question": "What is the primary function of TACACS+?",
        "type": "single",
        "options": [
            "Encrypts all network traffic",
            "Provides centralized AAA services with encryption",
            "Routes packets between networks",
            "Manages VLAN assignments"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 674,
        "question": "What is the primary function of RADIUS?",
        "type": "single",
        "options": [
            "Provides routing information",
            "Provides centralized AAA services for network access",
            "Encrypts wireless traffic",
            "Manages DNS records"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 675,
        "question": "Which AAA protocol separates authentication and authorization?",
        "type": "single",
        "options": [
            "RADIUS",
            "TACACS+",
            "Both RADIUS and TACACS+",
            "Neither RADIUS nor TACACS+"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 676,
        "question": "What port does RADIUS use for authentication?",
        "type": "single",
        "options": [
            "389",
            "1812",
            "49",
            "1645"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 677,
        "question": "What port does TACACS+ use for AAA communication?",
        "type": "single",
        "options": [
            "49",
            "389",
            "1812",
            "1813"
        ],
        "correct": [0],
        "category": "Security Fundamentals"
    },
    {
        "id": 678,
        "question": "What is the difference between TACACS+ and RADIUS authentication?",
        "type": "single",
        "options": [
            "No difference, they are identical",
            "TACACS+ separates auth/authz; RADIUS combines them",
            "RADIUS is more secure than TACACS+",
            "TACACS+ only works with wireless"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 679,
        "question": "In AAA, which component tracks user actions and session information?",
        "type": "single",
        "options": [
            "Authentication",
            "Authorization",
            "Accounting",
            "Administration"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 680,
        "question": "Which authentication method uses a one-time password generated by a device?",
        "type": "single",
        "options": [
            "Static password",
            "Shared secret",
            "Token-based authentication",
            "Certificate-based authentication"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 681,
        "question": "What is an advantage of using certificates for authentication?",
        "type": "single",
        "options": [
            "They are easier to remember than passwords",
            "They don't require any infrastructure",
            "They can support mutual authentication and are not susceptible to password attacks",
            "They work on all devices automatically"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 682,
        "question": "What is biometric authentication?",
        "type": "single",
        "options": [
            "A password with numbers",
            "Authentication based on biological or behavioral characteristics",
            "A certificate stored in LDAP",
            "A token-based method"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 683,
        "question": "What is a prerequisite for implementing local AAA on a Cisco device?",
        "type": "single",
        "options": [
            "Must have RADIUS server",
            "Must have TACACS+ server",
            "Local user database configured on the device",
            "Must have DNS server"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 684,
        "question": "What happens if a TACACS+ or RADIUS server is unreachable in AAA?",
        "type": "single",
        "options": [
            "All users are automatically granted access",
            "All users are denied access",
            "Fallback to local authentication if configured",
            "Users must wait indefinitely for a response"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 685,
        "question": "Which authentication method sends credentials in plaintext?",
        "type": "single",
        "options": [
            "CHAP",
            "PAP",
            "MSCHAP",
            "EAP"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 686,
        "question": "What is the main vulnerability of WEP encryption?",
        "type": "single",
        "options": [
            "Uses too strong encryption",
            "Uses a static key and weak initialization vector (IV)",
            "Only supports 5 devices",
            "Incompatible with modern devices"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 687,
        "question": "What improvement did WPA make over WEP?",
        "type": "single",
        "options": [
            "Disabled encryption entirely",
            "Introduced dynamic key generation and TKIP",
            "Only works with MAC addresses",
            "Requires certificate infrastructure"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 688,
        "question": "What is the difference between WPA2-Personal and WPA2-Enterprise?",
        "type": "single",
        "options": [
            "No difference, they are the same",
            "Personal uses pre-shared key; Enterprise uses RADIUS",
            "Enterprise is only for wireless APs",
            "Personal is more secure than Enterprise"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 689,
        "question": "Which encryption standard does WPA2 use?",
        "type": "single",
        "options": [
            "RC4",
            "TKIP",
            "AES-CCMP",
            "3DES"
        ],
        "correct": [2],
        "category": "Security Fundamentals"
    },
    {
        "id": 690,
        "question": "What key security feature does WPA3 add that WPA2 lacks?",
        "type": "single",
        "options": [
            "Support for more devices",
            "Simultaneous Authentication of Equals (SAE) to prevent offline dictionary attacks",
            "Higher bandwidth",
            "Compatibility with legacy devices"
        ],
        "correct": [1],
        "category": "Security Fundamentals"
    },
    {
        "id": 691,
        "question": "Which REST API HTTP method is used to create a new resource?",
        "type": "single",
        "options": [
            "GET",
            "POST",
            "PUT",
            "DELETE"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 692,
        "question": "What does a successful REST API POST request return as HTTP status code?",
        "type": "single",
        "options": [
            "200 OK",
            "201 Created",
            "204 No Content",
            "400 Bad Request"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 693,
        "question": "Which REST API method is used to modify an existing resource completely?",
        "type": "single",
        "options": [
            "PATCH",
            "POST",
            "PUT",
            "GET"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 694,
        "question": "What HTTP status code indicates that a resource was not found?",
        "type": "single",
        "options": [
            "400 Bad Request",
            "401 Unauthorized",
            "403 Forbidden",
            "404 Not Found"
        ],
        "correct": [3],
        "category": "Automation and Programmability"
    },
    {
        "id": 695,
        "question": "Which REST API method partially updates an existing resource?",
        "type": "single",
        "options": [
            "POST",
            "DELETE",
            "PATCH",
            "PUT"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 696,
        "question": "What does CRUD stand for in REST API operations?",
        "type": "single",
        "options": [
            "Create, Read, Upload, Delete",
            "Create, Read, Update, Delete",
            "Copy, Read, Update, Download",
            "Connect, Request, Update, Deploy"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 697,
        "question": "Which key component is required for REST API authentication?",
        "type": "single",
        "options": [
            "MAC address",
            "IP address",
            "API key or bearer token",
            "Subnet mask"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 698,
        "question": "What does a 401 HTTP status code indicate?",
        "type": "single",
        "options": [
            "Resource not found",
            "Server error occurred",
            "Unauthorized access",
            "Request was malformed"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 699,
        "question": "Which data format is preferred for REST API exchanges in modern applications?",
        "type": "single",
        "options": [
            "YAML",
            "XML",
            "JSON",
            "CSV"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 700,
        "question": "In a JSON object, what is the correct way to define a key-value pair?",
        "type": "single",
        "options": [
            "\"key\": value",
            "key = value",
            "'key': 'value'",
            "[key] : value"
        ],
        "correct": [0],
        "category": "Automation and Programmability"
    },
    {
        "id": 701,
        "question": "What does JSON stand for?",
        "type": "single",
        "options": [
            "Java Script Object Network",
            "JavaScript Object Notation",
            "Java Serialization Object Notation",
            "JavaScript Ordered Name-value Notation"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 702,
        "question": "Which of the following is a valid JSON data type?",
        "type": "multiple",
        "options": [
            "string",
            "integer",
            "array",
            "date"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 703,
        "question": "What is the correct JSON syntax for an array?",
        "type": "single",
        "options": [
            "(\"item1\", \"item2\")",
            "{\"item1\", \"item2\"}",
            "[\"item1\", \"item2\"]",
            "<item1> <item2>"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 704,
        "question": "In JSON, what does a nested object look like?",
        "type": "single",
        "options": [
            "{\"parent\": {\"child\": \"value\"}}",
            "[\"parent\"] [\"child\"]",
            "<parent><child>value</child></parent>",
            "parent.child = value"
        ],
        "correct": [0],
        "category": "Automation and Programmability"
    },
    {
        "id": 705,
        "question": "What is the primary difference between JSON and YAML?",
        "type": "single",
        "options": [
            "JSON is more human-readable than YAML",
            "YAML uses whitespace and indentation for structure",
            "JSON supports nested objects while YAML does not",
            "YAML is only used for configuration management"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 706,
        "question": "In SDN architecture, what is the primary role of the data plane?",
        "type": "single",
        "options": [
            "Makes routing decisions",
            "Forwards data packets",
            "Manages network policies",
            "Authenticates users"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 707,
        "question": "What is separated in controller-based architecture compared to traditional networks?",
        "type": "single",
        "options": [
            "Hardware and software",
            "Control plane and data plane",
            "Routers and switches",
            "Wired and wireless networks"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 708,
        "question": "Which API connects applications to the SDN controller?",
        "type": "single",
        "options": [
            "Southbound API",
            "Northbound API",
            "Eastbound API",
            "Westbound API"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 709,
        "question": "Which API connects the SDN controller to network devices?",
        "type": "single",
        "options": [
            "Northbound API",
            "Southbound API",
            "Eastbound API",
            "Westbound API"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 710,
        "question": "What does overlay architecture mean in SDN?",
        "type": "single",
        "options": [
            "Physical network infrastructure",
            "Virtual network built on top of physical infrastructure",
            "Direct connection between devices",
            "Redundant network paths"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 711,
        "question": "In SDN fabric architecture, what is the underlay?",
        "type": "single",
        "options": [
            "The application layer",
            "The underlying physical network infrastructure",
            "The SDN controller",
            "The virtual network layer"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 712,
        "question": "Which technology platform is commonly used for network configuration management?",
        "type": "single",
        "options": [
            "Docker",
            "Kubernetes",
            "Ansible",
            "Git"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 713,
        "question": "What is Terraform primarily used for in network automation?",
        "type": "single",
        "options": [
            "Testing network configurations",
            "Infrastructure as Code (IaC) provisioning",
            "Real-time network monitoring",
            "Packet analysis and troubleshooting"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 714,
        "question": "What is an Ansible playbook?",
        "type": "single",
        "options": [
            "A network security policy",
            "A YAML file containing automation tasks and configurations",
            "A backup plan for network recovery",
            "A list of network devices"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 715,
        "question": "Which of the following is a characteristic of Ansible? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Agentless architecture",
            "Uses YAML for playbooks",
            "Requires agents on managed devices",
            "Idempotent operations"
        ],
        "correct": [0, 1, 3],
        "category": "Automation and Programmability"
    },
    {
        "id": 716,
        "question": "What does Infrastructure as Code (IaC) enable?",
        "type": "single",
        "options": [
            "Manual hardware installation",
            "Version-controlled infrastructure management",
            "Physical device replacement",
            "Real-time configuration backup"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 717,
        "question": "In network automation, what does 'idempotent' mean?",
        "type": "single",
        "options": [
            "Running the same operation multiple times with different results",
            "Running the same operation multiple times produces the same result",
            "The ability to roll back changes automatically",
            "Requiring user confirmation for each change"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 718,
        "question": "What advantage does network automation provide over manual configuration?",
        "type": "multiple",
        "options": [
            "Reduces configuration errors",
            "Faster deployment of network changes",
            "Improved scalability",
            "Eliminates the need for network engineers"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 719,
        "question": "Which Python library is commonly used for network automation?",
        "type": "single",
        "options": [
            "NumPy",
            "Netmiko",
            "Django",
            "Flask"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 720,
        "question": "How does machine learning benefit network operations?",
        "type": "multiple",
        "options": [
            "Predictive anomaly detection",
            "Automated troubleshooting",
            "Network performance optimization",
            "Eliminates the need for monitoring tools"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 721,
        "question": "What is predictive analytics in network operations?",
        "type": "single",
        "options": [
            "Analyzing past network events",
            "Using historical data to predict future network issues",
            "Real-time monitoring of network traffic",
            "Manual prediction of network problems"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 722,
        "question": "How can artificial intelligence improve network security?",
        "type": "multiple",
        "options": [
            "Detecting anomalous network behavior",
            "Identifying unknown threats",
            "Automating security response",
            "Replacing all firewalls"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 723,
        "question": "What type of AI is used for automated network troubleshooting?",
        "type": "single",
        "options": [
            "Generative AI",
            "Predictive AI",
            "Reactive AI",
            "Passive AI"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 724,
        "question": "What is generative AI in network operations?",
        "type": "single",
        "options": [
            "Creating network configuration files",
            "Generating new network topologies",
            "Producing automated responses to network events",
            "All of the above"
        ],
        "correct": [3],
        "category": "Automation and Programmability"
    },
    {
        "id": 725,
        "question": "Which authentication type is most commonly used with REST APIs?",
        "type": "single",
        "options": [
            "Shared key",
            "Basic authentication",
            "Bearer token",
            "Session ID"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 726,
        "question": "What is OAuth2 used for in REST API authentication?",
        "type": "single",
        "options": [
            "Encrypting API requests",
            "Providing secure delegated access without sharing passwords",
            "Compressing API responses",
            "Monitoring API usage"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 727,
        "question": "What HTTP status code indicates a server error?",
        "type": "single",
        "options": [
            "400-499",
            "300-399",
            "500-599",
            "100-199"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 728,
        "question": "What does HTTP 200 status code represent?",
        "type": "single",
        "options": [
            "Created",
            "OK - Request successful",
            "No Content",
            "Bad Request"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 729,
        "question": "When should you use HTTP DELETE in a REST API?",
        "type": "single",
        "options": [
            "To retrieve all resources",
            "To remove a resource",
            "To update a resource",
            "To create a new resource"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 730,
        "question": "What is the purpose of HTTP headers in REST API calls?",
        "type": "multiple",
        "options": [
            "Providing metadata about the request",
            "Specifying content type",
            "Containing authentication information",
            "Storing the request payload"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 731,
        "question": "How does controller-based networking differ from traditional networking?",
        "type": "multiple",
        "options": [
            "Centralized control of network behavior",
            "Programmable network infrastructure",
            "Simplified network management",
            "No need for physical network devices"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 732,
        "question": "What is the main disadvantage of traditional networks compared to SDN?",
        "type": "single",
        "options": [
            "Higher bandwidth capabilities",
            "More reliable data forwarding",
            "Distributed control making changes difficult",
            "Better security features"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 733,
        "question": "Which component makes forwarding decisions in an SDN architecture?",
        "type": "single",
        "options": [
            "Switch",
            "Router",
            "Controller",
            "Firewall"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 734,
        "question": "What is the role of the control plane in a controller-based network?",
        "type": "multiple",
        "options": [
            "Making routing and forwarding decisions",
            "Determining network policies",
            "Managing network state",
            "Forwarding user data packets"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 735,
        "question": "What is the role of the data plane in a controller-based network?",
        "type": "single",
        "options": [
            "Making policy decisions",
            "Managing network topology",
            "Forwarding data based on control plane instructions",
            "Authenticating users"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 736,
        "question": "In SDN, how do devices learn where to forward traffic?",
        "type": "single",
        "options": [
            "Using dynamic routing protocols",
            "Through manual configuration on each device",
            "From the centralized controller via southbound API",
            "By learning MAC addresses from network traffic"
        ],
        "correct": [2],
        "category": "Automation and Programmability"
    },
    {
        "id": 737,
        "question": "What does OpenFlow provide in SDN architecture?",
        "type": "single",
        "options": [
            "A protocol for application development",
            "A standardized interface between controller and switches",
            "A new encryption method",
            "A backup routing protocol"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 738,
        "question": "Which advantage does network automation provide for compliance?",
        "type": "single",
        "options": [
            "Eliminates the need for security audits",
            "Ensures consistent policy enforcement across infrastructure",
            "Provides automatic legal documentation",
            "Removes compliance requirements"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 739,
        "question": "What is a network API endpoint?",
        "type": "single",
        "options": [
            "A physical network cable",
            "A URL through which API requests are made",
            "A network device interface",
            "A software development language"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 740,
        "question": "How does API rate limiting protect network services?",
        "type": "single",
        "options": [
            "Prevents excessive API calls",
            "Encrypts API traffic",
            "Authenticates API users",
            "Compresses API responses"
        ],
        "correct": [0],
        "category": "Automation and Programmability"
    },
    {
        "id": 741,
        "question": "What is the primary benefit of using configuration management tools like Ansible?",
        "type": "multiple",
        "options": [
            "Consistency across multiple devices",
            "Version control of configurations",
            "Reduced time to deploy changes",
            "Real-time packet capture"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 742,
        "question": "Which of these is a characteristic of Infrastructure as Code? (Select all that apply)",
        "type": "multiple",
        "options": [
            "Infrastructure defined in code",
            "Repeatable deployments",
            "Version control integration",
            "Manual configuration only"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    },
    {
        "id": 743,
        "question": "What is the main use case for predictive network analytics?",
        "type": "single",
        "options": [
            "Viewing historical network traffic",
            "Forecasting network issues before they occur",
            "Creating network documentation",
            "Designing physical network topology"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 744,
        "question": "In Python for network automation, what is the purpose of SSH connection?",
        "type": "single",
        "options": [
            "To encrypt email traffic",
            "To securely connect to and configure network devices",
            "To establish VPN connections",
            "To monitor wireless signals"
        ],
        "correct": [1],
        "category": "Automation and Programmability"
    },
    {
        "id": 745,
        "question": "What is the primary advantage of using Python for network automation?",
        "type": "multiple",
        "options": [
            "Simple and readable syntax",
            "Extensive networking libraries available",
            "Can interact with REST APIs easily",
            "Requires no prior programming knowledge"
        ],
        "correct": [0, 1, 2],
        "category": "Automation and Programmability"
    }
];

// Export for use in quiz application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { quizQuestions, examTopics };
}
