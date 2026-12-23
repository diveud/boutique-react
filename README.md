# Boutique de peluches en React

Une petite boutique en ligne avec catalogue, recherche, panier et stock mis à jour en direct.

![Capture de la boutique](docs/capture.png)

## Lancer

Il faut Node.js, et une connexion internet car React est chargé depuis un CDN.

```bash
npm install
npm run dev-server
```

Puis ouvrir http://localhost:9000.

## Fonctionnalités

- Recherche par nom, sans tenir compte des majuscules
- Ajout au panier, modification de la quantité au clavier, suppression
- Stock synchronisé : la quantité est limitée au stock restant, et une suppression remet les articles en rayon
- Total de la commande recalculé à chaque changement

## Comment c'est construit

L'état (`products` et `cart`) vit dans `app.component.jsx`. Il descend dans les composants par les props, et les composants remontent les actions par des fonctions de rappel. Le total et la liste filtrée sont calculés à l'affichage, sans être stockés.

```text
App
├── ProductList
│   ├── ProductFilter
│   └── Product
│       └── AddToCart
└── ShoppingCart
    ├── ProductInCart
    └── TotalCart
```

**Technologies :** React 18, JavaScript, Webpack, Babel

## Contexte

Projet individuel de L2 Informatique à l'Université de Lille (avril 2026), par David Kahak. Le sujet, la configuration Webpack et les feuilles de style de départ viennent du cours. Les images et la liste de produits ont été refaites pour cette version publique.
