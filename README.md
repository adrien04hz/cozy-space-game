cozy-space/
├── public/
│   ├── assets/
│   │   ├── rooms/
│   │   │   ├── sakura/
│   │   │   ├── forest/
│   │   │   ├── cloud/
│   │   │   └── default/
│   │   │
│   │   ├── furniture/
│   │   │   ├── beds/
│   │   │   ├── chairs/
│   │   │   ├── plants/
│   │   │   ├── lamps/
│   │   │   ├── rugs/
│   │   │   ├── shelves/
│   │   │   └── decorations/
│   │   │
│   │   ├── ui/
│   │   │   ├── icons/
│   │   │   ├── splash/
│   │   │   ├── buttons/
│   │   │   └── backgrounds/
│   │   │
│   │   └── thumbnails/
│   │
│   └── sounds/
│       ├── click.mp3
│       ├── place.mp3
│       └── cozy_music.mp3
│
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   │
│   │   └── game/
│   │       └── page.tsx
│   │
│   ├── components/
│   │   ├── room/
│   │   │   ├── Room.tsx
│   │   │   ├── RoomBackground.tsx
│   │   │   ├── GridOverlay.tsx
│   │   │   ├── Tile.tsx
│   │   │   └── ShadowLayer.tsx
│   │   │
│   │   ├── furniture/
│   │   │   ├── FurnitureItem.tsx
│   │   │   ├── FurnitureGhost.tsx
│   │   │   ├── FurniturePreview.tsx
│   │   │   └── FurnitureMenu.tsx
│   │   │
│   │   ├── inventory/
│   │   │   ├── InventoryBar.tsx
│   │   │   ├── CategoryTabs.tsx
│   │   │   ├── FurnitureCard.tsx
│   │   │   └── InventorySection.tsx
│   │   │
│   │   ├── navbar/
│   │   │   ├── BottomNavbar.tsx
│   │   │   └── NavButton.tsx
│   │   │
│   │   ├── ui/
│   │   │   ├── CozyButton.tsx
│   │   │   ├── CozyModal.tsx
│   │   │   ├── CozyCard.tsx
│   │   │   ├── LoadingScreen.tsx
│   │   │   └── PixelIcon.tsx
│   │   │
│   │   └── effects/
│   │       ├── FloatingParticles.tsx
│   │       ├── GlowEffect.tsx
│   │       └── TransitionOverlay.tsx
│   │
│   ├── data/
│   │   ├── furniture.ts
│   │   ├── rooms.ts
│   │   ├── categories.ts
│   │   └── themes.ts
│   │
│   ├── hooks/
│   │   ├── useDragFurniture.ts
│   │   ├── useGrid.ts
│   │   ├── useRoom.ts
│   │   └── useInventory.ts
│   │
│   ├── lib/
│   │   ├── iso.ts
│   │   ├── localStorage.ts
│   │   ├── constants.ts
│   │   └── utils.ts
│   │
│   ├── styles/
│   │   ├── variables.css
│   │   ├── animations.css
│   │   └── pixelart.css
│   │
│   ├── types/
│   │   ├── furniture.ts
│   │   ├── room.ts
│   │   └── tile.ts
│   │
│   └── context/
│       ├── RoomContext.tsx
│       └── InventoryContext.tsx
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.ts