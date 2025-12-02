export interface Question {
  id: number;
  question: string;
  options: { label: string; text: string }[];
  correctAnswer: string;
  topic: string;
}

export const questions: Question[] = [
  {
    id: 1,
    topic: "Exam Pool A",
    question: "env x='(){ :;};echo exploit' bash –c 'cat/etc/passwd'\n\nWhat is the Shellshock bash vulnerability attempting to do on a vulnerable Linux host?",
    options: [
      { label: "A", text: "Removes the passwd file" },
      { label: "B", text: "Changes all passwords in passwd" },
      { label: "C", text: "Add new user to the passwd file" },
      { label: "D", text: "Display passwd content to prompt" }
    ],
    correctAnswer: "D"
  },
  {
    id: 2,
    topic: "Exam Pool A",
    question: "The Heartbleed bug was discovered in 2014 and is widely referred to under MITRE's Common Vulnerabilities and Exposures (CVE) as CVE-2014-0160. This bug affects the OpenSSL implementation of the Transport Layer Security (TLS) protocols defined in RFC6520.\n\nWhat type of key does this bug leave exposed to the Internet making exploitation of any compromised system very easy?",
    options: [
      { label: "A", text: "Public" },
      { label: "B", text: "Private" },
      { label: "C", text: "Shared" },
      { label: "D", text: "Root" }
    ],
    correctAnswer: "B"
  },
  {
    id: 3,
    topic: "Exam Pool A",
    question: "What two conditions must a digital signature meet?",
    options: [
      { label: "A", text: "Has to be the same number of characters as a physical signature and must be unique." },
      { label: "B", text: "Has to be unforgeable, and has to be authentic." },
      { label: "C", text: "Must be unique and have special characters." },
      { label: "D", text: "Has to be legible and neat." }
    ],
    correctAnswer: "B"
  },
  {
    id: 4,
    topic: "Exam Pool A",
    question: "Let's imagine three companies (A, B and C), all competing in a challenging global environment. Company A and B are working together in developing a product that will generate a major competitive advantage for them. Company A has a secure DNS server while company B has a DNS server vulnerable to spoofing. With a spoofing attack on the DNS server of company B, company C gains access to outgoing e-mails from company B. How do you prevent DNS spoofing?",
    options: [
      { label: "A", text: "Install DNS logger and track vulnerable packets" },
      { label: "B", text: "Disable DNS timeouts" },
      { label: "C", text: "Install DNS Anti-spoofing" },
      { label: "D", text: "Disable DNS Zone Transfer" }
    ],
    correctAnswer: "C"
  },
  {
    id: 5,
    topic: "Exam Pool A",
    question: "Bob is doing a password assessment for one of his clients. Bob suspects that security policies are not in place. He also suspects that weak passwords are probably the norm throughout the company he is evaluating. Bob is familiar with password weaknesses and key loggers.\n\nWhich of the following options best represents the means that Bob can adopt to retrieve passwords from his clients hosts and servers?",
    options: [
      { label: "A", text: "Hardware, Software, and Sniffing." },
      { label: "B", text: "Hardware and Software Keyloggers." },
      { label: "C", text: "Passwords are always best obtained using Hardware key loggers." },
      { label: "D", text: "Software only, they are the most effective." }
    ],
    correctAnswer: "A"
  },
  {
    id: 6,
    topic: "Exam Pool A",
    question: "When analyzing the IDS logs, the system administrator noticed an alert was logged when the external router was accessed from the administrator's Computer to update the router configuration. What type of an alert is this?",
    options: [
      { label: "A", text: "False negative" },
      { label: "B", text: "True negative" },
      { label: "C", text: "True positive" },
      { label: "D", text: "False positive" }
    ],
    correctAnswer: "D"
  },
  {
    id: 7,
    topic: "Exam Pool A",
    question: "Which of the following Linux commands will resolve a domain name into IP address?",
    options: [
      { label: "A", text: ">host-t a hackeddomain.com" },
      { label: "B", text: ">host-t ns hackeddomain.com" },
      { label: "C", text: ">host -t soa hackeddomain.com" },
      { label: "D", text: ">host -t AXFR hackeddomain.com" }
    ],
    correctAnswer: "A"
  },
  {
    id: 8,
    topic: "Exam Pool A",
    question: "Which of the following tools performs comprehensive tests against web servers, including dangerous files and CGIs?",
    options: [
      { label: "A", text: "Nikto" },
      { label: "B", text: "John the Ripper" },
      { label: "C", text: "Dsniff" },
      { label: "D", text: "Snort" }
    ],
    correctAnswer: "A"
  },
  {
    id: 9,
    topic: "Exam Pool A",
    question: "The company ABC recently contracts a new accountant. The accountant will be working with the financial statements. Those financial statements need to be approved by the CFO and then they will be sent to the accountant but the CFO is worried because he wants to be sure that the information sent to the accountant was not modified once he approved it. Which of the following options can be useful to ensure the integrity of the data?",
    options: [
      { label: "A", text: "The CFO can use a hash algorithm in the document once he approved the financial statements" },
      { label: "B", text: "The CFO can use an excel file with a password" },
      { label: "C", text: "The financial statements can be sent twice, one by email and the other delivered in USB and the accountant can compare both to be sure is the same document" },
      { label: "D", text: "The document can be sent to the accountant using an exclusive USB for that document" }
    ],
    correctAnswer: "A"
  },
  {
    id: 10,
    topic: "Exam Pool A",
    question: "You have gained physical access to a Windows 2008 R2 server which has an accessible disc drive. When you attempt to boot the server and log in, you are unable to guess the password. In your toolkit, you have an Ubuntu 9.10 Linux LiveCD. Which Linux-based tool can change any user's password or activate disabled Windows accounts?",
    options: [
      { label: "A", text: "John the Ripper" },
      { label: "B", text: "SET" },
      { label: "C", text: "CHNTPW" },
      { label: "D", text: "Cain & Abel" }
    ],
    correctAnswer: "C"
  },
  {
    id: 11,
    topic: "Exam Pool A",
    question: "Your company performs penetration tests and security assessments for small and medium-sized business in the local area. During a routine security assessment, you discover information that suggests your client is involved with human trafficking.\n\nWhat should you do?",
    options: [
      { label: "A", text: "Confront the client in a respectful manner and ask her about the data." },
      { label: "B", text: "Copy the data to removable media and keep it in case you need it." },
      { label: "C", text: "Ignore the data and continue the assessment until completed as agreed." },
      { label: "D", text: "Immediately stop work and contact the proper legal authorities." }
    ],
    correctAnswer: "D"
  },
  {
    id: 12,
    topic: "Exam Pool A",
    question: "Identify the UDP port that Network Time Protocol (NTP) uses as its primary means of communication?",
    options: [
      { label: "A", text: "113" },
      { label: "B", text: "69" },
      { label: "C", text: "123" },
      { label: "D", text: "161" }
    ],
    correctAnswer: "C"
  },
  {
    id: 13,
    topic: "Exam Pool A",
    question: "Todd has been asked by the security officer to purchase a counter-based authentication system. Which of the following best describes this type of system?",
    options: [
      { label: "A", text: "A biometric system that bases authentication decisions on behavioral attributes." },
      { label: "B", text: "A biometric system that bases authentication decisions on physical attributes." },
      { label: "C", text: "An authentication system that creates one-time passwords that are encrypted with secret keys." },
      { label: "D", text: "An authentication system that uses passphrases that are converted into virtual passwords." }
    ],
    correctAnswer: "C"
  },
  {
    id: 14,
    topic: "Exam Pool A",
    question: "Which mode of IPSec should you use to assure security and confidentiality of data within the same LAN?",
    options: [
      { label: "A", text: "ESP transport mode" },
      { label: "B", text: "ESP confidential" },
      { label: "C", text: "AH permiscuous" },
      { label: "D", text: "AH Tunnel mode" }
    ],
    correctAnswer: "A"
  },
  {
    id: 15,
    topic: "Exam Pool A",
    question: "An incident investigator asks to receive a copy of the event logs from all firewalls, proxy servers, and Intrusion Detection Systems (IDS) on the network of an organization that has experienced a possible breach of security. When the investigator attempts to correlate the information in all of the logs, the sequence of many of the logged events do not match up.\n\nWhat is the most likely cause?",
    options: [
      { label: "A", text: "The network devices are not all synchronized." },
      { label: "B", text: "Proper chain of custody was not observed while collecting the logs." },
      { label: "C", text: "The attacker altered or erased events from the logs." },
      { label: "D", text: "The security breach was a false positive." }
    ],
    correctAnswer: "A"
  },
  {
    id: 16,
    topic: "Exam Pool A",
    question: "In the field of cryptanalysis, what is meant by a 'rubber-hose' attack?",
    options: [
      { label: "A", text: "Forcing the targeted keystream through a hardware-accelerated device such as an ASIC." },
      { label: "B", text: "A backdoor placed into a cryptographic algorithm by its creator." },
      { label: "C", text: "Extraction of cryptographic secrets through coercion or torture." },
      { label: "D", text: "Attempting to decrypt ciphertext by making logical assumptions about the contents of the original plaintext." }
    ],
    correctAnswer: "C"
  },
  {
    id: 17,
    topic: "Exam Pool A",
    question: "The following is an entry captured by a network IDS. You are assigned the task of analyzing this entry. You notice the value 0x90, which is the most common NOOP instruction for the Intel processor. You figure that the attacker is attempting a buffer overflow attack. You also notice '/bin/sh' in the ASCII part of the output.\n\nAs an analyst what would you conclude about the attack?",
    options: [
      { label: "A", text: "The buffer overflow attack has been neutralized by the IDS" },
      { label: "B", text: "The attacker is creating a directory on the compromised machine" },
      { label: "C", text: "The attacker is attempting a buffer overflow attack and has succeeded" },
      { label: "D", text: "The attacker is attempting an exploit that launches a command-line shell" }
    ],
    correctAnswer: "D"
  },
  {
    id: 18,
    topic: "Exam Pool A",
    question: "One of your team members has asked you to analyze the following SOA record. What is the TTL? Rutgers.edu.SOA NS1.Rutgers.edu ipad.college.edu (200302028 3600 3600 604800 2400.)",
    options: [
      { label: "A", text: "200303028" },
      { label: "B", text: "3600" },
      { label: "C", text: "604800" },
      { label: "D", text: "2400" }
    ],
    correctAnswer: "D"
  },
  {
    id: 19,
    topic: "Exam Pool A",
    question: "As a securing consultant, what are some of the things you would recommend to a company to ensure DNS security? (Choose multiple)",
    options: [
      { label: "A", text: "Use the same machines for DNS and other applications" },
      { label: "B", text: "Harden DNS servers" },
      { label: "C", text: "Use split-horizon operation for DNS servers" },
      { label: "D", text: "Restrict Zone transfers" },
      { label: "E", text: "Have subnet diversity between DNS servers" }
    ],
    correctAnswer: "B, C, D, E"
  },
  {
    id: 20,
    topic: "Exam Pool A",
    question: "One of your team members has asked you to analyze the following SOA record. What is the version? Rutgers.edu.SOA NS1.Rutgers.edu ipad.college.edu (200302028 3600 3600 604800 2400.)",
    options: [
      { label: "A", text: "200303028" },
      { label: "B", text: "3600" },
      { label: "C", text: "604800" },
      { label: "D", text: "2400" }
    ],
    correctAnswer: "A"
  }
];
