// Cisco ENCOR 350-401 v1.2 Exam Topics Configuration
const examTopics = {
    'Architecture': {
        name: 'Architecture',
        description: 'Enterprise network design, wireless, SD-Access, SD-WAN, QoS',
        weight: 15
    },
    'Virtualization': {
        name: 'Virtualization',
        description: 'Device and network virtualization, VRF, GRE, IPsec',
        weight: 10
    },
    'Infrastructure': {
        name: 'Infrastructure',
        description: 'Layer 2/3, WLAN, IP services, network services',
        weight: 30
    },
    'Network Assurance': {
        name: 'Network Assurance',
        description: 'Network diagnostics, SNMP, Syslog, NetFlow, Cisco DNA Center',
        weight: 10
    },
    'Security': {
        name: 'Security',
        description: 'Network security, wireless security, secure access, device security',
        weight: 20
    },
    'Automation': {
        name: 'Automation',
        description: 'Automation tools, REST APIs, JSON, YAML, Python, Ansible',
        weight: 15
    }
};

const quizQuestions = [
    // Architecture Questions (30 questions)
    {
        id: 1,
        question: "What is the primary benefit of implementing a three-tier hierarchical network design in an enterprise environment?",
        type: "single",
        options: [
            "Reduced hardware costs",
            "Scalability, modularity, and resiliency",
            "Simplified IP addressing",
            "Elimination of routing protocols"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 2,
        question: "Which Cisco SD-Access component is responsible for mapping endpoints to their location and providing context-based policies?",
        type: "single",
        options: [
            "Cisco DNA Center",
            "Fabric Edge Node",
            "Fabric Border Node",
            "Identity Services Engine (ISE)"
        ],
        correct: [3],
        category: "Architecture"
    },
    {
        id: 3,
        question: "In a Cisco SD-WAN architecture, which component is responsible for orchestration and centralized management?",
        type: "single",
        options: [
            "vEdge router",
            "vSmart controller",
            "vManage NMS",
            "vBond orchestrator"
        ],
        correct: [2],
        category: "Architecture"
    },
    {
        id: 4,
        question: "Which QoS model provides per-flow guarantees and requires explicit signaling?",
        type: "single",
        options: [
            "Best Effort",
            "Integrated Services (IntServ)",
            "Differentiated Services (DiffServ)",
            "Class-Based Weighted Fair Queuing"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 5,
        question: "What are the main functions of the Cisco DNA Center in an SD-Access deployment? (Choose two)",
        type: "multiple",
        options: [
            "Policy-based automation",
            "Direct packet forwarding",
            "Assurance and analytics",
            "Layer 2 switching"
        ],
        correct: [0, 2],
        category: "Architecture"
    },
    {
        id: 6,
        question: "Which wireless architecture centralizes the data plane and control plane?",
        type: "single",
        options: [
            "Autonomous AP",
            "FlexConnect",
            "Local Mode with WLC",
            "Cloud-based management"
        ],
        correct: [2],
        category: "Architecture"
    },
    {
        id: 7,
        question: "In QoS classification, which DSCP value corresponds to Expedited Forwarding (EF) for voice traffic?",
        type: "single",
        options: [
            "0",
            "26",
            "34",
            "46"
        ],
        correct: [3],
        category: "Architecture"
    },
    {
        id: 8,
        question: "What is the role of the vBond orchestrator in Cisco SD-WAN?",
        type: "single",
        options: [
            "Policy enforcement",
            "Initial authentication and orchestration of vEdge routers",
            "Data plane encryption",
            "Application-aware routing"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 9,
        question: "Which SD-Access fabric roles are responsible for connecting external networks? (Choose two)",
        type: "multiple",
        options: [
            "Fabric Edge Node",
            "Fabric Border Node",
            "Fabric Control Plane Node",
            "Intermediate Node"
        ],
        correct: [1, 2],
        category: "Architecture"
    },
    {
        id: 10,
        question: "What is the primary purpose of traffic shaping in QoS?",
        type: "single",
        options: [
            "Dropping excess packets immediately",
            "Buffering excess traffic to smooth out bursts",
            "Prioritizing real-time traffic",
            "Compressing packet headers"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 11,
        question: "In a spine-leaf architecture, which statement is correct?",
        type: "single",
        options: [
            "Leaf switches connect to other leaf switches",
            "Each leaf switch connects to every spine switch",
            "Spine switches handle all end-user connections",
            "Maximum two hops between any two spine switches"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 12,
        question: "Which QoS mechanism is used to prevent a single traffic flow from monopolizing bandwidth?",
        type: "single",
        options: [
            "Traffic shaping",
            "Policing",
            "Weighted Fair Queuing (WFQ)",
            "Priority Queuing (PQ)"
        ],
        correct: [2],
        category: "Architecture"
    },
    {
        id: 13,
        question: "What transport protocol does VXLAN use for encapsulation in SD-Access fabric?",
        type: "single",
        options: [
            "TCP",
            "UDP",
            "GRE",
            "IPsec"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 14,
        question: "Which IEEE standard defines Wi-Fi 6?",
        type: "single",
        options: [
            "802.11n",
            "802.11ac",
            "802.11ax",
            "802.11ad"
        ],
        correct: [2],
        category: "Architecture"
    },
    {
        id: 15,
        question: "What are key benefits of implementing SD-WAN? (Choose two)",
        type: "multiple",
        options: [
            "Application-aware routing",
            "Reduced need for routing protocols",
            "Centralized management and orchestration",
            "Elimination of encryption overhead"
        ],
        correct: [0, 2],
        category: "Architecture"
    },
    {
        id: 16,
        question: "In QoS, what is the difference between policing and shaping?",
        type: "single",
        options: [
            "Policing buffers excess traffic; shaping drops it",
            "Policing drops excess traffic; shaping buffers it",
            "Policing is used on ingress only; shaping on egress only",
            "There is no difference"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 17,
        question: "Which Cisco wireless deployment mode allows local switching of data traffic at branch sites while maintaining central management?",
        type: "single",
        options: [
            "Local Mode",
            "FlexConnect",
            "Sniffer Mode",
            "Monitor Mode"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 18,
        question: "What is the purpose of LISP in Cisco SD-Access fabric?",
        type: "single",
        options: [
            "Encrypt data traffic",
            "Separate endpoint identity from location",
            "Provide QoS classification",
            "Manage wireless controllers"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 19,
        question: "Which Cisco SD-WAN components participate in the control plane? (Choose two)",
        type: "multiple",
        options: [
            "vEdge router",
            "vManage NMS",
            "vSmart controller",
            "Physical WAN router"
        ],
        correct: [0, 2],
        category: "Architecture"
    },
    {
        id: 20,
        question: "What is the recommended DSCP marking for AF41 traffic class?",
        type: "single",
        options: [
            "26",
            "34",
            "46",
            "10"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 21,
        question: "In a collapsed core design, which layers are combined?",
        type: "single",
        options: [
            "Access and Distribution",
            "Distribution and Core",
            "Access and Core",
            "All three layers"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 22,
        question: "Which wireless standard provides the highest theoretical maximum throughput?",
        type: "single",
        options: [
            "802.11n",
            "802.11ac Wave 1",
            "802.11ac Wave 2",
            "802.11ax"
        ],
        correct: [3],
        category: "Architecture"
    },
    {
        id: 23,
        question: "What is the default UDP port used by VXLAN?",
        type: "single",
        options: [
            "4789",
            "4790",
            "8472",
            "6633"
        ],
        correct: [0],
        category: "Architecture"
    },
    {
        id: 24,
        question: "Which QoS queuing method services the high-priority queue until empty before servicing lower-priority queues?",
        type: "single",
        options: [
            "Weighted Fair Queuing",
            "Class-Based Weighted Fair Queuing",
            "Low Latency Queuing",
            "First In First Out"
        ],
        correct: [2],
        category: "Architecture"
    },
    {
        id: 25,
        question: "What are characteristics of the underlay network in SD-Access? (Choose two)",
        type: "multiple",
        options: [
            "Provides IP connectivity between fabric nodes",
            "Handles endpoint-to-endpoint encryption",
            "Can use IS-IS or OSPF for routing",
            "Manages user identity policies"
        ],
        correct: [0, 2],
        category: "Architecture"
    },
    {
        id: 26,
        question: "Which Cisco DNA Center feature provides network health monitoring and issue detection?",
        type: "single",
        options: [
            "Design",
            "Policy",
            "Provision",
            "Assurance"
        ],
        correct: [3],
        category: "Architecture"
    },
    {
        id: 27,
        question: "In QoS trust boundaries, where should classification and marking ideally occur?",
        type: "single",
        options: [
            "Core layer",
            "Distribution layer",
            "As close to the source as possible",
            "At the Internet edge"
        ],
        correct: [2],
        category: "Architecture"
    },
    {
        id: 28,
        question: "Which technology does Cisco SD-Access use for segmentation?",
        type: "single",
        options: [
            "Traditional VLANs",
            "Virtual Networks (VNs) mapped to VRFs",
            "Access Control Lists",
            "Port-based isolation"
        ],
        correct: [1],
        category: "Architecture"
    },
    {
        id: 29,
        question: "What is MU-MIMO and which wireless standards support it? (Choose two)",
        type: "multiple",
        options: [
            "Multi-User Multiple Input Multiple Output",
            "802.11ac Wave 2",
            "802.11n",
            "802.11ax"
        ],
        correct: [0, 1, 3],
        category: "Architecture"
    },
    {
        id: 30,
        question: "Which Cisco SD-WAN transport options are supported? (Choose two)",
        type: "multiple",
        options: [
            "MPLS",
            "Internet (Broadband)",
            "Token Ring",
            "Frame Relay"
        ],
        correct: [0, 1],
        category: "Architecture"
    },

    // Virtualization Questions (20 questions)
    {
        id: 31,
        question: "What is the primary purpose of VRF (Virtual Routing and Forwarding)?",
        type: "single",
        options: [
            "Increase routing table size",
            "Create multiple routing table instances on a single router",
            "Provide encryption for routing updates",
            "Load balance between multiple paths"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 32,
        question: "Which command creates a VRF instance named CUSTOMER_A?",
        type: "single",
        options: [
            "vrf definition CUSTOMER_A",
            "ip vrf CUSTOMER_A",
            "vrf instance CUSTOMER_A",
            "Both A and B"
        ],
        correct: [3],
        category: "Virtualization"
    },
    {
        id: 33,
        question: "What protocol number does GRE use in the IP header?",
        type: "single",
        options: [
            "47",
            "50",
            "51",
            "89"
        ],
        correct: [0],
        category: "Virtualization"
    },
    {
        id: 34,
        question: "Which IPsec protocol provides authentication, integrity, and confidentiality?",
        type: "single",
        options: [
            "AH (Authentication Header)",
            "ESP (Encapsulating Security Payload)",
            "IKE (Internet Key Exchange)",
            "ISAKMP"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 35,
        question: "What are the two IPsec modes? (Choose two)",
        type: "multiple",
        options: [
            "Transport mode",
            "Tunnel mode",
            "Hybrid mode",
            "Transparent mode"
        ],
        correct: [0, 1],
        category: "Virtualization"
    },
    {
        id: 36,
        question: "In VRF-Lite, what is required on interfaces to assign them to a VRF?",
        type: "single",
        options: [
            "vrf forwarding command",
            "ip vrf forwarding command",
            "route-target command",
            "rd command"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 37,
        question: "Which GRE feature allows a single GRE tunnel to support multiple passenger protocols?",
        type: "single",
        options: [
            "GRE multipoint",
            "GRE keepalives",
            "Protocol-independent encapsulation",
            "GRE sequencing"
        ],
        correct: [2],
        category: "Virtualization"
    },
    {
        id: 38,
        question: "What is the default IKE version used in modern IPsec VPN implementations?",
        type: "single",
        options: [
            "IKEv1",
            "IKEv2",
            "IKEv3",
            "Both IKEv1 and IKEv2 equally"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 39,
        question: "Which command shows the routing table for a specific VRF?",
        type: "single",
        options: [
            "show ip route",
            "show ip route vrf VRF_NAME",
            "show vrf route VRF_NAME",
            "show route VRF_NAME"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 40,
        question: "What are characteristics of GRE tunnels? (Choose two)",
        type: "multiple",
        options: [
            "Provides encryption by default",
            "Adds 24 bytes of overhead",
            "Supports multicast traffic",
            "Provides automatic authentication"
        ],
        correct: [1, 2],
        category: "Virtualization"
    },
    {
        id: 41,
        question: "Which IPsec component is responsible for key exchange and management?",
        type: "single",
        options: [
            "ESP",
            "AH",
            "IKE",
            "ISAKMP"
        ],
        correct: [2],
        category: "Virtualization"
    },
    {
        id: 42,
        question: "In VRF configuration, what does the 'rd' parameter specify?",
        type: "single",
        options: [
            "Routing Domain",
            "Route Distinguisher",
            "Redundancy Descriptor",
            "Route Distribution"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 43,
        question: "What is the main limitation of GRE tunnels without IPsec?",
        type: "single",
        options: [
            "Cannot transport IPv6",
            "No inherent security or encryption",
            "Limited to point-to-point only",
            "Maximum 1500 byte MTU"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 44,
        question: "Which IPsec transform set parameter provides the strongest encryption?",
        type: "single",
        options: [
            "esp-des",
            "esp-3des",
            "esp-aes",
            "esp-aes 256"
        ],
        correct: [3],
        category: "Virtualization"
    },
    {
        id: 45,
        question: "How can you verify that an interface is assigned to a VRF? (Choose two)",
        type: "multiple",
        options: [
            "show ip interface brief",
            "show ip vrf interfaces",
            "show vrf detail",
            "show ip protocols"
        ],
        correct: [1, 2],
        category: "Virtualization"
    },
    {
        id: 46,
        question: "What technology allows DMVPN to dynamically create tunnels between spoke sites?",
        type: "single",
        options: [
            "GRE",
            "NHRP (Next Hop Resolution Protocol)",
            "IPsec",
            "mGRE"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 47,
        question: "Which command enables GRE keepalives on a tunnel interface?",
        type: "single",
        options: [
            "tunnel keepalive",
            "keepalive 10 3",
            "tunnel keepalive 10 3",
            "gre keepalive enable"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 48,
        question: "In IPsec, what is the purpose of Perfect Forward Secrecy (PFS)?",
        type: "single",
        options: [
            "Faster encryption processing",
            "Ensures each new key is unrelated to previous keys",
            "Reduces CPU overhead",
            "Enables hardware acceleration"
        ],
        correct: [1],
        category: "Virtualization"
    },
    {
        id: 49,
        question: "What must match on both ends of an IPsec tunnel? (Choose two)",
        type: "multiple",
        options: [
            "Transform set",
            "Interface IP addresses",
            "Crypto ACL (interesting traffic)",
            "Router hostname"
        ],
        correct: [0, 2],
        category: "Virtualization"
    },
    {
        id: 50,
        question: "Which virtualization technology allows multiple tenants to share the same physical infrastructure while maintaining logical separation?",
        type: "single",
        options: [
            "VLAN",
            "VRF",
            "VPN",
            "VXLAN"
        ],
        correct: [1],
        category: "Virtualization"
    },

    // Infrastructure Questions (60 questions)
    {
        id: 51,
        question: "Which OSPF LSA type describes router links within an area?",
        type: "single",
        options: [
            "Type 1 (Router LSA)",
            "Type 2 (Network LSA)",
            "Type 3 (Summary LSA)",
            "Type 5 (External LSA)"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 52,
        question: "What is the default administrative distance of EIGRP internal routes?",
        type: "single",
        options: [
            "90",
            "100",
            "110",
            "170"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 53,
        question: "Which BGP attribute is considered first in the path selection algorithm?",
        type: "single",
        options: [
            "AS_PATH",
            "LOCAL_PREF",
            "Weight",
            "MED"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 54,
        question: "What is the default hello interval for OSPF on broadcast networks?",
        type: "single",
        options: [
            "5 seconds",
            "10 seconds",
            "30 seconds",
            "40 seconds"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 55,
        question: "Which EIGRP metric components are used by default? (Choose two)",
        type: "multiple",
        options: [
            "Bandwidth",
            "Delay",
            "Load",
            "Reliability"
        ],
        correct: [0, 1],
        category: "Infrastructure"
    },
    {
        id: 56,
        question: "In Spanning Tree Protocol, what is the default bridge priority value?",
        type: "single",
        options: [
            "0",
            "4096",
            "32768",
            "65535"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 57,
        question: "Which EtherChannel protocol is Cisco proprietary?",
        type: "single",
        options: [
            "LACP",
            "PAgP",
            "UDLD",
            "VTP"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 58,
        question: "What is the native VLAN ID by default on Cisco switches?",
        type: "single",
        options: [
            "0",
            "1",
            "99",
            "1002"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 59,
        question: "Which HSRP state indicates that a router is the active forwarder?",
        type: "single",
        options: [
            "Speak",
            "Standby",
            "Active",
            "Listen"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 60,
        question: "What BGP attribute is used to influence inbound traffic from other autonomous systems?",
        type: "single",
        options: [
            "Weight",
            "LOCAL_PREF",
            "AS_PATH prepending",
            "MED"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 61,
        question: "Which OSPF network type does not elect a DR/BDR?",
        type: "single",
        options: [
            "Broadcast",
            "Point-to-Point",
            "Non-Broadcast",
            "Point-to-Multipoint"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 62,
        question: "What is the default VRRP priority?",
        type: "single",
        options: [
            "0",
            "100",
            "110",
            "255"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 63,
        question: "Which EIGRP packet type is used for reliable delivery of routing information?",
        type: "single",
        options: [
            "Hello",
            "Update",
            "Query",
            "ACK"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 64,
        question: "What are valid Spanning Tree port states? (Choose two)",
        type: "multiple",
        options: [
            "Blocking",
            "Listening",
            "Learning",
            "Sending"
        ],
        correct: [1, 2],
        category: "Infrastructure"
    },
    {
        id: 65,
        question: "Which command configures an interface as an 802.1Q trunk?",
        type: "single",
        options: [
            "switchport mode access",
            "switchport mode trunk",
            "switchport trunk encapsulation dot1q",
            "switchport mode dynamic"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 66,
        question: "What is the LACP mode that passively waits for negotiation?",
        type: "single",
        options: [
            "Active",
            "Passive",
            "On",
            "Auto"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 67,
        question: "Which BGP message type is used to establish a neighbor relationship?",
        type: "single",
        options: [
            "Open",
            "Update",
            "Keepalive",
            "Notification"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 68,
        question: "In OSPF, which LSA type is generated by an ABR to advertise routes into a stub area?",
        type: "single",
        options: [
            "Type 1",
            "Type 3",
            "Type 4",
            "Type 5"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 69,
        question: "What is the default HSRP version used on Cisco routers?",
        type: "single",
        options: [
            "Version 0",
            "Version 1",
            "Version 2",
            "Version 3"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 70,
        question: "Which EIGRP successor route characteristic is correct?",
        type: "single",
        options: [
            "Backup route in topology table",
            "Best route installed in routing table",
            "Route with highest feasible distance",
            "Route advertised by all neighbors"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 71,
        question: "What are characteristics of Rapid PVST+? (Choose two)",
        type: "multiple",
        options: [
            "Backward compatible with 802.1D",
            "Uses proposal/agreement mechanism",
            "Slower convergence than PVST+",
            "IEEE standard 802.1w"
        ],
        correct: [1, 3],
        category: "Infrastructure"
    },
    {
        id: 72,
        question: "Which DTP mode allows a port to become a trunk only if the neighboring port actively negotiates?",
        type: "single",
        options: [
            "Dynamic Auto",
            "Dynamic Desirable",
            "Trunk",
            "Access"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 73,
        question: "What is the multicast address used by GLBP?",
        type: "single",
        options: [
            "224.0.0.2",
            "224.0.0.18",
            "224.0.0.102",
            "224.0.1.39"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 74,
        question: "In BGP, what does the 'next-hop-self' command accomplish?",
        type: "single",
        options: [
            "Changes the next-hop attribute to the router's own address",
            "Forces all BGP updates to use the default route",
            "Prevents route advertisements",
            "Enables EBGP multihop"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 75,
        question: "Which OSPF area type blocks external LSAs but allows summary LSAs?",
        type: "single",
        options: [
            "Backbone area",
            "Stub area",
            "Totally stubby area",
            "Not-so-stubby area (NSSA)"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 76,
        question: "What is the EIGRP feasible distance?",
        type: "single",
        options: [
            "The metric advertised by a neighbor",
            "The best metric to reach a destination",
            "The metric through the successor route",
            "The bandwidth value of the path"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 77,
        question: "Which MST configuration parameters must match for switches to be in the same MST region? (Choose two)",
        type: "multiple",
        options: [
            "Region name",
            "Revision number",
            "Root bridge priority",
            "Hello timer"
        ],
        correct: [0, 1],
        category: "Infrastructure"
    },
    {
        id: 78,
        question: "What is the maximum number of equal-cost paths EIGRP supports by default?",
        type: "single",
        options: [
            "2",
            "4",
            "8",
            "16"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 79,
        question: "Which protocol prevents Layer 2 loops in a Layer 2 network?",
        type: "single",
        options: [
            "VTP",
            "DTP",
            "STP",
            "CDP"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 80,
        question: "In BGP confederations, what is the purpose of sub-autonomous systems?",
        type: "single",
        options: [
            "Replace IBGP with EBGP",
            "Reduce the IBGP full-mesh requirement",
            "Eliminate route reflectors",
            "Improve OSPF integration"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 81,
        question: "Which OSPF LSA type describes external routes injected into OSPF?",
        type: "single",
        options: [
            "Type 3",
            "Type 4",
            "Type 5",
            "Type 7"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 82,
        question: "What HSRP group number range is valid for version 1?",
        type: "single",
        options: [
            "0-255",
            "0-1023",
            "1-255",
            "1-4095"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 83,
        question: "Which EIGRP feature allows unequal-cost load balancing?",
        type: "single",
        options: [
            "Variance",
            "Maximum-paths",
            "Traffic-share",
            "Metric weights"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 84,
        question: "What are PortFast features in Spanning Tree? (Choose two)",
        type: "multiple",
        options: [
            "Immediately transitions to forwarding state",
            "Should only be used on access ports",
            "Generates TCN BPDUs",
            "Prevents loops"
        ],
        correct: [0, 1],
        category: "Infrastructure"
    },
    {
        id: 85,
        question: "Which command verifies EtherChannel status and protocol?",
        type: "single",
        options: [
            "show interfaces trunk",
            "show etherchannel summary",
            "show spanning-tree",
            "show port-channel"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 86,
        question: "What is the BGP LOCAL_PREF default value?",
        type: "single",
        options: [
            "0",
            "100",
            "150",
            "200"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 87,
        question: "In OSPF, what is the administrative distance of external routes?",
        type: "single",
        options: [
            "90",
            "110",
            "115",
            "170"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 88,
        question: "Which multicast routing protocol mode floods traffic until prune messages are received?",
        type: "single",
        options: [
            "PIM Dense Mode",
            "PIM Sparse Mode",
            "PIM Sparse-Dense Mode",
            "IGMP"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 89,
        question: "What is the purpose of IGMP snooping?",
        type: "single",
        options: [
            "Encrypt multicast traffic",
            "Prevent multicast flooding on switch ports",
            "Route multicast between VLANs",
            "Provide QoS for multicast"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 90,
        question: "Which EIGRP command enables authentication?",
        type: "single",
        options: [
            "ip authentication mode eigrp",
            "authentication mode eigrp md5",
            "ip authentication key-chain eigrp",
            "eigrp authentication enable"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 91,
        question: "What are characteristics of BPDU Guard? (Choose two)",
        type: "multiple",
        options: [
            "Disables port upon receiving BPDU",
            "Used with PortFast-enabled ports",
            "Prevents all multicast traffic",
            "Works only on trunk ports"
        ],
        correct: [0, 1],
        category: "Infrastructure"
    },
    {
        id: 92,
        question: "Which BGP attribute is transitive and optional?",
        type: "single",
        options: [
            "AS_PATH",
            "NEXT_HOP",
            "LOCAL_PREF",
            "COMMUNITY"
        ],
        correct: [3],
        category: "Infrastructure"
    },
    {
        id: 93,
        question: "In OSPF, which command configures a router as a stub router?",
        type: "single",
        options: [
            "area 1 stub",
            "max-metric router-lsa",
            "stub router",
            "ospf stub-router"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 94,
        question: "What is the GLBP load balancing method that uses the host MAC address?",
        type: "single",
        options: [
            "Round-robin",
            "Weighted",
            "Host-dependent",
            "Least-active"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 95,
        question: "Which EIGRP route type has an administrative distance of 170?",
        type: "single",
        options: [
            "Internal routes",
            "External routes",
            "Summary routes",
            "Redistributed routes"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 96,
        question: "What Spanning Tree feature protects against superior BPDU attacks?",
        type: "single",
        options: [
            "PortFast",
            "BPDU Guard",
            "Root Guard",
            "Loop Guard"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 97,
        question: "Which command displays the BGP routing table?",
        type: "single",
        options: [
            "show ip route bgp",
            "show bgp",
            "show ip bgp",
            "show bgp summary"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 98,
        question: "In PIM Sparse Mode, what is the role of the Rendezvous Point (RP)?",
        type: "single",
        options: [
            "Forwards all multicast traffic",
            "Acts as meeting point for sources and receivers",
            "Blocks multicast flooding",
            "Generates IGMP queries"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 99,
        question: "What are valid LACP modes? (Choose two)",
        type: "multiple",
        options: [
            "Active",
            "Passive",
            "Desirable",
            "Auto"
        ],
        correct: [0, 1],
        category: "Infrastructure"
    },
    {
        id: 100,
        question: "Which OSPF virtual link requirement is correct?",
        type: "single",
        options: [
            "Must traverse the backbone area",
            "Must traverse a non-backbone area",
            "Can traverse any area type",
            "Cannot traverse stub areas"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 101,
        question: "What is the default VLAN range that VTP manages?",
        type: "single",
        options: [
            "1-1005",
            "1-4094",
            "2-1001",
            "1-4096"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 102,
        question: "Which BGP attribute indicates the origin of the route?",
        type: "single",
        options: [
            "AS_PATH",
            "ORIGIN",
            "LOCAL_PREF",
            "MED"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 103,
        question: "In EIGRP, what condition must be met for a route to be a feasible successor?",
        type: "single",
        options: [
            "AD < FD of successor",
            "FD < AD of successor",
            "AD = FD",
            "Metric < successor metric"
        ],
        correct: [0],
        category: "Infrastructure"
    },
    {
        id: 104,
        question: "Which HSRP version supports IPv6?",
        type: "single",
        options: [
            "Version 1 only",
            "Version 2 only",
            "Both versions",
            "Neither version"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 105,
        question: "What is the IEEE standard for Rapid Spanning Tree Protocol?",
        type: "single",
        options: [
            "802.1D",
            "802.1w",
            "802.1s",
            "802.1Q"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 106,
        question: "Which OSPF packet type is used to request specific LSAs?",
        type: "single",
        options: [
            "Hello",
            "DBD",
            "LSR",
            "LSU"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 107,
        question: "What are characteristics of VTP version 3? (Choose two)",
        type: "multiple",
        options: [
            "Supports extended VLAN range",
            "Primary server concept",
            "Automatic VLAN pruning",
            "Backward compatible with v1 and v2"
        ],
        correct: [0, 1],
        category: "Infrastructure"
    },
    {
        id: 108,
        question: "Which BGP path attribute is used for loop prevention in IBGP?",
        type: "single",
        options: [
            "AS_PATH",
            "ORIGINATOR_ID",
            "CLUSTER_LIST",
            "LOCAL_PREF"
        ],
        correct: [1],
        category: "Infrastructure"
    },
    {
        id: 109,
        question: "What is the EIGRP stuck-in-active (SIA) timer default value?",
        type: "single",
        options: [
            "90 seconds",
            "180 seconds",
            "3 minutes",
            "5 minutes"
        ],
        correct: [2],
        category: "Infrastructure"
    },
    {
        id: 110,
        question: "Which command enables IGMP on a router interface?",
        type: "single",
        options: [
            "ip igmp enable",
            "ip pim sparse-mode",
            "ip multicast-routing",
            "IGMP is enabled by default"
        ],
        correct: [3],
        category: "Infrastructure"
    },

    // Network Assurance Questions (20 questions)
    {
        id: 111,
        question: "Which SNMP version provides encryption and authentication?",
        type: "single",
        options: [
            "SNMPv1",
            "SNMPv2c",
            "SNMPv3",
            "All versions"
        ],
        correct: [2],
        category: "Network Assurance"
    },
    {
        id: 112,
        question: "What is the default UDP port for Syslog?",
        type: "single",
        options: [
            "161",
            "162",
            "514",
            "515"
        ],
        correct: [2],
        category: "Network Assurance"
    },
    {
        id: 113,
        question: "Which NetFlow component collects and exports flow data?",
        type: "single",
        options: [
            "Flow Collector",
            "Flow Exporter",
            "Flow Analyzer",
            "Flow Monitor"
        ],
        correct: [1],
        category: "Network Assurance"
    },
    {
        id: 114,
        question: "What Syslog severity level indicates an emergency condition?",
        type: "single",
        options: [
            "0",
            "1",
            "7",
            "Emergency has no number"
        ],
        correct: [0],
        category: "Network Assurance"
    },
    {
        id: 115,
        question: "Which SNMP message type is sent from an agent to a manager without being polled?",
        type: "single",
        options: [
            "Get",
            "Set",
            "Trap",
            "GetNext"
        ],
        correct: [2],
        category: "Network Assurance"
    },
    {
        id: 116,
        question: "What are Cisco DNA Center assurance capabilities? (Choose two)",
        type: "multiple",
        options: [
            "Network health monitoring",
            "Automated issue detection",
            "Physical cable installation",
            "Power distribution"
        ],
        correct: [0, 1],
        category: "Network Assurance"
    },
    {
        id: 117,
        question: "Which NetFlow version supports IPv6?",
        type: "single",
        options: [
            "NetFlow v5",
            "NetFlow v7",
            "NetFlow v9",
            "NetFlow v9 and IPFIX"
        ],
        correct: [3],
        category: "Network Assurance"
    },
    {
        id: 118,
        question: "What is the purpose of SNMP community strings in SNMPv2c?",
        type: "single",
        options: [
            "Encryption key",
            "Password for authentication",
            "Router hostname",
            "VLAN identifier"
        ],
        correct: [1],
        category: "Network Assurance"
    },
    {
        id: 119,
        question: "Which Syslog severity level is 'Debugging'?",
        type: "single",
        options: [
            "0",
            "6",
            "7",
            "8"
        ],
        correct: [2],
        category: "Network Assurance"
    },
    {
        id: 120,
        question: "What protocol does IPFIX use for transport?",
        type: "single",
        options: [
            "TCP",
            "UDP",
            "SCTP",
            "Both UDP and TCP/SCTP"
        ],
        correct: [3],
        category: "Network Assurance"
    },
    {
        id: 121,
        question: "Which command configures a router to send Syslog messages to a server?",
        type: "single",
        options: [
            "logging host 192.168.1.100",
            "logging 192.168.1.100",
            "syslog server 192.168.1.100",
            "logging trap 192.168.1.100"
        ],
        correct: [1],
        category: "Network Assurance"
    },
    {
        id: 122,
        question: "What are SNMPv3 security levels? (Choose two)",
        type: "multiple",
        options: [
            "noAuthNoPriv",
            "authNoPriv",
            "authPriv",
            "privAuth"
        ],
        correct: [0, 1, 2],
        category: "Network Assurance"
    },
    {
        id: 123,
        question: "Which NetFlow cache type is used for accounting and billing?",
        type: "single",
        options: [
            "Normal cache",
            "Permanent cache",
            "Immediate cache",
            "Timeout cache"
        ],
        correct: [1],
        category: "Network Assurance"
    },
    {
        id: 124,
        question: "What is the SNMP UDP port used by agents?",
        type: "single",
        options: [
            "161",
            "162",
            "163",
            "514"
        ],
        correct: [0],
        category: "Network Assurance"
    },
    {
        id: 125,
        question: "Which Cisco DNA Center pillar focuses on troubleshooting and monitoring?",
        type: "single",
        options: [
            "Design",
            "Policy",
            "Provision",
            "Assurance"
        ],
        correct: [3],
        category: "Network Assurance"
    },
    {
        id: 126,
        question: "What information does a NetFlow record contain? (Choose two)",
        type: "multiple",
        options: [
            "Source and destination IP addresses",
            "Source and destination ports",
            "MAC addresses",
            "VLAN IDs"
        ],
        correct: [0, 1],
        category: "Network Assurance"
    },
    {
        id: 127,
        question: "Which Syslog facility code is used for local7?",
        type: "single",
        options: [
            "16",
            "20",
            "23",
            "31"
        ],
        correct: [2],
        category: "Network Assurance"
    },
    {
        id: 128,
        question: "What is the purpose of SNMP MIB (Management Information Base)?",
        type: "single",
        options: [
            "Store configuration files",
            "Define structure of management data",
            "Encrypt SNMP traffic",
            "Authenticate users"
        ],
        correct: [1],
        category: "Network Assurance"
    },
    {
        id: 129,
        question: "Which command enables NetFlow on an interface?",
        type: "single",
        options: [
            "ip flow ingress",
            "ip flow egress",
            "Both A and B",
            "netflow enable"
        ],
        correct: [2],
        category: "Network Assurance"
    },
    {
        id: 130,
        question: "What are benefits of using Cisco DNA Center assurance? (Choose two)",
        type: "multiple",
        options: [
            "Proactive network monitoring",
            "AI/ML-driven insights",
            "Automatic hardware replacement",
            "Free unlimited licenses"
        ],
        correct: [0, 1],
        category: "Network Assurance"
    },

    // Security Questions (40 questions)
    {
        id: 131,
        question: "Which AAA protocol uses TCP port 49 and provides command authorization?",
        type: "single",
        options: [
            "RADIUS",
            "TACACS+",
            "Kerberos",
            "LDAP"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 132,
        question: "What is the purpose of port security on a switch?",
        type: "single",
        options: [
            "Encrypt traffic on the port",
            "Limit and identify MAC addresses allowed on a port",
            "Disable unused ports",
            "Prevent VLAN hopping"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 133,
        question: "Which ACL type uses numbers 1-99 and 1300-1999?",
        type: "single",
        options: [
            "Standard ACL",
            "Extended ACL",
            "Named ACL",
            "Reflexive ACL"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 134,
        question: "What does CoPP (Control Plane Policing) protect?",
        type: "single",
        options: [
            "Data plane traffic",
            "Management plane access",
            "Control plane from DoS attacks",
            "User authentication"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 135,
        question: "Which RADIUS attribute carries the username?",
        type: "single",
        options: [
            "Attribute 1",
            "Attribute 2",
            "Attribute 5",
            "Attribute 8"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 136,
        question: "What are port security violation modes? (Choose two)",
        type: "multiple",
        options: [
            "Protect",
            "Restrict",
            "Shutdown",
            "Monitor"
        ],
        correct: [0, 1, 2],
        category: "Security"
    },
    {
        id: 137,
        question: "Which wireless security standard uses CCMP for encryption?",
        type: "single",
        options: [
            "WEP",
            "WPA",
            "WPA2",
            "WPA3"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 138,
        question: "What is the primary difference between TACACS+ and RADIUS?",
        type: "single",
        options: [
            "TACACS+ uses UDP; RADIUS uses TCP",
            "TACACS+ separates AAA functions; RADIUS combines authentication and authorization",
            "RADIUS is Cisco proprietary",
            "TACACS+ cannot encrypt passwords"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 139,
        question: "Which command applies an ACL to an interface for outbound traffic?",
        type: "single",
        options: [
            "ip access-group 10 in",
            "ip access-group 10 out",
            "access-list 10 out",
            "ip access-list 10 outbound"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 140,
        question: "What is DHCP snooping used for?",
        type: "single",
        options: [
            "Encrypt DHCP traffic",
            "Prevent rogue DHCP servers",
            "Speed up DHCP process",
            "Replace static IP addressing"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 141,
        question: "Which 802.1X component is the supplicant?",
        type: "single",
        options: [
            "Switch",
            "Authentication server",
            "Client device",
            "Router"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 142,
        question: "What are TACACS+ advantages over RADIUS? (Choose two)",
        type: "multiple",
        options: [
            "Encrypts entire payload",
            "Separates authentication and authorization",
            "Uses UDP for reliability",
            "Industry standard protocol"
        ],
        correct: [0, 1],
        category: "Security"
    },
    {
        id: 143,
        question: "Which ACL number range is used for extended ACLs?",
        type: "single",
        options: [
            "1-99",
            "100-199",
            "1300-1999",
            "2000-2699"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 144,
        question: "What is the default port security maximum MAC address count?",
        type: "single",
        options: [
            "1",
            "2",
            "4",
            "8"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 145,
        question: "Which wireless authentication method uses a pre-shared key?",
        type: "single",
        options: [
            "WPA2-Enterprise",
            "WPA2-Personal",
            "802.1X",
            "EAP-TLS"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 146,
        question: "What protocol does 802.1X use for authentication?",
        type: "single",
        options: [
            "TACACS+",
            "RADIUS",
            "EAP",
            "Kerberos"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 147,
        question: "Which feature prevents ARP spoofing attacks?",
        type: "single",
        options: [
            "Port security",
            "Dynamic ARP Inspection (DAI)",
            "DHCP snooping",
            "IP Source Guard"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 148,
        question: "What is the purpose of the 'aaa new-model' command?",
        type: "single",
        options: [
            "Creates a new AAA server",
            "Enables AAA functionality on the device",
            "Configures TACACS+ authentication",
            "Sets up RADIUS servers"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 149,
        question: "Which ACL matches traffic from any source to destination 192.168.1.0/24?",
        type: "single",
        options: [
            "access-list 10 permit 192.168.1.0 0.0.0.255",
            "access-list 100 permit ip any 192.168.1.0 0.0.0.255",
            "access-list 100 permit any 192.168.1.0 255.255.255.0",
            "permit ip any 192.168.1.0/24"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 150,
        question: "What are WPA3 improvements over WPA2? (Choose two)",
        type: "multiple",
        options: [
            "SAE (Simultaneous Authentication of Equals)",
            "Protection against offline dictionary attacks",
            "Uses TKIP encryption",
            "Backward compatible with WEP"
        ],
        correct: [0, 1],
        category: "Security"
    },
    {
        id: 151,
        question: "Which RADIUS UDP ports are used for authentication and accounting?",
        type: "single",
        options: [
            "1812 and 1813",
            "49 and 50",
            "161 and 162",
            "1645 and 1646"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 152,
        question: "What does IP Source Guard validate?",
        type: "single",
        options: [
            "Destination IP addresses",
            "Source IP and MAC address bindings",
            "Port numbers",
            "VLAN assignments"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 153,
        question: "Which command configures a port to learn MAC addresses dynamically for port security?",
        type: "single",
        options: [
            "switchport port-security mac-address sticky",
            "switchport port-security dynamic",
            "switchport port-security learn",
            "switchport port-security auto"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 154,
        question: "What is the role of the authenticator in 802.1X?",
        type: "single",
        options: [
            "Client device",
            "Switch or access point",
            "RADIUS server",
            "User's computer"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 155,
        question: "Which ACL is processed first when applied to an interface?",
        type: "single",
        options: [
            "The oldest ACL",
            "The ACL with the lowest number",
            "Entries are processed top to bottom",
            "All entries are processed simultaneously"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 156,
        question: "What are characteristics of CoPP? (Choose two)",
        type: "multiple",
        options: [
            "Protects router CPU",
            "Rate-limits control plane traffic",
            "Encrypts management traffic",
            "Replaces access lists"
        ],
        correct: [0, 1],
        category: "Security"
    },
    {
        id: 157,
        question: "Which EAP method uses digital certificates for mutual authentication?",
        type: "single",
        options: [
            "EAP-MD5",
            "PEAP",
            "EAP-TLS",
            "EAP-FAST"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 158,
        question: "What is the implicit deny in ACLs?",
        type: "single",
        options: [
            "First entry in ACL",
            "Last entry in ACL",
            "There is no implicit deny",
            "Applies only to extended ACLs"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 159,
        question: "Which command shows DHCP snooping binding entries?",
        type: "single",
        options: [
            "show ip dhcp snooping",
            "show ip dhcp snooping binding",
            "show dhcp binding",
            "show ip dhcp database"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 160,
        question: "What wireless encryption protocol does WPA use?",
        type: "single",
        options: [
            "WEP",
            "TKIP",
            "CCMP",
            "AES"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 161,
        question: "Which AAA method list applies when no other method list matches?",
        type: "single",
        options: [
            "First",
            "Last",
            "Default",
            "Priority"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 162,
        question: "What are benefits of Dynamic ARP Inspection? (Choose two)",
        type: "multiple",
        options: [
            "Prevents man-in-the-middle attacks",
            "Validates ARP packets",
            "Encrypts ARP traffic",
            "Replaces ARP protocol"
        ],
        correct: [0, 1],
        category: "Security"
    },
    {
        id: 163,
        question: "Which ACL wildcard mask matches a single host?",
        type: "single",
        options: [
            "0.0.0.0",
            "255.255.255.255",
            "0.0.0.255",
            "255.255.255.0"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 164,
        question: "What is the maximum number of RADIUS servers that can be configured?",
        type: "single",
        options: [
            "1",
            "5",
            "10",
            "Platform dependent (typically unlimited)"
        ],
        correct: [3],
        category: "Security"
    },
    {
        id: 165,
        question: "Which port security violation mode forwards traffic but logs violations?",
        type: "single",
        options: [
            "Protect",
            "Restrict",
            "Shutdown",
            "Monitor"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 166,
        question: "What protocol does WPA3 use for key establishment?",
        type: "single",
        options: [
            "PSK",
            "SAE",
            "4-way handshake",
            "TKIP"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 167,
        question: "Which command enables DHCP snooping globally?",
        type: "single",
        options: [
            "ip dhcp snooping",
            "dhcp snooping enable",
            "ip dhcp snooping enable",
            "enable dhcp snooping"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 168,
        question: "What are TACACS+ packet types? (Choose two)",
        type: "multiple",
        options: [
            "Authentication",
            "Authorization",
            "Accounting",
            "Administration"
        ],
        correct: [0, 1, 2],
        category: "Security"
    },
    {
        id: 169,
        question: "Which ACL entry permits TCP traffic to port 80?",
        type: "single",
        options: [
            "permit tcp any any eq 80",
            "permit ip any any eq www",
            "permit tcp any eq 80",
            "allow tcp port 80"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 170,
        question: "What is the default action when a port security violation occurs in shutdown mode?",
        type: "single",
        options: [
            "Port remains up and logs violation",
            "Port is placed in err-disabled state",
            "Port drops violating traffic only",
            "Port sends SNMP trap"
        ],
        correct: [1],
        category: "Security"
    },

    // Automation Questions (30 questions)
    {
        id: 171,
        question: "Which HTTP method retrieves data in REST API?",
        type: "single",
        options: [
            "GET",
            "POST",
            "PUT",
            "DELETE"
        ],
        correct: [0],
        category: "Automation"
    },
    {
        id: 172,
        question: "What is the default port for RESTCONF over HTTPS?",
        type: "single",
        options: [
            "443",
            "830",
            "8080",
            "8443"
        ],
        correct: [0],
        category: "Automation"
    },
    {
        id: 173,
        question: "Which data format uses indentation to represent structure?",
        type: "single",
        options: [
            "JSON",
            "XML",
            "YAML",
            "CSV"
        ],
        correct: [2],
        category: "Automation"
    },
    {
        id: 174,
        question: "What protocol does NETCONF use for transport?",
        type: "single",
        options: [
            "HTTP",
            "HTTPS",
            "SSH",
            "Telnet"
        ],
        correct: [2],
        category: "Automation"
    },
    {
        id: 175,
        question: "Which Python library is commonly used for REST API requests?",
        type: "single",
        options: [
            "json",
            "requests",
            "paramiko",
            "netmiko"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 176,
        question: "What are characteristics of YAML? (Choose two)",
        type: "multiple",
        options: [
            "Human-readable format",
            "Uses indentation for hierarchy",
            "Requires closing tags",
            "Binary format"
        ],
        correct: [0, 1],
        category: "Automation"
    },
    {
        id: 177,
        question: "Which HTTP status code indicates successful resource creation?",
        type: "single",
        options: [
            "200 OK",
            "201 Created",
            "204 No Content",
            "301 Moved"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 178,
        question: "What is the default NETCONF port?",
        type: "single",
        options: [
            "22",
            "443",
            "830",
            "8080"
        ],
        correct: [2],
        category: "Automation"
    },
    {
        id: 179,
        question: "Which Ansible file defines inventory hosts?",
        type: "single",
        options: [
            "ansible.cfg",
            "hosts",
            "playbook.yml",
            "inventory.ini"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 180,
        question: "In JSON, which symbol is used to create an array?",
        type: "single",
        options: [
            "{ }",
            "[ ]",
            "( )",
            "< >"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 181,
        question: "Which REST API method is used to update an entire resource?",
        type: "single",
        options: [
            "POST",
            "PUT",
            "PATCH",
            "UPDATE"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 182,
        question: "What are NETCONF capabilities? (Choose two)",
        type: "multiple",
        options: [
            "Candidate configuration",
            "Rollback on error",
            "Automatic backups",
            "Hardware monitoring"
        ],
        correct: [0, 1],
        category: "Automation"
    },
    {
        id: 183,
        question: "Which Python data structure is equivalent to JSON object?",
        type: "single",
        options: [
            "List",
            "Tuple",
            "Dictionary",
            "Set"
        ],
        correct: [2],
        category: "Automation"
    },
    {
        id: 184,
        question: "What is the purpose of Ansible playbooks?",
        type: "single",
        options: [
            "Store device credentials",
            "Define automation tasks in YAML",
            "Monitor network performance",
            "Generate configuration backups"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 185,
        question: "Which HTTP method deletes a resource in REST API?",
        type: "single",
        options: [
            "DELETE",
            "REMOVE",
            "DROP",
            "DESTROY"
        ],
        correct: [0],
        category: "Automation"
    },
    {
        id: 186,
        question: "What does YANG stand for?",
        type: "single",
        options: [
            "Yet Another Next Generation",
            "Yet Another Network Gateway",
            "YANG Ain't NETCONF Grammar",
            "Yet Another Next Gen"
        ],
        correct: [0],
        category: "Automation"
    },
    {
        id: 187,
        question: "Which Ansible module is used for iOS configuration?",
        type: "single",
        options: [
            "ios_config",
            "cisco_config",
            "net_config",
            "device_config"
        ],
        correct: [0],
        category: "Automation"
    },
    {
        id: 188,
        question: "What are advantages of RESTCONF over NETCONF? (Choose two)",
        type: "multiple",
        options: [
            "Uses HTTP/HTTPS",
            "RESTful API design",
            "Uses SSH transport",
            "XML-only encoding"
        ],
        correct: [0, 1],
        category: "Automation"
    },
    {
        id: 189,
        question: "In Python, which method converts a dictionary to JSON string?",
        type: "single",
        options: [
            "json.load()",
            "json.loads()",
            "json.dump()",
            "json.dumps()"
        ],
        correct: [3],
        category: "Automation"
    },
    {
        id: 190,
        question: "What is the XML declaration syntax?",
        type: "single",
        options: [
            "<xml version='1.0'>",
            "<?xml version='1.0'?>",
            "<!xml version='1.0'>",
            "<version>1.0</version>"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 191,
        question: "Which HTTP status code indicates a client error?",
        type: "single",
        options: [
            "200",
            "301",
            "404",
            "500"
        ],
        correct: [2],
        category: "Automation"
    },
    {
        id: 192,
        question: "What is the purpose of the Ansible 'gather_facts' directive?",
        type: "single",
        options: [
            "Collect device information",
            "Create backups",
            "Test connectivity",
            "Generate reports"
        ],
        correct: [0],
        category: "Automation"
    },
    {
        id: 193,
        question: "Which NETCONF operations are supported? (Choose two)",
        type: "multiple",
        options: [
            "get-config",
            "edit-config",
            "delete-config",
            "backup-config"
        ],
        correct: [0, 1],
        category: "Automation"
    },
    {
        id: 194,
        question: "In JSON, what data type is 'true'?",
        type: "single",
        options: [
            "String",
            "Boolean",
            "Integer",
            "Keyword"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 195,
        question: "Which Python library is used for SSH connections to network devices?",
        type: "single",
        options: [
            "requests",
            "paramiko",
            "json",
            "yaml"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 196,
        question: "What does idempotency mean in automation?",
        type: "single",
        options: [
            "Running once only",
            "Same result regardless of execution count",
            "Faster execution",
            "Error-free operation"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 197,
        question: "Which REST API method partially updates a resource?",
        type: "single",
        options: [
            "POST",
            "PUT",
            "PATCH",
            "UPDATE"
        ],
        correct: [2],
        category: "Automation"
    },
    {
        id: 198,
        question: "What are characteristics of JSON? (Choose two)",
        type: "multiple",
        options: [
            "Lightweight data format",
            "Human and machine readable",
            "Uses indentation for structure",
            "Requires schema"
        ],
        correct: [0, 1],
        category: "Automation"
    },
    {
        id: 199,
        question: "Which Ansible component executes tasks on managed nodes?",
        type: "single",
        options: [
            "Controller",
            "Module",
            "Playbook",
            "Inventory"
        ],
        correct: [1],
        category: "Automation"
    },
    {
        id: 200,
        question: "What encoding formats does RESTCONF support? (Choose two)",
        type: "multiple",
        options: [
            "JSON",
            "XML",
            "YAML",
            "CSV"
        ],
        correct: [0, 1],
        category: "Automation"
    }
];
