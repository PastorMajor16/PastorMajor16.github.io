---
titre:
  fr: Portail captif d’entreprise reconstruit en labo
  en: Enterprise captive portal rebuilt in a lab
resume:
  fr: Reconstruction en laboratoire virtuel du portail captif que j’avais contribué à mettre en place à la CODEC, avec pfSense.
  en: A virtual-lab rebuild, with pfSense, of the captive portal I helped deploy at CODEC.
domaine: reseaux
statut: encours
periode: { fr: Décembre 2026, en: December 2026 }
ordre: 1
vedette: true
outils: [pfSense CE, VirtualBox, Lubuntu, DNS / DHCP, HTML/CSS]
image: ./images/portail-captif-pfsense.png
imageAlt: { fr: Tableau de bord de pfSense avec les interfaces WAN et LAN, en: pfSense dashboard showing WAN and LAN interfaces }
contexte:
  fr: En 2022, pendant mon stage à la CODEC (Ouagadougou), j’ai contribué à un portail captif pour sécuriser l’accès au réseau de l’entreprise. Ce projet le reproduit dans un labo virtuel pour le documenter, le démontrer et aller plus loin.
  en: In 2022, during my internship at CODEC (Ouagadougou), I contributed to a captive portal securing the company’s network access. This project rebuilds it in a virtual lab to document it, demonstrate it and take it further.
realise:
  fr:
    - Installation de pfSense 2.7.2 et configuration des interfaces WAN / LAN (192.168.10.0/24)
    - Serveur DHCP et poste client Lubuntu connecté
    - Tests de connectivité vers la passerelle et vers Internet à travers la NAT
    - Dépannage DNS méthodique (REFUSED puis SERVFAIL), résolu par le mode Forwarding et l’ajustement de DNSSEC
  en:
    - Installed pfSense 2.7.2 and configured the WAN / LAN interfaces (192.168.10.0/24)
    - DHCP server and a connected Lubuntu client
    - Connectivity tests to the gateway and to the Internet through NAT
    - Step-by-step DNS troubleshooting (REFUSED, then SERVFAIL), fixed with Forwarding mode and a DNSSEC adjustment
resultats:
  fr:
    - Infrastructure du labo opérationnelle, chaque étape prouvée par une capture
    - "Prochaine étape : authentification, page de connexion personnalisée, limites de session et de débit"
  en:
    - Lab infrastructure up and running, each step backed by a screenshot
    - "Next: authentication, custom login page, session and bandwidth limits"
---
