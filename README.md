# Présentation 3D: Responsabilité des Ingénieurs

## Description
Présentation interactive 3D sur le thème "Responsabilité des ingénieurs face aux conséquences imprévues des technologies".

Cette présentation explore les défis éthiques et les responsabilités des ingénieurs dans le développement technologique moderne.

## Contenu de la Présentation

### 11 Slides Couvrant:
1. **Page de Titre** - Introduction au sujet
2. **Introduction** - Le paradoxe du progrès
3. **Exemples Historiques** - Cas concrets de conséquences imprévues
4. **Types de Conséquences** - Environnementales, sociales, psychologiques, éthiques
5. **Responsabilités des Ingénieurs** - Anticipation, transparence, éthique, surveillance
6. **Cadres Éthiques** - Codes de déontologie et réglementations
7. **Approches Pratiques** - Méthodes concrètes d'application
8. **Défis et Obstacles** - Pressions commerciales et complexité
9. **Solutions** - Formation, collaboration, processus structurés
10. **Conclusion** - Impératif moral et vision d'avenir
11. **Questions** - Page finale pour discussion

## Fonctionnalités

### Visuels 3D
- Arrière-plan animé avec Three.js
- Système de particules dynamique
- Formes géométriques flottantes (torus, icosaèdre, octaèdre)
- Effets de lumière et d'ombre

### Navigation
- **Boutons**: Précédent / Suivant
- **Clavier**: 
  - Flèches gauche/droite ou haut/bas
  - Barre d'espace pour avancer
- **Tactile**: Swipe gauche/droite sur mobile
- Compteur de slides
- Barre de progression

### Design
- Interface moderne avec effet glassmorphism
- Animations fluides et transitions 3D
- Responsive (desktop, tablette, mobile)
- Gradient de couleurs dynamique
- Typographie Google Fonts (Poppins)

## Utilisation

### Ouvrir la Présentation
Ouvrez simplement le fichier `index.html` dans un navigateur web moderne:

```bash
# Option 1: Double-cliquer sur index.html

# Option 2: Avec Python
python -m http.server 8000
# Puis ouvrir http://localhost:8000

# Option 3: Avec Node.js
npx serve
```

### Navigation
- Cliquez sur "Suivant ▶" ou "◀ Précédent"
- Utilisez les flèches du clavier
- Swipez sur mobile/tablette

## Technologies Utilisées
- **HTML5** - Structure
- **CSS3** - Styles et animations
- **JavaScript (ES6+)** - Logique et interactivité
- **Three.js** - Rendu 3D et animations
- **Google Fonts** - Typographie (Poppins)

## Structure des Fichiers
```
/vercel/sandbox/
├── index.html      # Structure HTML de la présentation
├── styles.css      # Styles et animations CSS
├── script.js       # Logique JavaScript et Three.js
└── README.md       # Documentation
```

## Compatibilité
- Chrome/Edge (recommandé)
- Firefox
- Safari
- Opera
- Navigateurs mobiles modernes

## Personnalisation

### Modifier le Contenu
Éditez `index.html` pour changer le texte des slides.

### Changer les Couleurs
Modifiez les gradients dans `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Ajuster les Animations 3D
Personnalisez les paramètres dans `script.js`:
```javascript
particleSystem.rotation.y += 0.0005; // Vitesse de rotation
```

## Auteur
Nizar

## Licence
Libre d'utilisation pour des fins éducatives et de présentation.
