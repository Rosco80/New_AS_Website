import React, { useEffect, useRef } from 'react';
import { ChatTypingIndicator } from './ChatTypingIndicator';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

interface ChatMessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

function isSafeUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

// Lightweight Markdown parser for links, bold, and line breaks
function renderFormattedText(text: string) {
  // Split text by newlines
  const lines = text.split('\n');

  return lines.map((line, lineIdx) => {
    // Regex for markdown links [text](url)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = linkRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(line.substring(lastIndex, match.index));
      }
      const label = match[1];
      const url = match[2].trim();
      if (isSafeUrl(url)) {
        parts.push(
          <a key={`${lineIdx}-${match.index}`} href={url} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      } else {
        parts.push(label);
      }
      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < line.length) {
      parts.push(line.substring(lastIndex));
    }

    // Bold formatting (*text* or **text**)
    const renderedParts = parts.map((part, pIdx) => {
      if (typeof part !== 'string') return part;
      const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
      return boldParts.map((sub, sIdx) => {
        if (sub.startsWith('**') && sub.endsWith('**')) {
          return <strong key={`${lineIdx}-${pIdx}-${sIdx}`}>{sub.slice(2, -2)}</strong>;
        }
        return sub;
      });
    });

    const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
    // Drop the markdown marker so bullets don't render as "• - item"
    if (isBullet && typeof renderedParts[0]?.[0] === 'string') {
      renderedParts[0][0] = (renderedParts[0][0] as string).replace(/^\s*[-*]\s+/, '');
    }

    return (
      <span key={lineIdx} style={{ display: 'block', marginBottom: lineIdx === lines.length - 1 ? 0 : '4px' }}>
        {isBullet ? (
          <span style={{ paddingLeft: '8px' }}>• {renderedParts}</span>
        ) : (
          renderedParts
        )}
      </span>
    );
  });
}

export const ChatMessageList: React.FC<ChatMessageListProps> = ({ messages, isLoading }) => {
  const listRef = useRef<HTMLDivElement>(null);

  // Scroll only the message list; scrollIntoView can also drag the page on iOS Safari
  useEffect(() => {
    const el = listRef.current;
    el?.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div ref={listRef} className="af-chat-messages" role="log" aria-live="polite">
      {messages.map((msg) => (
        <div key={msg.id} className={`af-chat-bubble-row ${msg.sender}`}>
          <div className="af-chat-bubble">
            {renderFormattedText(msg.text)}
          </div>
          <span className="af-chat-timestamp">{msg.timestamp}</span>
        </div>
      ))}

      {isLoading && (
        <div className="af-chat-bubble-row bot">
          <ChatTypingIndicator />
        </div>
      )}
    </div>
  );
};
