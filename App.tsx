import React, { useState, useCallback } from 'react';
import { AppConfig, INITIAL_CONFIG, AppStyle } from './types';
import { generateGASPrompt } from './services/geminiService';
import { FormSection } from './components/FormSection';
import { 
  SparklesIcon, 
  DocumentDuplicateIcon, 
  CodeBracketIcon, 
  TableCellsIcon, 
  CloudIcon,
  SwatchIcon
} from '@heroicons/react/24/outline';

export default function App() {
  const [config, setConfig] = useState<AppConfig>(INITIAL_CONFIG);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof AppConfig, value: string) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleColorChange = (type: 'primary' | 'secondary' | 'accent', value: string) => {
    setConfig(prev => ({
      ...prev,
      colors: { ...prev.colors, [type]: value }
    }));
  };

  const handleGenerate = async () => {
    if (!config.appName || !config.description) {
      setError("กรุณากรอกชื่อแอปและรายละเอียดเบื้องต้น");
      return;
    }
    setError(null);
    setIsGenerating(true);
    try {
      const prompt = await generateGASPrompt(config);
      setGeneratedPrompt(prompt);
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการเชื่อมต่อกับ Gemini API");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt);
      alert('คัดลอก Prompt เรียบร้อยแล้ว!');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-thai bg-slate-50">
      
      {/* Left Panel: Input Form */}
      <div className="w-full md:w-1/2 lg:w-5/12 p-6 md:p-8 overflow-y-auto h-screen border-r border-slate-200 bg-slate-50">
        <div className="max-w-xl mx-auto">
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-brand-600 rounded-lg">
                <CodeBracketIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">GAS Prompt Architect</h1>
            </div>
            <p className="text-slate-600">สร้างคำสั่ง Prompt ระดับโปร เพื่อให้ AI สร้าง Web App ด้วย Google Apps Script</p>
          </header>

          <FormSection title="1. ข้อมูลพื้นฐาน (Basic Info)" description="รายละเอียดเกี่ยวกับเว็บแอปที่คุณต้องการ">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ชื่อเว็บแอป (App Name)</label>
              <input
                type="text"
                value={config.appName}
                onChange={(e) => handleInputChange('appName', e.target.value)}
                placeholder="เช่น ระบบจองห้องประชุม, ระบบแจ้งซ่อม"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">รายละเอียด/ลักษณะการทำงาน (Description)</label>
              <textarea
                value={config.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                placeholder="อธิบายสิ่งที่ต้องการให้แอปทำ เช่น มีฟอร์มกรอกข้อมูล, แสดงตาราง, อัปโหลดไฟล์ได้..."
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">เงื่อนไขพิเศษ (Special Conditions)</label>
              <textarea
                value={config.conditions}
                onChange={(e) => handleInputChange('conditions', e.target.value)}
                rows={2}
                placeholder="เช่น ต้องล็อกอินก่อนใช้งาน, มีระบบแจ้งเตือน Line Notify"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all resize-none"
              />
            </div>
          </FormSection>

          <FormSection title="2. การเชื่อมต่อข้อมูล (Connectivity)" description="เชื่อมต่อกับ Google Services">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1">
                  <TableCellsIcon className="w-4 h-4 text-green-600" /> Google Sheet ID
                </label>
                <input
                  type="text"
                  value={config.sheetId}
                  onChange={(e) => handleInputChange('sheetId', e.target.value)}
                  placeholder="ID ของ Google Sheet (ถ้ามี)"
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none font-mono text-sm"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1">
                  <CloudIcon className="w-4 h-4 text-blue-500" /> Google Drive ID
                </label>
                <input
                  type="text"
                  value={config.driveId}
                  onChange={(e) => handleInputChange('driveId', e.target.value)}
                  placeholder="ID ของ Google Drive Folder (สำหรับเก็บไฟล์)"
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none font-mono text-sm"
                />
              </div>
            </div>
          </FormSection>

          <FormSection title="3. การตกแต่ง (Design & Style)" description="กำหนดหน้าตาและสีสันของแอป">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">สไตล์ (Theme Style)</label>
                <select
                  value={config.style}
                  onChange={(e) => handleInputChange('style', e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white"
                >
                  {Object.values(AppStyle).map((style) => (
                    <option key={style} value={style}>{style}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
               <SwatchIcon className="w-4 h-4" /> Theme Colors
            </label>
            <div className="flex gap-6 items-center bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="text-center">
                <input 
                  type="color" 
                  value={config.colors.primary} 
                  onChange={(e) => handleColorChange('primary', e.target.value)}
                  className="w-10 h-10 rounded-full cursor-pointer border-0 p-0 overflow-hidden" 
                />
                <span className="text-xs text-slate-500 block mt-1">Primary</span>
              </div>
              <div className="text-center">
                <input 
                  type="color" 
                  value={config.colors.secondary} 
                  onChange={(e) => handleColorChange('secondary', e.target.value)}
                  className="w-10 h-10 rounded-full cursor-pointer border-0 p-0 overflow-hidden" 
                />
                <span className="text-xs text-slate-500 block mt-1">Secondary</span>
              </div>
              <div className="text-center">
                <input 
                  type="color" 
                  value={config.colors.accent} 
                  onChange={(e) => handleColorChange('accent', e.target.value)}
                  className="w-10 h-10 rounded-full cursor-pointer border-0 p-0 overflow-hidden" 
                />
                <span className="text-xs text-slate-500 block mt-1">Accent</span>
              </div>
            </div>
          </FormSection>

          {error && (
            <div className="mb-4 p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-200">
              {error}
            </div>
          )}

          <div className="sticky bottom-0 bg-slate-50 pt-4 pb-4">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] ${
                isGenerating 
                  ? 'bg-slate-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:shadow-brand-500/30'
              }`}
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  กำลังสร้าง Prompt...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-6 h-6" /> สร้างคำสั่ง Prompt
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel: Output */}
      <div className="w-full md:w-1/2 lg:w-7/12 bg-white flex flex-col h-screen overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-6 md:p-10 relative custom-scrollbar">
          {!generatedPrompt ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-300">
              <CodeBracketIcon className="w-24 h-24 mb-4 opacity-50" />
              <p className="text-lg">กรอกข้อมูลทางซ้ายเพื่อเริ่มสร้าง Prompt</p>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto animate-fadeIn">
               <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <SparklesIcon className="w-5 h-5 text-brand-500" />
                  Generated Prompt
                </h2>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
                >
                  <DocumentDuplicateIcon className="w-4 h-4" /> คัดลอก
                </button>
              </div>

              <div className="relative group rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <div className="absolute top-0 left-0 w-full h-8 bg-slate-100 border-b border-slate-200 flex items-center px-4 gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="ml-2 text-xs text-slate-400 font-mono">prompt.txt</span>
                </div>
                <div className="p-6 pt-12 bg-slate-50 overflow-x-auto">
                  <pre className="whitespace-pre-wrap font-mono text-sm text-slate-700 leading-relaxed">
                    {generatedPrompt}
                  </pre>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 text-blue-800 rounded-lg text-sm border border-blue-100">
                <strong>วิธีใช้งาน:</strong>
                <ol className="list-decimal ml-5 mt-2 space-y-1">
                  <li>กดปุ่ม <strong>"คัดลอก"</strong> ด้านบน</li>
                  <li>นำข้อความไปวางใน AI Chatbot ที่คุณใช้ (เช่น Gemini, ChatGPT)</li>
                  <li>AI จะเขียน Code Google Apps Script ให้ตามที่คุณต้องการ</li>
                  <li>นำ Code ที่ได้ไปวางใน Google Apps Script Editor ตามชื่อไฟล์ที่กำหนด</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}