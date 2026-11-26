/* Polyglot IT — vocabulary and phrases in 5 languages: fr, en, es, it, de.
   Works in the browser (window.POLYGLOT) and in Node for the tests. */
(function (root) {
  'use strict';
  const LANGS = { fr: 'Français', en: 'English', es: 'Español', it: 'Italiano', de: 'Deutsch' };
  const VOICE = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES', it: 'it-IT', de: 'de-DE' };
  const CATEGORIES = { network: 'Réseau', system: 'Systèmes', security: 'Sécurité', support: 'Support', cloud: 'Cloud et IA' };

  // [category, fr, en, es, it, de]
  const T = [
    ['network', 'le réseau', 'network', 'la red', 'la rete', 'das Netzwerk'],
    ['network', 'le routeur', 'router', 'el router', 'il router', 'der Router'],
    ['network', 'le commutateur', 'switch', 'el conmutador', 'lo switch', 'der Switch'],
    ['network', 'le pare-feu', 'firewall', 'el cortafuegos', 'il firewall', 'die Firewall'],
    ['network', 'l\'adresse IP', 'IP address', 'la dirección IP', 'l\'indirizzo IP', 'die IP-Adresse'],
    ['network', 'le masque de sous-réseau', 'subnet mask', 'la máscara de subred', 'la maschera di sottorete', 'die Subnetzmaske'],
    ['network', 'la passerelle par défaut', 'default gateway', 'la puerta de enlace predeterminada', 'il gateway predefinito', 'das Standard-Gateway'],
    ['network', 'la bande passante', 'bandwidth', 'el ancho de banda', 'la larghezza di banda', 'die Bandbreite'],
    ['network', 'le câble réseau', 'network cable', 'el cable de red', 'il cavo di rete', 'das Netzwerkkabel'],
    ['network', 'la borne Wi-Fi', 'Wi-Fi access point', 'el punto de acceso Wi-Fi', 'il punto di accesso Wi-Fi', 'der WLAN-Zugangspunkt'],
    ['network', 'le réseau local virtuel (VLAN)', 'virtual LAN (VLAN)', 'la red local virtual (VLAN)', 'la rete locale virtuale (VLAN)', 'das virtuelle LAN (VLAN)'],
    ['network', 'le VPN', 'VPN', 'la VPN', 'la VPN', 'das VPN'],
    ['network', 'la latence', 'latency', 'la latencia', 'la latenza', 'die Latenz'],
    ['network', 'le serveur DNS', 'DNS server', 'el servidor DNS', 'il server DNS', 'der DNS-Server'],
    ['system', 'le serveur', 'server', 'el servidor', 'il server', 'der Server'],
    ['system', 'le système d\'exploitation', 'operating system', 'el sistema operativo', 'il sistema operativo', 'das Betriebssystem'],
    ['system', 'la machine virtuelle', 'virtual machine', 'la máquina virtual', 'la macchina virtuale', 'die virtuelle Maschine'],
    ['system', 'l\'hyperviseur', 'hypervisor', 'el hipervisor', 'l\'hypervisor', 'der Hypervisor'],
    ['system', 'l\'annuaire Active Directory', 'Active Directory', 'el directorio activo', 'Active Directory', 'das Active Directory'],
    ['system', 'le compte utilisateur', 'user account', 'la cuenta de usuario', 'l\'account utente', 'das Benutzerkonto'],
    ['system', 'les droits d\'administrateur', 'administrator rights', 'los derechos de administrador', 'i diritti di amministratore', 'die Administratorrechte'],
    ['system', 'la sauvegarde', 'backup', 'la copia de seguridad', 'il backup', 'die Sicherung'],
    ['system', 'la restauration', 'restore', 'la restauración', 'il ripristino', 'die Wiederherstellung'],
    ['system', 'la mise à jour', 'update', 'la actualización', 'l\'aggiornamento', 'das Update'],
    ['system', 'le redémarrage', 'restart', 'el reinicio', 'il riavvio', 'der Neustart'],
    ['system', 'le disque dur', 'hard drive', 'el disco duro', 'il disco rigido', 'die Festplatte'],
    ['system', 'la mémoire vive', 'RAM', 'la memoria RAM', 'la memoria RAM', 'der Arbeitsspeicher'],
    ['system', 'le script', 'script', 'el script', 'lo script', 'das Skript'],
    ['system', 'la ligne de commande', 'command line', 'la línea de comandos', 'la riga di comando', 'die Befehlszeile'],
    ['system', 'la supervision', 'monitoring', 'la monitorización', 'il monitoraggio', 'die Überwachung'],
    ['system', 'le journal (log)', 'log', 'el registro', 'il log', 'das Protokoll'],
    ['security', 'la cybersécurité', 'cybersecurity', 'la ciberseguridad', 'la sicurezza informatica', 'die Cybersicherheit'],
    ['security', 'le mot de passe', 'password', 'la contraseña', 'la password', 'das Passwort'],
    ['security', 'la double authentification', 'two-factor authentication', 'la autenticación de dos factores', 'l\'autenticazione a due fattori', 'die Zwei-Faktor-Authentifizierung'],
    ['security', 'l\'hameçonnage', 'phishing', 'el phishing', 'il phishing', 'das Phishing'],
    ['security', 'le rançongiciel', 'ransomware', 'el ransomware', 'il ransomware', 'die Ransomware'],
    ['security', 'le logiciel malveillant', 'malware', 'el software malicioso', 'il malware', 'die Schadsoftware'],
    ['security', 'la vulnérabilité', 'vulnerability', 'la vulnerabilidad', 'la vulnerabilità', 'die Schwachstelle'],
    ['security', 'le correctif', 'patch', 'el parche', 'la patch', 'der Patch'],
    ['security', 'le chiffrement', 'encryption', 'el cifrado', 'la crittografia', 'die Verschlüsselung'],
    ['security', 'l\'incident de sécurité', 'security incident', 'el incidente de seguridad', 'l\'incidente di sicurezza', 'der Sicherheitsvorfall'],
    ['security', 'l\'attaque par force brute', 'brute-force attack', 'el ataque de fuerza bruta', 'l\'attacco di forza bruta', 'der Brute-Force-Angriff'],
    ['security', 'le moindre privilège', 'least privilege', 'el mínimo privilegio', 'il privilegio minimo', 'das Prinzip der geringsten Rechte'],
    ['security', 'l\'audit de sécurité', 'security audit', 'la auditoría de seguridad', 'l\'audit di sicurezza', 'das Sicherheitsaudit'],
    ['security', 'l\'ingénierie sociale', 'social engineering', 'la ingeniería social', 'l\'ingegneria sociale', 'das Social Engineering'],
    ['security', 'le plan de reprise d\'activité', 'disaster recovery plan', 'el plan de recuperación ante desastres', 'il piano di disaster recovery', 'der Notfallwiederherstellungsplan'],
    ['support', 'le ticket', 'ticket', 'el ticket', 'il ticket', 'das Ticket'],
    ['support', 'le service d\'assistance', 'help desk', 'el servicio de asistencia', 'l\'help desk', 'der Helpdesk'],
    ['support', 'l\'utilisateur', 'user', 'el usuario', 'l\'utente', 'der Benutzer'],
    ['support', 'la panne', 'outage', 'la avería', 'il guasto', 'der Ausfall'],
    ['support', 'le dépannage', 'troubleshooting', 'la resolución de problemas', 'la risoluzione dei problemi', 'die Fehlerbehebung'],
    ['support', 'la prise en main à distance', 'remote access', 'el acceso remoto', 'l\'accesso remoto', 'der Fernzugriff'],
    ['support', 'l\'imprimante', 'printer', 'la impresora', 'la stampante', 'der Drucker'],
    ['support', 'le message d\'erreur', 'error message', 'el mensaje de error', 'il messaggio di errore', 'die Fehlermeldung'],
    ['support', 'l\'escalade (niveau 2)', 'escalation (level 2)', 'la escalada (nivel 2)', 'l\'escalation (livello 2)', 'die Eskalation (Level 2)'],
    ['support', 'la base de connaissances', 'knowledge base', 'la base de conocimientos', 'la knowledge base', 'die Wissensdatenbank'],
    ['support', 'le délai de résolution', 'resolution time', 'el tiempo de resolución', 'il tempo di risoluzione', 'die Lösungszeit'],
    ['cloud', 'le nuage (cloud)', 'cloud', 'la nube', 'il cloud', 'die Cloud'],
    ['cloud', 'l\'intelligence artificielle', 'artificial intelligence', 'la inteligencia artificial', 'l\'intelligenza artificiale', 'die künstliche Intelligenz'],
    ['cloud', 'le modèle de langage', 'language model', 'el modelo de lenguaje', 'il modello linguistico', 'das Sprachmodell'],
    ['cloud', 'l\'invite (prompt)', 'prompt', 'la instrucción (prompt)', 'il prompt', 'der Prompt'],
    ['cloud', 'l\'injection de prompt', 'prompt injection', 'la inyección de prompt', 'la prompt injection', 'die Prompt-Injection'],
    ['cloud', 'les données personnelles', 'personal data', 'los datos personales', 'i dati personali', 'die personenbezogenen Daten'],
    ['cloud', 'l\'automatisation', 'automation', 'la automatización', 'l\'automazione', 'die Automatisierung'],
    ['cloud', 'le centre de données', 'data center', 'el centro de datos', 'il data center', 'das Rechenzentrum'],
  ];

  // [context, fr, en, es, it, de]
  const P = [
    ['support', 'Avez-vous essayé de redémarrer votre ordinateur ?', 'Have you tried restarting your computer?', '¿Ha probado a reiniciar su ordenador?', 'Ha provato a riavviare il computer?', 'Haben Sie versucht, Ihren Computer neu zu starten?'],
    ['support', 'Pouvez-vous me décrire le message d\'erreur ?', 'Could you describe the error message?', '¿Puede describirme el mensaje de error?', 'Può descrivermi il messaggio di errore?', 'Können Sie mir die Fehlermeldung beschreiben?'],
    ['support', 'Je vais prendre la main à distance sur votre poste.', 'I will connect to your computer remotely.', 'Voy a conectarme a su equipo a distancia.', 'Mi collegherò al suo computer da remoto.', 'Ich verbinde mich per Fernzugriff mit Ihrem Computer.'],
    ['support', 'Je transmets votre demande au niveau 2.', 'I am escalating your request to level 2.', 'Transfiero su solicitud al nivel 2.', 'Inoltro la sua richiesta al livello 2.', 'Ich leite Ihre Anfrage an Level 2 weiter.'],
    ['support', 'Le problème est résolu, je ferme le ticket.', 'The issue is solved, I am closing the ticket.', 'El problema está resuelto, cierro el ticket.', 'Il problema è risolto, chiudo il ticket.', 'Das Problem ist gelöst, ich schließe das Ticket.'],
    ['support', 'Ne communiquez jamais votre mot de passe, même au support.', 'Never share your password, not even with support.', 'No comparta nunca su contraseña, ni siquiera con el soporte.', 'Non comunichi mai la sua password, nemmeno all\'assistenza.', 'Geben Sie Ihr Passwort niemals weiter, auch nicht an den Support.'],
    ['support', 'Pour des raisons de sécurité, je dois vérifier votre identité.', 'For security reasons, I need to verify your identity.', 'Por motivos de seguridad, debo verificar su identidad.', 'Per motivi di sicurezza, devo verificare la sua identità.', 'Aus Sicherheitsgründen muss ich Ihre Identität überprüfen.'],
    ['security', 'Ne cliquez pas sur ce lien : c\'est un e-mail d\'hameçonnage.', 'Do not click this link: it is a phishing e-mail.', 'No haga clic en este enlace: es un correo de phishing.', 'Non clicchi su questo link: è un\'e-mail di phishing.', 'Klicken Sie nicht auf diesen Link: Es ist eine Phishing-E-Mail.'],
    ['security', 'Débranchez le câble réseau immédiatement.', 'Unplug the network cable immediately.', 'Desconecte el cable de red inmediatamente.', 'Scolleghi subito il cavo di rete.', 'Ziehen Sie sofort das Netzwerkkabel ab.'],
    ['security', 'Les sauvegardes sont testées chaque trimestre.', 'Backups are tested every quarter.', 'Las copias de seguridad se prueban cada trimestre.', 'I backup vengono testati ogni trimestre.', 'Die Sicherungen werden jedes Quartal getestet.'],
    ['interview', 'Je suis en formation de technicien systèmes et réseaux.', 'I am training as a systems and network technician.', 'Me estoy formando como técnico de sistemas y redes.', 'Sto seguendo una formazione come tecnico di sistemi e reti.', 'Ich mache eine Ausbildung zum System- und Netzwerktechniker.'],
    ['interview', 'J\'ai travaillé deux ans dans le support informatique à l\'international.', 'I worked in international IT support for two years.', 'Trabajé dos años en soporte informático internacional.', 'Ho lavorato due anni nell\'assistenza informatica internazionale.', 'Ich habe zwei Jahre im internationalen IT-Support gearbeitet.'],
    ['interview', 'Je me spécialise dans la sécurité de l\'intelligence artificielle.', 'I am specialising in AI security.', 'Me estoy especializando en la seguridad de la inteligencia artificial.', 'Mi sto specializzando nella sicurezza dell\'intelligenza artificiale.', 'Ich spezialisiere mich auf die Sicherheit künstlicher Intelligenz.'],
    ['interview', 'J\'ai construit un laboratoire virtuel pour pratiquer.', 'I built a virtual lab to practise.', 'Construí un laboratorio virtual para practicar.', 'Ho costruito un laboratorio virtuale per esercitarmi.', 'Ich habe ein virtuelles Labor zum Üben aufgebaut.'],
    ['interview', 'Je suis disponible pour travailler à distance.', 'I am available to work remotely.', 'Estoy disponible para trabajar a distancia.', 'Sono disponibile a lavorare da remoto.', 'Ich bin bereit, remote zu arbeiten.'],
    ['interview', 'Pouvez-vous me parler de votre infrastructure ?', 'Could you tell me about your infrastructure?', '¿Puede hablarme de su infraestructura?', 'Può parlarmi della vostra infrastruttura?', 'Können Sie mir etwas über Ihre Infrastruktur erzählen?'],
  ];

  const LANG_KEYS = Object.keys(LANGS);
  const toObj = (row, i) => ({ id: i, cat: row[0], ...Object.fromEntries(LANG_KEYS.map((l, k) => [l, row[k + 1]])) });
  const api = { LANGS, VOICE, CATEGORIES, terms: T.map(toObj), phrases: P.map(toObj) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.POLYGLOT = api;
})(this);
