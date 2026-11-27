export const stats = [
  { id: 'biens', label: 'Biens actifs', value: 248, delta: '+12%', tone: 'blue' as const },
  { id: 'leads', label: 'Leads du mois', value: 186, delta: '+28%', tone: 'sand' as const },
  { id: 'visites', label: 'Visites planifiées', value: 64, delta: '+9%', tone: 'green' as const },
  { id: 'ca', label: 'Pipeline AED', value: '42,8 M', delta: '+18%', tone: 'gray' as const },
];

export const revenueData = [
  { mois: 'Jan', ventes: 4.2, locations: 1.8 },
  { mois: 'Fév', ventes: 5.1, locations: 2.1 },
  { mois: 'Mar', ventes: 4.8, locations: 2.4 },
  { mois: 'Avr', ventes: 6.3, locations: 2.0 },
  { mois: 'Mai', ventes: 7.1, locations: 2.7 },
  { mois: 'Juin', ventes: 8.4, locations: 3.1 },
];

export const pipelineData = [
  { etape: 'Nouveaux', valeur: 42 },
  { etape: 'Qualifiés', valeur: 31 },
  { etape: 'Visites', valeur: 24 },
  { etape: 'Offres', valeur: 14 },
  { etape: 'Closés', valeur: 9 },
];

export const properties = [
  {
    id: 1,
    titre: 'Penthouse Marina Gate',
    quartier: 'Dubai Marina',
    prix: '18,5 M AED',
    statut: 'Mandat exclusif',
    chambres: 4,
    surface: '420 m²',
    image: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=800&q=80',
  },
  {
    id: 2,
    titre: 'Villa Palm Jumeirah',
    quartier: 'Palm Jumeirah',
    prix: '32 M AED',
    statut: 'En visite',
    chambres: 6,
    surface: '780 m²',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  },
  {
    id: 3,
    titre: 'Résidence Downtown',
    quartier: 'Downtown Dubai',
    prix: '9,2 M AED',
    statut: 'Offre reçue',
    chambres: 3,
    surface: '210 m²',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
  },
  {
    id: 4,
    titre: 'Loft Business Bay',
    quartier: 'Business Bay',
    prix: '4,8 M AED',
    statut: 'Nouveau',
    chambres: 2,
    surface: '145 m²',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
  },
  {
    id: 5,
    titre: 'Villa Emirates Hills',
    quartier: 'Emirates Hills',
    prix: '45 M AED',
    statut: 'Mandat exclusif',
    chambres: 7,
    surface: '1200 m²',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  },
  {
    id: 6,
    titre: 'Suite JBR Walk',
    quartier: 'Jumeirah Beach',
    prix: '6,1 M AED',
    statut: 'En visite',
    chambres: 3,
    surface: '185 m²',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
  },
];

export const leads = [
  { id: 1, nom: 'Amira Al-Rashid', type: 'Acquéreur', budget: '15–20 M', score: 94, etape: 'Offre' },
  { id: 2, nom: 'James Whitmore', type: 'Investisseur', budget: '8–12 M', score: 87, etape: 'Visite' },
  { id: 3, nom: 'Sofia Mendes', type: 'Locataire', budget: '280 K/an', score: 72, etape: 'Qualifié' },
  { id: 4, nom: 'Hassan Quoraishi', type: 'Vendeur', budget: 'Estimation', score: 91, etape: 'Mandat' },
  { id: 5, nom: 'Elena Volkov', type: 'Acquéreur', budget: '25–30 M', score: 88, etape: 'Visite' },
];

export const aiInsights = [
  {
    id: 1,
    titre: 'Recommandation IA',
    texte: '3 biens Downtown correspondent au profil de Amira Al-Rashid avec un score de compatibilité de 96 %.',
  },
  {
    id: 2,
    titre: 'Qualification lead',
    texte: 'James Whitmore a un potentiel élevé : 4 interactions cette semaine et budget confirmé.',
  },
  {
    id: 3,
    titre: 'Automatisation',
    texte: '12 relances WhatsApp programmées pour les leads sans réponse depuis 48 h.',
  },
];

export const agenda = [
  { heure: '09:30', titre: 'Visite Palm Jumeirah', agent: 'Layla Hassan' },
  { heure: '11:00', titre: 'Appel investisseur DIFC', agent: 'Omar Said' },
  { heure: '14:15', titre: 'Signature mandat Marina', agent: 'Layla Hassan' },
  { heure: '16:45', titre: 'Revue pipeline équipe', agent: 'Direction' },
];

export const navLinks = [
  { id: 'vue', label: 'Vue globale' },
  { id: 'biens', label: 'Catalogue' },
  { id: 'crm', label: 'CRM' },
  { id: 'ia', label: 'Assistant IA' },
];
