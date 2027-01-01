import { useRef, useState } from 'react';
import { extractPngInfo, type ParsedPngInfo } from '../utils/pngInfoParser';

interface PngInfoReaderProps {
  onApplyToManual: (positive: string, negative: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export default function PngInfoReader({ onApplyToManual, onCopyText }: PngInfoReaderProps) {
  const [fileName, setFileName] = useState('');
  const [parsed, setParsed] = useState<ParsedPngInfo | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = async (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    setErrorMsg('');
    setParsed(null);

    if (!file.name.toLowerCase().endsWith('.png') && file.type !== 'image/png') {
      setErrorMsg('PNG 形式の画像ファイルを選択してください。');
      return;
    }

    try {
      const result = await extractPngInfo(file);
      if (!result) {
        setErrorMsg(
          'WebUI Forge / A1111 の生成情報（parameters）が見つかりませんでした。再保存された画像や ComfyUI 形式は非対応です。'
        );
        return;
      }
      setParsed(result);
    } catch {
      setErrorMsg('PNG ファイルの解析に失敗しました。');
    }
  };

  return (
    <div className="png-info-box">
      <div className="panel-head">
        <h3>PNG Info 逆引き読込</h3>
        {parsed && (
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setParsed(null);
              setFileName('');
              setErrorMsg('');
            }}
          >
            クリア
          </button>
        )}
      </div>

      <div
        className={isDragging ? 'png-dropzone dragging' : 'png-dropzone'}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void processFile(e.dataTransfer.files?.[0]);
        }}
      >
        <p>WebUI Forge で生成した PNG をドラッグ＆ドロップ、またはクリックして選択</p>
        {fileName && <span className="png-filename">選択中: {fileName}</span>}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,.png"
          style={{ display: 'none' }}
          onChange={(e) => {
            void processFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </div>

      {errorMsg && <div className="png-error">{errorMsg}</div>}

      {parsed && (
        <div className="png-result">
          <div className="png-result-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onApplyToManual(parsed.positive, parsed.negative)}
            >
              手動編集欄へ反映
            </button>
            <button
              type="button"
              className="btn-mini"
              onClick={() => onCopyText(parsed.positive, 'PNGのPositive')}
            >
              Positiveコピー
            </button>
            {parsed.negative && (
              <button
                type="button"
                className="btn-mini"
                onClick={() => onCopyText(parsed.negative, 'PNGのNegative')}
              >
                Negativeコピー
              </button>
            )}
          </div>

          <div className="png-field">
            <strong>Positive:</strong>
            <p>{parsed.positive || '（なし）'}</p>
          </div>
          {parsed.negative && (
            <div className="png-field">
              <strong>Negative:</strong>
              <p>{parsed.negative}</p>
            </div>
          )}
          {parsed.settings && (
            <div className="png-field">
              <strong>生成パラメータ:</strong>
              <p className="png-settings-text">{parsed.settings}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}