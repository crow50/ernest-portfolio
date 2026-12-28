# Ernest Baker<br>DevSecOps Engineer | U.S. Army Veteran

<div align="center">


[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ernest%20Baker-blue?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ernestlbaker)
[![GitHub followers](https://img.shields.io/github/followers/crow50?label=Follow%20Me%20on%20GitHub&style=social)](https://github.com/crow50)

</div>

---

<div align="center">

| DevSecOps | Automation | CI/CD |
|:-----------:|:------------:|:-------:|
| [![Gitleaks Scan](https://github.com/crow50/ernest-portfolio/actions/workflows/gitleaks-scanning.yml/badge.svg)](https://github.com/crow50/ernest-portfolio/actions/workflows/gitleaks-scanning.yml) | [![Dependabot Updates](https://github.com/crow50/ernest-portfolio/actions/workflows/dependabot/dependabot-updates/badge.svg)](https://github.com/crow50/ernest-portfolio/actions/workflows/dependabot/dependabot-updates) | [![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?logo=cloudflare&logoColor=white)](https://ernestbaker.me) |
| [![Trivy Container Scan](https://github.com/crow50/ernest-portfolio/actions/workflows/trivy-scanning.yaml/badge.svg)](https://github.com/crow50/ernest-portfolio/actions/workflows/trivy-scanning.yaml) | [![CI](https://github.com/crow50/ernest-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/crow50/ernest-portfolio/actions/workflows/ci.yml) | [![Docker Build](https://img.shields.io/github/actions/workflow/status/crow50/ernest-portfolio/build-and-push-container.yml?label=Docker%20Build&logo=docker)](https://github.com/crow50/ernest-portfolio/actions/workflows/build-and-push-container.yml) |

</div>

---

## 👋 [Welcome to my Portfolio](https://ernestbaker.me)

I'm Ernest, a **DevSecOps Engineer** with 10+ years in systems analysis, administration, and automation. I build automated infrastructure and CI/CD pipelines, and self-hosted applications where security is part of the design. This repo powers my portfolio site and shows projects covering **secure development, CI/CD workflows, and system reliability**.

---

## 🛠️ Skills & Tools

* **DevSecOps & CI/CD:** Git, GitHub, GitHub Actions, GitHub Advanced Security, Gitleaks, Trivy, Syft, Grype, Semgrep, Bandit, Hadolint, pip-audit, Pre-commit, SBOM Generation, Threat Modeling, OWASP ASVS, CVE/CVSS Vulnerability Analysis, Applied ML for Security Scoring
* **Systems Engineering & Governance:** IT Governance, Infrastructure & Network Design, Project Management, Requirements Gathering, UAT, Digital Transformation
* **Automation & Programming:** Python, Bash, C++, Java, SQL, YAML, Markdown, HTML
* **Platforms, Virtualization & Cloud:** Windows Server, Linux, VMware, Proxmox, Docker, Docker Compose, Kubernetes (k3s), Cloudflare Workers, Caddy, Digital Ocean, nginx, vsftpd
* **Networking & Security Tools:** VLANs, Subnetting, VPNs, Load Balancing, Multi-Gigabit Networking, iSCSI, Ethernet, Cellular, TCP/IP, nmap, Wireshark, Hardware MFA (YubiKey)
* **Infrastructure Automation:** Traefik, n8n, Pi-hole
* **Database Management:** SQL Server, Oracle, MySQL, PostgreSQL
* **Tools & Applications:** Itron FDM, Fixed Network 100, OpenWay, SSMS, Oracle Billing & MDM, Cherwell

---

## 🏗️ Projects

### **Parallax: Provenance and Tamper-Evident Hashing for Launch Data**

* **Objective:** Senior capstone (CSEC 499, Stetson University), done on my own. Launch trackers pull from a small number of shared sources, so data that is wrong or altered upstream can spread to every application that reuses it. The goal is to describe what a source said and when it was retrieved, and to show when a stored record has changed.
* **What:** Each launch record from Launch Library 2 is written to PostgreSQL with a payload hash, a content hash of eight fields, and a chain hash that includes the previous record's hash. Separate ingest and reader database roles keep anyone but the admin from changing a stored row. A check of 8,189 stored records found no mismatches. Removing a record from the middle of a chain failed its previous-hash check, and editing a payload failed its payload, content and chain checks. The limitations are that deleting the newest record goes unnoticed, that only eight fields count as content, and that confidence scoring across sources is not built.
* **Repo:** [Parallax](https://github.com/crow50/Parallax-Capstone)

### **DOOM: Self-Hosted Inventory, Built Secure by Design**

* **Objective:** Build an inventory system for sites, shelves and bins, with QR and NFC labels, as a secure-coding project.
* **What:** The threat model was written before the code, and each control traces back to a threat named in it. The audit log is hash-chained and the application's database role cannot update or delete it. The application is Flask on PostgreSQL, Redis and Caddy in Docker Compose, with TLS verified between services and ClamAV scanning uploads. CI runs Semgrep, Bandit, Gitleaks, Hadolint and pip-audit, and restores a backup into an empty database. Controls are tracked against OWASP ASVS 5.0 with the open findings listed, and no ASVS level is claimed.
* **Repo:** [DOOM](https://github.com/crow50/DOOM)

### **Plant Dashboard**

* **Objective:** A phone-first app for tracking everything you grow, from one potted plant to a food forest.
* **What:** An offline PWA in React and TypeScript that keeps the garden on the device; Google Drive sync is in progress. The built-in plant guides list their sources, record toxicity for people and pets, and show feeding amounts only after a person has reviewed that section. It is served from Cloudflare Workers with a strict CSP and Trusted Types, and the build fails if a security header is missing. CI runs weekly Semgrep, Trivy and SBOM scans, and actions are pinned to commit SHAs.
* **Repo:** [Plant-Dashboard](https://github.com/crow50/Plant-Dashboard)

### **LibraryAssembler**

* **Objective:** A self-hosted library for a household's ebooks and audiobooks that organizes the files already there and finds the ones that are missing, in the style of Sonarr and Radarr.
* **What:** Python and Flask on SQLite, with a JSON API and an MCP server in one process. Events are recorded on a provenance model based on W3C PROV-DM, and conflicting metadata is resolved by truth discovery. Passwords are hashed with Argon2, forms are CSRF protected, API requests are rate limited, and the first admin is created with a one-time setup code. CI runs tests, Semgrep and Gitleaks and builds the Docker image.
* **Repo:** [libraryassembler](https://github.com/crow50/libraryassembler)

### **Rocket Junkie**

* **Objective:** An Android app that puts what is needed to watch a rocket launch in one place.
* **What:** Native Kotlin and Jetpack Compose, reading from a Cloudflare Worker that polls Launch Library 2 and stores each launch with its source and how fresh the data is. The user's location and the launches they follow stay on the phone. The Worker accepts only HTTPS, rate limits each client and validates every request, and a test enforces each rule. CI builds the APK and runs Semgrep, Gitleaks and a weekly SBOM.
* **Repo:** [rocket-junkie](https://github.com/crow50/rocket-junkie)

### **Container Vulnerability Scanning with Trivy**

* **Objective:** Scan container images for OS package, dependency, and secrets vulnerabilities.
* **What:** Used Trivy to scan a container image and automated the scan in a GitHub Actions pipeline, documenting the full workflow from a vulnerable base image through scan results and remediation.
* **Repo:** [trivy-container-security](https://github.com/crow50/trivy-container-security)

### **Supply Chain Security with SBOM**

* **Objective:** Demonstrate end-to-end software supply-chain vulnerability management.
* **What:** Generated an SBOM with Syft, scanned it with Grype, triaged 47 initial findings down to the one with an available fix, remediated it, and rebuilt/rescanned to confirm.
* **Repo:** [supply-chain-security-with-sbom](https://github.com/crow50/supply-chain-security-with-sbom)

### **Predicting CVSS Vulnerability Severity with Machine Learning**

* **Objective:** Predict CVSS base severity from attack characteristics and real-world exploit signals, for a Big Data Mining and Analytics course.
* **What:** Trained a Random Forest Regression model on ~156,000 NVD vulnerability records (CVE, CISA KEV, EPSS data). Achieved an R² of 0.986, identified integrity impact and network attack vectors as the strongest predictors, and caught/corrected a data-leakage bug in an earlier iteration.
* **Course:** Big Data Mining and Analytics (CINF 401/8756), Stetson University

### **Capture-the-Flag Infrastructure Setup (NJ3CT)**

* **Objective:** Build and harden infrastructure for a team CTF exercise.
* **What:** Provisioned a DigitalOcean VM, hardened SSH, stood up nginx and vsftpd, and built deliberately vulnerable services (anonymous FTP, path-traversal targets) for teammates to practice enumeration and exploitation against.

### **Secrets Scanning in Git Repositories**

* **Objective:** Demonstrate detection and prevention of secrets leakage using local and CI/CD tools.
* **What:** Integrated Gitleaks into GitHub Actions to scan commits and PRs, added pre-commit hooks for local protection, and showcased GitHub Advanced Security push protection. Originated as an in-class CI/CD security demo for Introduction to Cybersecurity. Demo includes fake secrets, pipeline failure, remediation, and history cleanup with git-filter-repo.
* **Repo:** [Gitleaks Secret Scanning](https://github.com/crow50/Gitleaks-Secret-Scanning)

### **Portfolio CI/CD Pipeline**

* **Objective:** Build a personal portfolio site with automated deployments using GitHub Actions + Cloudflare.
* **What:** GitOps workflow basics, static site hosting, version control, and deployment automation.
* **Repo:** [Portfolio Source](https://github.com/crow50/ernest-portfolio)

### **DOE Grant Data Extraction Script**

* **Objective:** Execute and maintain Python scripts to generate datasets for DOE Grid Modernization grant reporting.
* **What:** Scripting fundamentals, data extraction, and operational support for compliance workflows.
* **Repo:** [DOE Script](https://github.com/crow50/ernest-portfolio/blob/main/previous-experience/duquesne-light-company/odms_data_extraction.py)

### **Open Source Guestbook Contribution**

* **Objective:** Open-source collaboration learning GitHub forking, branching, and PR submission workflow.
* **What:** Basic open-source contribution practices, collaborative version control skills.
* **Merged PR:** [Guestbook PR](https://github.com/OpenSource-Communities/guestbook/pull/705)

### **CloudRF API Clients - Python 3 Migration**

* **Objective:** Add compatibility for CloudRF API clients using Python 3 while preserving Python 2 usage.
* **What:** Refactored syntax/imports, split 2.x/3.x paths for compatibility; PR merged upstream.
* **Merged PR:** [CloudRF #2 - Python changes](https://github.com/Cloud-RF/CloudRF-API-clients/pull/2)

**AI use.** The words in my Parallax paper are my own; Claude was used for ideation, problem review, code review, research support and documentation support, as the capstone poster discloses. DOOM, Plant Dashboard, LibraryAssembler and Rocket Junkie are built with Claude Code, an AI coding agent, under the rules in each repository's `AGENTS.md` or `CLAUDE.md`. The project descriptions above were drafted with Claude Code from each repository's README and code.

---

## 🌟 Professional Background

* **Duquesne Light Company - Software & Systems Analyst III**

  * Maintained Python scripts delivering DOE reporting datasets for \$19.7M grant compliance.
  * Converted legacy manual processes to Python-based workflows, reducing recurring work hours.

* **City of Cleveland - Systems Analyst**

  * Automated manual workflows saving 5+ hours per week in operational tasks.
  * Supported network infrastructure for Automated Meter Reading systems, maintaining 98% uptime.

* **Itron - Field Engineer & QA**

  * Performed field testing and QA for utility data collection systems.
  * Ensured operational reliability for deployed hardware/software systems.

---

## 🎓 Education & Training

* **Stetson University:** B.S. Cybersecurity (in progress)
* **Relevant Coursework:** Applied Cryptography, Big Data Mining & Analytics, Introduction to Cybersecurity
* **Certifications & Courses:** Service Planning & Architecture, Project Risk Management, Python Programming

---
