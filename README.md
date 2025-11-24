# 🎬 Movies Gallery - Comparaison des Solutions de Gestion d'État

Ce projet démontre trois approches différentes pour la gestion d'état globale en React à travers une application de galerie de films utilisant l'API TMDb.

## 📁 Structure du Projet

```
film-app/
├── version-1-context/     # Implémentation avec useContext
├── version-2-redux/       # Implémentation avec Redux Toolkit
├── version-3-zustand/     # Implémentation avec Zustand
└── README.md             # Ce fichier
```

## 🎯 Fonctionnalités

Toutes les versions implémentent les mêmes fonctionnalités :

- ✅ Chargement des films populaires depuis l'API TMDb
- ✅ Affichage en grille avec poster, titre, note et année de sortie
- ✅ Système de favoris (⭐) pour chaque film
- ✅ Header affichant le nombre total de favoris
- ✅ Barre latérale avec la liste des films favoris
- ✅ Filtrage par genre (Action, Comedy, Drama, Horror, etc.)
- ✅ Recherche de films par titre

## 🚀 Installation et Démarrage

### Configuration Préalable

Créez un fichier `.env` dans chaque dossier de version en copiant `.env.example` et ajoutez votre clé API TMDb :

```bash
# Dans chaque dossier (version-1-context, version-2-redux, version-3-zustand)
cp .env.example .env
# Puis modifiez .env avec votre clé API TMDb
```

Obtenez votre clé API gratuite sur [TMDb](https://www.themoviedb.org/settings/api).

### Version 1 - useContext

```bash
cd version-1-context
npm install
npm run dev
```

Accès : http://localhost:5173

### Version 2 - Redux Toolkit

```bash
cd version-2-redux
npm install
npm run dev
```

Accès : http://localhost:5174

### Version 3 - Zustand

```bash
cd version-3-zustand
npm install
npm run dev
```

Accès : http://localhost:5175

## ⚠️ Important - Sécurité

- ❌ **Ne commitez JAMAIS le fichier `.env`** contenant vos vraies clés API
- ✅ Le fichier `.env` est déjà dans `.gitignore`
- ✅ Utilisez `.env.example` comme template pour partager la structure
- 🔑 Chaque développeur doit créer son propre fichier `.env` avec sa propre clé API

## 📊 Comparaison Détaillée

### 1. Version Context (useContext)

#### ✅ Avantages
- **Simple et natif** : Intégré à React, pas de bibliothèque externe
- **Facile à comprendre** : API simple pour les petits projets
- **Pas de configuration complexe** : Juste Provider et useContext

#### ❌ Inconvénients
- **Performance** : Tous les consommateurs re-rendent même si les données changées ne les concernent pas
- **Verbosité** : Beaucoup de code pour gérer les états et actions
- **Pas de middleware** : Difficile d'ajouter des fonctionnalités comme le logging

#### 📝 Code Example
```jsx
// MoviesContext.jsx
const MoviesContext = createContext();

export const MoviesProvider = ({ children }) => {
  const [likedIds, setLikedIds] = useState([]);
  
  const toggleLike = (id) => {
    setLikedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };
  
  return (
    <MoviesContext.Provider value={{ likedIds, toggleLike }}>
      {children}
    </MoviesContext.Provider>
  );
};

// Dans un composant
const { likedIds, toggleLike } = useMovies();
```

#### 📈 Métriques
- **Lignes de code** : ~80 lignes (Context + composants)
- **Provider requis** : ✅ Oui
- **Gestion API** : useEffect manuel
- **Complexité** : 🟡 Moyenne

---

### 2. Version Redux Toolkit

#### ✅ Avantages
- **Structure claire** : Slices bien organisés avec actions et reducers
- **createAsyncThunk** : Gestion élégante des appels API
- **Redux DevTools** : Excellent pour le debugging
- **Selectors optimisés** : Calculs mémoïsés pour les performances
- **Middleware** : Facilite le logging, persistence, etc.

#### ❌ Inconvénients
- **Boilerplate** : Plus de fichiers et configuration
- **Courbe d'apprentissage** : Concepts Redux à maîtriser
- **Taille du bundle** : Bibliothèque plus lourde

#### 📝 Code Example
```jsx
// moviesSlice.js
export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async () => {
    const response = await fetch('https://api.themoviedb.org/3/movie/popular?api_key=...');
    const data = await response.json();
    return data.results;
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: { movies: [], likedIds: [] },
  reducers: {
    toggleLike: (state, action) => {
      const id = action.payload;
      if (state.likedIds.includes(id)) {
        state.likedIds = state.likedIds.filter(i => i !== id);
      } else {
        state.likedIds.push(id);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.movies = action.payload;
        state.loading = false;
      });
  }
});

// Dans un composant
const likedIds = useSelector(selectLikedIds);
const dispatch = useDispatch();
dispatch(toggleLike(id));
```

#### 📈 Métriques
- **Lignes de code** : ~100 lignes (Slice + Store + composants)
- **Provider requis** : ✅ Oui (Redux Provider)
- **Gestion API** : createAsyncThunk
- **Complexité** : 🔴 Haute

---

### 3. Version Zustand

#### ✅ Avantages
- **Le plus concis** : Moins de code que Context et Redux
- **Pas de Provider** : Store directement accessible
- **API intuitive** : Simple et naturelle
- **Async natif** : Fonctions async directement dans le store
- **Performance** : Re-render uniquement les composants concernés
- **TypeScript friendly** : Excellent support TypeScript

#### ❌ Inconvénients
- **Moins de structure** : Peut devenir désordonné dans les gros projets
- **Écosystème plus petit** : Moins de middleware et outils
- **DevTools basiques** : Moins puissants que Redux DevTools

#### 📝 Code Example
```jsx
// useMoviesStore.js
const useMoviesStore = create((set, get) => ({
  movies: [],
  likedIds: [],
  
  fetchMovies: async () => {
    set({ loading: true });
    const response = await fetch('https://api.themoviedb.org/3/movie/popular?api_key=...');
    const data = await response.json();
    set({ movies: data.results, loading: false });
  },
  
  toggleLike: (id) => set((state) => ({
    likedIds: state.likedIds.includes(id)
      ? state.likedIds.filter(i => i !== id)
      : [...state.likedIds, id]
  })),
  
  getLikedMovies: () => {
    const { movies, likedIds } = get();
    return movies.filter(movie => likedIds.includes(movie.id));
  }
}));

// Dans un composant (pas de Provider!)
const likedIds = useMoviesStore(state => state.likedIds);
const toggleLike = useMoviesStore(state => state.toggleLike);
```

#### 📈 Métriques
- **Lignes de code** : ~60 lignes (Store + composants)
- **Provider requis** : ❌ Non
- **Gestion API** : Async functions intégrées
- **Complexité** : 🟢 Faible

---

## 📋 Tableau Comparatif

| Critère                    | Context   | Redux Toolkit    | Zustand        |
| -------------------------- | --------- | ---------------- | -------------- |
| **Lignes de code**         | 80        | 100              | 60             |
| **Provider requis**        | ✅         | ✅                | ❌              |
| **Gestion API**            | useEffect | createAsyncThunk | async function |
| **Selectors**              | Fonctions | Intégrés         | get()          |
| **Performance**            | 🟡 Moyenne | 🟢 Excellente     | 🟢 Excellente   |
| **DevTools**               | ❌         | ✅ Redux DevTools | 🟡 Basique      |
| **Courbe d'apprentissage** | 🟢 Facile  | 🔴 Difficile      | 🟢 Facile       |
| **Bundle size**            | 0 KB      | ~10 KB           | ~3 KB          |
| **TypeScript**             | 🟡 Moyen   | 🟢 Excellent      | 🟢 Excellent    |

## 🎓 Quand Utiliser Chaque Solution ?

### useContext
**✅ Utilisez quand :**
- Petit projet ou prototype
- État simple et peu de composants
- Pas besoin de middleware
- Vous voulez rester 100% React natif

**❌ Évitez quand :**
- État complexe avec beaucoup d'actions
- Besoin d'optimisation de performance
- Gros projet nécessitant du debugging avancé

### Redux Toolkit
**✅ Utilisez quand :**
- Application enterprise large et complexe
- Besoin de DevTools puissants
- Équipe familière avec Redux
- État partagé entre beaucoup de composants
- Besoin de middleware (logging, persistence, etc.)

**❌ Évitez quand :**
- Petit projet simple
- Équipe débutante en React
- Besoin de setup rapide

### Zustand
**✅ Utilisez quand :**
- Projet moyen à grand
- Vous voulez la simplicité ET la performance
- Besoin de setup rapide
- API async nombreuses
- Vous aimez le code concis

**❌ Évitez quand :**
- Besoin absolu de Redux DevTools
- Projet nécessitant beaucoup de middleware personnalisé
- Équipe fortement investie dans l'écosystème Redux

## 🏆 Recommandation

Pour ce type de projet (galerie de films avec API et favoris), **Zustand est le choix optimal** :
- ✅ Code le plus court et lisible
- ✅ Async natif sans boilerplate
- ✅ Performance excellente
- ✅ Pas de Provider nécessaire
- ✅ Facile à maintenir

Redux Toolkit est préférable pour des applications très complexes avec beaucoup d'états interconnectés et besoin de debugging avancé.

Context est suffisant pour des prototypes ou de très petites applications.

## 📚 Ressources

- [React Context Documentation](https://react.dev/learn/passing-data-deeply-with-context)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [TMDb API Documentation](https://developer.themoviedb.org/docs)

## 👨‍💻 Auteur

Projet réalisé dans le cadre du cours MERN - Semaine 8
École Polytechnique Sousse
Novembre 2025

---

**Note** : Pour tester les trois versions, assurez-vous d'installer les dépendances dans chaque dossier avant de lancer le serveur de développement.
