// CompTIA A+ Core 1 (220-1201) Exam Topics Configuration
const examTopics = {
    'Mobile Devices': {
        name: 'Mobile Devices',
        description: 'Laptops, mobile device accessories, network connectivity, synchronization',
        weight: 13
    },
    'Networking': {
        name: 'Networking',
        description: 'TCP/IP, ports, protocols, network types, network devices, cables, Wi-Fi standards',
        weight: 23
    },
    'Hardware': {
        name: 'Hardware',
        description: 'Cables, connectors, RAM, storage, motherboards, CPUs, power supplies, peripherals, printers',
        weight: 25
    },
    'Virtualization and Cloud Computing': {
        name: 'Virtualization and Cloud Computing',
        description: 'Cloud concepts, virtualization, client-side virtualization requirements',
        weight: 11
    },
    'Hardware and Network Troubleshooting': {
        name: 'Hardware and Network Troubleshooting',
        description: 'Troubleshooting methodologies, PC, mobile, printer, and network issues',
        weight: 28
    }
};

const quizQuestions = [
    // Mobile Devices Questions (26 questions - 13%)
    {
        id: 1,
        question: "Which display technology offers the best color accuracy and viewing angles for a laptop?",
        type: "single",
        options: [
            "TN (Twisted Nematic)",
            "IPS (In-Plane Switching)",
            "OLED (Organic Light-Emitting Diode)",
            "VA (Vertical Alignment)"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 2,
        question: "What is the maximum data transfer rate of USB 3.2 Gen 2?",
        type: "single",
        options: [
            "5 Gbps",
            "10 Gbps",
            "20 Gbps",
            "40 Gbps"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 3,
        question: "A user wants to connect an external 4K monitor to their laptop. Which connection types support 4K resolution at 60Hz? (Select all that apply)",
        type: "multiple",
        options: [
            "HDMI 2.0",
            "DisplayPort 1.2",
            "VGA",
            "Thunderbolt 3"
        ],
        correct: [0, 1, 3],
        category: "Mobile Devices"
    },
    {
        id: 4,
        question: "What type of memory module is commonly used in laptops?",
        type: "single",
        options: [
            "DIMM",
            "SO-DIMM",
            "RIMM",
            "SIMM"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 5,
        question: "Which mobile device feature allows for contactless payments?",
        type: "single",
        options: [
            "GPS",
            "NFC",
            "Bluetooth",
            "Wi-Fi Direct"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 6,
        question: "What is the primary advantage of using an SSD over an HDD in a laptop?",
        type: "single",
        options: [
            "Lower cost per gigabyte",
            "Faster data access speeds",
            "Higher storage capacity",
            "Longer lifespan"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 7,
        question: "Which laptop component is typically NOT user-replaceable?",
        type: "single",
        options: [
            "RAM",
            "Hard drive",
            "Soldered CPU",
            "Battery"
        ],
        correct: [2],
        category: "Mobile Devices"
    },
    {
        id: 8,
        question: "What is the purpose of a docking station for a laptop?",
        type: "single",
        options: [
            "To charge the laptop only",
            "To provide additional ports and connectivity",
            "To improve laptop performance",
            "To cool the laptop"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 9,
        question: "Which wireless technology is used for short-range device pairing, such as connecting a wireless keyboard?",
        type: "single",
        options: [
            "Wi-Fi",
            "Bluetooth",
            "NFC",
            "Infrared"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 10,
        question: "What does gyroscope functionality provide in mobile devices?",
        type: "single",
        options: [
            "Screen brightness adjustment",
            "Device orientation and rotation detection",
            "Battery level monitoring",
            "Network signal strength"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 11,
        question: "Which of the following are common laptop battery types? (Select all that apply)",
        type: "multiple",
        options: [
            "Lithium-ion (Li-ion)",
            "Lithium-polymer (Li-Po)",
            "Nickel-Cadmium (NiCd)",
            "Lead-acid"
        ],
        correct: [0, 1],
        category: "Mobile Devices"
    },
    {
        id: 12,
        question: "What is the maximum resolution supported by HDMI 1.4?",
        type: "single",
        options: [
            "1920x1080 (1080p)",
            "2560x1440 (1440p)",
            "3840x2160 (4K)",
            "7680x4320 (8K)"
        ],
        correct: [2],
        category: "Mobile Devices"
    },
    {
        id: 13,
        question: "Which mobile device synchronization method allows for automatic backup when connected to Wi-Fi and charging?",
        type: "single",
        options: [
            "Manual sync",
            "Cloud sync",
            "USB sync",
            "Bluetooth sync"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 14,
        question: "What is the purpose of a digitizer in a touchscreen device?",
        type: "single",
        options: [
            "To display images",
            "To convert touch input into digital signals",
            "To charge the device",
            "To connect to Wi-Fi"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 15,
        question: "Which port type is reversible and can be inserted either way?",
        type: "single",
        options: [
            "USB-A",
            "USB-B",
            "USB-C",
            "Mini USB"
        ],
        correct: [2],
        category: "Mobile Devices"
    },
    {
        id: 16,
        question: "What type of screen technology uses organic compounds that emit light when electricity is applied?",
        type: "single",
        options: [
            "LCD",
            "LED",
            "OLED",
            "Plasma"
        ],
        correct: [2],
        category: "Mobile Devices"
    },
    {
        id: 17,
        question: "Which mobile device feature allows you to unlock your device using your fingerprint?",
        type: "single",
        options: [
            "Face recognition",
            "Biometric authentication",
            "PIN code",
            "Pattern lock"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 18,
        question: "What is the purpose of airplane mode on a mobile device?",
        type: "single",
        options: [
            "To save battery life",
            "To disable all wireless communications",
            "To improve performance",
            "To enable flight simulation apps"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 19,
        question: "Which laptop feature allows for wireless charging?",
        type: "single",
        options: [
            "USB Power Delivery",
            "Qi wireless charging",
            "AC adapter",
            "Solar charging"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 20,
        question: "What is the typical lifespan of a laptop battery before it needs replacement?",
        type: "single",
        options: [
            "100-200 charge cycles",
            "300-500 charge cycles",
            "500-1000 charge cycles",
            "1000-2000 charge cycles"
        ],
        correct: [2],
        category: "Mobile Devices"
    },
    {
        id: 21,
        question: "Which of the following support Thunderbolt 3 connectivity? (Select all that apply)",
        type: "multiple",
        options: [
            "USB-C connector",
            "40 Gbps transfer speed",
            "Power delivery up to 100W",
            "USB-A connector"
        ],
        correct: [0, 1, 2],
        category: "Mobile Devices"
    },
    {
        id: 22,
        question: "A technician needs to replace a laptop keyboard. What is the first step?",
        type: "single",
        options: [
            "Remove the screen",
            "Disconnect the battery",
            "Remove the bottom cover",
            "Unscrew the keyboard screws"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 23,
        question: "What is the main difference between OLED and LCD displays?",
        type: "single",
        options: [
            "OLED requires a backlight, LCD does not",
            "LCD requires a backlight, OLED pixels emit their own light",
            "OLED is cheaper to manufacture",
            "LCD has better battery efficiency"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 24,
        question: "Which mobile OS feature allows users to restrict app permissions?",
        type: "single",
        options: [
            "Developer mode",
            "Safe mode",
            "Privacy settings",
            "Backup settings"
        ],
        correct: [2],
        category: "Mobile Devices"
    },
    {
        id: 25,
        question: "What is the maximum theoretical distance for Bluetooth Class 2 devices?",
        type: "single",
        options: [
            "1 meter",
            "10 meters",
            "100 meters",
            "1000 meters"
        ],
        correct: [1],
        category: "Mobile Devices"
    },
    {
        id: 26,
        question: "A laptop has both integrated and discrete graphics. Which technology allows switching between them?",
        type: "single",
        options: [
            "SLI",
            "CrossFire",
            "Optimus/Switchable Graphics",
            "DirectX"
        ],
        correct: [2],
        category: "Mobile Devices"
    },

    // Networking Questions (46 questions - 23%)
    {
        id: 27,
        question: "Which port does HTTP use by default?",
        type: "single",
        options: [
            "21",
            "80",
            "443",
            "8080"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 28,
        question: "Which port does HTTPS use by default?",
        type: "single",
        options: [
            "80",
            "443",
            "8080",
            "22"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 29,
        question: "What is the default port for SSH?",
        type: "single",
        options: [
            "20",
            "21",
            "22",
            "23"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 30,
        question: "Which protocol is used for secure file transfer on port 22?",
        type: "single",
        options: [
            "FTP",
            "TFTP",
            "SFTP",
            "SMB"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 31,
        question: "What port does Telnet use?",
        type: "single",
        options: [
            "21",
            "22",
            "23",
            "25"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 32,
        question: "Which port is used for RDP (Remote Desktop Protocol)?",
        type: "single",
        options: [
            "3389",
            "3306",
            "5900",
            "8080"
        ],
        correct: [0],
        category: "Networking"
    },
    {
        id: 33,
        question: "What is the maximum theoretical speed of 802.11ac?",
        type: "single",
        options: [
            "54 Mbps",
            "600 Mbps",
            "1.3 Gbps",
            "9.6 Gbps"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 34,
        question: "Which Wi-Fi standard operates exclusively on the 5 GHz band?",
        type: "single",
        options: [
            "802.11b",
            "802.11g",
            "802.11n",
            "802.11a"
        ],
        correct: [3],
        category: "Networking"
    },
    {
        id: 35,
        question: "What is the maximum speed of 802.11ax (Wi-Fi 6)?",
        type: "single",
        options: [
            "1.3 Gbps",
            "3.5 Gbps",
            "9.6 Gbps",
            "11 Gbps"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 36,
        question: "Which of the following frequencies does 802.11n support? (Select all that apply)",
        type: "multiple",
        options: [
            "2.4 GHz",
            "5 GHz",
            "6 GHz",
            "60 GHz"
        ],
        correct: [0, 1],
        category: "Networking"
    },
    {
        id: 37,
        question: "What is the maximum cable length for Cat 6 at 1 Gbps?",
        type: "single",
        options: [
            "55 meters",
            "100 meters",
            "185 meters",
            "500 meters"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 38,
        question: "Which cable type is most resistant to electromagnetic interference (EMI)?",
        type: "single",
        options: [
            "UTP (Unshielded Twisted Pair)",
            "STP (Shielded Twisted Pair)",
            "Coaxial",
            "Fiber optic"
        ],
        correct: [3],
        category: "Networking"
    },
    {
        id: 39,
        question: "What subnet mask represents a /24 network?",
        type: "single",
        options: [
            "255.0.0.0",
            "255.255.0.0",
            "255.255.255.0",
            "255.255.255.128"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 40,
        question: "Which IP address is a private Class C address?",
        type: "single",
        options: [
            "172.16.0.1",
            "192.168.1.1",
            "10.0.0.1",
            "8.8.8.8"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 41,
        question: "What is the APIPA (Automatic Private IP Addressing) range?",
        type: "single",
        options: [
            "10.0.0.0 to 10.255.255.255",
            "169.254.0.0 to 169.254.255.255",
            "172.16.0.0 to 172.31.255.255",
            "192.168.0.0 to 192.168.255.255"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 42,
        question: "Which protocol automatically assigns IP addresses to network devices?",
        type: "single",
        options: [
            "DNS",
            "DHCP",
            "NAT",
            "ARP"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 43,
        question: "What port does FTP use for control commands?",
        type: "single",
        options: [
            "20",
            "21",
            "22",
            "23"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 44,
        question: "Which protocol translates domain names to IP addresses?",
        type: "single",
        options: [
            "DHCP",
            "DNS",
            "ARP",
            "ICMP"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 45,
        question: "What is the purpose of a default gateway?",
        type: "single",
        options: [
            "To assign IP addresses",
            "To resolve domain names",
            "To route traffic to other networks",
            "To filter packets"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 46,
        question: "Which device operates at Layer 2 of the OSI model?",
        type: "single",
        options: [
            "Hub",
            "Switch",
            "Router",
            "Modem"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 47,
        question: "Which device operates at Layer 3 of the OSI model?",
        type: "single",
        options: [
            "Hub",
            "Switch",
            "Router",
            "Bridge"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 48,
        question: "What is the maximum speed of Cat 6 cabling?",
        type: "single",
        options: [
            "100 Mbps",
            "1 Gbps",
            "10 Gbps",
            "40 Gbps"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 49,
        question: "Which connector is used for Ethernet cables?",
        type: "single",
        options: [
            "RJ-11",
            "RJ-45",
            "BNC",
            "F-connector"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 50,
        question: "What type of cable uses a T568B wiring standard on both ends?",
        type: "single",
        options: [
            "Crossover cable",
            "Rollover cable",
            "Straight-through cable",
            "Patch cable"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 51,
        question: "Which of the following are valid IPv6 address types? (Select all that apply)",
        type: "multiple",
        options: [
            "Unicast",
            "Multicast",
            "Broadcast",
            "Anycast"
        ],
        correct: [0, 1, 3],
        category: "Networking"
    },
    {
        id: 52,
        question: "What port does SMTP use for sending email?",
        type: "single",
        options: [
            "25",
            "110",
            "143",
            "993"
        ],
        correct: [0],
        category: "Networking"
    },
    {
        id: 53,
        question: "What port does POP3 use?",
        type: "single",
        options: [
            "25",
            "110",
            "143",
            "993"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 54,
        question: "What port does IMAP use?",
        type: "single",
        options: [
            "25",
            "110",
            "143",
            "993"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 55,
        question: "Which protocol provides connectionless communication?",
        type: "single",
        options: [
            "TCP",
            "UDP",
            "ICMP",
            "ARP"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 56,
        question: "What is the purpose of NAT (Network Address Translation)?",
        type: "single",
        options: [
            "To encrypt network traffic",
            "To translate private IP addresses to public IP addresses",
            "To assign IP addresses automatically",
            "To resolve domain names"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 57,
        question: "Which Wi-Fi encryption method is considered the most secure?",
        type: "single",
        options: [
            "WEP",
            "WPA",
            "WPA2",
            "WPA3"
        ],
        correct: [3],
        category: "Networking"
    },
    {
        id: 58,
        question: "What is the maximum number of hosts in a /29 subnet?",
        type: "single",
        options: [
            "2",
            "4",
            "6",
            "8"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 59,
        question: "Which tool is used to test network connectivity by sending ICMP echo requests?",
        type: "single",
        options: [
            "tracert",
            "ipconfig",
            "ping",
            "netstat"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 60,
        question: "What does QoS (Quality of Service) prioritize on a network?",
        type: "single",
        options: [
            "Security",
            "Bandwidth allocation for specific traffic types",
            "IP address assignment",
            "DNS resolution"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 61,
        question: "Which port does NetBIOS use?",
        type: "single",
        options: [
            "135",
            "137-139",
            "445",
            "3389"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 62,
        question: "What is the purpose of a proxy server?",
        type: "single",
        options: [
            "To assign IP addresses",
            "To act as an intermediary between clients and servers",
            "To encrypt all traffic",
            "To provide wireless connectivity"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 63,
        question: "Which topology connects all devices to a central hub or switch?",
        type: "single",
        options: [
            "Bus",
            "Ring",
            "Star",
            "Mesh"
        ],
        correct: [2],
        category: "Networking"
    },
    {
        id: 64,
        question: "What is the loopback IP address?",
        type: "single",
        options: [
            "0.0.0.0",
            "127.0.0.1",
            "192.168.1.1",
            "255.255.255.255"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 65,
        question: "Which protocol is used for time synchronization?",
        type: "single",
        options: [
            "SNMP",
            "NTP",
            "LDAP",
            "SMB"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 66,
        question: "What port does SMB (Server Message Block) use?",
        type: "single",
        options: [
            "139",
            "445",
            "3389",
            "8080"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 67,
        question: "Which command displays the route packets take to reach a destination?",
        type: "single",
        options: [
            "ping",
            "tracert",
            "ipconfig",
            "nslookup"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 68,
        question: "What is PoE (Power over Ethernet)?",
        type: "single",
        options: [
            "A method to increase network speed",
            "A way to deliver electrical power over Ethernet cables",
            "An encryption protocol",
            "A wireless standard"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 69,
        question: "Which of the following are characteristics of fiber optic cables? (Select all that apply)",
        type: "multiple",
        options: [
            "Immune to EMI",
            "Longer distance than copper",
            "Uses light to transmit data",
            "Cheaper than copper cables"
        ],
        correct: [0, 1, 2],
        category: "Networking"
    },
    {
        id: 70,
        question: "What is the maximum theoretical speed of Gigabit Ethernet?",
        type: "single",
        options: [
            "100 Mbps",
            "1000 Mbps",
            "10 Gbps",
            "100 Gbps"
        ],
        correct: [1],
        category: "Networking"
    },
    {
        id: 71,
        question: "Which protocol is used for remote management of network devices?",
        type: "single",
        options: [
            "SNMP",
            "SMTP",
            "POP3",
            "IMAP"
        ],
        correct: [0],
        category: "Networking"
    },
    {
        id: 72,
        question: "What is VLAN?",
        type: "single",
        options: [
            "Virtual Local Area Network",
            "Very Large Area Network",
            "Variable Link Area Network",
            "Virtual Long Access Network"
        ],
        correct: [0],
        category: "Networking"
    },

    // Hardware Questions (50 questions - 25%)
    {
        id: 73,
        question: "What is the maximum capacity of DDR4 RAM per module?",
        type: "single",
        options: [
            "16 GB",
            "32 GB",
            "64 GB",
            "128 GB"
        ],
        correct: [3],
        category: "Hardware"
    },
    {
        id: 74,
        question: "Which DDR generation operates at 1.2V?",
        type: "single",
        options: [
            "DDR2",
            "DDR3",
            "DDR4",
            "DDR5"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 75,
        question: "What is the standard operating voltage for DDR5 RAM?",
        type: "single",
        options: [
            "1.1V",
            "1.2V",
            "1.35V",
            "1.5V"
        ],
        correct: [0],
        category: "Hardware"
    },
    {
        id: 76,
        question: "Which interface provides the fastest storage performance?",
        type: "single",
        options: [
            "SATA III",
            "M.2 SATA",
            "M.2 NVMe",
            "USB 3.2"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 77,
        question: "What is the maximum transfer speed of SATA III?",
        type: "single",
        options: [
            "300 MB/s",
            "600 MB/s",
            "1000 MB/s",
            "3500 MB/s"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 78,
        question: "Which M.2 form factor is the most common for desktop motherboards?",
        type: "single",
        options: [
            "2242",
            "2260",
            "2280",
            "22110"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 79,
        question: "What is the purpose of thermal paste on a CPU?",
        type: "single",
        options: [
            "To increase clock speed",
            "To improve heat transfer between CPU and heatsink",
            "To protect against static discharge",
            "To secure the CPU to the motherboard"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 80,
        question: "Which Intel CPU socket is used for 12th and 13th generation processors?",
        type: "single",
        options: [
            "LGA 1151",
            "LGA 1200",
            "LGA 1700",
            "LGA 2066"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 81,
        question: "Which AMD socket is used for Ryzen 5000 and 7000 series CPUs?",
        type: "single",
        options: [
            "AM3+",
            "AM4",
            "AM5",
            "TR4"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 82,
        question: "What is the standard ATX motherboard size?",
        type: "single",
        options: [
            "12 x 9.6 inches",
            "9.6 x 9.6 inches",
            "6.7 x 6.7 inches",
            "12 x 13 inches"
        ],
        correct: [0],
        category: "Hardware"
    },
    {
        id: 83,
        question: "What is the size of a Micro-ATX motherboard?",
        type: "single",
        options: [
            "12 x 9.6 inches",
            "9.6 x 9.6 inches",
            "6.7 x 6.7 inches",
            "8.5 x 8.5 inches"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 84,
        question: "What is the size of a Mini-ITX motherboard?",
        type: "single",
        options: [
            "9.6 x 9.6 inches",
            "6.7 x 6.7 inches",
            "8.5 x 8.5 inches",
            "5 x 5 inches"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 85,
        question: "What is the minimum recommended PSU wattage for a system with an RTX 4090?",
        type: "single",
        options: [
            "650W",
            "750W",
            "850W",
            "1000W"
        ],
        correct: [3],
        category: "Hardware"
    },
    {
        id: 86,
        question: "Which PSU certification indicates the highest efficiency?",
        type: "single",
        options: [
            "80 Plus Bronze",
            "80 Plus Gold",
            "80 Plus Platinum",
            "80 Plus Titanium"
        ],
        correct: [3],
        category: "Hardware"
    },
    {
        id: 87,
        question: "What voltage does the 24-pin ATX power connector provide to the motherboard? (Select all that apply)",
        type: "multiple",
        options: [
            "+3.3V",
            "+5V",
            "+12V",
            "+24V"
        ],
        correct: [0, 1, 2],
        category: "Hardware"
    },
    {
        id: 88,
        question: "How many pins does the CPU power connector typically have?",
        type: "single",
        options: [
            "4-pin or 8-pin",
            "6-pin or 8-pin",
            "20-pin or 24-pin",
            "12-pin or 16-pin"
        ],
        correct: [0],
        category: "Hardware"
    },
    {
        id: 89,
        question: "Which PCIe slot generation provides 16 GB/s of bandwidth (x16)?",
        type: "single",
        options: [
            "PCIe 2.0",
            "PCIe 3.0",
            "PCIe 4.0",
            "PCIe 5.0"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 90,
        question: "What is the purpose of RAID 0?",
        type: "single",
        options: [
            "Data redundancy",
            "Performance improvement through striping",
            "Both performance and redundancy",
            "Hot spare functionality"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 91,
        question: "Which RAID level provides mirroring?",
        type: "single",
        options: [
            "RAID 0",
            "RAID 1",
            "RAID 5",
            "RAID 10"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 92,
        question: "What is the minimum number of drives required for RAID 5?",
        type: "single",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 93,
        question: "Which display connector carries both video and audio signals? (Select all that apply)",
        type: "multiple",
        options: [
            "HDMI",
            "DisplayPort",
            "VGA",
            "DVI-D"
        ],
        correct: [0, 1],
        category: "Hardware"
    },
    {
        id: 94,
        question: "What is the maximum resolution supported by DisplayPort 1.4?",
        type: "single",
        options: [
            "1920x1080",
            "2560x1440",
            "3840x2160 (4K)",
            "7680x4320 (8K)"
        ],
        correct: [3],
        category: "Hardware"
    },
    {
        id: 95,
        question: "Which cooling method is most effective for high-performance CPUs?",
        type: "single",
        options: [
            "Stock air cooler",
            "Tower air cooler",
            "All-in-one liquid cooler",
            "Passive cooling"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 96,
        question: "What is the purpose of ECC RAM?",
        type: "single",
        options: [
            "Faster performance",
            "Error detection and correction",
            "Lower power consumption",
            "Higher capacity"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 97,
        question: "Which BIOS mode is required for drives larger than 2TB?",
        type: "single",
        options: [
            "Legacy BIOS",
            "UEFI",
            "CSM",
            "Secure Boot"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 98,
        question: "What does POST stand for?",
        type: "single",
        options: [
            "Power On Self Test",
            "Parallel Operating System Test",
            "Primary Output Signal Test",
            "Programmed Operational System Test"
        ],
        correct: [0],
        category: "Hardware"
    },
    {
        id: 99,
        question: "Which component stores BIOS settings when the computer is powered off?",
        type: "single",
        options: [
            "RAM",
            "CMOS battery",
            "Hard drive",
            "CPU cache"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 100,
        question: "What is the purpose of a KVM switch?",
        type: "single",
        options: [
            "To switch between operating systems",
            "To control multiple computers with one keyboard, video, and mouse",
            "To increase monitor resolution",
            "To convert video signals"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 101,
        question: "Which printer type uses toner cartridges?",
        type: "single",
        options: [
            "Inkjet",
            "Thermal",
            "Laser",
            "Impact"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 102,
        question: "What are the steps in the laser printing process? (In order)",
        type: "single",
        options: [
            "Processing, Charging, Exposing, Developing, Transferring, Fusing, Cleaning",
            "Charging, Processing, Exposing, Developing, Transferring, Fusing, Cleaning",
            "Processing, Exposing, Charging, Developing, Transferring, Fusing, Cleaning",
            "Charging, Exposing, Developing, Transferring, Fusing, Cleaning, Processing"
        ],
        correct: [0],
        category: "Hardware"
    },
    {
        id: 103,
        question: "Which component in a laser printer melts toner onto paper?",
        type: "single",
        options: [
            "Transfer roller",
            "Fuser assembly",
            "Pickup roller",
            "Developer roller"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 104,
        question: "What type of cable is used to connect SATA drives?",
        type: "single",
        options: [
            "7-pin data cable and 15-pin power cable",
            "4-pin Molex",
            "40-pin ribbon cable",
            "80-pin ribbon cable"
        ],
        correct: [0],
        category: "Hardware"
    },
    {
        id: 105,
        question: "Which legacy interface used 40-pin or 80-conductor ribbon cables?",
        type: "single",
        options: [
            "SCSI",
            "IDE/PATA",
            "SATA",
            "eSATA"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 106,
        question: "What is the purpose of a surge protector?",
        type: "single",
        options: [
            "To provide backup power",
            "To protect against voltage spikes",
            "To regulate voltage output",
            "To increase power efficiency"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 107,
        question: "What does a UPS (Uninterruptible Power Supply) provide?",
        type: "single",
        options: [
            "Increased internet speed",
            "Backup battery power and surge protection",
            "Better cooling",
            "Network connectivity"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 108,
        question: "Which component determines the maximum RAM capacity and type supported?",
        type: "single",
        options: [
            "CPU",
            "Power supply",
            "Motherboard chipset",
            "Graphics card"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 109,
        question: "What is the purpose of a heatsink?",
        type: "single",
        options: [
            "To increase performance",
            "To dissipate heat from components",
            "To provide power",
            "To store data"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 110,
        question: "Which USB version introduced the reversible Type-C connector?",
        type: "single",
        options: [
            "USB 2.0",
            "USB 3.0",
            "USB 3.1",
            "USB 4.0"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 111,
        question: "What is the maximum length of a standard USB 2.0 cable?",
        type: "single",
        options: [
            "3 meters",
            "5 meters",
            "10 meters",
            "15 meters"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 112,
        question: "Which graphics card connector provides the most power?",
        type: "single",
        options: [
            "6-pin PCIe",
            "8-pin PCIe",
            "12-pin PCIe",
            "16-pin 12VHPWR"
        ],
        correct: [3],
        category: "Hardware"
    },
    {
        id: 113,
        question: "What is the purpose of dual-channel memory configuration?",
        type: "single",
        options: [
            "To double memory capacity",
            "To improve memory bandwidth and performance",
            "To reduce power consumption",
            "To enable ECC functionality"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 114,
        question: "Which expansion slot is typically used for graphics cards?",
        type: "single",
        options: [
            "PCI",
            "PCIe x1",
            "PCIe x16",
            "AGP"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 115,
        question: "What is the typical rotation speed of a performance hard drive?",
        type: "single",
        options: [
            "5400 RPM",
            "7200 RPM",
            "10000 RPM",
            "15000 RPM"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 116,
        question: "Which technology allows SSDs to maintain performance over time?",
        type: "single",
        options: [
            "TRIM",
            "SMART",
            "NCQ",
            "AHCI"
        ],
        correct: [0],
        category: "Hardware"
    },
    {
        id: 117,
        question: "What is SMART monitoring used for?",
        type: "single",
        options: [
            "Increasing drive speed",
            "Predicting drive failure",
            "Encrypting data",
            "Defragmenting drives"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 118,
        question: "Which component is responsible for rendering graphics?",
        type: "single",
        options: [
            "CPU",
            "RAM",
            "GPU",
            "Motherboard"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 119,
        question: "What is the purpose of a sound card?",
        type: "single",
        options: [
            "To improve graphics quality",
            "To process and output audio signals",
            "To increase network speed",
            "To provide additional USB ports"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 120,
        question: "Which connector type is used for analog audio?",
        type: "single",
        options: [
            "HDMI",
            "DisplayPort",
            "3.5mm TRS jack",
            "USB-C"
        ],
        correct: [2],
        category: "Hardware"
    },
    {
        id: 121,
        question: "What is the purpose of case fans?",
        type: "single",
        options: [
            "To improve aesthetics",
            "To provide airflow and cooling",
            "To reduce noise",
            "To increase performance"
        ],
        correct: [1],
        category: "Hardware"
    },
    {
        id: 122,
        question: "Which form factor is the smallest for desktop motherboards?",
        type: "single",
        options: [
            "ATX",
            "Micro-ATX",
            "Mini-ITX",
            "Nano-ITX"
        ],
        correct: [3],
        category: "Hardware"
    },

    // Virtualization and Cloud Computing Questions (22 questions - 11%)
    {
        id: 123,
        question: "What is a Type 1 hypervisor?",
        type: "single",
        options: [
            "Runs on top of an operating system",
            "Runs directly on hardware (bare metal)",
            "Requires a virtual machine to operate",
            "Only supports one guest OS"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 124,
        question: "Which of the following are Type 1 hypervisors? (Select all that apply)",
        type: "multiple",
        options: [
            "VMware ESXi",
            "Microsoft Hyper-V",
            "VirtualBox",
            "Citrix XenServer"
        ],
        correct: [0, 1, 3],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 125,
        question: "What is a Type 2 hypervisor?",
        type: "single",
        options: [
            "Runs directly on hardware",
            "Runs on top of a host operating system",
            "Only supports Linux guests",
            "Requires dedicated hardware"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 126,
        question: "Which of the following are Type 2 hypervisors? (Select all that apply)",
        type: "multiple",
        options: [
            "VMware Workstation",
            "Oracle VirtualBox",
            "VMware ESXi",
            "Parallels Desktop"
        ],
        correct: [0, 1, 3],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 127,
        question: "What does IaaS stand for?",
        type: "single",
        options: [
            "Internet as a Service",
            "Infrastructure as a Service",
            "Integration as a Service",
            "Information as a Service"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 128,
        question: "What does PaaS stand for?",
        type: "single",
        options: [
            "Platform as a Service",
            "Program as a Service",
            "Processing as a Service",
            "Provision as a Service"
        ],
        correct: [0],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 129,
        question: "What does SaaS stand for?",
        type: "single",
        options: [
            "Security as a Service",
            "Storage as a Service",
            "Software as a Service",
            "System as a Service"
        ],
        correct: [2],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 130,
        question: "Which cloud service model provides the most control over the infrastructure?",
        type: "single",
        options: [
            "SaaS",
            "PaaS",
            "IaaS",
            "DaaS"
        ],
        correct: [2],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 131,
        question: "What is an example of SaaS?",
        type: "single",
        options: [
            "Amazon EC2",
            "Microsoft Azure Virtual Machines",
            "Google Workspace (Gmail, Docs)",
            "AWS Lambda"
        ],
        correct: [2],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 132,
        question: "What is VDI?",
        type: "single",
        options: [
            "Virtual Desktop Infrastructure",
            "Virtual Data Integration",
            "Variable Display Interface",
            "Video Display Input"
        ],
        correct: [0],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 133,
        question: "What are the minimum requirements for client-side virtualization? (Select all that apply)",
        type: "multiple",
        options: [
            "CPU with virtualization extensions (VT-x/AMD-V)",
            "Sufficient RAM for host and guest OS",
            "Dedicated graphics card",
            "SSD storage"
        ],
        correct: [0, 1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 134,
        question: "What is the purpose of CPU virtualization extensions (Intel VT-x/AMD-V)?",
        type: "single",
        options: [
            "To increase CPU clock speed",
            "To enable hardware-assisted virtualization",
            "To improve graphics performance",
            "To reduce power consumption"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 135,
        question: "What is a cloud deployment model where resources are shared among multiple organizations?",
        type: "single",
        options: [
            "Public cloud",
            "Private cloud",
            "Hybrid cloud",
            "Community cloud"
        ],
        correct: [3],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 136,
        question: "Which cloud deployment model combines on-premises infrastructure with cloud services?",
        type: "single",
        options: [
            "Public cloud",
            "Private cloud",
            "Hybrid cloud",
            "Community cloud"
        ],
        correct: [2],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 137,
        question: "What is the primary benefit of virtualization?",
        type: "single",
        options: [
            "Increased hardware costs",
            "Resource consolidation and efficiency",
            "Slower performance",
            "More complex management"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 138,
        question: "What is a snapshot in virtualization?",
        type: "single",
        options: [
            "A screenshot of the VM",
            "A point-in-time copy of the VM's state",
            "A network connection",
            "A performance benchmark"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 139,
        question: "What is resource pooling in cloud computing?",
        type: "single",
        options: [
            "Combining multiple users' data",
            "Sharing computing resources among multiple consumers",
            "Storing data in multiple locations",
            "Encrypting all cloud data"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 140,
        question: "What does elasticity mean in cloud computing?",
        type: "single",
        options: [
            "The ability to stretch network cables",
            "The ability to scale resources up or down as needed",
            "The flexibility of storage media",
            "The speed of data transfer"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 141,
        question: "What is measured service in cloud computing?",
        type: "single",
        options: [
            "Measuring network speed",
            "Monitoring and controlling resource usage for billing",
            "Measuring server temperatures",
            "Calculating storage space"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 142,
        question: "What is the purpose of a virtual switch?",
        type: "single",
        options: [
            "To provide physical network connectivity",
            "To connect virtual machines to networks",
            "To increase internet speed",
            "To encrypt network traffic"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 143,
        question: "What is live migration in virtualization?",
        type: "single",
        options: [
            "Moving physical servers",
            "Moving a running VM from one host to another without downtime",
            "Copying files between VMs",
            "Updating the hypervisor"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },
    {
        id: 144,
        question: "What is a container in cloud computing?",
        type: "single",
        options: [
            "A physical storage device",
            "A lightweight, isolated application environment",
            "A type of virtual machine",
            "A cloud storage service"
        ],
        correct: [1],
        category: "Virtualization and Cloud Computing"
    },

    // Hardware and Network Troubleshooting Questions (56 questions - 28%)
    {
        id: 145,
        question: "What is the first step in the troubleshooting methodology?",
        type: "single",
        options: [
            "Test the theory",
            "Identify the problem",
            "Establish a plan of action",
            "Document findings"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 146,
        question: "A computer emits one long beep followed by two short beeps during POST. What does this typically indicate?",
        type: "single",
        options: [
            "RAM failure",
            "Video card failure",
            "CPU failure",
            "Power supply failure"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 147,
        question: "A user reports their computer won't turn on. What should you check first?",
        type: "single",
        options: [
            "Replace the motherboard",
            "Check power connections and wall outlet",
            "Replace the CPU",
            "Reinstall the operating system"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 148,
        question: "What does a continuous beep during POST usually indicate?",
        type: "single",
        options: [
            "Hard drive failure",
            "Power supply failure",
            "RAM not detected or seated improperly",
            "Successful POST"
        ],
        correct: [2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 149,
        question: "A computer displays 'No boot device found'. What are the likely causes? (Select all that apply)",
        type: "multiple",
        options: [
            "Failed hard drive",
            "Incorrect boot order in BIOS",
            "Loose SATA cable",
            "Bad RAM"
        ],
        correct: [0, 1, 2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 150,
        question: "What does BSOD stand for?",
        type: "single",
        options: [
            "Basic System Operational Display",
            "Blue Screen of Death",
            "Boot System Operating Device",
            "Binary System Output Data"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 151,
        question: "What is a common cause of random system reboots?",
        type: "single",
        options: [
            "Overheating CPU",
            "Too much RAM",
            "Fast internet connection",
            "New software installation"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 152,
        question: "A laptop screen is very dim. What is the most likely cause?",
        type: "single",
        options: [
            "Failed GPU",
            "Failed inverter or backlight",
            "Loose HDMI cable",
            "Bad RAM"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 153,
        question: "A user reports horizontal lines on their display. What component is likely failing?",
        type: "single",
        options: [
            "Hard drive",
            "RAM",
            "Display panel or GPU",
            "Power supply"
        ],
        correct: [2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 154,
        question: "What tool is used to test power supply voltage outputs?",
        type: "single",
        options: [
            "Cable tester",
            "Multimeter",
            "Loopback plug",
            "Tone generator"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 155,
        question: "A computer won't boot and displays a 'CMOS checksum error'. What is the likely solution?",
        type: "single",
        options: [
            "Replace RAM",
            "Replace CMOS battery",
            "Replace hard drive",
            "Reinstall Windows"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 156,
        question: "What does POST card do?",
        type: "single",
        options: [
            "Tests network connectivity",
            "Displays POST error codes for troubleshooting",
            "Measures power supply output",
            "Tests RAM modules"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 157,
        question: "A printer is displaying 'Paper Jam' but there is no paper stuck. What should you do?",
        type: "single",
        options: [
            "Replace the printer",
            "Clean the paper sensors",
            "Update the driver",
            "Restart the computer"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 158,
        question: "What causes ghosting in laser printers?",
        type: "single",
        options: [
            "Low toner",
            "Dirty or worn drum",
            "Paper jam",
            "Network connectivity issue"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 159,
        question: "What causes vertical lines on printed pages from a laser printer?",
        type: "single",
        options: [
            "Low ink",
            "Scratched or dirty drum",
            "Paper type",
            "Network issue"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 160,
        question: "A laser printer produces faded prints. What are the likely causes? (Select all that apply)",
        type: "multiple",
        options: [
            "Low toner",
            "Worn drum",
            "Incorrect paper type setting",
            "Network congestion"
        ],
        correct: [0, 1, 2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 161,
        question: "What should you do if toner smudges off the paper easily?",
        type: "single",
        options: [
            "Use different paper",
            "Replace the toner cartridge",
            "Replace the fuser assembly",
            "Clean the printer heads"
        ],
        correct: [2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 162,
        question: "A user can't connect to the internet but can access local network resources. What is the likely issue?",
        type: "single",
        options: [
            "Bad network cable",
            "Failed NIC",
            "Gateway or DNS issue",
            "Bad RAM"
        ],
        correct: [2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 163,
        question: "What does an APIPA address (169.254.x.x) indicate?",
        type: "single",
        options: [
            "Successful DHCP assignment",
            "Failed to obtain IP address from DHCP server",
            "Static IP configuration",
            "DNS server failure"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 164,
        question: "A user can ping the default gateway but cannot browse websites. What is the likely issue?",
        type: "single",
        options: [
            "Network cable failure",
            "DNS server issue",
            "NIC failure",
            "Default gateway failure"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 165,
        question: "What command would you use to test DNS resolution?",
        type: "single",
        options: [
            "ping",
            "ipconfig",
            "nslookup",
            "tracert"
        ],
        correct: [2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 166,
        question: "What command releases and renews DHCP IP address on Windows?",
        type: "single",
        options: [
            "ipconfig /release and ipconfig /renew",
            "ifconfig release and ifconfig renew",
            "dhcp /release and dhcp /renew",
            "netsh release and netsh renew"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 167,
        question: "What does the command 'ipconfig /flushdns' do?",
        type: "single",
        options: [
            "Releases IP address",
            "Clears the DNS resolver cache",
            "Displays IP configuration",
            "Renews DHCP lease"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 168,
        question: "A workstation has intermittent network connectivity. What tool can help identify the issue?",
        type: "single",
        options: [
            "Multimeter",
            "Cable tester",
            "POST card",
            "Thermal paste"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 169,
        question: "What is the maximum acceptable ping time for good network performance?",
        type: "single",
        options: [
            "Less than 10ms",
            "Less than 50ms",
            "Less than 100ms",
            "Less than 1000ms"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 170,
        question: "A computer is running very slowly. What should you check first? (Select all that apply)",
        type: "multiple",
        options: [
            "Task Manager for high CPU/RAM usage",
            "Disk space availability",
            "Malware/virus infection",
            "Monitor refresh rate"
        ],
        correct: [0, 1, 2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 171,
        question: "What does high disk usage (100%) typically indicate?",
        type: "single",
        options: [
            "Failing hard drive or excessive background processes",
            "Good performance",
            "Network issue",
            "GPU failure"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 172,
        question: "A computer crashes with error messages about memory. What should you do?",
        type: "single",
        options: [
            "Replace the power supply",
            "Run memory diagnostic tool (memtest)",
            "Reinstall Windows",
            "Replace the hard drive"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 173,
        question: "What is the purpose of Safe Mode?",
        type: "single",
        options: [
            "To increase performance",
            "To boot with minimal drivers and services for troubleshooting",
            "To update Windows",
            "To create backups"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 174,
        question: "A mobile device won't charge. What should you check? (Select all that apply)",
        type: "multiple",
        options: [
            "Charging cable and adapter",
            "Charging port for debris",
            "Battery health",
            "Screen brightness"
        ],
        correct: [0, 1, 2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 175,
        question: "What causes a mobile device to overheat?",
        type: "single",
        options: [
            "Too many apps running or intensive tasks",
            "Low battery",
            "Airplane mode",
            "Wi-Fi connectivity"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 176,
        question: "A touchscreen is unresponsive. What is the first troubleshooting step?",
        type: "single",
        options: [
            "Replace the screen",
            "Clean the screen and restart the device",
            "Update the OS",
            "Factory reset"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 177,
        question: "What is the purpose of a loopback plug?",
        type: "single",
        options: [
            "To extend cable length",
            "To test network port functionality",
            "To increase network speed",
            "To connect two computers directly"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 178,
        question: "A laptop keyboard has several keys that don't work. What is the likely solution?",
        type: "single",
        options: [
            "Clean the keyboard or replace it",
            "Update BIOS",
            "Replace RAM",
            "Reinstall Windows"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 179,
        question: "What causes a clicking sound from a hard drive?",
        type: "single",
        options: [
            "Normal operation",
            "Mechanical failure (head crash)",
            "Software issue",
            "Power supply problem"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 180,
        question: "What should you do immediately if a hard drive is making clicking sounds?",
        type: "single",
        options: [
            "Continue using it",
            "Power off and backup data if possible",
            "Format the drive",
            "Run defragmentation"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 181,
        question: "A computer won't recognize a USB device. What should you try? (Select all that apply)",
        type: "multiple",
        options: [
            "Try different USB ports",
            "Check Device Manager for driver issues",
            "Test device on another computer",
            "Replace motherboard"
        ],
        correct: [0, 1, 2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 182,
        question: "What does a solid orange/amber light on a NIC indicate?",
        type: "single",
        options: [
            "Active data transmission",
            "Network connection at reduced speed (10/100 Mbps)",
            "No connection",
            "Gigabit connection"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 183,
        question: "What does a green light on a NIC indicate?",
        type: "single",
        options: [
            "No connection",
            "Active connection at full speed",
            "Connection error",
            "Reduced speed"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 184,
        question: "A Wi-Fi connection keeps dropping. What should you check? (Select all that apply)",
        type: "multiple",
        options: [
            "Signal strength and interference",
            "Router firmware updates",
            "Wireless adapter driver updates",
            "Hard drive space"
        ],
        correct: [0, 1, 2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 185,
        question: "What is channel overlap in Wi-Fi networks?",
        type: "single",
        options: [
            "When multiple networks use overlapping frequency channels causing interference",
            "When cables overlap",
            "When IP addresses overlap",
            "When passwords overlap"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 186,
        question: "Which non-overlapping channels should be used for 2.4 GHz Wi-Fi?",
        type: "single",
        options: [
            "1, 6, 11",
            "1, 2, 3",
            "5, 10, 15",
            "All channels"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 187,
        question: "A projector displays 'No Signal'. What should you check?",
        type: "single",
        options: [
            "Replace the projector",
            "Check cable connections and input source selection",
            "Replace the bulb",
            "Update drivers"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 188,
        question: "What is a common cause of distorted or incorrect colors on a monitor?",
        type: "single",
        options: [
            "Low RAM",
            "Loose or damaged video cable",
            "Slow internet",
            "Full hard drive"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 189,
        question: "A computer beeps three times on startup and won't boot. What is the likely issue?",
        type: "single",
        options: [
            "Keyboard error",
            "RAM failure",
            "Hard drive failure",
            "Successful POST"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 190,
        question: "What is the last step in the troubleshooting methodology?",
        type: "single",
        options: [
            "Identify the problem",
            "Test the theory",
            "Document findings and actions",
            "Establish a plan of action"
        ],
        correct: [2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 191,
        question: "A user reports their laptop battery drains quickly. What should you check?",
        type: "single",
        options: [
            "Battery health and power settings",
            "Hard drive space",
            "Network speed",
            "Monitor brightness only"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 192,
        question: "What is a symptom of a failing power supply?",
        type: "single",
        options: [
            "Random shutdowns and reboots",
            "Slow internet",
            "Blue screen errors only",
            "Print quality issues"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 193,
        question: "A computer displays a message 'Operating system not found'. What are possible causes? (Select all that apply)",
        type: "multiple",
        options: [
            "Failed boot drive",
            "Corrupted bootloader",
            "Incorrect boot order",
            "Bad RAM"
        ],
        correct: [0, 1, 2],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 194,
        question: "What does burning smell from a computer indicate?",
        type: "single",
        options: [
            "Normal operation",
            "Component failure (power supply, capacitor, etc.)",
            "Dust accumulation",
            "Software issue"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 195,
        question: "What should you do if you smell burning from a computer?",
        type: "single",
        options: [
            "Continue working",
            "Immediately power off and unplug",
            "Install updates",
            "Clean the fans"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 196,
        question: "A monitor displays 'Out of Range' error. What does this mean?",
        type: "single",
        options: [
            "Monitor is broken",
            "Resolution or refresh rate exceeds monitor capabilities",
            "Cable is too long",
            "Network issue"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 197,
        question: "What is a common cause of grinding noise from a computer?",
        type: "single",
        options: [
            "RAM failure",
            "Failing hard drive or fan bearing",
            "GPU overheating",
            "Software corruption"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 198,
        question: "A newly installed RAM module is not recognized. What should you check?",
        type: "single",
        options: [
            "RAM is properly seated and compatible",
            "Internet connection",
            "Monitor settings",
            "Keyboard functionality"
        ],
        correct: [0],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 199,
        question: "What does Limited or No Connectivity mean on a Windows network connection?",
        type: "single",
        options: [
            "Perfect connection",
            "Connected to network but no internet access",
            "No network adapter installed",
            "Wireless disabled"
        ],
        correct: [1],
        category: "Hardware and Network Troubleshooting"
    },
    {
        id: 200,
        question: "A printer prints blank pages. What are possible causes? (Select all that apply)",
        type: "multiple",
        options: [
            "Empty ink/toner cartridge",
            "Printhead clog (inkjet)",
            "Protective tape still on cartridge",
            "Paper type"
        ],
        correct: [0, 1, 2],
        category: "Hardware and Network Troubleshooting"
    }
];