export interface TokenEstimate {
  tokens: number;
  chunks: number;
  limit: number;
}

export function estimateTokens(text: string): TokenEstimate {
  // LoRA構文はWebUI側で生成前に除去されるため除外
  const cleaned = text.replace(/<lora:[^>]+>/gi, ' ').trim();
  if (!cleaned) {
    return { tokens: 0, chunks: 1, limit: 75 };
  }

  // 英単語・数値・記号（カンマや括弧など）を概算トークンとして分割
  const matches = cleaned.match(/[A-Za-z0-9_]+|[^\sA-Za-z0-9_]/g);
  const tokens = matches ? matches.length : 0;
  const chunks = Math.max(1, Math.ceil(tokens / 75));
  const limit = chunks * 75;

  return { tokens, chunks, limit };
}