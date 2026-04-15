'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Copy, Rocket, Upload, Zap, Eye, Code2 } from 'lucide-react';
import {
  analyzeAdCreative,
  applyCROPrinciples,
  generatePersonalizedPage,
  sampleLandingPages,
  type LandingPageContent,
} from '@/lib/crm-utils';

export function LiveDemo() {
  const [uploadedFile, setUploadedFile]     = useState<File | null>(null);
  const [previewUrl, setPreviewUrl]         = useState<string>('');
  const [selectedDemo, setSelectedDemo]     = useState<string>('1');
  const [isGenerating, setIsGenerating]     = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{
    personalized: LandingPageContent;
    html: string;
  } | null>(null);
  const [adHeadline, setAdHeadline]         = useState('');
  const [isDragging, setIsDragging]         = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDragDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const syntheticEvent = { target: { files: [file] } } as unknown as React.ChangeEvent<HTMLInputElement>;
      handleImageUpload(syntheticEvent);
    }
  };

  const handleGenerate = async () => {
    if (!uploadedFile) { alert('Upload an ad creative first.'); return; }
    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 3500));

    const demoKey = selectedDemo === '1' ? 'skincare' : selectedDemo === '2' ? 'fashion' : 'grooming';
    const basePageData = sampleLandingPages[demoKey as keyof typeof sampleLandingPages];

    const originalPage: LandingPageContent = {
      headline:    basePageData.headline,
      subheadline: basePageData.subheadline,
      cta:         basePageData.cta,
      ctaColor:    basePageData.ctaColor,
      socialProof: basePageData.socialProof,
    };

    const adAnalysis       = analyzeAdCreative(uploadedFile);
    const personalizedPage = applyCROPrinciples(originalPage, adAnalysis);
    const html             = generatePersonalizedPage(originalPage, personalizedPage, previewUrl);

    setGeneratedResult({ personalized: personalizedPage, html });
    setIsGenerating(false);
  };

  return (
    <section id="demo" className="relative py-28 md:py-40 overflow-hidden bg-[#070707]">
      {/* Ambient background effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] pointer-events-none"
        style={{background:'radial-gradient(ellipse at top,rgba(220,38,38,0.12),transparent 70%)'}} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}
          className="text-center mb-20">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-[0.14em] text-red-500 border border-red-900/50 bg-red-950/25 mb-5">
            Interactive Demo
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-black mb-5 text-white leading-[1.1]">
            Experience the <span className="gradient-text">Transformation.</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto font-medium">
            Upload an ad, pick a template, and watch our AI engineer a bespoke landing page right in your browser.
          </p>
        </motion.div>

        {/* Builder Interface */}
        <div className="grid lg:grid-cols-[1fr,1.3fr] gap-6 mb-16">
          
          {/* Controls Column */}
          <div className="space-y-6">
            <motion.div initial={{opacity:0,x:-32}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.6}}
              className="glass-card p-6 md:p-8">
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white bg-gradient-to-br from-red-600 to-red-900 border border-red-500/30">1</div>
                <h3 className="text-xl font-black text-white">Source Creative</h3>
              </div>

              {/* Upload Zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDragDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                  isDragging ? 'border-red-500 bg-red-950/30' : previewUrl ? 'border-red-800/40 bg-red-950/10' : 'border-white/10 hover:border-red-700/50 hover:bg-red-950/20'
                }`}
              >
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="upload-creative" />
                <label htmlFor="upload-creative" className="cursor-pointer relative z-10 w-full flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-white/05 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-red-500/10 group-hover:border-red-500/30 transition-all">
                    <Upload size={20} className={previewUrl ? 'text-red-400' : 'text-gray-400 group-hover:text-red-400 transition-colors'} />
                  </div>
                  <p className="text-sm font-bold text-gray-200 mb-1">Drop Ad Creative Here</p>
                  <p className="text-xs text-gray-500">Supports JPG, PNG, WEBP (Max 5MB)</p>
                </label>
              </div>

              {/* Preview */}
              <AnimatePresence>
                {previewUrl && (
                  <motion.div initial={{opacity:0,height:0,marginTop:0}} animate={{opacity:1,height:'auto',marginTop:16}} exit={{opacity:0,height:0,marginTop:0}}
                    className="overflow-hidden rounded-xl border border-white/10 relative">
                    <img src={previewUrl} alt="Ad Preview" className="w-full h-32 object-cover opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-3 flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                       <span className="text-[10px] uppercase tracking-wider font-bold text-white">Visuals analyzed</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6">
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Headline Context (Optional)</label>
                <input type="text" value={adHeadline} onChange={(e) => setAdHeadline(e.target.value)} placeholder="e.g. 50% Off Flash Sale"
                  className="w-full px-4 py-3 bg-white/05 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-red-500/50 focus:bg-red-950/10 transition-all placeholder:text-gray-600" />
              </div>
            </motion.div>

            <motion.div initial={{opacity:0,x:-32}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.6, delay:0.1}}
              className="glass-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white bg-gradient-to-br from-red-600 to-red-900 border border-red-500/30">2</div>
                <h3 className="text-xl font-black text-white">Target Layout</h3>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {Object.entries(sampleLandingPages).map(([key, page]) => (
                  <button key={key} onClick={() => setSelectedDemo(page.id)}
                    className={`text-left px-4 py-3.5 rounded-xl border transition-all ${
                      selectedDemo === page.id 
                        ? 'bg-red-950/40 border-red-600/60 shadow-[0_0_15px_rgba(220,38,38,0.2)]'
                        : 'bg-white/02 border-white/05 hover:bg-white/05 hover:border-white/15'
                    }`}>
                    <div className={`font-bold text-sm ${selectedDemo===page.id ? 'text-red-300' : 'text-gray-300'}`}>{page.name}</div>
                    <div className="text-xs text-gray-500 mt-1 truncate">{page.headline}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Action & Preview Column */}
          <div className="space-y-6">
             <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5, delay:0.2}}
              className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-4 border-red-500/20 bg-gradient-to-r from-red-950/10 to-transparent">
               <div>
                  <h4 className="font-bold text-white text-lg">Ready to Generate?</h4>
                  <p className="text-sm text-gray-500 mt-1">Requires an uploaded creative to proceed.</p>
               </div>
               <button onClick={handleGenerate} disabled={isGenerating || !uploadedFile}
                className="gradient-button w-full md:w-auto px-8 py-3.5 rounded-xl font-black text-white flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                  {isGenerating ? (
                    <><div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> Analyzing...</>
                  ) : (
                    <><Rocket size={16} /> Deploy Optimization</>
                  )}
               </button>
             </motion.div>

             {/* Output Area Container */}
             <div className="glass-card border-white/10 min-h-[500px] flex flex-col overflow-hidden relative">
               {!generatedResult ? (
                 <div className="flex-1 flex flex-col items-center justify-center p-8 text-center opacity-60">
                    <div className="w-16 h-16 border border-white/10 rounded-2xl flex items-center justify-center mb-4 bg-white/02">
                       <Zap size={24} className="text-gray-600" />
                    </div>
                    <p className="text-gray-400 font-semibold mb-2">Awaiting Parameters</p>
                    <p className="text-xs text-gray-500 max-w-xs">Upload your creative and layout to preview the AI transformation here.</p>
                 </div>
               ) : (
                 <>
                   {/* Output Header */}
                   <div className="border-b border-white/10 p-3 flex justify-between items-center bg-white/02">
                     <div className="flex bg-black/40 rounded-lg p-1 border border-white/05">
                       <button onClick={()=>setViewMode('preview')} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flexitems-center gap-2 ${viewMode==='preview'?'bg-white/10 text-white shadow-sm':'text-gray-500 hover:text-gray-300'}`}>
                         <Eye size={12} className="inline mr-1" /> Preview
                       </button>
                       <button onClick={()=>setViewMode('code')} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${viewMode==='code'?'bg-white/10 text-white shadow-sm':'text-gray-500 hover:text-gray-300'}`}>
                         <Code2 size={12} className="inline mr-1" /> Source
                       </button>
                     </div>
                     <div className="flex gap-2">
                       <button onClick={()=>{ navigator.clipboard.writeText(generatedResult.html); alert('Copied!'); }} className="p-2 rounded-lg bg-white/05 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors" title="Copy code">
                         <Copy size={14} />
                       </button>
                       <button onClick={()=>{
                          const a = document.createElement('a');
                          a.href = URL.createObjectURL(new Blob([generatedResult.html], { type: 'text/html' }));
                          a.download = 'personalization.html'; a.click();
                       }} className="p-2 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 hover:text-red-300 hover:bg-red-500/30 transition-colors" title="Download HTML">
                         <Download size={14} />
                       </button>
                     </div>
                   </div>

                   {/* Output Body */}
                   <div className="flex-1 relative bg-[#040404]">
                     {viewMode === 'preview' ? (
                        <iframe srcDoc={generatedResult.html} className="absolute inset-0 w-full h-full border-0" sandbox="allow-same-origin allow-scripts" />
                     ) : (
                        <pre className="absolute inset-0 w-full h-full overflow-auto p-4 text-[11px] font-mono text-gray-400 leading-relaxed custom-scrollbar">
                           <code>{generatedResult.html}</code>
                        </pre>
                     )}
                   </div>
                 </>
               )}
             </div>

          </div>
        </div>
      </div>
    </section>
  );
}
