export interface ExperienceEntry {
  organization: string;
  role: string;
  period: string;
  type: 'Professional Experience' | 'Education';
  location: string;
  summary: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SiteConfig {
  name: string;
  titleRole: string;
  focus: string;
  heroIntro: string;
  location: string;
  education: string;
  aboutParagraphs: string[];
  careerInterests: string[];
  technicalSkills: SkillGroup[];
  experience: ExperienceEntry[];
  /**
   * Leave contact and resume fields empty ("") until verified details are confirmed.
   * Unverified or placeholder links are never rendered publicly.
   */
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  resumeUrl: string;
  ogImage: string;
}

export const siteConfig: SiteConfig = {
  name: 'Bhavishya',
  titleRole: 'Computer Networking Technology Student',
  focus: 'Cybersecurity, Infrastructure & Cloud Engineering',
  heroIntro:
    'Hands-on IT and networking experience across UniFi networks, virtualized labs, and facility systems—focused on cybersecurity, infrastructure, and cloud engineering.',
  location: 'Prince Edward Island, Canada',
  education: 'Computer Networking Technology — Holland College',
  aboutParagraphs: [
    'I enjoy the practical side of infrastructure—diagnosing connectivity issues, organizing virtualized environments, and designing access controls that stay dependable under everyday use.',
    'My background bridges hands-on facility troubleshooting at Delta Hotels, workplace network support at Maritime Fun Group, and structured lab work at Holland College, with a long-term focus on cybersecurity, infrastructure, and cloud engineering.'
  ],
  careerInterests: [
    'Cybersecurity & Monitoring',
    'Network & Systems Infrastructure',
    'Server Virtualization',
    'Cloud Engineering'
  ],
  technicalSkills: [
    {
      category: 'Networking',
      items: [
        'UniFi Switching & Wi-Fi',
        'VLANs & Segmentation',
        'IPv4 Subnetting & Routing',
        'OSPF & NAT/PAT',
        'POS & IP Cameras/NVR'
      ]
    },
    {
      category: 'Infrastructure & Virtualization',
      items: [
        'Proxmox VE',
        'KVM & LXC',
        'Windows Server',
        'Hyper-V Clustering',
        'Linux & Docker'
      ]
    },
    {
      category: 'Security & Identity',
      items: [
        'Active Directory',
        'Group Policy',
        'Microsoft Entra ID',
        'LDAP & Kerberos',
        'Wazuh (Lab)'
      ]
    },
    {
      category: 'Cloud & Scripting',
      items: [
        'Python (ldap3)',
        'DNS Filtering',
        'Cloud Networking Concepts',
        'Site-to-Site VPN Concepts',
        'IT Troubleshooting'
      ]
    }
  ],
  experience: [
    {
      organization: 'Maritime Fun Group',
      role: 'Network & IT Technician',
      period: 'May 2026',
      type: 'Professional Experience',
      location: 'Prince Edward Island, Canada',
      summary:
        'Supported UniFi switching and wireless networks, VLAN segmentation, POS terminals, IP cameras and NVR systems, and on-site IT troubleshooting.'
    },
    {
      organization: 'Delta Hotels',
      role: 'Maintenance Engineer',
      period: 'June 2024 – Present',
      type: 'Professional Experience',
      location: 'Prince Edward Island, Canada',
      summary:
        'Delivered systematic troubleshooting, preventive maintenance, practical problem-solving, and day-to-day operational reliability across building systems.'
    },
    {
      organization: 'Holland College',
      role: 'Computer Networking Technology',
      period: 'Expected Graduation: April 2027',
      type: 'Education',
      location: 'Prince Edward Island, Canada',
      summary:
        'Focused on routing, switching, server virtualization, Windows and Linux administration, directory services, and network security.'
    }
  ],
  // Confirmed public contact links; resume remains empty until PDF is provided
  email: 'bhavishyasharma6@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/bhavishya1999/',
  githubUrl: 'https://github.com/bhavishyasharma6-a11y',
  resumeUrl: '/resume/Bhavishya-Resume.pdf',
  ogImage: '/og-image.png'
};
