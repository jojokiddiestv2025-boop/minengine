
import { UITheme, BlockType } from './types';

export const DEFAULT_THEME: UITheme = {
  name: "Modern Default",
  primaryColor: "#4C6EF5",
  secondaryColor: "#748FFC",
  backgroundColor: "#F8F9FA",
  surfaceColor: "#FFFFFF",
  fontFamily: "'Inter', sans-serif",
  borderRadius: "12px",
  spacing: "16px",
  layoutMode: "classic",
  showEditorPanels: {
    blocks: true,
    stage: true,
    sprites: true,
    assets: true,
  }
};

export const BLOCK_COLORS: Record<BlockType, string> = {
  motion: "#4C97FF",
  looks: "#9966FF",
  sound: "#CF63CF",
  events: "#FFBF00",
  control: "#FFAB19",
  sensing: "#4CBFE6",
  operators: "#40BF4A",
  variables: "#FF8C1A",
};

export const DEFAULT_PROJECT_TEMPLATE = (author: string, authorId: string) => ({
  id: crypto.randomUUID(),
  metadata: {
    title: "New MinEngine Project",
    author,
    authorId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: "1.0.0",
  },
  sprites: [
    {
      id: "sprite-1",
      name: "MinBot",
      x: 0,
      y: 0,
      direction: 90,
      size: 100,
      visible: true,
      costumeUrl: "https://picsum.photos/seed/minbot/100/100",
      scripts: {},
    }
  ],
  variables: {
    score: 0
  },
  lists: {}
});
