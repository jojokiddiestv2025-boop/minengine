
import React from 'react';
import { BlockType } from '../types';
import { BLOCK_COLORS } from '../constants';

interface BlockProps {
  type: BlockType;
  label: string;
  isGhost?: boolean;
  onClick?: () => void;
}

const Block: React.FC<BlockProps> = ({ type, label, isGhost, onClick }) => {
  const color = BLOCK_COLORS[type];

  return (
    <div
      onClick={onClick}
      className={`
        block-shape relative px-4 py-2 text-white font-medium text-sm cursor-grab active:cursor-grabbing select-none
        transition-all hover:brightness-110 shadow-sm
        ${isGhost ? 'opacity-50 border-2 border-dashed border-gray-400' : ''}
      `}
      style={{ backgroundColor: color }}
    >
      {label}
    </div>
  );
};

export default Block;
