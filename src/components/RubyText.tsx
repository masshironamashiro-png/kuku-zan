import React from 'react';

interface RubyTextProps {
  kanji: string;
  reading: string;
  showRuby: boolean;
}

export const RubyText: React.FC<RubyTextProps> = ({ kanji, reading, showRuby }) => {
  if (!showRuby) return <>{kanji}</>;
  return (
    <ruby>
      {kanji}
      <rt>{reading}</rt>
    </ruby>
  );
};
