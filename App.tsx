
import React, { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import { ImageState, PortraitStyle } from './types';
import { STYLE_OPTIONS } from './constants';
import { transformImage } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<ImageState>({
    original: null,
    transformed: null,
    isLoading: false,
    error: null,
  });
  const [selectedStyle, setSelectedStyle] = useState<PortraitStyle>(PortraitStyle.MODERN_NAVY);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setState(prev => ({
        ...prev,
        original: event.target?.result as string,
        transformed: null,
        error: null
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleTransform = async () => {
    if (!state.original) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await transformImage(state.original, selectedStyle);
      setState(prev => ({ ...prev, transformed: result, isLoading: false }));
    } catch (err: any) {
      setState(prev => ({ ...prev, error: err.message, isLoading: false }));
    }
  };

  const reset = () => {
    setState({
      original: null,
      transformed: null,
      isLoading: false,
      error: null
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const downloadImage = () => {
    if (!state.transformed) return;
    const link = document.createElement('a');
    link.href = state.transformed;
    link.download = `professional_portrait_${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-8 md:py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            당신의 일상 사진을<br className="sm:hidden" /> <span className="text-blue-600">전문가급 이력서 사진</span>으로
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            AI 기술로 배경 제거, 정장 합성, 조명 개선을 한 번에 처리하세요. 
            스튜디오 방문 없이도 신뢰감 있는 프로필을 만들 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Upload and Options */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <label className="block text-sm font-semibold text-gray-700 mb-4">1. 사진 업로드</label>
              
              {!state.original ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer group"
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                    <svg className="w-6 h-6 text-gray-500 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-900">클릭하여 사진 선택</p>
                  <p className="text-xs text-gray-500 mt-1">정면이 잘 보이는 밝은 사진을 권장합니다.</p>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileUpload}
                  />
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden border border-gray-200 aspect-[3/4] bg-gray-100">
                  <img src={state.original} alt="Original" className="w-full h-full object-cover" />
                  <button 
                    onClick={reset}
                    className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <label className="block text-sm font-semibold text-gray-700 mb-4">2. 스타일 선택</label>
              <div className="grid grid-cols-1 gap-3">
                {STYLE_OPTIONS.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`flex items-center gap-4 p-3 rounded-xl border-2 transition-all text-left ${
                      selectedStyle === style.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg shrink-0 ${style.color}`}></div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{style.label}</h4>
                      <p className="text-xs text-gray-500 leading-tight">{style.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleTransform}
              disabled={!state.original || state.isLoading}
              className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${
                !state.original || state.isLoading
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                  : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]'
              }`}
            >
              {state.isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>AI 변환 중...</span>
                </>
              ) : (
                '프로필 사진 생성하기'
              )}
            </button>
            {state.error && (
              <p className="text-sm text-red-500 font-medium text-center bg-red-50 p-3 rounded-lg border border-red-100">
                {state.error}
              </p>
            )}
          </div>

          {/* Right Panel: Result */}
          <div className="lg:col-span-7 flex flex-col h-full">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex-grow flex flex-col overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <span className="text-sm font-bold text-gray-700">변환 결과</span>
                {state.transformed && (
                  <button 
                    onClick={downloadImage}
                    className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    다운로드
                  </button>
                )}
              </div>
              
              <div className="flex-grow flex items-center justify-center p-8 bg-gray-50">
                {state.isLoading ? (
                  <div className="text-center animate-pulse">
                    <div className="w-64 h-80 bg-gray-200 rounded-2xl mx-auto mb-6"></div>
                    <p className="text-gray-500 font-medium">AI가 당신의 사진을 분석하고 옷과 배경을 고르고 있어요...</p>
                  </div>
                ) : state.transformed ? (
                  <div className="relative group max-w-sm w-full mx-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                    <img 
                      src={state.transformed} 
                      alt="Transformed" 
                      className="relative rounded-2xl shadow-2xl w-full h-auto object-cover aspect-[3/4]"
                    />
                  </div>
                ) : (
                  <div className="text-center max-w-xs">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-gray-400 font-medium">사진을 업로드하고 스타일을 선택한 후 버튼을 눌러주세요.</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm text-blue-800">
                <p className="font-bold mb-1">팁: 더 좋은 결과를 얻으려면?</p>
                <ul className="list-disc list-inside space-y-1 opacity-90">
                  <li>어깨선이 보이는 정면 사진이 좋습니다.</li>
                  <li>배경이 너무 복잡하지 않은 곳에서 찍은 사진이 유리합니다.</li>
                  <li>얼굴에 그늘이 지지 않은 밝은 사진을 사용하세요.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            © 2024 AI Professional Portrait Pro. Powered by Gemini Flash Image.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
