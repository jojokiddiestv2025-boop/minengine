
export type BlockType = 'motion' | 'looks' | 'sound' | 'events' | 'control' | 'sensing' | 'operators' | 'variables';

export interface BlockInstance {
  id: string;
  opcode: string;
  type: BlockType;
  inputs: Record<string, string | number>;
  next?: string; // ID of the next block
  parent?: string;
  topLevel?: boolean;
}

export interface Sprite {
  id: string;
  name: string;
  x: number;
  y: number;
  direction: number;
  size: number;
  visible: boolean;
  costumeUrl: string;
  scripts: Record<string, BlockInstance>;
}

export interface MinEngineProject {
  id: string;
  metadata: {
    title: string;
    author: string;
    authorId: string;
    createdAt: string;
    updatedAt: string;
    remixSourceId?: string;
    version: string;
  };
  sprites: Sprite[];
  variables: Record<string, any>;
  lists: Record<string, any[]>;
}

export interface UITheme {
  name: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  surfaceColor: string;
  fontFamily: string;
  borderRadius: string;
  spacing: string;
  layoutMode: 'classic' | 'compact' | 'beginner';
  showEditorPanels: {
    blocks: boolean;
    stage: boolean;
    sprites: boolean;
    assets: boolean;
  };
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  role: 'admin' | 'moderator' | 'user';
  bio: string;
  joinedDate: string;
}
