// CompTIA Security+ SY0-701 Exam Topics Configuration
const examTopics = {
    'General Security Concepts': {
        name: 'General Security Concepts',
        description: 'Security controls, CIA triad, cryptography, PKI, encryption, hashing',
        weight: 12
    },
    'Threats, Vulnerabilities, and Mitigations': {
        name: 'Threats, Vulnerabilities, and Mitigations',
        description: 'Threat actors, attack vectors, malware, vulnerabilities, security hardening',
        weight: 22
    },
    'Security Architecture': {
        name: 'Security Architecture',
        description: 'Cloud security, infrastructure security, data protection, business continuity',
        weight: 18
    },
    'Security Operations': {
        name: 'Security Operations',
        description: 'Monitoring, SIEM, firewalls, IDS/IPS, IAM, incident response, forensics',
        weight: 28
    },
    'Security Program Management and Oversight': {
        name: 'Security Program Management and Oversight',
        description: 'Governance, risk management, compliance, audits, security awareness',
        weight: 20
    }
};

// CompTIA Security+ SY0-701 Practice Questions
const quizQuestions = [
    // General Security Concepts (24 questions - 12%)
    {
        id: 1,
        question: "Which component of the CIA triad ensures that data is not modified by unauthorized parties?",
        options: [
            "Confidentiality",
            "Integrity",
            "Availability",
            "Authentication"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 2,
        question: "A company wants to ensure that only authorized users can access sensitive data and that their actions are tracked. Which AAA components are being implemented? (Select TWO)",
        options: [
            "Authentication",
            "Authorization",
            "Accounting",
            "Auditing"
        ],
        correct: [1, 2],
        type: 'multiple',
        category: "General Security Concepts"
    },
    {
        id: 3,
        question: "Which encryption algorithm is asymmetric and commonly used for secure key exchange?",
        options: [
            "AES",
            "DES",
            "RSA",
            "3DES"
        ],
        correct: [2],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 4,
        question: "What is the primary purpose of hashing in security?",
        options: [
            "To encrypt data for confidentiality",
            "To verify data integrity",
            "To provide authentication",
            "To ensure availability"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 5,
        question: "Which security control type is a firewall classified as?",
        options: [
            "Administrative",
            "Physical",
            "Technical",
            "Deterrent"
        ],
        correct: [2],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 6,
        question: "In a PKI infrastructure, what is the primary role of a Certificate Authority (CA)?",
        options: [
            "To encrypt all network traffic",
            "To issue and manage digital certificates",
            "To store private keys",
            "To authenticate users"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 7,
        question: "Which principle states that users should only have the minimum access rights needed to perform their job functions?",
        options: [
            "Defense in depth",
            "Separation of duties",
            "Least privilege",
            "Job rotation"
        ],
        correct: [2],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 8,
        question: "What type of cipher is AES?",
        options: [
            "Stream cipher",
            "Block cipher",
            "Asymmetric cipher",
            "Hash cipher"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 9,
        question: "Which of the following are characteristics of defense in depth? (Select TWO)",
        options: [
            "Uses multiple layers of security controls",
            "Relies on a single strong security measure",
            "Implements redundant security mechanisms",
            "Focuses only on perimeter security"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "General Security Concepts"
    },
    {
        id: 10,
        question: "SHA-256 is an example of what type of cryptographic function?",
        options: [
            "Symmetric encryption",
            "Asymmetric encryption",
            "Hashing algorithm",
            "Stream cipher"
        ],
        correct: [2],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 11,
        question: "What is the main weakness of MD5 as a hashing algorithm?",
        options: [
            "It is too slow for modern systems",
            "It produces variable-length hashes",
            "It is vulnerable to collision attacks",
            "It requires too much processing power"
        ],
        correct: [2],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 12,
        question: "In zero trust architecture, which statement is most accurate?",
        options: [
            "Internal network traffic is trusted by default",
            "Trust is never granted implicitly and must be continually verified",
            "Only external traffic requires verification",
            "Perimeter security is the primary focus"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 13,
        question: "Which key size is considered secure for RSA encryption in modern applications?",
        options: [
            "512 bits",
            "1024 bits",
            "2048 bits or higher",
            "128 bits"
        ],
        correct: [2],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 14,
        question: "What is the purpose of a digital signature?",
        options: [
            "To encrypt data",
            "To verify sender authenticity and message integrity",
            "To compress data",
            "To anonymize the sender"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 15,
        question: "Which security control category does security awareness training fall under?",
        options: [
            "Technical control",
            "Physical control",
            "Administrative control",
            "Detective control"
        ],
        correct: [2],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 16,
        question: "What is the primary difference between symmetric and asymmetric encryption?",
        options: [
            "Symmetric is faster but uses the same key for encryption and decryption",
            "Asymmetric is faster and more secure",
            "Symmetric uses public and private keys",
            "Asymmetric cannot be used for authentication"
        ],
        correct: [0],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 17,
        question: "Which of the following best describes perfect forward secrecy (PFS)?",
        options: [
            "Using the same encryption key for all sessions",
            "Generating unique session keys that cannot be compromised by future key compromises",
            "Storing all encryption keys in a secure vault",
            "Using only asymmetric encryption"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 18,
        question: "What is the purpose of salting in password storage?",
        options: [
            "To encrypt the password",
            "To add random data before hashing to prevent rainbow table attacks",
            "To compress the password",
            "To make passwords longer"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 19,
        question: "Which components are part of the AAA framework? (Select TWO)",
        options: [
            "Authentication",
            "Availability",
            "Authorization",
            "Anonymity"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "General Security Concepts"
    },
    {
        id: 20,
        question: "What does non-repudiation ensure in a security context?",
        options: [
            "Data cannot be accessed by unauthorized users",
            "A party cannot deny having performed an action",
            "Data cannot be modified",
            "Systems are always available"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 21,
        question: "Which encryption protocol is commonly used to secure web traffic?",
        options: [
            "SSH",
            "TLS",
            "IPSec",
            "PPTP"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 22,
        question: "What is the main purpose of a Certificate Revocation List (CRL)?",
        options: [
            "To list all valid certificates",
            "To publish certificates that have been revoked before expiration",
            "To encrypt certificate data",
            "To generate new certificates"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 23,
        question: "Which principle requires that critical tasks be divided among multiple people?",
        options: [
            "Least privilege",
            "Separation of duties",
            "Job rotation",
            "Mandatory vacation"
        ],
        correct: [1],
        type: 'single',
        category: "General Security Concepts"
    },
    {
        id: 24,
        question: "What is the key length used by AES-256?",
        options: [
            "128 bits",
            "192 bits",
            "256 bits",
            "512 bits"
        ],
        correct: [2],
        type: 'single',
        category: "General Security Concepts"
    },

    // Threats, Vulnerabilities, and Mitigations (44 questions - 22%)
    {
        id: 25,
        question: "Which type of malware encrypts victim files and demands payment for decryption?",
        options: [
            "Trojan",
            "Worm",
            "Ransomware",
            "Rootkit"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 26,
        question: "What type of attack involves an attacker positioning themselves between two communicating parties?",
        options: [
            "DDoS attack",
            "Man-in-the-middle attack",
            "SQL injection",
            "Cross-site scripting"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 27,
        question: "Which social engineering technique involves creating a fabricated scenario to obtain information?",
        options: [
            "Phishing",
            "Pretexting",
            "Tailgating",
            "Baiting"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 28,
        question: "What type of attack floods a target with traffic to make it unavailable?",
        options: [
            "Phishing",
            "SQL injection",
            "DDoS",
            "XSS"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 29,
        question: "Which of the following are examples of threat actors? (Select TWO)",
        options: [
            "Nation-state actors",
            "Firewalls",
            "Hacktivists",
            "Encryption algorithms"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 30,
        question: "What type of malware can self-replicate and spread without user interaction?",
        options: [
            "Virus",
            "Trojan",
            "Worm",
            "Adware"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 31,
        question: "Which attack exploits improperly sanitized user input in database queries?",
        options: [
            "Cross-site scripting",
            "SQL injection",
            "Buffer overflow",
            "Session hijacking"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 32,
        question: "What is the primary characteristic of a zero-day vulnerability?",
        options: [
            "It has been known for years",
            "No patch or fix is available",
            "It only affects old systems",
            "It is not exploitable"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 33,
        question: "Which type of phishing attack targets specific high-value individuals?",
        options: [
            "Vishing",
            "Spear phishing",
            "Whaling",
            "Smishing"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 34,
        question: "What does vulnerability scanning help identify?",
        options: [
            "Active attackers on the network",
            "Known security weaknesses in systems",
            "Malware infections",
            "Network bandwidth usage"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 35,
        question: "Which malware type disguises itself as legitimate software?",
        options: [
            "Worm",
            "Virus",
            "Trojan",
            "Rootkit"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 36,
        question: "What type of attack involves manipulating URLs to access unauthorized files or directories?",
        options: [
            "SQL injection",
            "Directory traversal",
            "Cross-site scripting",
            "Session fixation"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 37,
        question: "Which social engineering attack involves following authorized personnel through secure doors?",
        options: [
            "Tailgating",
            "Shoulder surfing",
            "Dumpster diving",
            "Pretexting"
        ],
        correct: [0],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 38,
        question: "What is the purpose of penetration testing?",
        options: [
            "To install antivirus software",
            "To simulate real-world attacks and identify vulnerabilities",
            "To train employees on security policies",
            "To backup critical data"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 39,
        question: "Which of the following are common indicators of compromise (IoCs)? (Select TWO)",
        options: [
            "Unusual outbound network traffic",
            "Regular software updates",
            "Unexpected system reboots",
            "Scheduled maintenance"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 40,
        question: "What type of malware provides privileged access while hiding its presence?",
        options: [
            "Adware",
            "Spyware",
            "Rootkit",
            "Ransomware"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 41,
        question: "Which attack injects malicious scripts into web pages viewed by other users?",
        options: [
            "SQL injection",
            "Cross-site scripting (XSS)",
            "LDAP injection",
            "XML injection"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 42,
        question: "What is the primary goal of security hardening?",
        options: [
            "To make systems faster",
            "To reduce attack surface by minimizing vulnerabilities",
            "To increase storage capacity",
            "To improve user interface"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 43,
        question: "Which type of attack exhausts system resources by exploiting protocol weaknesses?",
        options: [
            "Phishing",
            "Resource exhaustion/DoS",
            "Privilege escalation",
            "Password spraying"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 44,
        question: "What is typosquatting?",
        options: [
            "Registering domain names similar to legitimate sites to trick users",
            "Guessing passwords through trial and error",
            "Intercepting network communications",
            "Installing keyloggers on systems"
        ],
        correct: [0],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 45,
        question: "Which attack attempts many passwords against one account?",
        options: [
            "Password spraying",
            "Brute force",
            "Dictionary attack",
            "Rainbow table attack"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 46,
        question: "What is the main difference between a virus and a worm?",
        options: [
            "Viruses are more dangerous than worms",
            "Worms self-replicate without needing a host file",
            "Viruses spread faster than worms",
            "Worms require user interaction to spread"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 47,
        question: "Which technique involves sending fraudulent SMS messages?",
        options: [
            "Phishing",
            "Vishing",
            "Smishing",
            "Whaling"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 48,
        question: "What is a supply chain attack?",
        options: [
            "Attacking a company's suppliers directly",
            "Compromising software or hardware before it reaches the end user",
            "Intercepting physical shipments",
            "DDoS attack on logistics systems"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 49,
        question: "Which of the following are methods to mitigate social engineering attacks? (Select TWO)",
        options: [
            "Security awareness training",
            "Faster processors",
            "Verification procedures for sensitive requests",
            "Larger hard drives"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 50,
        question: "What type of attack uses pre-computed hashes to crack passwords?",
        options: [
            "Brute force",
            "Dictionary attack",
            "Rainbow table attack",
            "Password spraying"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 51,
        question: "What is the primary purpose of patch management?",
        options: [
            "To increase system performance",
            "To fix known vulnerabilities and bugs",
            "To add new features",
            "To reduce storage usage"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 52,
        question: "Which attack technique tries common passwords against many accounts?",
        options: [
            "Brute force",
            "Password spraying",
            "Dictionary attack",
            "Credential stuffing"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 53,
        question: "What is the purpose of input validation?",
        options: [
            "To speed up application performance",
            "To prevent injection attacks by verifying user input",
            "To encrypt user data",
            "To compress data"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 54,
        question: "Which malware type monitors user activity to steal information?",
        options: [
            "Virus",
            "Worm",
            "Spyware",
            "Logic bomb"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 55,
        question: "What is privilege escalation?",
        options: [
            "Creating more user accounts",
            "Gaining higher-level access than originally authorized",
            "Improving system performance",
            "Increasing network bandwidth"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 56,
        question: "Which attack uses stolen credentials from one breach on other services?",
        options: [
            "Password spraying",
            "Brute force",
            "Credential stuffing",
            "Rainbow table attack"
        ],
        correct: [2],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 57,
        question: "What is a watering hole attack?",
        options: [
            "Poisoning a water supply",
            "Compromising websites frequently visited by target users",
            "Flooding systems with requests",
            "Physical security breach"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 58,
        question: "Which of the following are characteristics of Advanced Persistent Threats (APTs)? (Select TWO)",
        options: [
            "Long-term, stealthy attacks",
            "Quick, opportunistic attacks",
            "Well-funded and organized",
            "Automated and random"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 59,
        question: "What is the primary purpose of application whitelisting?",
        options: [
            "To identify malware",
            "To allow only approved applications to run",
            "To speed up applications",
            "To encrypt applications"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 60,
        question: "Which vulnerability allows attackers to write data beyond allocated memory boundaries?",
        options: [
            "SQL injection",
            "Buffer overflow",
            "XSS",
            "CSRF"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 61,
        question: "What is baiting in the context of social engineering?",
        options: [
            "Fishing for information via email",
            "Leaving infected physical media for victims to find",
            "Calling victims pretending to be support staff",
            "Following people through secure doors"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 62,
        question: "What does CVE stand for in vulnerability management?",
        options: [
            "Common Vulnerability Exposure",
            "Critical Virus Evaluation",
            "Centralized Validation Engine",
            "Cyber Vulnerability Expert"
        ],
        correct: [0],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 63,
        question: "Which type of attack forces a user to execute unwanted actions on a web application where they're authenticated?",
        options: [
            "XSS",
            "CSRF",
            "SQL injection",
            "Session hijacking"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 64,
        question: "What is the purpose of disabling unnecessary services on a server?",
        options: [
            "To save hard drive space",
            "To reduce attack surface",
            "To improve user interface",
            "To increase internet speed"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 65,
        question: "Which attack exploits the trust relationship between websites and browsers through malicious advertisements?",
        options: [
            "Clickjacking",
            "Malvertising",
            "Session hijacking",
            "DNS poisoning"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 66,
        question: "What is shoulder surfing?",
        options: [
            "Intercepting wireless signals",
            "Observing someone's screen or keyboard to gather information",
            "Following people through doors",
            "Searching through trash for information"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 67,
        question: "Which of the following help prevent buffer overflow attacks? (Select TWO)",
        options: [
            "Input validation",
            "Faster processors",
            "Address Space Layout Randomization (ASLR)",
            "Larger monitors"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Threats, Vulnerabilities, and Mitigations"
    },
    {
        id: 68,
        question: "What is a logic bomb?",
        options: [
            "Malware that spreads automatically",
            "Malware that activates based on specific conditions or triggers",
            "Physical explosive device",
            "Type of DDoS attack"
        ],
        correct: [1],
        type: 'single',
        category: "Threats, Vulnerabilities, and Mitigations"
    },

    // Security Architecture (36 questions - 18%)
    {
        id: 69,
        question: "Which cloud service model provides virtual machines, storage, and networks?",
        options: [
            "SaaS",
            "PaaS",
            "IaaS",
            "DaaS"
        ],
        correct: [2],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 70,
        question: "What is the primary security benefit of network segmentation?",
        options: [
            "Increased bandwidth",
            "Limiting lateral movement and containing breaches",
            "Faster internet speeds",
            "Reduced hardware costs"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 71,
        question: "What is the purpose of a DMZ (Demilitarized Zone)?",
        options: [
            "To store backup data",
            "To isolate public-facing services from internal networks",
            "To improve network speed",
            "To encrypt all traffic"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 72,
        question: "Which cloud deployment model is used exclusively by a single organization?",
        options: [
            "Public cloud",
            "Private cloud",
            "Hybrid cloud",
            "Community cloud"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 73,
        question: "What technology allows multiple operating systems to run on a single physical server?",
        options: [
            "Containerization",
            "Virtualization",
            "Cloud computing",
            "Load balancing"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 74,
        question: "Which of the following are characteristics of containers? (Select TWO)",
        options: [
            "Share the host OS kernel",
            "Require full OS for each instance",
            "Lightweight and fast to deploy",
            "Cannot be isolated from each other"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Architecture"
    },
    {
        id: 75,
        question: "What is the primary purpose of data loss prevention (DLP)?",
        options: [
            "To backup data",
            "To prevent unauthorized data exfiltration",
            "To encrypt data at rest",
            "To compress data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 76,
        question: "Which protocol is commonly used for site-to-site VPN connections?",
        options: [
            "SSL/TLS",
            "IPSec",
            "SSH",
            "HTTPS"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 77,
        question: "What is the purpose of VLAN segmentation?",
        options: [
            "To increase wireless range",
            "To logically separate network traffic for security and organization",
            "To provide internet access",
            "To backup data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 78,
        question: "Which cloud service model provides a complete application over the internet?",
        options: [
            "IaaS",
            "PaaS",
            "SaaS",
            "CaaS"
        ],
        correct: [2],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 79,
        question: "What is the shared responsibility model in cloud computing?",
        options: [
            "Cloud provider is responsible for all security",
            "Customer is responsible for all security",
            "Security responsibilities are divided between provider and customer",
            "Third-party handles all security"
        ],
        correct: [2],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 80,
        question: "What is the primary purpose of a CASB (Cloud Access Security Broker)?",
        options: [
            "To provide cloud storage",
            "To enforce security policies between users and cloud services",
            "To replace firewalls",
            "To backup cloud data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 81,
        question: "Which technology creates isolated network segments at Layer 2?",
        options: [
            "VPN",
            "VLAN",
            "ACL",
            "NAT"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 82,
        question: "What is the purpose of high availability in system design?",
        options: [
            "To increase processing speed",
            "To ensure systems remain operational with minimal downtime",
            "To reduce costs",
            "To simplify administration"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 83,
        question: "Which of the following are components of defense in depth for network security? (Select TWO)",
        options: [
            "Multiple layers of firewalls",
            "Single point of failure",
            "Network segmentation",
            "No monitoring"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Architecture"
    },
    {
        id: 84,
        question: "What is microsegmentation?",
        options: [
            "Dividing storage into small partitions",
            "Creating granular security zones down to the workload level",
            "Compressing network packets",
            "Reducing bandwidth usage"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 85,
        question: "Which backup strategy involves a full backup followed by incremental backups of only changed data?",
        options: [
            "Full backup only",
            "Differential backup",
            "Incremental backup",
            "Snapshot backup"
        ],
        correct: [2],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 86,
        question: "What does RPO (Recovery Point Objective) measure?",
        options: [
            "How long recovery takes",
            "Maximum acceptable data loss measured in time",
            "Backup storage capacity",
            "Network bandwidth"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 87,
        question: "What is the difference between RTO and RPO?",
        options: [
            "RTO is recovery time, RPO is acceptable data loss",
            "They are the same thing",
            "RTO is for backups, RPO is for restores",
            "RTO is cheaper than RPO"
        ],
        correct: [0],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 88,
        question: "Which protocol provides secure remote access to network devices?",
        options: [
            "Telnet",
            "SSH",
            "FTP",
            "HTTP"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 89,
        question: "What is the purpose of NAC (Network Access Control)?",
        options: [
            "To compress network traffic",
            "To control which devices can access the network based on security posture",
            "To provide internet access",
            "To route packets"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 90,
        question: "Which architecture model treats every network transaction as untrusted?",
        options: [
            "Castle-and-moat",
            "Zero trust",
            "Perimeter-based",
            "Defense in depth"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 91,
        question: "What is the primary security concern with BYOD (Bring Your Own Device)?",
        options: [
            "Device color",
            "Lack of centralized control and security management",
            "Device size",
            "Battery life"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 92,
        question: "Which of the following help secure containerized environments? (Select TWO)",
        options: [
            "Image scanning for vulnerabilities",
            "Running all containers as root",
            "Container runtime security",
            "Disabling all logging"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Architecture"
    },
    {
        id: 93,
        question: "What is the purpose of data classification?",
        options: [
            "To organize files alphabetically",
            "To categorize data based on sensitivity for appropriate security controls",
            "To compress data",
            "To backup data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 94,
        question: "What is Infrastructure as Code (IaC)?",
        options: [
            "Writing code for applications",
            "Managing and provisioning infrastructure through code rather than manual processes",
            "Encrypting infrastructure",
            "Backing up code"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 95,
        question: "Which storage location provides the fastest data access but is volatile?",
        options: [
            "Hard disk",
            "RAM",
            "Cloud storage",
            "Tape backup"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 96,
        question: "What does encryption at rest protect?",
        options: [
            "Data being transmitted over networks",
            "Data stored on disks or other storage media",
            "Data in RAM",
            "Data being processed"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 97,
        question: "What is the primary purpose of geo-fencing in mobile device management?",
        options: [
            "To increase signal strength",
            "To restrict device functionality based on geographic location",
            "To improve battery life",
            "To backup data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 98,
        question: "Which technology provides application-level isolation without requiring a full OS?",
        options: [
            "Virtual machines",
            "Containers",
            "Bare metal servers",
            "Physical segmentation"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 99,
        question: "What is a cold site in disaster recovery?",
        options: [
            "A site with full operational systems ready to take over",
            "A site with basic infrastructure but no systems or data",
            "A refrigerated data center",
            "An encrypted backup location"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 100,
        question: "Which of the following are advantages of cloud computing? (Select TWO)",
        options: [
            "Scalability and elasticity",
            "Guaranteed data location",
            "Reduced capital expenditure",
            "Complete control over physical infrastructure"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Architecture"
    },
    {
        id: 101,
        question: "What is the purpose of tokenization?",
        options: [
            "To encrypt data",
            "To replace sensitive data with non-sensitive substitutes",
            "To compress data",
            "To backup data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 102,
        question: "What is a warm site in business continuity planning?",
        options: [
            "A site with some systems and infrastructure partially configured",
            "A fully operational backup site",
            "A site with no equipment",
            "A site that is geographically warm"
        ],
        correct: [0],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 103,
        question: "What is the main security benefit of network segmentation using VLANs?",
        options: [
            "Increased bandwidth",
            "Broadcast domain reduction and traffic isolation",
            "Better WiFi coverage",
            "Faster processing"
        ],
        correct: [1],
        type: 'single',
        category: "Security Architecture"
    },
    {
        id: 104,
        question: "Which cloud deployment model combines public and private clouds?",
        options: [
            "Public cloud",
            "Private cloud",
            "Hybrid cloud",
            "Community cloud"
        ],
        correct: [2],
        type: 'single',
        category: "Security Architecture"
    },

    // Security Operations (56 questions - 28%)
    {
        id: 105,
        question: "What is the primary function of a SIEM system?",
        options: [
            "To encrypt network traffic",
            "To aggregate and analyze security logs from multiple sources",
            "To provide antivirus protection",
            "To backup data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 106,
        question: "Which firewall type examines the state of network connections?",
        options: [
            "Packet filtering firewall",
            "Stateful firewall",
            "Application firewall",
            "Circuit-level gateway"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 107,
        question: "What is the difference between IDS and IPS?",
        options: [
            "IDS detects threats, IPS detects and prevents threats",
            "They are the same",
            "IDS is hardware, IPS is software",
            "IDS is faster than IPS"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 108,
        question: "Which authentication method uses physical characteristics for identity verification?",
        options: [
            "Password",
            "Smart card",
            "Biometric",
            "Token"
        ],
        correct: [2],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 109,
        question: "What are the three factors of authentication? (Select TWO that represent different factors)",
        options: [
            "Something you know (password)",
            "Something you have (token)",
            "Something you want",
            "Something you need"
        ],
        correct: [0, 1],
        type: 'multiple',
        category: "Security Operations"
    },
    {
        id: 110,
        question: "What is the purpose of MFA (Multi-Factor Authentication)?",
        options: [
            "To use multiple passwords",
            "To require authentication from two or more different factor categories",
            "To login multiple times",
            "To share passwords"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 111,
        question: "Which incident response phase involves identifying and analyzing a security event?",
        options: [
            "Preparation",
            "Detection and Analysis",
            "Containment",
            "Recovery"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 112,
        question: "What is the first phase of the incident response process?",
        options: [
            "Containment",
            "Detection",
            "Preparation",
            "Eradication"
        ],
        correct: [2],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 113,
        question: "Which tool would be most appropriate for analyzing network traffic in real-time?",
        options: [
            "Password manager",
            "Packet analyzer (like Wireshark)",
            "Antivirus software",
            "Backup software"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 114,
        question: "What is the purpose of log aggregation in security monitoring?",
        options: [
            "To delete old logs",
            "To collect logs from multiple sources into a central location",
            "To encrypt logs",
            "To compress logs"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 115,
        question: "Which of the following are examples of biometric authentication? (Select TWO)",
        options: [
            "Fingerprint scan",
            "Password",
            "Iris recognition",
            "Security question"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Operations"
    },
    {
        id: 116,
        question: "What is SSO (Single Sign-On)?",
        options: [
            "Using the same password for everything",
            "Authenticating once to access multiple systems",
            "Having only one user account",
            "Signing documents once"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 117,
        question: "What protocol is commonly used for federated identity management?",
        options: [
            "FTP",
            "SAML",
            "SMTP",
            "SNMP"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 118,
        question: "What is the purpose of OAuth?",
        options: [
            "To encrypt email",
            "To provide delegated authorization without sharing passwords",
            "To scan for viruses",
            "To backup data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 119,
        question: "Which incident response phase involves stopping the spread of an incident?",
        options: [
            "Preparation",
            "Detection",
            "Containment",
            "Lessons learned"
        ],
        correct: [2],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 120,
        question: "What is the purpose of forensic imaging in incident response?",
        options: [
            "To create exact bit-by-bit copies of evidence for analysis",
            "To delete malware",
            "To install antivirus",
            "To update software"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 121,
        question: "What does SOAR stand for in security operations?",
        options: [
            "Security Operations and Response",
            "Security Orchestration, Automation, and Response",
            "System Operation and Recovery",
            "Secure Online Application Registry"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 122,
        question: "Which type of IDS analyzes traffic patterns to detect anomalies?",
        options: [
            "Signature-based IDS",
            "Anomaly-based IDS",
            "Host-based IDS",
            "Stateful IDS"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 123,
        question: "What is the purpose of a honeypot?",
        options: [
            "To store sensitive data",
            "To attract and monitor attackers to study their methods",
            "To encrypt traffic",
            "To backup systems"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 124,
        question: "Which firewall operates at Layer 7 of the OSI model?",
        options: [
            "Packet filter",
            "Stateful firewall",
            "Application firewall (WAF)",
            "Circuit-level gateway"
        ],
        correct: [2],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 125,
        question: "What is the chain of custody in digital forensics?",
        options: [
            "The order of command in an organization",
            "Documented handling of evidence from collection to presentation",
            "A list of suspects",
            "A type of encryption"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 126,
        question: "Which authentication protocol is commonly used in Windows domains?",
        options: [
            "RADIUS",
            "Kerberos",
            "TACACS+",
            "LDAP"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 127,
        question: "What is the purpose of RADIUS?",
        options: [
            "To measure circle circumference",
            "To provide centralized authentication, authorization, and accounting for network access",
            "To encrypt files",
            "To scan for viruses"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 128,
        question: "Which of the following are incident response phases according to NIST? (Select TWO)",
        options: [
            "Preparation",
            "Installation",
            "Post-Incident Activity",
            "Compilation"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Operations"
    },
    {
        id: 129,
        question: "What is the purpose of a security playbook?",
        options: [
            "To document step-by-step procedures for responding to specific incidents",
            "To store passwords",
            "To encrypt data",
            "To backup systems"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 130,
        question: "What is the difference between TACACS+ and RADIUS?",
        options: [
            "TACACS+ separates AAA functions and encrypts entire payload; RADIUS combines AAA and only encrypts passwords",
            "They are identical",
            "RADIUS is newer than TACACS+",
            "TACACS+ is only for wireless"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 131,
        question: "What is the purpose of security baseline configuration?",
        options: [
            "To establish minimum security settings for systems",
            "To slow down systems",
            "To delete files",
            "To increase storage"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 132,
        question: "What is threat hunting?",
        options: [
            "Waiting for alerts to investigate incidents",
            "Proactively searching for threats that evaded automated defenses",
            "Installing antivirus software",
            "Deleting suspicious files"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 133,
        question: "Which metric measures how long systems can be unavailable during recovery?",
        options: [
            "RPO",
            "RTO",
            "MTTR",
            "MTBF"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 134,
        question: "What is the purpose of a jump server/jump box?",
        options: [
            "To increase internet speed",
            "To provide secure access to systems in different security zones",
            "To backup data",
            "To compress files"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 135,
        question: "What does correlation do in a SIEM system?",
        options: [
            "Deletes old logs",
            "Combines multiple events to identify complex attack patterns",
            "Encrypts log data",
            "Compresses log files"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 136,
        question: "Which access control model uses labels and clearances?",
        options: [
            "DAC",
            "MAC",
            "RBAC",
            "ABAC"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 137,
        question: "What is the purpose of time-based access control?",
        options: [
            "To speed up access",
            "To restrict access to specific time periods",
            "To slow down attackers",
            "To synchronize clocks"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 138,
        question: "Which of the following are benefits of SIEM solutions? (Select TWO)",
        options: [
            "Centralized log management",
            "Automatic malware removal",
            "Real-time threat detection",
            "Password storage"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Operations"
    },
    {
        id: 139,
        question: "What is a false positive in security monitoring?",
        options: [
            "Missing an actual attack",
            "Alerting on benign activity as malicious",
            "Successful attack detection",
            "System malfunction"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 140,
        question: "What is the purpose of NetFlow?",
        options: [
            "To encrypt network traffic",
            "To collect and analyze network traffic flow data",
            "To filter packets",
            "To route traffic"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 141,
        question: "What is privilege creep?",
        options: [
            "Slowly hacking into systems",
            "Gradual accumulation of access rights beyond what's needed",
            "Network latency",
            "Slow malware infection"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 142,
        question: "What is the purpose of security orchestration?",
        options: [
            "To play security-themed music",
            "To coordinate and automate security tools and processes",
            "To encrypt data",
            "To backup systems"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 143,
        question: "Which access control model assigns permissions based on job roles?",
        options: [
            "DAC",
            "MAC",
            "RBAC",
            "Rule-based"
        ],
        correct: [2],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 144,
        question: "What is the eradication phase in incident response?",
        options: [
            "Detecting the incident",
            "Removing the threat from the environment",
            "Preventing future incidents",
            "Documenting lessons learned"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 145,
        question: "What is the purpose of a WAF (Web Application Firewall)?",
        options: [
            "To filter network traffic at Layer 3",
            "To protect web applications from HTTP-based attacks",
            "To scan for viruses",
            "To backup websites"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 146,
        question: "What is credential stuffing?",
        options: [
            "Creating strong passwords",
            "Using stolen credentials from one breach to access other services",
            "Storing passwords securely",
            "Sharing passwords"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 147,
        question: "Which of the following help maintain chain of custody? (Select TWO)",
        options: [
            "Detailed documentation of evidence handling",
            "Deleting backup copies",
            "Secure evidence storage",
            "Sharing evidence publicly"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Operations"
    },
    {
        id: 148,
        question: "What is the purpose of security information sharing?",
        options: [
            "To share passwords",
            "To exchange threat intelligence with other organizations",
            "To post vulnerabilities publicly",
            "To sell security data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 149,
        question: "What is an indicator of attack (IoA)?",
        options: [
            "Evidence of past compromise",
            "Proactive identification of attacker behavior and intent",
            "Antivirus signature",
            "Firewall rule"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 150,
        question: "What is the purpose of account lockout policies?",
        options: [
            "To prevent users from accessing systems",
            "To temporarily disable accounts after failed login attempts",
            "To delete user accounts",
            "To share passwords"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 151,
        question: "What does MTTR measure in incident response?",
        options: [
            "Mean Time To Repair/Recover",
            "Maximum Threat Transfer Rate",
            "Minimum Time To Respond",
            "Mean Threat Transmission Ratio"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 152,
        question: "What is the purpose of security automation?",
        options: [
            "To replace all security staff",
            "To perform repetitive security tasks quickly and consistently",
            "To disable security controls",
            "To share security information publicly"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 153,
        question: "Which protocol provides authentication for network devices like routers and switches?",
        options: [
            "HTTP",
            "TACACS+",
            "FTP",
            "SMTP"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 154,
        question: "What is the difference between active and passive reconnaissance?",
        options: [
            "Active directly interacts with target; passive gathers info without direct contact",
            "They are the same",
            "Passive is more dangerous",
            "Active is always legal"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 155,
        question: "What is the purpose of write blockers in digital forensics?",
        options: [
            "To prevent writing to evidence drives during analysis",
            "To delete evidence",
            "To encrypt evidence",
            "To backup evidence"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 156,
        question: "Which type of backup backs up all data that has changed since the last full backup?",
        options: [
            "Incremental",
            "Differential",
            "Full",
            "Snapshot"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 157,
        question: "What is attribute-based access control (ABAC)?",
        options: [
            "Access based on user attributes, resource attributes, and environmental conditions",
            "Access based only on user role",
            "Access based on security clearance",
            "Access based on time of day"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 158,
        question: "What is the purpose of security metrics and KPIs?",
        options: [
            "To measure security program effectiveness",
            "To slow down systems",
            "To encrypt data",
            "To delete logs"
        ],
        correct: [0],
        type: 'single',
        category: "Security Operations"
    },
    {
        id: 159,
        question: "Which of the following are examples of detective controls? (Select TWO)",
        options: [
            "Intrusion detection systems",
            "Encryption",
            "Security cameras",
            "Firewalls"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Operations"
    },
    {
        id: 160,
        question: "What is the purpose of lessons learned in incident response?",
        options: [
            "To blame individuals",
            "To improve future response through post-incident analysis",
            "To delete incident records",
            "To hide incidents"
        ],
        correct: [1],
        type: 'single',
        category: "Security Operations"
    },

    // Security Program Management and Oversight (40 questions - 20%)
    {
        id: 161,
        question: "What is the primary purpose of a security governance framework?",
        options: [
            "To encrypt data",
            "To provide structure for managing and overseeing security programs",
            "To install firewalls",
            "To backup systems"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 162,
        question: "What is risk in the context of security?",
        options: [
            "A vulnerability in a system",
            "The potential for loss or damage when a threat exploits a vulnerability",
            "A type of malware",
            "A security control"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 163,
        question: "Which risk management strategy involves purchasing insurance?",
        options: [
            "Risk avoidance",
            "Risk mitigation",
            "Risk transfer",
            "Risk acceptance"
        ],
        correct: [2],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 164,
        question: "What is the purpose of a risk assessment?",
        options: [
            "To install antivirus",
            "To identify, evaluate, and prioritize risks",
            "To delete old files",
            "To increase bandwidth"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 165,
        question: "Which compliance regulation protects payment card data?",
        options: [
            "HIPAA",
            "GDPR",
            "PCI-DSS",
            "SOX"
        ],
        correct: [2],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 166,
        question: "What does GDPR regulate?",
        options: [
            "Healthcare data in the US",
            "Personal data protection and privacy in the EU",
            "Payment card data globally",
            "Government classified information"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 167,
        question: "Which US regulation governs healthcare data privacy?",
        options: [
            "GDPR",
            "HIPAA",
            "SOX",
            "GLBA"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 168,
        question: "What is the purpose of a business impact analysis (BIA)?",
        options: [
            "To calculate profit margins",
            "To identify critical business functions and their recovery requirements",
            "To hire employees",
            "To design websites"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 169,
        question: "Which of the following are risk response strategies? (Select TWO)",
        options: [
            "Risk avoidance",
            "Risk encryption",
            "Risk acceptance",
            "Risk compilation"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Program Management and Oversight"
    },
    {
        id: 170,
        question: "What is the purpose of security awareness training?",
        options: [
            "To teach employees to hack",
            "To educate users about security threats and best practices",
            "To install software",
            "To design networks"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 171,
        question: "What is a security audit?",
        options: [
            "Installing antivirus software",
            "Systematic evaluation of security controls against standards",
            "Deleting old files",
            "Backing up data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 172,
        question: "What is the difference between qualitative and quantitative risk assessment?",
        options: [
            "Qualitative uses subjective ratings; quantitative uses numerical values",
            "They are the same",
            "Qualitative is always better",
            "Quantitative is faster"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 173,
        question: "What is residual risk?",
        options: [
            "Risk that remains after applying security controls",
            "Initial risk before any controls",
            "Risk that has been transferred",
            "Risk that has been avoided"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 174,
        question: "What is the purpose of a security policy?",
        options: [
            "To provide high-level guidance on security objectives and requirements",
            "To give step-by-step technical instructions",
            "To install software",
            "To backup data"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 175,
        question: "What is the difference between a policy and a procedure?",
        options: [
            "Policy is high-level guidance; procedure is step-by-step instructions",
            "They are the same",
            "Procedures are more important",
            "Policies are always longer"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 176,
        question: "What is due diligence in security?",
        options: [
            "Deleting old files",
            "Reasonable steps taken to understand and manage risks",
            "Installing antivirus",
            "Backing up data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 177,
        question: "Which framework provides guidelines for improving critical infrastructure cybersecurity?",
        options: [
            "NIST Cybersecurity Framework",
            "COBIT",
            "TOGAF",
            "PMBOK"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 178,
        question: "What are the five core functions of the NIST Cybersecurity Framework? (Select TWO that are included)",
        options: [
            "Identify",
            "Compile",
            "Respond",
            "Distribute"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Program Management and Oversight"
    },
    {
        id: 179,
        question: "What is the purpose of change management?",
        options: [
            "To prevent any system changes",
            "To control and document changes to reduce unintended consequences",
            "To speed up all changes",
            "To delete old systems"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 180,
        question: "What is privacy by design?",
        options: [
            "Adding privacy features after development",
            "Incorporating privacy considerations throughout the development lifecycle",
            "Only encrypting sensitive data",
            "Hiding all data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 181,
        question: "What is the purpose of an acceptable use policy (AUP)?",
        options: [
            "To define appropriate use of organizational IT resources",
            "To list approved vendors",
            "To define salaries",
            "To schedule meetings"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 182,
        question: "What is vendor management in security?",
        options: [
            "Buying the cheapest products",
            "Assessing and managing third-party security risks",
            "Selling products to vendors",
            "Avoiding all vendors"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 183,
        question: "What is the purpose of security metrics?",
        options: [
            "To measure and communicate security program effectiveness",
            "To slow down systems",
            "To delete files",
            "To install software"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 184,
        question: "Which of the following are components of risk? (Select TWO)",
        options: [
            "Threat",
            "Encryption",
            "Vulnerability",
            "Firewall"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Program Management and Oversight"
    },
    {
        id: 185,
        question: "What is the purpose of data retention policies?",
        options: [
            "To keep all data forever",
            "To define how long data should be kept and when it should be destroyed",
            "To delete all data immediately",
            "To encrypt all data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 186,
        question: "What is continuous monitoring in security?",
        options: [
            "Watching security cameras 24/7",
            "Ongoing assessment of security controls and risk posture",
            "Scanning for viruses once",
            "Annual security audits"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 187,
        question: "What is the purpose of a security steering committee?",
        options: [
            "To provide governance and strategic direction for security programs",
            "To perform penetration testing",
            "To install firewalls",
            "To backup data"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 188,
        question: "What is attestation in compliance?",
        options: [
            "Deleting audit logs",
            "Formal declaration that security controls are in place and effective",
            "Installing software",
            "Encrypting data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 189,
        question: "What is the purpose of tabletop exercises?",
        options: [
            "To practice incident response through discussion-based scenarios",
            "To test physical fitness",
            "To install software",
            "To delete files"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 190,
        question: "What is SOC 2 compliance?",
        options: [
            "A security camera standard",
            "An audit framework for service organizations' security controls",
            "A firewall configuration",
            "An encryption algorithm"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 191,
        question: "Which of the following are examples of administrative controls? (Select TWO)",
        options: [
            "Security policies",
            "Firewalls",
            "Background checks",
            "Encryption"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Program Management and Oversight"
    },
    {
        id: 192,
        question: "What is the purpose of separation of duties?",
        options: [
            "To give everyone all permissions",
            "To prevent fraud by requiring multiple people for critical tasks",
            "To slow down processes",
            "To reduce staff"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 193,
        question: "What is threat modeling?",
        options: [
            "Creating 3D models of attackers",
            "Systematically identifying and analyzing potential threats to a system",
            "Installing antivirus",
            "Backing up data"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 194,
        question: "What is the purpose of mandatory vacation policies for security staff?",
        options: [
            "To reduce labor costs",
            "To detect fraudulent activities by forcing job rotation",
            "To improve morale only",
            "To comply with labor laws only"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 195,
        question: "What is the scope of ISO 27001?",
        options: [
            "Network cable standards",
            "Information security management system (ISMS) requirements",
            "USB specifications",
            "Monitor resolution standards"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 196,
        question: "What is the purpose of background checks in hiring?",
        options: [
            "To discriminate against applicants",
            "To verify credentials and identify potential security risks before granting access",
            "To slow down hiring",
            "To increase costs"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 197,
        question: "What is the difference between inherent risk and residual risk?",
        options: [
            "Inherent is before controls; residual is after controls",
            "They are the same",
            "Inherent is always higher",
            "Residual is always zero"
        ],
        correct: [0],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 198,
        question: "What is the purpose of non-disclosure agreements (NDAs)?",
        options: [
            "To share information publicly",
            "To legally protect confidential information from unauthorized disclosure",
            "To delete information",
            "To encrypt information"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    },
    {
        id: 199,
        question: "Which of the following support security governance? (Select TWO)",
        options: [
            "Security policies and standards",
            "Ignoring regulations",
            "Risk management framework",
            "Disabling all controls"
        ],
        correct: [0, 2],
        type: 'multiple',
        category: "Security Program Management and Oversight"
    },
    {
        id: 200,
        question: "What is the primary goal of security awareness training?",
        options: [
            "To teach advanced hacking techniques",
            "To change user behavior and reduce human-related security risks",
            "To replace technical controls",
            "To eliminate the need for policies"
        ],
        correct: [1],
        type: 'single',
        category: "Security Program Management and Oversight"
    }
];