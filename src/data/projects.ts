export type ProjectWorkType =
  | 'Ongoing Project'
  | 'Experience & Labs'
  | 'Academic Project'
  | 'Planned Capstone';

export type ProjectDiagramKey =
  | 'proxmox'
  | 'network'
  | 'wazuh'
  | 'hyperv'
  | 'iam'
  | 'hybrid-cloud';

export interface ProjectPhase {
  phase: string;
  state: string;
  detail: string;
}

export type ProjectIllustration =
  | 'proxmox'
  | 'network'
  | 'security'
  | 'hyperv'
  | 'iam'
  | 'cloud';

export interface EvidenceItem {
  slot: string;
  title: string;
  imageUrl: string;
  alt: string;
  caption: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  illustration: ProjectIllustration;
  diagramKey?: ProjectDiagramKey;
  workType: ProjectWorkType;
  status: string;
  detailLabel: string;
  approvedForPublic: boolean;
  /** Concise summary for homepage (~14-20 words) */
  description: string;
  technologies: string[];
  overview: string;
  objective: string;
  implemented: string[];
  evidenceNote: string;
  hasArchitectureDiagram?: boolean;
  galleryIntro?: string;
  evidenceGallery?: EvidenceItem[];
  diagramUrl?: string;
  diagramAlt?: string;
  phases: ProjectPhase[];
  futureImprovements: string[];
}

export const projects: PortfolioProject[] = [
  {
    slug: 'proxmox-homelab-infrastructure',
    title: 'Personal Proxmox Homelab Infrastructure',
    illustration: 'proxmox',
    diagramKey: 'proxmox',
    workType: 'Ongoing Project',
    status: 'Ongoing Project',
    detailLabel: 'Ongoing Project',
    approvedForPublic: true,
    description:
      'Self-hosted Proxmox VE homelab running UniFi networking, DNS filtering, security monitoring, and KVM/LXC experiments.',
    technologies: [
      'Proxmox VE',
      'KVM & LXC',
      'UniFi',
      'Wazuh',
      'AdGuard Home',
      'Docker'
    ],
    overview:
      'A personal homelab built on a dedicated Proxmox Server running Proxmox VE, connected behind an ISP Gateway, Network Router, UniFi Network Switch, and Wireless Access Point.',
    objective:
      'Consolidate networking, DNS filtering, security monitoring, media, and AI container experiments onto a single hypervisor without disrupting daily home connectivity.',
    implemented: [
      'Deployed Proxmox VE on a Proxmox Server behind an ISP Gateway, Network Router, UniFi Network Switch, and Wireless Access Point.',
      'Hosted and tested lab services across KVM and LXC including AdGuard Home (DNS filtering), UniFi Network (network management), Wazuh (security monitoring), Jellyfin (media services), Docker container infrastructure, FreeLLMAPI (AI experimentation), and a configured AI Docker Host VM.',
      'Maintained clean separation between active lab experiments and planned security or cloud connectivity upgrades.'
    ],
    evidenceNote:
      'All screenshots are permanently sanitized to remove IP/MAC addresses, usernames, browser URLs, hardware specs, and exact software versions.',
    hasArchitectureDiagram: true,
    galleryIntro:
      'A look inside my self-hosted infrastructure, including virtualization, service deployment, and resource monitoring.',
    evidenceGallery: [
      {
        slot: '01',
        title: 'Proxmox Datacenter Overview',
        imageUrl: '/images/proxmox/proxmox-datacenter-overview.webp',
        alt: 'Sanitized Proxmox VE datacenter overview listing LXC containers, virtual machine, and storage',
        caption: 'Datacenter summary showing active LXC containers, virtual machine, and storage layout.'
      },
      {
        slot: '02',
        title: 'Proxmox Server Summary',
        imageUrl: '/images/proxmox/proxmox-server-summary.webp',
        alt: 'Sanitized Proxmox server summary showing CPU, load, memory, and network traffic graphs',
        caption: 'Proxmox Server node resource utilization, load average, and network traffic.'
      },
      {
        slot: '03',
        title: 'UniFi Network Container Summary',
        imageUrl: '/images/proxmox/unifi-network-container.webp',
        alt: 'Sanitized UniFi Network LXC container summary showing status and resource telemetry',
        caption: 'UniFi Network LXC container status, memory allocation, and runtime telemetry.'
      },
      {
        slot: '04',
        title: 'Wazuh Container Summary',
        imageUrl: '/images/proxmox/wazuh-container.webp',
        alt: 'Sanitized Wazuh LXC container summary showing status and resource telemetry',
        caption: 'Wazuh LXC container status, CPU/memory usage, and network I/O summary.'
      },
      {
        slot: '05',
        title: 'AdGuard Home Container Summary',
        imageUrl: '/images/proxmox/adguard-container.webp',
        alt: 'Sanitized AdGuard Home LXC container summary showing status and resource telemetry',
        caption: 'AdGuard Home LXC container status, resource footprint, and network activity.'
      }
    ],
    phases: [
      {
        phase: 'Phase 1',
        state: 'Completed',
        detail: 'Proxmox Server setup with Proxmox VE, UniFi switching/Wi-Fi integration, and initial KVM/LXC provisioning.'
      },
      {
        phase: 'Phase 2',
        state: 'Ongoing',
        detail: 'Experimenting with AdGuard Home, UniFi Network, Wazuh, Jellyfin, Docker, FreeLLMAPI, and the AI Docker Host VM.'
      },
      {
        phase: 'Phase 3',
        state: 'Planned',
        detail: 'Network segmentation improvements, secure site-to-site VPN, hybrid cloud connectivity, and infrastructure automation.'
      }
    ],
    futureImprovements: [
      'Network segmentation improvements across wired and wireless lab workloads.',
      'Secure site-to-site VPN and hybrid cloud connectivity.',
      'Infrastructure automation for repeatable VM and container provisioning.'
    ]
  },
  {
    slug: 'network-infrastructure-it-operations',
    title: 'Network Infrastructure & IT Operations',
    illustration: 'network',
    diagramKey: 'network',
    workType: 'Experience & Labs',
    status: 'Experience & Labs',
    detailLabel: 'Professional Experience & Labs',
    approvedForPublic: true,
    description:
      'Workplace UniFi networking, VLANs, POS, and camera support paired with academic routing, switching, and homelab work.',
    technologies: [
      'Ubiquiti UniFi',
      'VLANs & Segmentation',
      'Point-to-Point Wireless',
      'POS & IP Cameras/NVR',
      'IPv4, OSPF & NAT/PAT'
    ],
    overview:
      'Combines practical Network & IT Technician experience at Maritime Fun Group with structured academic networking labs and ongoing personal homelab operations.',
    objective:
      'Maintain dependable wired and wireless operations across multi-device environments while applying core routing, switching, segmentation, and troubleshooting practices.',
    implemented: [
      'Maritime Fun Group (Professional Experience): Supported UniFi switching and wireless networks, wired and wireless troubleshooting, VLANs and segmentation, point-to-point wireless links, POS systems, IP cameras and NVR systems, and on-site IT support.',
      'Academic Networking Labs (Holland College): Completed structured labs covering IPv4 addressing, subnetting, Layer 2 switching, static routing, OSPF dynamic routing, and NAT/PAT.',
      'Personal Homelab (Ongoing): Applied UniFi switch and wireless management practices alongside DNS filtering and segmented lab workloads in a home Proxmox environment.'
    ],
    evidenceNote:
      'Employer network topologies, switch configurations, and internal addressing are excluded for security and privacy. The architecture diagram illustrates conceptual networking principles rather than an actual workplace layout.',
    hasArchitectureDiagram: true,
    phases: [
      {
        phase: 'Phase 1',
        state: 'Completed',
        detail: 'Academic networking labs covering IPv4 addressing, subnetting, switching, static routing, OSPF, and NAT/PAT.'
      },
      {
        phase: 'Phase 2',
        state: 'Professional Experience',
        detail: 'Network & IT Technician work at Maritime Fun Group supporting UniFi switching/Wi-Fi, VLANs, point-to-point wireless, POS, IP cameras/NVR, and on-site IT troubleshooting.'
      },
      {
        phase: 'Phase 3',
        state: 'Ongoing',
        detail: 'Applying switching, wireless, and network segmentation practices within a personal Proxmox and UniFi homelab.'
      }
    ],
    futureImprovements: [
      'Document repeatable wired, wireless, and point-to-point troubleshooting workflows.',
      'Expand VLAN segmentation and firewall policy testing across personal homelab services.'
    ]
  },
  {
    slug: 'wazuh-security-monitoring',
    title: 'Wazuh Security Monitoring',
    illustration: 'security',
    diagramKey: 'wazuh',
    workType: 'Ongoing Project',
    status: 'Ongoing Project',
    detailLabel: 'Ongoing Personal Project',
    approvedForPublic: true,
    description:
      'Ongoing Proxmox-hosted Wazuh container deployment building toward endpoint log collection, alert tuning, and SIEM workflows.',
    technologies: [
      'Wazuh',
      'Proxmox VE',
      'LXC Containers',
      'SIEM Concepts',
      'Log Analysis (Planned)'
    ],
    overview:
      'An ongoing personal cybersecurity project hosted as a running Wazuh LXC container on Proxmox VE, establishing the base platform for future hands-on SIEM and log-monitoring practice.',
    objective:
      'Deploy a self-hosted Wazuh container in the personal homelab and build step-by-step experience with centralized log visibility and security alert analysis.',
    implemented: [
      'Verified Current State: Deployed and verified a running Wazuh LXC container on Proxmox VE with active container resource telemetry.',
      'Lab Readiness: Positioned the Wazuh container alongside existing homelab workloads to prepare for future internal telemetry collection.',
      'Planned Learning Activities (Not Yet Completed): Enrolling lab endpoints with Wazuh agents, tuning alert rules, exploring threat detection and log correlation, and practicing vulnerability, compliance, and incident-response workflows.'
    ],
    evidenceNote:
      'Verified evidence currently covers the running Wazuh LXC container on Proxmox VE only. Endpoint enrollment, threat detection, vulnerability assessments, compliance audits, and incident response are planned future activities—not completed claims.',
    hasArchitectureDiagram: true,
    galleryIntro:
      'Verified Proxmox VE container summary confirming the running Wazuh LXC deployment (not an application or SIEM dashboard).',
    evidenceGallery: [
      {
        slot: '01',
        title: 'Wazuh LXC Container Summary',
        imageUrl: '/images/proxmox/wazuh-container.webp',
        alt: 'Sanitized Proxmox VE summary for the running Wazuh LXC container showing status and resource telemetry',
        caption: 'Wazuh LXC container summary showing running status and resource telemetry on Proxmox VE — not an application dashboard.'
      }
    ],
    phases: [
      {
        phase: 'Phase 1',
        state: 'Completed',
        detail: 'Provisioned and verified a running Wazuh LXC container hosted on Proxmox VE.'
      },
      {
        phase: 'Phase 2',
        state: 'Planned',
        detail: 'Enroll isolated lab Linux and Windows virtual machines using Wazuh agents for baseline log ingestion.'
      },
      {
        phase: 'Phase 3',
        state: 'Planned',
        detail: 'Practice alert tuning, log correlation, custom rules, and structured security monitoring workflows.'
      }
    ],
    futureImprovements: [
      'Enroll isolated lab virtual machines as Wazuh agents to practice centralized log collection.',
      'Explore alert tuning, DNS log correlation with AdGuard Home, and custom lab detection rules.',
      'Practice vulnerability assessment, compliance check, and incident-triage exercises in a controlled homelab.'
    ]
  },
  {
    slug: 'hyper-v-high-availability-lab',
    title: 'Hyper-V High Availability',
    illustration: 'hyperv',
    diagramKey: 'hyperv',
    workType: 'Academic Project',
    status: 'Academic Project',
    detailLabel: 'Academic Infrastructure Project',
    approvedForPublic: true,
    description:
      'Academic Windows Server lab exploring two Hyper-V hosts, failover clustering, shared SAN storage, and Live Migration.',
    technologies: [
      'Windows Server',
      'Hyper-V',
      'Failover Clustering',
      'Shared SAN & CSV',
      'Active Directory',
      'Live Migration'
    ],
    overview:
      'An academic infrastructure project examining Windows Server virtualization high availability across two Hyper-V hosts, Active Directory, failover clustering, shared SAN storage, and Live Migration.',
    objective:
      'Study how failover clustering, quorum with a file share witness, Cluster Shared Volumes, and Live Migration work together to support resilient virtual machine hosting.',
    implemented: [
      'Lab Objectives: Design a two-node Windows Server Hyper-V Failover Cluster backed by Active Directory and shared SAN storage to examine high-availability architecture.',
      'Implemented Configurations: Configured Windows Server and Active Directory prerequisites, joined two Hyper-V hosts to a failover cluster, connected shared SAN storage with Cluster Shared Volumes (CSV), configured quorum using a file share witness, and enabled Live Migration.',
      'Demonstrated Results & Scope: Confirmed cluster membership, shared storage accessibility, and Live Migration setup within a controlled academic lab; production failover benchmarks and availability metrics are not claimed.'
    ],
    evidenceNote:
      'Academic infrastructure project completed at Holland College. Internal lab addressing and course files are excluded, and no unverified failover test metrics or production uptime claims are made.',
    hasArchitectureDiagram: true,
    phases: [
      {
        phase: 'Phase 1',
        state: 'Completed',
        detail: 'Configured Windows Server prerequisites, Active Directory domain membership, and two Hyper-V host nodes.'
      },
      {
        phase: 'Phase 2',
        state: 'Completed',
        detail: 'Attached shared SAN storage with Cluster Shared Volumes (CSV) and configured quorum with a file share witness.'
      },
      {
        phase: 'Phase 3',
        state: 'Completed',
        detail: 'Built the failover cluster and configured Live Migration within the controlled academic lab environment.'
      }
    ],
    futureImprovements: [
      'Compare Windows Server Hyper-V Failover Clustering concepts with multi-node Proxmox VE high-availability patterns.',
      'Document repeatable verification steps for quorum planning and shared storage connectivity.'
    ]
  },
  {
    slug: 'identity-and-access-management',
    title: 'Identity & Access Management',
    illustration: 'iam',
    diagramKey: 'iam',
    workType: 'Academic Project',
    status: 'Academic Project',
    detailLabel: 'Academic Project',
    approvedForPublic: true,
    description:
      'Academic labs covering Active Directory, Group Policy, LDAP, Kerberos, Python ldap3 scripting, and Microsoft Entra ID.',
    technologies: [
      'Active Directory',
      'Group Policy',
      'LDAP & Kerberos',
      'Python (ldap3)',
      'Microsoft Entra ID'
    ],
    overview:
      'An academic project covering enterprise directory administration, Group Policy, LDAP and Kerberos concepts, programmatic directory queries with Python ldap3, and Microsoft Entra ID fundamentals.',
    objective:
      'Build practical familiarity with organizing Active Directory hierarchies, applying consistent policy baselines, querying directories with Python, and understanding cloud identity concepts.',
    implemented: [
      'Completed Labs — Active Directory & Group Policy: Built Windows Server Active Directory organizational units (OUs), user accounts, security groups, and Group Policy configurations in an academic test domain.',
      'Completed Labs — LDAP & Python Scripting: Developed Python scripts using ldap3 to query and inspect directory entries over LDAP in a controlled lab environment.',
      'Topics Studied & Planned Exploration: Studied authentication and authorization models, Kerberos authentication flows, and Microsoft Entra ID cloud identity concepts; hands-on hybrid synchronization and conditional access labs are planned future work.'
    ],
    evidenceNote:
      'Academic coursework and isolated test labs only—no production identity deployments, live directory data, or credentials are claimed or published.',
    hasArchitectureDiagram: true,
    phases: [
      {
        phase: 'Phase 1',
        state: 'Completed',
        detail: 'Active Directory OU structures, users and groups, and Group Policy labs on Windows Server.'
      },
      {
        phase: 'Phase 2',
        state: 'Completed',
        detail: 'LDAP protocol study and Python ldap3 directory query scripting in a test domain.'
      },
      {
        phase: 'Phase 3',
        state: 'Studied & Planned',
        detail: 'Studied Kerberos, authentication and authorization concepts, and Microsoft Entra ID with cloud identity labs planned next.'
      }
    ],
    futureImprovements: [
      'Practice conditional access policies and multi-factor authentication workflows in a dedicated developer tenant.',
      'Expand Python ldap3 scripts to audit test group memberships and inactive lab accounts.'
    ]
  },
  {
    slug: 'planned-hybrid-cloud-infrastructure',
    title: 'Hybrid Cloud Infrastructure',
    illustration: 'cloud',
    diagramKey: 'hybrid-cloud',
    workType: 'Planned Capstone',
    status: 'Planned Capstone',
    detailLabel: 'Planned Capstone Project — Not Yet Deployed',
    approvedForPublic: true,
    description:
      'Planned capstone connecting local Proxmox infrastructure to a cloud virtual network with VPN, IAM, and monitoring.',
    technologies: [
      'Proxmox VE',
      'Cloud Virtual Networking',
      'Site-to-Site VPN',
      'Centralized IAM',
      'Infrastructure Automation'
    ],
    overview:
      'A planned capstone project proposing a hybrid architecture connecting local Proxmox infrastructure with a cloud virtual network—explicitly in the planning stage and not yet deployed.',
    objective:
      'Design a segmented, secure hybrid infrastructure blueprint covering site-to-site VPN connectivity, centralized IAM, unified monitoring, and repeatable infrastructure automation.',
    implemented: [
      'Current Status (Planning Only): Defined proposed capstone architecture linking existing local Proxmox infrastructure to a future cloud virtual network.',
      'Proposed Scope (Not Yet Deployed): Cloud virtual networking, secure site-to-site VPN connectivity, network segmentation, centralized identity and access management, monitoring, and infrastructure automation.',
      'Deployment Disclaimer: No cloud resources, VPN tunnels, cloud services, or identity integrations have been provisioned or deployed yet.'
    ],
    evidenceNote:
      'This capstone project is explicitly planned and not yet deployed. No cloud resources, VPN tunnels, identity integrations, or operational metrics are claimed.',
    hasArchitectureDiagram: true,
    phases: [
      {
        phase: 'Phase 1',
        state: 'In Planning',
        detail: 'Defining proposed cloud virtual networking, subnet boundaries, and network segmentation design.'
      },
      {
        phase: 'Phase 2',
        state: 'Planned — Not Deployed',
        detail: 'Provision a cloud virtual network and establish a secure site-to-site VPN tunnel to local Proxmox workloads.'
      },
      {
        phase: 'Phase 3',
        state: 'Planned — Not Deployed',
        detail: 'Implement centralized IAM, hybrid monitoring, and infrastructure automation once core connectivity is validated.'
      }
    ],
    futureImprovements: [
      'Validate routing, firewall segmentation, and encrypted site-to-site VPN connectivity during capstone execution.',
      'Document repeatable infrastructure-as-code workflows for both local and cloud components.'
    ]
  }
];

export const publicProjects: PortfolioProject[] = projects.filter((p) => p.approvedForPublic);
