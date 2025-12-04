// CompTIA A+ Core 2 (220-1102 v15) Exam Topics Configuration
const examTopics = {
    'Operating Systems': {
        name: 'Operating Systems',
        description: 'Windows, macOS, Linux, mobile OS features, installation, configuration',
        weight: 28
    },
    'Security': {
        name: 'Security',
        description: 'Physical security, logical security, wireless security, malware, social engineering',
        weight: 28
    },
    'Software Troubleshooting': {
        name: 'Software Troubleshooting',
        description: 'OS issues, application problems, security issues, malware removal',
        weight: 23
    },
    'Operational Procedures': {
        name: 'Operational Procedures',
        description: 'Documentation, change management, disaster recovery, safety, professionalism',
        weight: 21
    }
};

const quizQuestions = [
    // Operating Systems Questions (56 questions - 28%)
    {
        id: 1,
        question: "A technician needs to configure Windows 10 to automatically log in a specific user account at startup. Which utility should be used?",
        type: "single",
        options: [
            "msconfig",
            "netplwiz",
            "regedit",
            "services.msc"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 2,
        question: "Which Linux command is used to change file permissions?",
        type: "single",
        options: [
            "chown",
            "chmod",
            "chgrp",
            "ls -l"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 3,
        question: "A user needs to access a shared folder on a Windows workgroup computer. Which of the following protocols will be used?",
        type: "single",
        options: [
            "FTP",
            "LDAP",
            "SMB",
            "SNMP"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 4,
        question: "Which Windows command-line tool is used to check and repair system files?",
        type: "single",
        options: [
            "chkdsk",
            "sfc /scannow",
            "diskpart",
            "dism"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 5,
        question: "What is the maximum number of characters supported in a FAT32 filename?",
        type: "single",
        options: [
            "8",
            "64",
            "255",
            "1024"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 6,
        question: "Which of the following features are exclusive to Windows 10 Pro compared to Windows 10 Home? (Select TWO)",
        type: "multiple",
        options: [
            "BitLocker encryption",
            "Windows Defender",
            "Domain join capability",
            "Microsoft Edge browser",
            "Task Manager"
        ],
        correct: [0, 2],
        category: "Operating Systems"
    },
    {
        id: 7,
        question: "A technician needs to view currently running processes in Linux. Which command should be used?",
        type: "single",
        options: [
            "ls",
            "ps",
            "pwd",
            "cd"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 8,
        question: "Which macOS feature allows users to encrypt the entire hard drive?",
        type: "single",
        options: [
            "Time Machine",
            "FileVault",
            "Gatekeeper",
            "Keychain"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 9,
        question: "What is the primary purpose of the Windows Registry?",
        type: "single",
        options: [
            "Store user files and documents",
            "Store system and application configuration settings",
            "Manage network connections",
            "Control hardware drivers"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 10,
        question: "Which command in Windows displays IP configuration information?",
        type: "single",
        options: [
            "netstat",
            "nslookup",
            "ipconfig",
            "tracert"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 11,
        question: "A technician needs to partition a disk in Windows. Which command-line utility should be used?",
        type: "single",
        options: [
            "format",
            "diskpart",
            "defrag",
            "chkdsk"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 12,
        question: "Which file system is natively supported by both Windows and macOS?",
        type: "single",
        options: [
            "NTFS",
            "APFS",
            "FAT32",
            "ext4"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 13,
        question: "What is the minimum amount of RAM required for Windows 10 64-bit edition?",
        type: "single",
        options: [
            "1 GB",
            "2 GB",
            "4 GB",
            "8 GB"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 14,
        question: "Which Linux command displays the current directory path?",
        type: "single",
        options: [
            "cd",
            "ls",
            "pwd",
            "mkdir"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 15,
        question: "A user wants to run a Windows application that requires administrator privileges. Which feature should be used?",
        type: "single",
        options: [
            "Safe Mode",
            "User Account Control (UAC)",
            "Windows Defender",
            "Task Scheduler"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 16,
        question: "Which of the following are benefits of joining a Windows computer to a domain? (Select TWO)",
        type: "multiple",
        options: [
            "Centralized authentication",
            "Faster internet speeds",
            "Group Policy management",
            "Free antivirus software",
            "Automatic hardware upgrades"
        ],
        correct: [0, 2],
        category: "Operating Systems"
    },
    {
        id: 17,
        question: "Which Windows utility is used to manage and troubleshoot device drivers?",
        type: "single",
        options: [
            "msconfig",
            "Device Manager",
            "Task Manager",
            "Resource Monitor"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 18,
        question: "In Linux, which command changes the owner of a file?",
        type: "single",
        options: [
            "chmod",
            "chown",
            "chgrp",
            "sudo"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 19,
        question: "Which Android security feature allows users to remotely locate, lock, or erase a lost device?",
        type: "single",
        options: [
            "Developer Options",
            "Find My Device",
            "Knox Security",
            "Safe Mode"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 20,
        question: "What is the purpose of the Windows DISM command?",
        type: "single",
        options: [
            "Disk defragmentation",
            "Service and repair Windows images",
            "Manage user accounts",
            "Configure network settings"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 21,
        question: "Which command copies files in Windows command prompt?",
        type: "single",
        options: [
            "move",
            "xcopy",
            "del",
            "ren"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 22,
        question: "A technician needs to search for a specific text string within files in Linux. Which command should be used?",
        type: "single",
        options: [
            "find",
            "grep",
            "locate",
            "search"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 23,
        question: "Which iOS feature allows applications to run in a controlled, isolated environment?",
        type: "single",
        options: [
            "Jailbreaking",
            "Sandboxing",
            "Sideloading",
            "Rooting"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 24,
        question: "What is the default file system for Windows 10?",
        type: "single",
        options: [
            "FAT32",
            "exFAT",
            "NTFS",
            "ext4"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 25,
        question: "Which Windows feature allows users to roll back to a previous system state?",
        type: "single",
        options: [
            "System Restore",
            "Windows Update",
            "Disk Cleanup",
            "Defragment and Optimize Drives"
        ],
        correct: [0],
        category: "Operating Systems"
    },
    {
        id: 26,
        question: "Which of the following are characteristics of NTFS? (Select TWO)",
        type: "multiple",
        options: [
            "Supports file-level security",
            "Maximum file size of 4 GB",
            "Supports file compression",
            "Compatible with all operating systems",
            "Maximum volume size of 32 GB"
        ],
        correct: [0, 2],
        category: "Operating Systems"
    },
    {
        id: 27,
        question: "In Linux, which command requires elevated privileges to execute administrative tasks?",
        type: "single",
        options: [
            "ls",
            "sudo",
            "pwd",
            "cat"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 28,
        question: "Which Windows tool is used to configure startup programs and services?",
        type: "single",
        options: [
            "regedit",
            "msconfig",
            "gpedit.msc",
            "services.msc"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 29,
        question: "What is the purpose of Active Directory?",
        type: "single",
        options: [
            "Antivirus protection",
            "Network file sharing",
            "Centralized domain management and authentication",
            "Disk defragmentation"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 30,
        question: "Which command in Windows displays active network connections?",
        type: "single",
        options: [
            "ipconfig",
            "ping",
            "netstat",
            "tracert"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 31,
        question: "Which macOS feature provides automated backup functionality?",
        type: "single",
        options: [
            "Mission Control",
            "Time Machine",
            "Spotlight",
            "Launchpad"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 32,
        question: "A technician needs to check disk integrity in Windows. Which command should be used?",
        type: "single",
        options: [
            "sfc",
            "chkdsk",
            "diskpart",
            "format"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 33,
        question: "Which of the following are valid Windows editions? (Select TWO)",
        type: "multiple",
        options: [
            "Windows 10 Home",
            "Windows 10 Ultimate",
            "Windows 10 Enterprise",
            "Windows 10 Server",
            "Windows 10 Basic"
        ],
        correct: [0, 2],
        category: "Operating Systems"
    },
    {
        id: 34,
        question: "In Linux, what does the chmod 755 command do?",
        type: "single",
        options: [
            "Gives read, write, execute to owner; read and execute to group and others",
            "Gives full permissions to everyone",
            "Gives read-only access to everyone",
            "Removes all permissions"
        ],
        correct: [0],
        category: "Operating Systems"
    },
    {
        id: 35,
        question: "Which Windows utility is used to manage local users and groups?",
        type: "single",
        options: [
            "netplwiz",
            "lusrmgr.msc",
            "gpedit.msc",
            "secpol.msc"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 36,
        question: "What is the purpose of Group Policy in a Windows domain?",
        type: "single",
        options: [
            "Share files between computers",
            "Centrally manage and configure operating systems and applications",
            "Monitor network traffic",
            "Scan for viruses"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 37,
        question: "Which Android feature allows installation of apps from sources other than the Google Play Store?",
        type: "single",
        options: [
            "Developer mode",
            "Sideloading",
            "Rooting",
            "Debugging"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 38,
        question: "Which file system is the default for macOS High Sierra and later?",
        type: "single",
        options: [
            "HFS+",
            "APFS",
            "NTFS",
            "FAT32"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 39,
        question: "A user needs to access the Windows command prompt with administrative privileges. What should they do?",
        type: "single",
        options: [
            "Right-click and select 'Run as administrator'",
            "Press Ctrl+Alt+Delete",
            "Restart in Safe Mode",
            "Use the Recovery Console"
        ],
        correct: [0],
        category: "Operating Systems"
    },
    {
        id: 40,
        question: "Which Linux command lists files and directories?",
        type: "single",
        options: [
            "dir",
            "list",
            "ls",
            "show"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 41,
        question: "Which of the following are mobile device management (MDM) features? (Select TWO)",
        type: "multiple",
        options: [
            "Remote wipe capability",
            "Increase battery life",
            "Application management",
            "Improve camera quality",
            "Upgrade processor speed"
        ],
        correct: [0, 2],
        category: "Operating Systems"
    },
    {
        id: 42,
        question: "What is the purpose of the Windows Task Manager?",
        type: "single",
        options: [
            "Edit the registry",
            "Monitor system resources and manage running processes",
            "Configure network settings",
            "Manage user accounts"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 43,
        question: "Which command in Windows displays the routing table?",
        type: "single",
        options: [
            "ipconfig",
            "route print",
            "tracert",
            "pathping"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 44,
        question: "A technician needs to edit the registry in Windows. Which command opens the registry editor?",
        type: "single",
        options: [
            "msconfig",
            "regedit",
            "gpedit",
            "secpol"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 45,
        question: "Which of the following is a difference between a workgroup and a domain?",
        type: "single",
        options: [
            "Workgroups support centralized authentication, domains do not",
            "Domains support centralized authentication, workgroups do not",
            "Workgroups are faster than domains",
            "Domains cannot share files"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 46,
        question: "What is the maximum file size supported by FAT32?",
        type: "single",
        options: [
            "2 GB",
            "4 GB",
            "16 GB",
            "Unlimited"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 47,
        question: "Which Windows command tests network connectivity to a remote host?",
        type: "single",
        options: [
            "ipconfig",
            "ping",
            "netstat",
            "nslookup"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 48,
        question: "In Linux, which directory contains system configuration files?",
        type: "single",
        options: [
            "/bin",
            "/home",
            "/etc",
            "/var"
        ],
        correct: [2],
        category: "Operating Systems"
    },
    {
        id: 49,
        question: "Which Windows feature encrypts the entire system drive?",
        type: "single",
        options: [
            "EFS",
            "BitLocker",
            "Windows Defender",
            "UAC"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 50,
        question: "Which of the following commands can be used in Linux to become the root user? (Select TWO)",
        type: "multiple",
        options: [
            "su",
            "admin",
            "sudo su",
            "root",
            "superuser"
        ],
        correct: [0, 2],
        category: "Operating Systems"
    },
    {
        id: 51,
        question: "What does the Windows 'netplwiz' command allow administrators to configure?",
        type: "single",
        options: [
            "Network settings",
            "User account settings and automatic login",
            "Firewall rules",
            "Printer settings"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 52,
        question: "Which iOS feature requires biometric authentication for app purchases?",
        type: "single",
        options: [
            "Find My iPhone",
            "Touch ID/Face ID",
            "iCloud Keychain",
            "AirDrop"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 53,
        question: "A technician needs to view event logs in Windows. Which utility should be used?",
        type: "single",
        options: [
            "msconfig",
            "eventvwr.msc",
            "perfmon",
            "services.msc"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 54,
        question: "Which Linux command creates a new directory?",
        type: "single",
        options: [
            "cd",
            "mkdir",
            "touch",
            "ls"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 55,
        question: "What is the purpose of Windows System File Checker (SFC)?",
        type: "single",
        options: [
            "Check disk for errors",
            "Scan for and restore corrupted system files",
            "Remove viruses",
            "Update device drivers"
        ],
        correct: [1],
        category: "Operating Systems"
    },
    {
        id: 56,
        question: "Which of the following are characteristics of ext4 file system? (Select TWO)",
        type: "multiple",
        options: [
            "Journaling capability",
            "Native Windows support",
            "Used primarily in Linux",
            "Maximum file size of 4 GB",
            "Default file system for macOS"
        ],
        correct: [0, 2],
        category: "Operating Systems"
    },

    // Security Questions (56 questions - 28%)
    {
        id: 57,
        question: "Which type of malware encrypts user data and demands payment for decryption?",
        type: "single",
        options: [
            "Trojan",
            "Ransomware",
            "Rootkit",
            "Spyware"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 58,
        question: "What is the minimum recommended password length for a secure password?",
        type: "single",
        options: [
            "4 characters",
            "6 characters",
            "8 characters",
            "12 characters"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 59,
        question: "Which authentication method uses something you are?",
        type: "single",
        options: [
            "Password",
            "Smart card",
            "Biometric",
            "PIN"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 60,
        question: "A user receives an email asking them to verify their bank account credentials. This is an example of which social engineering attack?",
        type: "single",
        options: [
            "Vishing",
            "Phishing",
            "Smishing",
            "Tailgating"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 61,
        question: "Which wireless security protocol provides the strongest encryption?",
        type: "single",
        options: [
            "WEP",
            "WPA",
            "WPA2",
            "WPA3"
        ],
        correct: [3],
        category: "Security"
    },
    {
        id: 62,
        question: "Which of the following are factors used in multi-factor authentication? (Select TWO)",
        type: "multiple",
        options: [
            "Something you know",
            "Something you remember",
            "Something you have",
            "Something you like",
            "Something you need"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 63,
        question: "What is the purpose of a firewall?",
        type: "single",
        options: [
            "Encrypt data",
            "Control network traffic based on security rules",
            "Remove viruses",
            "Manage user passwords"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 64,
        question: "Which type of malware disguises itself as legitimate software?",
        type: "single",
        options: [
            "Worm",
            "Virus",
            "Trojan",
            "Ransomware"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 65,
        question: "A technician is implementing physical security for a data center. Which of the following should be used?",
        type: "single",
        options: [
            "Antivirus software",
            "Badge reader",
            "Firewall",
            "VPN"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 66,
        question: "What does NTFS permissions allow administrators to control?",
        type: "single",
        options: [
            "Network speed",
            "File and folder access at the user level",
            "Printer sharing",
            "Internet connectivity"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 67,
        question: "Which social engineering attack involves following an authorized person into a secure area?",
        type: "single",
        options: [
            "Phishing",
            "Shoulder surfing",
            "Tailgating",
            "Dumpster diving"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 68,
        question: "What is the purpose of BitLocker?",
        type: "single",
        options: [
            "Compress files",
            "Encrypt entire drives",
            "Remove malware",
            "Manage passwords"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 69,
        question: "Which of the following are examples of biometric authentication? (Select TWO)",
        type: "multiple",
        options: [
            "Fingerprint scanner",
            "Password",
            "Facial recognition",
            "PIN code",
            "Smart card"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 70,
        question: "A user receives a text message claiming they won a prize and asking them to click a link. This is an example of:",
        type: "single",
        options: [
            "Phishing",
            "Vishing",
            "Smishing",
            "Spear phishing"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 71,
        question: "Which type of malware can operate at a level below the operating system?",
        type: "single",
        options: [
            "Adware",
            "Rootkit",
            "Spyware",
            "Trojan"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 72,
        question: "What is the principle of least privilege?",
        type: "single",
        options: [
            "Give users maximum access to all resources",
            "Give users only the minimum access necessary to perform their job",
            "Remove all user privileges",
            "Share administrator passwords with all users"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 73,
        question: "Which port should be blocked to prevent NetBIOS attacks?",
        type: "single",
        options: [
            "80",
            "139",
            "443",
            "3389"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 74,
        question: "What type of attack involves an attacker calling a user and pretending to be from IT support?",
        type: "single",
        options: [
            "Phishing",
            "Vishing",
            "Smishing",
            "Whaling"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 75,
        question: "Which of the following are best practices for password policies? (Select TWO)",
        type: "multiple",
        options: [
            "Require password complexity",
            "Allow users to share passwords",
            "Implement password expiration",
            "Use the same password for all accounts",
            "Write passwords on sticky notes"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 76,
        question: "What is the purpose of a VPN?",
        type: "single",
        options: [
            "Increase internet speed",
            "Create a secure encrypted connection over a public network",
            "Block spam emails",
            "Remove viruses"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 77,
        question: "Which Windows feature controls what applications can do on a system and prompts for administrator approval?",
        type: "single",
        options: [
            "Windows Defender",
            "User Account Control (UAC)",
            "BitLocker",
            "Windows Firewall"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 78,
        question: "An attacker gains access to a network by examining discarded documents. This is called:",
        type: "single",
        options: [
            "Shoulder surfing",
            "Dumpster diving",
            "Tailgating",
            "Phishing"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 79,
        question: "Which type of malware is designed to replicate and spread to other computers without user intervention?",
        type: "single",
        options: [
            "Virus",
            "Worm",
            "Trojan",
            "Spyware"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 80,
        question: "What is the purpose of an Access Control List (ACL)?",
        type: "single",
        options: [
            "List of malware definitions",
            "List of permissions specifying who can access resources",
            "List of network ports",
            "List of software licenses"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 81,
        question: "Which of the following are types of physical security controls? (Select TWO)",
        type: "multiple",
        options: [
            "Door locks",
            "Antivirus software",
            "Security cameras",
            "Firewall",
            "Encryption"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 82,
        question: "What is two-factor authentication (2FA)?",
        type: "single",
        options: [
            "Using two different passwords",
            "Using two different authentication methods from different categories",
            "Having two user accounts",
            "Logging in twice"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 83,
        question: "Which malware type collects user information without consent?",
        type: "single",
        options: [
            "Virus",
            "Worm",
            "Spyware",
            "Ransomware"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 84,
        question: "A technician needs to securely delete sensitive data from a hard drive before disposal. Which method should be used?",
        type: "single",
        options: [
            "Delete files normally",
            "Empty the Recycle Bin",
            "Use data wiping software or physical destruction",
            "Format the drive once"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 85,
        question: "Which authentication method uses something you have?",
        type: "single",
        options: [
            "Password",
            "Smart card",
            "Fingerprint",
            "PIN"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 86,
        question: "What is the purpose of Windows Defender?",
        type: "single",
        options: [
            "Manage user accounts",
            "Provide antivirus and anti-malware protection",
            "Encrypt files",
            "Manage network connections"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 87,
        question: "Which of the following are common indicators of malware infection? (Select TWO)",
        type: "multiple",
        options: [
            "Slow system performance",
            "Faster boot times",
            "Unexpected pop-up windows",
            "Improved battery life",
            "Better network speeds"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 88,
        question: "An attacker observes a user entering their password by looking over their shoulder. This is called:",
        type: "single",
        options: [
            "Phishing",
            "Shoulder surfing",
            "Tailgating",
            "Vishing"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 89,
        question: "Which wireless security protocol is considered obsolete and should not be used?",
        type: "single",
        options: [
            "WEP",
            "WPA2",
            "WPA3",
            "802.1X"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 90,
        question: "What is the purpose of a password manager?",
        type: "single",
        options: [
            "Remove viruses",
            "Securely store and generate complex passwords",
            "Encrypt entire drives",
            "Monitor network traffic"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 91,
        question: "Which type of firewall operates at the application layer?",
        type: "single",
        options: [
            "Packet filtering firewall",
            "Application-aware firewall",
            "Stateless firewall",
            "Hardware firewall"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 92,
        question: "A targeted phishing attack aimed at high-level executives is called:",
        type: "single",
        options: [
            "Spear phishing",
            "Whaling",
            "Vishing",
            "Smishing"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 93,
        question: "Which of the following should be done when disposing of old mobile devices? (Select TWO)",
        type: "multiple",
        options: [
            "Perform a factory reset",
            "Throw in regular trash",
            "Remove SIM cards and memory cards",
            "Leave all data intact",
            "Share passwords with new owner"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 94,
        question: "What is the purpose of encrypting email?",
        type: "single",
        options: [
            "Make emails load faster",
            "Protect the confidentiality of email content",
            "Reduce email size",
            "Prevent spam"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 95,
        question: "Which authentication method is considered the weakest?",
        type: "single",
        options: [
            "Biometric",
            "Smart card",
            "Password only",
            "Multi-factor authentication"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 96,
        question: "What is the purpose of a mantrap?",
        type: "single",
        options: [
            "Catch viruses",
            "Physical security control with two doors that prevents tailgating",
            "Network monitoring tool",
            "Password storage system"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 97,
        question: "Which malware type displays unwanted advertisements?",
        type: "single",
        options: [
            "Adware",
            "Ransomware",
            "Rootkit",
            "Worm"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 98,
        question: "What does the principle of separation of duties help prevent?",
        type: "single",
        options: [
            "Slow network speeds",
            "Fraud and errors by requiring multiple people for critical tasks",
            "Software updates",
            "Hardware failures"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 99,
        question: "Which of the following are best practices for securing a wireless network? (Select TWO)",
        type: "multiple",
        options: [
            "Change default SSID",
            "Disable encryption",
            "Enable WPA3 encryption",
            "Broadcast SSID openly",
            "Use WEP security"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 100,
        question: "What is a zero-day attack?",
        type: "single",
        options: [
            "An attack that takes zero seconds",
            "An attack exploiting a previously unknown vulnerability",
            "An attack that costs nothing",
            "An attack with zero consequences"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 101,
        question: "Which security concept involves making multiple copies of data?",
        type: "single",
        options: [
            "Encryption",
            "Authentication",
            "Redundancy",
            "Authorization"
        ],
        correct: [2],
        category: "Security"
    },
    {
        id: 102,
        question: "A user receives a phone call from someone claiming to be from their bank asking for account information. This is:",
        type: "single",
        options: [
            "Phishing",
            "Vishing",
            "Smishing",
            "Tailgating"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 103,
        question: "Which Windows feature allows administrators to control what files and folders users can access?",
        type: "single",
        options: [
            "User Account Control",
            "NTFS permissions",
            "Windows Defender",
            "BitLocker"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 104,
        question: "What is the purpose of disabling unused ports and services?",
        type: "single",
        options: [
            "Save electricity",
            "Reduce potential attack surface",
            "Increase internet speed",
            "Improve graphics performance"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 105,
        question: "Which of the following are components of multi-factor authentication? (Select TWO)",
        type: "multiple",
        options: [
            "Something you know (password)",
            "Something you forget",
            "Something you are (biometric)",
            "Something you want",
            "Something you imagine"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 106,
        question: "What is the first step in malware removal?",
        type: "single",
        options: [
            "Delete all files",
            "Identify and research malware symptoms",
            "Format the hard drive",
            "Install new software"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 107,
        question: "Which type of attack involves an attacker impersonating a trusted entity?",
        type: "single",
        options: [
            "Spoofing",
            "Sniffing",
            "Scanning",
            "Surfing"
        ],
        correct: [0],
        category: "Security"
    },
    {
        id: 108,
        question: "What is the purpose of a screensaver password?",
        type: "single",
        options: [
            "Prevent screen burn-in",
            "Prevent unauthorized access when user is away",
            "Improve display quality",
            "Save energy"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 109,
        question: "Which encryption standard is used by WPA2?",
        type: "single",
        options: [
            "DES",
            "AES",
            "3DES",
            "RC4"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 110,
        question: "What is the purpose of a security token?",
        type: "single",
        options: [
            "Encrypt emails",
            "Generate one-time passwords for authentication",
            "Remove viruses",
            "Monitor network traffic"
        ],
        correct: [1],
        category: "Security"
    },
    {
        id: 111,
        question: "Which of the following are considered sensitive data that require protection? (Select TWO)",
        type: "multiple",
        options: [
            "Personally Identifiable Information (PII)",
            "Public website content",
            "Protected Health Information (PHI)",
            "Company logo",
            "Marketing brochures"
        ],
        correct: [0, 2],
        category: "Security"
    },
    {
        id: 112,
        question: "What is a brute force attack?",
        type: "single",
        options: [
            "Physical damage to equipment",
            "Attempting all possible password combinations",
            "Social engineering",
            "Network flooding"
        ],
        correct: [1],
        category: "Security"
    },

    // Software Troubleshooting Questions (46 questions - 23%)
    {
        id: 113,
        question: "A user reports their computer displays a blue screen with white text and then restarts. What is this called?",
        type: "single",
        options: [
            "Black Screen of Death",
            "Blue Screen of Death (BSOD)",
            "Boot failure",
            "POST error"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 114,
        question: "Which Windows boot mode loads only essential drivers and services?",
        type: "single",
        options: [
            "Normal mode",
            "Safe Mode",
            "Recovery mode",
            "Hibernate mode"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 115,
        question: "A computer boots but displays a black screen with a cursor. Which component is likely failing?",
        type: "single",
        options: [
            "Operating system",
            "RAM",
            "Power supply",
            "CPU"
        ],
        correct: [0],
        category: "Software Troubleshooting"
    },
    {
        id: 116,
        question: "Which tool should be used first to troubleshoot a slow Windows computer?",
        type: "single",
        options: [
            "Registry Editor",
            "Task Manager",
            "Command Prompt",
            "Device Manager"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 117,
        question: "A user cannot print to a network printer. Which of the following should be checked first?",
        type: "single",
        options: [
            "Replace the printer",
            "Check network connectivity and printer status",
            "Reinstall Windows",
            "Update the BIOS"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 118,
        question: "Which of the following are common symptoms of malware infection? (Select TWO)",
        type: "multiple",
        options: [
            "Browser redirection",
            "Faster boot times",
            "Renamed system files",
            "Improved performance",
            "Better battery life"
        ],
        correct: [0, 2],
        category: "Software Troubleshooting"
    },
    {
        id: 119,
        question: "A Windows application freezes and is unresponsive. What should be done first?",
        type: "single",
        options: [
            "Restart the computer",
            "Use Task Manager to end the task",
            "Reinstall the application",
            "Run System Restore"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 120,
        question: "What does the message 'Operating System Not Found' indicate?",
        type: "single",
        options: [
            "RAM failure",
            "Boot device issue or missing OS",
            "Monitor failure",
            "Network problem"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 121,
        question: "A user reports extremely slow computer performance. Which step should be taken first?",
        type: "single",
        options: [
            "Replace the hard drive",
            "Check Task Manager for resource usage",
            "Reinstall the operating system",
            "Update the BIOS"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 122,
        question: "Which Windows feature allows rolling back to a previous working state?",
        type: "single",
        options: [
            "Windows Update",
            "System Restore",
            "Disk Cleanup",
            "Disk Defragmenter"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 123,
        question: "A computer displays 'No Boot Device Available.' What is the most likely cause?",
        type: "single",
        options: [
            "Monitor is unplugged",
            "Hard drive failure or incorrect boot order",
            "Keyboard is disconnected",
            "RAM is faulty"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 124,
        question: "Which of the following steps are part of malware removal process? (Select TWO)",
        type: "multiple",
        options: [
            "Identify malware symptoms",
            "Ignore the problem",
            "Quarantine infected system",
            "Share infected files",
            "Disable all security software"
        ],
        correct: [0, 2],
        category: "Software Troubleshooting"
    },
    {
        id: 125,
        question: "A user cannot access the internet but can access local network resources. What is the likely issue?",
        type: "single",
        options: [
            "Network card failure",
            "Gateway or DNS issue",
            "RAM failure",
            "Hard drive failure"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 126,
        question: "What is the purpose of running Windows Update troubleshooter?",
        type: "single",
        options: [
            "Install new applications",
            "Diagnose and fix Windows Update problems",
            "Delete old files",
            "Manage user accounts"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 127,
        question: "A computer is stuck in a boot loop, continuously restarting. What should be tried first?",
        type: "single",
        options: [
            "Replace the motherboard",
            "Boot into Safe Mode",
            "Replace the CPU",
            "Buy a new computer"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 128,
        question: "Which command repairs the Windows boot configuration?",
        type: "single",
        options: [
            "sfc /scannow",
            "chkdsk",
            "bootrec /rebuildbcd",
            "diskpart"
        ],
        correct: [2],
        category: "Software Troubleshooting"
    },
    {
        id: 129,
        question: "A user reports random system crashes and application errors. What is a likely cause?",
        type: "single",
        options: [
            "Monitor issue",
            "Memory (RAM) failure or corruption",
            "Keyboard problem",
            "Mouse driver"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 130,
        question: "Which of the following can cause slow boot times? (Select TWO)",
        type: "multiple",
        options: [
            "Too many startup programs",
            "Fast SSD",
            "Failing hard drive",
            "Plenty of RAM",
            "Clean system"
        ],
        correct: [0, 2],
        category: "Software Troubleshooting"
    },
    {
        id: 131,
        question: "A laptop's touchpad is not working. What should be checked first?",
        type: "single",
        options: [
            "Replace the laptop",
            "Check if touchpad is disabled via function key",
            "Reinstall Windows",
            "Replace the motherboard"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 132,
        question: "What is the purpose of the Windows Recovery Environment (WinRE)?",
        type: "single",
        options: [
            "Play games",
            "Troubleshoot and repair Windows when it won't boot normally",
            "Browse the internet",
            "Edit photos"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 133,
        question: "A user receives a 'DLL file is missing' error. What should be done?",
        type: "single",
        options: [
            "Ignore the error",
            "Run sfc /scannow to repair system files",
            "Delete Windows",
            "Disable the internet"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 134,
        question: "Which Windows utility can repair corrupted system image files?",
        type: "single",
        options: [
            "chkdsk",
            "DISM",
            "diskpart",
            "format"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 135,
        question: "A computer boots to a screen saying 'BOOTMGR is missing.' What is the issue?",
        type: "single",
        options: [
            "Display problem",
            "Boot manager corruption or missing boot files",
            "RAM failure",
            "CPU overheat"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 136,
        question: "Which of the following are signs of a failing hard drive? (Select TWO)",
        type: "multiple",
        options: [
            "Clicking or grinding noises",
            "Silent operation",
            "Frequent file corruption",
            "Fast performance",
            "Stable operation"
        ],
        correct: [0, 2],
        category: "Software Troubleshooting"
    },
    {
        id: 137,
        question: "A user's desktop icons keep rearranging themselves. What might be the cause?",
        type: "single",
        options: [
            "Malware infection",
            "Normal behavior",
            "Monitor issue",
            "Keyboard problem"
        ],
        correct: [0],
        category: "Software Troubleshooting"
    },
    {
        id: 138,
        question: "What is the purpose of Safe Mode with Networking?",
        type: "single",
        options: [
            "Boot with minimal drivers but include network drivers",
            "Disable all network connections",
            "Format the hard drive",
            "Delete user files"
        ],
        correct: [0],
        category: "Software Troubleshooting"
    },
    {
        id: 139,
        question: "A program will not uninstall properly. What should be tried?",
        type: "single",
        options: [
            "Delete program files manually only",
            "Use Programs and Features or third-party uninstaller",
            "Format the computer",
            "Ignore it"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 140,
        question: "What does 'Invalid Boot Disk' error indicate?",
        type: "single",
        options: [
            "RAM problem",
            "No bootable device found or non-bootable disk in drive",
            "Monitor failure",
            "Power supply issue"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 141,
        question: "Which of the following can help resolve Windows update failures? (Select TWO)",
        type: "multiple",
        options: [
            "Run Windows Update troubleshooter",
            "Disable antivirus temporarily",
            "Remove RAM",
            "Unplug monitor",
            "Delete operating system"
        ],
        correct: [0, 1],
        category: "Software Troubleshooting"
    },
    {
        id: 142,
        question: "A user's browser homepage has changed unexpectedly and they receive pop-ups. What is this?",
        type: "single",
        options: [
            "Normal browser behavior",
            "Browser hijacking malware",
            "Windows update",
            "Hardware failure"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 143,
        question: "What does high disk usage in Task Manager typically indicate?",
        type: "single",
        options: [
            "System is idle",
            "Possible malware, failing drive, or background processes",
            "Computer is working perfectly",
            "Monitor problem"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 144,
        question: "A computer displays 'No Signal' on the monitor. What should be checked first?",
        type: "single",
        options: [
            "Hard drive",
            "Monitor cable connections and power",
            "Keyboard",
            "Mouse"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 145,
        question: "Which step should be performed after malware removal?",
        type: "single",
        options: [
            "Disable antivirus",
            "Enable System Restore and create restore point",
            "Delete all files",
            "Share the malware"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 146,
        question: "A computer freezes frequently. Which components should be investigated? (Select TWO)",
        type: "multiple",
        options: [
            "RAM",
            "Monitor",
            "CPU/overheating",
            "Keyboard",
            "Mouse"
        ],
        correct: [0, 2],
        category: "Software Troubleshooting"
    },
    {
        id: 147,
        question: "What is the purpose of the chkdsk /r command?",
        type: "single",
        options: [
            "Delete files",
            "Locate and recover readable information from bad sectors",
            "Format the drive",
            "Install Windows"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 148,
        question: "A USB device is not recognized. What should be tried first?",
        type: "single",
        options: [
            "Replace the motherboard",
            "Try different USB port or check Device Manager for issues",
            "Reinstall Windows",
            "Buy new computer"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 149,
        question: "What causes the 'Windows has detected an IP address conflict' message?",
        type: "single",
        options: [
            "Two devices have the same IP address",
            "No internet connection",
            "RAM failure",
            "Hard drive full"
        ],
        correct: [0],
        category: "Software Troubleshooting"
    },
    {
        id: 150,
        question: "A computer runs slowly after startup but improves over time. What is the likely cause?",
        type: "single",
        options: [
            "Too many startup programs",
            "Monitor warming up",
            "Keyboard initializing",
            "Normal behavior"
        ],
        correct: [0],
        category: "Software Troubleshooting"
    },
    {
        id: 151,
        question: "Which of the following are proper malware removal steps? (Select TWO)",
        type: "multiple",
        options: [
            "Disconnect from network",
            "Download more suspicious files",
            "Update anti-malware definitions",
            "Disable all security",
            "Share the malware"
        ],
        correct: [0, 2],
        category: "Software Troubleshooting"
    },
    {
        id: 152,
        question: "What does the spinning circle or hourglass cursor indicate?",
        type: "single",
        options: [
            "System is processing or waiting",
            "Computer is off",
            "Monitor failure",
            "Keyboard error"
        ],
        correct: [0],
        category: "Software Troubleshooting"
    },
    {
        id: 153,
        question: "A laptop battery drains quickly. What should be checked?",
        type: "single",
        options: [
            "Display brightness and power settings",
            "Keyboard backlight only",
            "Mouse settings",
            "Desktop wallpaper"
        ],
        correct: [0],
        category: "Software Troubleshooting"
    },
    {
        id: 154,
        question: "What is a common cause of application crashes?",
        type: "single",
        options: [
            "Clean mouse",
            "Corrupted program files or incompatible software",
            "New monitor",
            "Working keyboard"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 155,
        question: "A user cannot delete a file because it is 'in use.' What should be done?",
        type: "single",
        options: [
            "Force shutdown",
            "Close the program using it or use Task Manager to end process",
            "Delete Windows",
            "Ignore it"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },
    {
        id: 156,
        question: "Which tools can help diagnose Windows startup issues? (Select TWO)",
        type: "multiple",
        options: [
            "Startup Repair",
            "Paint",
            "System Configuration (msconfig)",
            "Calculator",
            "Notepad"
        ],
        correct: [0, 2],
        category: "Software Troubleshooting"
    },
    {
        id: 157,
        question: "What does 'This app can't run on your PC' message mean?",
        type: "single",
        options: [
            "Application is incompatible with OS architecture or version",
            "PC is too fast",
            "Monitor is wrong",
            "Keyboard issue"
        ],
        correct: [0],
        category: "Software Troubleshooting"
    },
    {
        id: 158,
        question: "A computer beeps multiple times during boot. What does this indicate?",
        type: "single",
        options: [
            "Normal operation",
            "POST error indicating hardware problem",
            "Software update",
            "Windows loading"
        ],
        correct: [1],
        category: "Software Troubleshooting"
    },

    // Operational Procedures Questions (42 questions - 21%)
    {
        id: 159,
        question: "What is the purpose of a ticketing system?",
        type: "single",
        options: [
            "Purchase software licenses",
            "Track and manage support requests",
            "Monitor network traffic",
            "Encrypt data"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 160,
        question: "Which backup type only backs up data that has changed since the last full backup?",
        type: "single",
        options: [
            "Full backup",
            "Incremental backup",
            "Differential backup",
            "Mirror backup"
        ],
        correct: [2],
        category: "Operational Procedures"
    },
    {
        id: 161,
        question: "What is the primary purpose of change management?",
        type: "single",
        options: [
            "Change passwords",
            "Control and document changes to IT systems",
            "Change user preferences",
            "Update desktop wallpaper"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 162,
        question: "Which of the following should a technician do to prevent Electrostatic Discharge (ESD)? (Select TWO)",
        type: "multiple",
        options: [
            "Wear an anti-static wrist strap",
            "Work on carpet",
            "Use an anti-static mat",
            "Wear wool clothing",
            "Build up static charge"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    },
    {
        id: 163,
        question: "What should be documented after resolving a support ticket?",
        type: "single",
        options: [
            "Nothing",
            "Problem, solution, and steps taken",
            "Only the user's name",
            "Only the date"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 164,
        question: "Which backup type backs up all selected data regardless of previous backups?",
        type: "single",
        options: [
            "Incremental",
            "Differential",
            "Full backup",
            "Synthetic"
        ],
        correct: [2],
        category: "Operational Procedures"
    },
    {
        id: 165,
        question: "What is the proper technique for lifting heavy equipment?",
        type: "single",
        options: [
            "Bend at the waist",
            "Lift with legs, not back, and keep object close",
            "Twist while lifting",
            "Lift as fast as possible"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 166,
        question: "What is PII?",
        type: "single",
        options: [
            "Personal Internet Information",
            "Personally Identifiable Information",
            "Private IP Information",
            "Protected Internet Infrastructure"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 167,
        question: "Which of the following are professional communication best practices? (Select TWO)",
        type: "multiple",
        options: [
            "Listen actively to the customer",
            "Interrupt frequently",
            "Avoid jargon with non-technical users",
            "Blame users for problems",
            "Argue with customers"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    },
    {
        id: 168,
        question: "What is the purpose of an Acceptable Use Policy (AUP)?",
        type: "single",
        options: [
            "Define acceptable use of company IT resources",
            "List acceptable websites only",
            "Allow unlimited personal use",
            "Disable all internet access"
        ],
        correct: [0],
        category: "Operational Procedures"
    },
    {
        id: 169,
        question: "What should a technician do before performing maintenance on a computer?",
        type: "single",
        options: [
            "Nothing",
            "Disconnect power and remove battery if applicable",
            "Leave everything plugged in",
            "Work on metal surface"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 170,
        question: "Which environmental factor can damage computer components?",
        type: "single",
        options: [
            "Clean air",
            "Excessive heat and humidity",
            "Proper ventilation",
            "Room temperature"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 171,
        question: "What is the 3-2-1 backup rule?",
        type: "single",
        options: [
            "3 backups, 2 different media types, 1 offsite",
            "3 computers, 2 users, 1 backup",
            "3 passwords, 2 accounts, 1 login",
            "3 files, 2 folders, 1 drive"
        ],
        correct: [0],
        category: "Operational Procedures"
    },
    {
        id: 172,
        question: "Which of the following are examples of prohibited content? (Select TWO)",
        type: "multiple",
        options: [
            "Pirated software",
            "Legitimate business documents",
            "Illegal material",
            "Company policies",
            "Training materials"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    },
    {
        id: 173,
        question: "What is PHI?",
        type: "single",
        options: [
            "Public Health Initiative",
            "Protected Health Information",
            "Private Hardware Interface",
            "Personal Home Information"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 174,
        question: "When should a technician escalate a support issue?",
        type: "single",
        options: [
            "Never",
            "When beyond their knowledge or authority",
            "Immediately for all issues",
            "Only on Fridays"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 175,
        question: "What is the purpose of asset management?",
        type: "single",
        options: [
            "Track and manage IT hardware and software inventory",
            "Manage employee schedules",
            "Control building access",
            "Monitor internet usage"
        ],
        correct: [0],
        category: "Operational Procedures"
    },
    {
        id: 176,
        question: "Which backup type only backs up data changed since the last backup of any type?",
        type: "single",
        options: [
            "Full",
            "Differential",
            "Incremental backup",
            "Copy"
        ],
        correct: [2],
        category: "Operational Procedures"
    },
    {
        id: 177,
        question: "What should a technician do when arriving at a customer site?",
        type: "single",
        options: [
            "Start working immediately",
            "Identify yourself and explain the purpose of visit",
            "Ignore the customer",
            "Use their phone"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 178,
        question: "Which of the following are part of proper disposal procedures? (Select TWO)",
        type: "multiple",
        options: [
            "Follow local regulations",
            "Throw batteries in regular trash",
            "Recycle electronic waste properly",
            "Dump chemicals in sink",
            "Burn old equipment"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    },
    {
        id: 179,
        question: "What is an MSDS/SDS?",
        type: "single",
        options: [
            "Software Download Service",
            "Material Safety Data Sheet",
            "Microsoft Data System",
            "Master Service Documentation"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 180,
        question: "What should be done with confidential documents before disposal?",
        type: "single",
        options: [
            "Throw in regular trash",
            "Shred or securely destroy them",
            "Leave on desk",
            "Email to everyone"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 181,
        question: "Which law regulates the handling of healthcare information?",
        type: "single",
        options: [
            "GDPR",
            "HIPAA",
            "SOX",
            "DMCA"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 182,
        question: "What is the purpose of a disaster recovery plan?",
        type: "single",
        options: [
            "Prevent all disasters",
            "Outline procedures to restore IT systems after a disaster",
            "Create disasters",
            "Ignore potential problems"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 183,
        question: "Which of the following demonstrate professional behavior? (Select TWO)",
        type: "multiple",
        options: [
            "Being punctual",
            "Using offensive language",
            "Meeting commitments",
            "Ignoring customers",
            "Being rude"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    },
    {
        id: 184,
        question: "What should a technician do if they encounter illegal content on a computer?",
        type: "single",
        options: [
            "Ignore it",
            "Report to appropriate authorities per company policy",
            "Delete it quietly",
            "Share it with coworkers"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 185,
        question: "What is the purpose of off-site backups?",
        type: "single",
        options: [
            "Waste money",
            "Protect data from local disasters",
            "Slow down systems",
            "Complicate procedures"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 186,
        question: "Which software license allows multiple installations on different computers?",
        type: "single",
        options: [
            "Single-user license",
            "Volume license",
            "Trial license",
            "Expired license"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 187,
        question: "What should be included in change management documentation?",
        type: "single",
        options: [
            "Only the date",
            "Purpose, scope, risk analysis, rollback plan, and approval",
            "Only who requested it",
            "Nothing"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 188,
        question: "Which of the following are safety hazards in a work environment? (Select TWO)",
        type: "multiple",
        options: [
            "Tripping hazards from cables",
            "Organized workspace",
            "High voltage equipment",
            "Proper lighting",
            "Clean floors"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    },
    {
        id: 189,
        question: "What is the first step in the troubleshooting methodology?",
        type: "single",
        options: [
            "Implement solution",
            "Identify the problem",
            "Test theory",
            "Document findings"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 190,
        question: "What should a technician do after resolving a customer's issue?",
        type: "single",
        options: [
            "Leave immediately",
            "Verify functionality and user satisfaction",
            "Ignore the customer",
            "Start new problems"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 191,
        question: "What is the purpose of regular backup testing?",
        type: "single",
        options: [
            "Waste time",
            "Verify backups can be restored successfully",
            "Delete backups",
            "Create more work"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 192,
        question: "Which of the following should be documented in a support ticket? (Select TWO)",
        type: "multiple",
        options: [
            "User's complaint or issue",
            "Technician's lunch order",
            "Resolution steps taken",
            "Technician's personal opinions",
            "Unrelated gossip"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    },
    {
        id: 193,
        question: "What does due diligence mean in IT operations?",
        type: "single",
        options: [
            "Doing the bare minimum",
            "Reasonable care and effort to avoid harm to others",
            "Ignoring problems",
            "Working slowly"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 194,
        question: "What is the purpose of an end-user license agreement (EULA)?",
        type: "single",
        options: [
            "Define terms of software use",
            "Provide free software",
            "Allow unlimited copying",
            "Ignore copyright"
        ],
        correct: [0],
        category: "Operational Procedures"
    },
    {
        id: 195,
        question: "What should be done before opening a computer case?",
        type: "single",
        options: [
            "Nothing",
            "Disconnect power and use ESD protection",
            "Pour water on it",
            "Work on carpet"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 196,
        question: "Which of the following are components of professionalism? (Select TWO)",
        type: "multiple",
        options: [
            "Respectful communication",
            "Tardiness",
            "Appropriate attire",
            "Dishonesty",
            "Laziness"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    },
    {
        id: 197,
        question: "What is the last step in the troubleshooting methodology?",
        type: "single",
        options: [
            "Identify the problem",
            "Test solution",
            "Document findings, actions, and outcomes",
            "Ignore the issue"
        ],
        correct: [2],
        category: "Operational Procedures"
    },
    {
        id: 198,
        question: "What does RTO stand for in disaster recovery?",
        type: "single",
        options: [
            "Real Time Operations",
            "Recovery Time Objective",
            "Remote Technical Operations",
            "Restore Time Options"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 199,
        question: "What should a technician do when dealing with a difficult customer?",
        type: "single",
        options: [
            "Argue back",
            "Remain calm, professional, and listen actively",
            "Hang up or walk away",
            "Insult them"
        ],
        correct: [1],
        category: "Operational Procedures"
    },
    {
        id: 200,
        question: "Which of the following are proper environmental disposal methods? (Select TWO)",
        type: "multiple",
        options: [
            "Recycle batteries at designated facilities",
            "Throw monitors in trash",
            "Use certified e-waste recyclers",
            "Dump chemicals outside",
            "Burn plastic components"
        ],
        correct: [0, 2],
        category: "Operational Procedures"
    }
];
